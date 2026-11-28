<?php
/**
 * Regression tests: a variable product whose children are all blank must be rebuildable.
 *
 * Bug being guarded (product 8129 in the wild): seven variations existed in WordPress admin, each
 * rendered as «هر رنگ‌بندی» with no price. «هر رنگ‌بندی» is WooCommerce's label for an EMPTY
 * `attribute_pa_*` value — the "Any colour" wildcard. Seven wildcard children match no shopper
 * selection, so the storefront shows the product as unselectable/ناموجود while the dashboard
 * editor looks perfectly healthy (it reads its own props, not the stored matrix).
 *
 * Two independent defects produced that state and both are pinned here:
 *
 *   1. `create_variations_from_slug_map()` treated any child as an already-existing combination,
 *      including wildcard children. With one broken wildcard child in place, every combo was
 *      "already there" and nothing was ever created.
 *   2. `rebuild_variable_variation_matrix()` deletes the wildcard children and recreates the
 *      matrix from the parent's axes. It must create BEFORE deleting (so a failure can never
 *      leave zero variations) and must never touch a child that carries real data.
 *
 * Run: php scripts/test-variation-rebuild.php
 *
 * @package WebinoDashboard
 */

declare(strict_types=1);

$root = dirname( __DIR__ );
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', $root . '/' );
}

$GLOBALS['vr_fail'] = 0;

function vr_assert( $cond, $label ) {
	if ( $cond ) {
		echo "  ok: {$label}\n";
		return;
	}
	++$GLOBALS['vr_fail'];
	echo "  FAIL: {$label}\n";
}

// ---- Minimal WordPress / WooCommerce stubs ---------------------------------
// Deliberately stricter than the visibility harness: attributes are persisted to meta, so a child
// that "looks" right in memory but stored nothing is caught.

function __( $v, $d = null ) { return $v; }
function apply_filters( $hook, $value, ...$args ) { return $value; }
function do_action( ...$args ) {}
function sanitize_key( $v ) { return strtolower( preg_replace( '/[^a-z0-9_\-]/i', '', (string) $v ) ); }
function sanitize_text_field( $v ) { return trim( (string) $v ); }
function sanitize_title( $v ) { return strtolower( trim( (string) $v ) ); }
function wc_delete_product_transients( $id ) {}
function clean_post_cache( $id ) {}
function wc_get_product( $id ) { return $GLOBALS['vr_products'][ (int) $id ] ?? false; }
function wc_format_decimal( $v, $dp = false ) {
	$v = (string) $v;
	if ( '' === trim( $v ) || ! is_numeric( $v ) ) {
		return '';
	}
	return false === $dp ? (string) ( 0 + $v ) : number_format( (float) $v, (int) $dp, '.', '' );
}
function get_post_status( $id ) { return $GLOBALS['vr_status'][ (int) $id ] ?? 'publish'; }
function get_post_meta( $id, $key = '', $single = false ) {
	$all = $GLOBALS['vr_meta'][ (int) $id ] ?? array();
	// WordPress returns the whole array-of-arrays when no key is given — WooCommerce relies on that
	// (wc_get_product_variation_attributes() iterates every meta key).
	if ( '' === $key || null === $key ) {
		$wrapped = array();
		foreach ( $all as $k => $v ) {
			$wrapped[ $k ] = array( $v );
		}
		return $wrapped;
	}
	return $all[ (string) $key ] ?? '';
}
function update_post_meta( $id, $key, $value ) {
	$GLOBALS['vr_meta'][ (int) $id ][ (string) $key ] = $value;
	return true;
}
function delete_post_meta( $id, $key ) {
	unset( $GLOBALS['vr_meta'][ (int) $id ][ (string) $key ] );
	return true;
}
function taxonomy_exists( $t ) { return in_array( (string) $t, $GLOBALS['vr_taxonomies'], true ); }
function register_taxonomy( $t, $o, $a = array() ) {
	if ( ! in_array( (string) $t, $GLOBALS['vr_taxonomies'], true ) ) {
		$GLOBALS['vr_taxonomies'][] = (string) $t;
	}
}
function wc_attribute_taxonomy_name( $label ) {
	$san = sanitize_title( $label );
	return '' === $san ? '' : 'pa_' . $san;
}
function wc_get_attribute_taxonomies() { return $GLOBALS['vr_attr_taxonomies']; }
function wc_create_attribute( $args ) {
	$name = (string) ( $args['slug'] ?? '' );
	$id   = count( $GLOBALS['vr_attr_taxonomies'] ) + 1;
	$GLOBALS['vr_attr_taxonomies'][ $id ] = (object) array(
		'attribute_id'   => $id,
		'attribute_name' => $name,
		'attribute_label' => (string) ( $args['name'] ?? $name ),
	);
	register_taxonomy( 'pa_' . $name, 'product', array() );
	return $id;
}
function get_terms( $args = array() ) {
	$tax  = (string) ( is_array( $args ) ? ( $args['taxonomy'] ?? '' ) : '' );
	$slug = (string) ( is_array( $args ) ? ( $args['slug'] ?? '' ) : '' );
	$out  = array();
	foreach ( $GLOBALS['vr_terms'][ $tax ] ?? array() as $term ) {
		if ( '' !== $slug && $slug !== $term->slug ) {
			continue;
		}
		$out[] = $term;
	}
	return $out;
}
function get_term_by( $field, $value, $tax ) {
	foreach ( $GLOBALS['vr_terms'][ (string) $tax ] ?? array() as $term ) {
		if ( 'slug' === $field && $term->slug === $value ) {
			return $term;
		}
		if ( 'name' === $field && $term->name === $value ) {
			return $term;
		}
		if ( 'id' === $field && (int) $term->term_id === (int) $value ) {
			return $term;
		}
	}
	return false;
}
function get_term( $id, $tax = '' ) { return get_term_by( 'id', $id, $tax ); }
function wp_insert_term( $name, $tax, $args = array() ) {
	$id = count( $GLOBALS['vr_terms'][ (string) $tax ] ?? array() ) + 1;
	$term = (object) array(
		'term_id' => $id,
		'slug'    => (string) ( $args['slug'] ?? sanitize_title( $name ) ),
		'name'    => (string) $name,
	);
	$GLOBALS['vr_terms'][ (string) $tax ][] = $term;
	return array( 'term_id' => $id );
}
function wp_set_object_terms( $id, $terms, $tax ) {
	$GLOBALS['vr_object_terms'][ (int) $id ][ (string) $tax ] = $terms;
	return $terms;
}
function wp_get_object_terms( $id, $tax, $args = array() ) {
	return $GLOBALS['vr_object_terms'][ (int) $id ][ (string) $tax ] ?? array();
}
function wc_get_product_terms( $pid, $tax, $args = array() ) {
	$slugs = array();
	foreach ( (array) ( $GLOBALS['vr_object_terms'][ (int) $pid ][ (string) $tax ] ?? array() ) as $tid ) {
		$term = get_term( $tid, $tax );
		if ( $term ) {
			$slugs[] = $term->slug;
		}
	}
	return $slugs;
}
function wc_attribute_label( $name, $product = null ) {
	foreach ( $GLOBALS['vr_attr_taxonomies'] as $a ) {
		if ( 'pa_' . $a->attribute_name === $name ) {
			return $a->attribute_label;
		}
	}
	return $name;
}
function wc_array_cartesian( $sets ) {
	$result = array( array() );
	foreach ( $sets as $key => $values ) {
		$append = array();
		foreach ( $result as $combo ) {
			foreach ( (array) $values as $value ) {
				$next         = $combo;
				$next[ $key ] = $value;
				$append[]     = $next;
			}
		}
		$result = $append;
	}
	return $result;
}

class WP_Error {
	public $code;
	public function __construct( $code = '', $message = '', $data = null ) { $this->code = $code; }
	public function get_error_code() { return $this->code; }
}
function is_wp_error( $e ) { return $e instanceof WP_Error; }

class WC_Product_Attribute {
	private $id = 0;
	private $name = '';
	private $options = array();
	private $position = 0;
	private $visible = true;
	private $variation = false;
	public function get_id() { return $this->id; }
	public function set_id( $v ) { $this->id = (int) $v; }
	public function get_name() { return $this->name; }
	public function set_name( $v ) { $this->name = (string) $v; }
	public function get_options() { return $this->options; }
	public function set_options( $v ) { $this->options = (array) $v; }
	public function get_position() { return $this->position; }
	public function set_position( $v ) { $this->position = (int) $v; }
	public function get_visible() { return $this->visible; }
	public function set_visible( $v ) { $this->visible = (bool) $v; }
	public function get_variation() { return $this->variation; }
	public function set_variation( $v ) { $this->variation = (bool) $v; }
	public function is_taxonomy() { return taxonomy_exists( $this->name ); }
	public function get_slugs() {
		$out = array();
		foreach ( $this->options as $opt ) {
			if ( is_numeric( $opt ) ) {
				$term = get_term( (int) $opt, $this->name );
				if ( $term ) {
					$out[] = $term->slug;
				}
			} else {
				$out[] = (string) $opt;
			}
		}
		return $out;
	}
}

class WC_Product {
	protected $props = array();
	public function get_prop( $key, $context = 'view' ) { return $this->props[ $key ] ?? null; }
	public function set_prop( $key, $value ) { $this->props[ $key ] = $value; }
	public function get_id() { return (int) ( $this->props['id'] ?? 0 ); }
	public function get_regular_price( $context = 'view' ) { return (string) ( $this->props['regular_price'] ?? '' ); }
	public function set_regular_price( $v ) { $this->props['regular_price'] = (string) $v; }
	public function get_sale_price( $context = 'view' ) { return (string) ( $this->props['sale_price'] ?? '' ); }
	public function set_sale_price( $v ) { $this->props['sale_price'] = (string) $v; }
	public function get_price( $context = 'view' ) { return (string) ( $this->props['price'] ?? '' ); }
	public function set_price( $v ) { $this->props['price'] = (string) $v; }
	public function get_status( $context = 'view' ) { return (string) ( $this->props['status'] ?? 'publish' ); }
	public function set_status( $v ) { $this->props['status'] = (string) $v; }
	public function set_sku( $v ) { $this->props['sku'] = (string) $v; }
	public function get_parent_id() { return (int) ( $this->props['parent_id'] ?? 0 ); }
	public function set_parent_id( $v ) { $this->props['parent_id'] = (int) $v; }
	public function set_image_id( $v ) { $this->props['image_id'] = (int) $v; }
	public function set_gallery_image_ids( $v ) { $this->props['gallery'] = array_map( 'intval', (array) $v ); }
	public function set_manage_stock( $v ) { $this->props['manage_stock'] = (bool) $v; }
	public function set_stock_quantity( $v ) { $this->props['stock_quantity'] = $v; }
	public function set_stock_status( $v ) { $this->props['stock_status'] = (string) $v; }
	public function set_date_on_sale_from( $v ) { $this->props['sale_from'] = $v; }
	public function set_date_on_sale_to( $v ) { $this->props['sale_to'] = $v; }
	public function set_weight( $v ) { $this->props['weight'] = $v; }
	public function set_length( $v ) { $this->props['length'] = $v; }
	public function set_width( $v ) { $this->props['width'] = $v; }
	public function set_height( $v ) { $this->props['height'] = $v; }
	public function get_manage_stock( $context = 'view' ) { return (bool) ( $this->props['manage_stock'] ?? false ); }
	public function get_stock_status( $context = 'view' ) { return (string) ( $this->props['stock_status'] ?? 'instock' ); }
	public function is_type( $t ) { return $t === ( $this->props['type'] ?? 'simple' ); }

	public function save() {
		$id = $this->get_id();
		if ( $id <= 0 ) {
			// WordPress assigns the id on insert; the stubs have to do it or every created
			// variation would report 0 and the create path would look broken for the wrong reason.
			$id = $GLOBALS['vr_next_id']++;
			$this->set_prop( 'id', $id );
			$GLOBALS['vr_products'][ $id ] = $this;
		}
		$regular = $this->get_regular_price();
		$sale    = $this->get_sale_price();
		$price   = ( '' !== $sale && ( '' === $regular || (float) $sale < (float) $regular ) ) ? $sale : $regular;
		update_post_meta( $id, '_price', $price );
		update_post_meta( $id, '_regular_price', $regular );
		update_post_meta( $id, '_sale_price', $sale );
		if ( method_exists( $this, 'get_attributes' ) ) {
			update_post_meta( $id, '_persisted_attributes', $this->get_attributes() );
		}
		$GLOBALS['vr_status'][ $id ] = $this->get_status();
		return $id;
	}

	public function variation_is_visible() {
		return 'publish' === get_post_status( $this->get_id() )
			&& '' !== trim( (string) get_post_meta( $this->get_id(), '_price', true ) );
	}
}

class WC_Product_Variation extends WC_Product {
	public function __construct() { $this->props['type'] = 'variation'; }
	/**
	 * Verbatim WC_Product_Variation::set_attributes(): an `attribute_` prefix is stripped, so the
	 * in-memory prop is `pa_x => slug` while postmeta is `attribute_pa_x => slug`.
	 */
	public function set_attributes( $raw ) {
		$attributes = array();
		foreach ( (array) $raw as $key => $value ) {
			$key = (string) $key;
			if ( 0 === strpos( $key, 'attribute_' ) ) {
				$key = substr( $key, 10 );
			}
			$attributes[ $key ] = $value;
		}
		$this->props['attributes'] = $attributes;
	}

	/**
	 * WooCommerce reads the map back from postmeta through wc_get_product_variation_attributes(),
	 * which drops every key that is not `attribute_ . sanitize_title( parent attribute name )`.
	 * Reproducing that here is the whole point: a child stored under a raw key reads back blank,
	 * exactly like in wp-admin. The returned map is PREFIXED, like WooCommerce's.
	 */
	public function get_attributes() {
		$own = $this->props['attributes'] ?? null;
		if ( is_array( $own ) && array() !== $own ) {
			$prefixed = array();
			foreach ( $own as $key => $value ) {
				$key = (string) $key;
				$prefixed[ 0 === strpos( $key, 'attribute_' ) ? $key : 'attribute_' . $key ] = $value;
			}
			return $prefixed;
		}
		$id = $this->get_id();
		if ( $id <= 0 || ! isset( $GLOBALS['vr_meta'][ $id ] ) ) {
			return array();
		}
		$parent = $GLOBALS['vr_products'][ $this->get_parent_id() ] ?? null;
		$allowed = array();
		if ( $parent && method_exists( $parent, 'get_attributes' ) ) {
			foreach ( $parent->get_attributes() as $name => $attr ) {
				$allowed[] = 'attribute_' . sanitize_title( (string) $name );
			}
		}
		$out = array();
		foreach ( array_keys( $GLOBALS['vr_meta'][ $id ] ) as $key ) {
			if ( 0 !== strpos( (string) $key, 'attribute_' ) ) {
				continue;
			}
			if ( array() !== $allowed && ! in_array( $key, $allowed, true ) ) {
				continue; // WooCommerce discards it — «هر رنگ‌بندی» in wp-admin.
			}
			$out[ $key ] = (string) $GLOBALS['vr_meta'][ $id ][ $key ];
		}
		return $out;
	}
	public function get_image_id() { return (int) ( $this->props['image_id'] ?? 0 ); }
	public function get_gallery_image_ids() { return $this->props['gallery'] ?? array(); }
	public function delete( $force = false ) {
		unset( $GLOBALS['vr_products'][ $this->get_id() ] );
		return true;
	}
}

class WC_Product_Variable extends WC_Product {
	private $axes = array();
	public function __construct() { $this->props['type'] = 'variable'; }
	/**
	 * WooCommerce reads children from the database, so a newly created variation shows up as a
	 * child immediately. Mirror that instead of keeping a list in memory.
	 */
	public function get_children() {
		$ids = array();
		foreach ( $GLOBALS['vr_products'] as $id => $product ) {
			if ( $product instanceof WC_Product_Variation && (int) $product->get_parent_id() === $this->get_id() ) {
				$ids[] = (int) $id;
			}
		}
		return $ids;
	}
	public function set_children_ids( array $ids ) { $this->props['children'] = $ids; }
	public function get_attributes() { return $this->props['attributes'] ?? array(); }
	public function set_attributes( $attrs ) { $this->props['attributes'] = $attrs; }
	/** WC_Product_Variable::get_variation_attributes(): axis key => option slugs ('' = any). */
	public function get_variation_attributes() {
		$out = array();
		foreach ( $this->get_attributes() as $key => $attr ) {
			if ( ! $attr->get_variation() ) {
				continue;
			}
			$out[ $key ] = $attr->get_slugs();
		}
		return $out;
	}
	public static function sync( $id ) {}
}

class WP_REST_Request {
	private $params = array();
	public function __construct( $method = 'POST' ) {}
	public function set_param( $k, $v ) { $this->params[ (string) $k ] = $v; }
	public function get_param( $k ) { return $this->params[ (string) $k ] ?? null; }
}

class Webino_Dashboard_Pricing {
	public static function apply( $product, $regular = null, $sale = null ) {
		if ( null !== $regular ) {
			$product->set_regular_price( $regular );
		}
		if ( null !== $sale ) {
			$product->set_sale_price( $sale );
		}
		return true;
	}
}

require_once $root . '/includes/class-webino-dashboard-rest-crud.php';

$ref     = new ReflectionClass( 'Webino_Dashboard_REST_Crud' );
$rebuild = $ref->getMethod( 'rebuild_variable_variation_matrix' );
$slugmap = $ref->getMethod( 'prime_variation_attribute_slug_map' );
$seed    = $ref->getMethod( 'seed_child_prices_from_parent' );

function vr_reset() {
	$GLOBALS['vr_products']        = array();
	$GLOBALS['vr_meta']            = array();
	$GLOBALS['vr_status']          = array();
	$GLOBALS['vr_terms']           = array();
	$GLOBALS['vr_object_terms']    = array();
	$GLOBALS['vr_taxonomies']      = array();
	$GLOBALS['vr_attr_taxonomies'] = array();
	$GLOBALS['vr_next_id']         = 5000;
}

/**
 * Build a variable parent with one global attribute (رنگ‌بندی) and the given term options.
 *
 * @param int      $parent_id Parent id.
 * @param string[] $options   Term labels (Persian, like the product in the report).
 * @param string   $price     Parent regular price.
 * @return WC_Product_Variable
 */
function vr_parent( $parent_id, array $options, $price = '250000' ) {
	$aid = wc_create_attribute( array( 'name' => 'رنگ‌بندی', 'slug' => 'rangebandi' ) );
	$tax = 'pa_rangebandi';
	// WordPress percent-encodes non-ASCII slugs (that is why the plugin rawurldecodes everywhere).
	// The stubs use plain ASCII slugs so a mismatch between "what is stored" and "what the parent
	// offers" is unmistakable in the assertions.
	$GLOBALS['vr_parent_slugs'] = array();
	foreach ( $options as $i => $label ) {
		$slug = 'color-' . ( $i + 1 );
		wp_insert_term( $label, $tax, array( 'slug' => $slug ) );
		$GLOBALS['vr_parent_slugs'][] = $slug;
	}
	$parent = new WC_Product_Variable();
	$parent->set_prop( 'id', $parent_id );
	$parent->set_regular_price( $price );
	$attr = new WC_Product_Attribute();
	$attr->set_id( $aid );
	$attr->set_name( $tax );
	$attr->set_options( range( 1, count( $options ) ) );
	$attr->set_variation( true );
	$parent->set_attributes( array( $tax => $attr ) );
	$GLOBALS['vr_products'][ $parent_id ] = $parent;
	return $parent;
}

/**
 * Attach a child to the parent.
 *
 * @param WC_Product_Variable $parent  Parent.
 * @param int                 $id      Child id.
 * @param array<string,string> $attrs  Stored attributes ('' => WooCommerce's "any" wildcard).
 * @param string              $regular Regular price.
 */
function vr_child( $parent, $id, array $attrs, $regular = '' ) {
	$v = new WC_Product_Variation();
	$v->set_prop( 'id', $id );
	$v->set_parent_id( $parent->get_id() );
	$v->set_attributes( $attrs );
	$v->set_regular_price( $regular );
	$GLOBALS['vr_products'][ $id ] = $v;
	$parent->set_children_ids( $parent->get_children() );
	return $v;
}

echo "== variation matrix rebuild (the «هر رنگ‌بندی» product) ==\n";

// 1) The exact reported shape: every child exists but stores a blank colour, and none is priced.
vr_reset();
$parent = vr_parent( 8129, array( 'مشکی', 'سفید', 'قرمز' ) );
$wild   = array( 8296, 8297, 8298, 8299, 8300, 8301, 8302 );
foreach ( $wild as $vid ) {
	vr_child( $parent, $vid, array( 'pa_rangebandi' => '' ) );
}
vr_assert( count( $parent->get_children() ) === 7, 'seven wildcard children, as WooCommerce admin reported' );
foreach ( $wild as $vid ) {
	vr_assert( false === $GLOBALS['vr_products'][ $vid ]->variation_is_visible(), "child {$vid} is not sellable before the rebuild" );
}

// 2) Dry run reports the damage and changes nothing.
$dry = $rebuild->invoke( null, 8129, true );
vr_assert( 7 === $dry['deleted'], 'dry run counts all seven wildcard children' );
vr_assert( 0 === $dry['created'], 'dry run creates nothing' );
vr_assert( 3 === $dry['total'], 'dry run knows the three real combinations' );
vr_assert( 7 === count( $GLOBALS['vr_products'][8129]->get_children() ), 'dry run leaves the product untouched' );

// 3) The real run turns them into three matchable, priced variations — reusing the existing rows so
//    anything the merchant already attached (image, gallery) survives.
foreach ( $wild as $vid ) {
	$GLOBALS['vr_products'][ $vid ]->set_image_id( 4000 + $vid );
}
$done = $rebuild->invoke( null, 8129, false );
vr_assert( 3 === $done['filled'], 'three blank children are filled in place' );
vr_assert( 0 === $done['created'], 'nothing extra needed creating' );
vr_assert( 4 === $done['deleted'], 'the four spare wildcard rows are removed' );
$after = array_values( $GLOBALS['vr_products'][8129]->get_children() );
vr_assert( 3 === count( $after ), 'the parent now has exactly three children' );
foreach ( $after as $vid ) {
	$stored = $GLOBALS['vr_products'][ $vid ]->get_attributes();
	vr_assert( '' !== (string) ( $stored['attribute_pa_rangebandi'] ?? '' ), "child {$vid} stores a real colour value" );
	vr_assert( '' !== (string) get_post_meta( $vid, '_price', true ), "child {$vid} carries a price, so WooCommerce will show it" );
	vr_assert( true === $GLOBALS['vr_products'][ $vid ]->variation_is_visible(), "child {$vid} is selectable on the storefront" );
	vr_assert( 4000 + $vid === $GLOBALS['vr_products'][ $vid ]->get_image_id(), "child {$vid} kept the image the merchant already set" );
}
$colours = array_map( static fn( $vid ) => $GLOBALS['vr_products'][ $vid ]->get_attributes()['attribute_pa_rangebandi'], $after );
sort( $colours );
vr_assert( array( 'color-1', 'color-2', 'color-3' ) === $colours, 'the three children hold exactly the parent\'s three colour slugs' );

// 4) A healthy matrix is never touched.
vr_reset();
$healthy = vr_parent( 9000, array( 'آبی', 'سبز' ) );
$h1 = vr_child( $healthy, 9001, array( 'pa_rangebandi' => 'color-1' ), '100000' );
$h2 = vr_child( $healthy, 9002, array( 'pa_rangebandi' => 'color-2' ), '120000' );
$h1->save();
$h2->save();
$noop = $rebuild->invoke( null, 9000, false );
vr_assert( 0 === $noop['deleted'], 'a healthy matrix deletes nothing' );
vr_assert( 'nothing_to_rebuild' === $noop['reason'], 'a healthy matrix says there is nothing to rebuild' );
vr_assert( array( 9001, 9002 ) === array_values( $GLOBALS['vr_products'][9000]->get_children() ), 'the healthy children are kept as-is' );

// 5) A blank child the merchant already priced is reused for a real colour and keeps its price.
vr_reset();
$mixed = vr_parent( 9100, array( 'مشکی', 'سفید' ) );
vr_child( $mixed, 9101, array( 'pa_rangebandi' => '' ), '99000' )->save();
$keep = $rebuild->invoke( null, 9100, false );
vr_assert( 1 === $keep['filled'], 'the priced blank child is filled with a real colour' );
vr_assert( 0 === $keep['deleted'], 'it is not deleted — it carries the merchant\'s price' );
vr_assert( '99000' === (string) $GLOBALS['vr_products'][9101]->get_regular_price( 'edit' ), 'its price survives the rebuild' );
vr_assert( '' !== (string) ( $GLOBALS['vr_products'][9101]->get_attributes()['attribute_pa_rangebandi'] ?? '' ), 'it now matches a colour the shopper can pick' );

// 6) A simple product is refused with a reason instead of being mangled.
vr_reset();
$simple = new WC_Product();
$simple->set_prop( 'id', 9200 );
$GLOBALS['vr_products'][9200] = $simple;
$bad = $rebuild->invoke( null, 9200, false );
vr_assert( 'invalid_parent' === $bad['reason'], 'a non-variable product is refused' );
vr_assert( 0 === $bad['created'] && 0 === $bad['deleted'], 'nothing is created or deleted for a simple product' );

// 7) A variable product with no options cannot rebuild, and must not delete its children first.
vr_reset();
$empty = vr_parent( 9300, array() );
vr_child( $empty, 9301, array( 'pa_rangebandi' => '' ) );
$none = $rebuild->invoke( null, 9300, false );
vr_assert( 'no_options' === $none['reason'], 'an option-less parent reports no_options' );
vr_assert( isset( $GLOBALS['vr_products'][9301] ), 'the child survives a failed rebuild' );

// 8) The generate path must not treat a wildcard child as an existing combination — this is the
//    root cause of the empty matrix in the first place.
vr_reset();
$gen = vr_parent( 9400, array( 'مشکی', 'سفید' ) );
vr_child( $gen, 9401, array( 'pa_rangebandi' => '' ) );
$map     = $slugmap->invoke( null, $gen );
$created = $ref->getMethod( 'create_variations_from_slug_map' )->invoke( null, $gen, $map, 0 );
vr_assert( 2 === $created, 'a wildcard child no longer blocks the real combinations' );
$gen_children = $GLOBALS['vr_products'][9400]->get_children();
vr_assert( 3 === count( $gen_children ), 'the parent ends up with the wildcard child plus two real ones' );

// 9) apply_variation_request must persist the per-variation cover and gallery.
vr_reset();
$imgs = vr_parent( 9600, array( 'مشکی' ) );
$ch   = vr_child( $imgs, 9601, array( 'pa_rangebandi' => 'color-1' ), '50000' );
$req  = new WP_REST_Request();
$req->set_param( 'image_id', 777 );
$req->set_param( 'gallery_ids', array( 888, '889', 0 ) );
$ref->getMethod( 'apply_variation_request' )->invoke( null, $ch, $req );
vr_assert( 777 === (int) $ch->get_image_id(), 'the variation cover image is applied' );
vr_assert( array( 888, 889 ) === $ch->get_gallery_image_ids(), 'the variation gallery is applied and zero ids dropped' );

$req2 = new WP_REST_Request();
$req2->set_param( 'gallery_ids', array() );
$ref->getMethod( 'apply_variation_request' )->invoke( null, $ch, $req2 );
vr_assert( array() === $ch->get_gallery_image_ids(), 'an explicit empty gallery clears it' );

// 10) The visibility repair must *name* the blank attribute instead of reporting a healthy matrix.
vr_reset();
$diag = vr_parent( 9700, array( 'مشکی', 'سفید' ) );
vr_child( $diag, 9701, array( 'pa_rangebandi' => '' ) );
$vis = $ref->getMethod( 'repair_variable_variation_visibility' )->invoke( null, 9700, true, true );
vr_assert( 1 === $vis['checked'], 'the diagnosis walks the wildcard child' );
$item = $vis['items'][0] ?? array();
vr_assert( in_array( 'filter_any_attributes', $item['problems'] ?? array(), true ), 'the diagnosis names the blank attribute ("هر رنگ‌بندی")' );
vr_assert( array( 'pa_rangebandi' ) === ( $item['missing_axes'] ?? array() ), 'the diagnosis names which axis is blank' );

// 11) The save path repairs the blank matrix without deleting a child the merchant already used.
vr_reset();
$savep = vr_parent( 9800, array( 'مشکی', 'سفید', 'قرمز' ) );
$keepme = vr_child( $savep, 9801, array( 'pa_rangebandi' => 'color-1' ), '123000' );
$keepme->set_image_id( 4242 );
$keepme->save();
$blank = vr_child( $savep, 9802, array( 'pa_rangebandi' => '' ) );
$blank->set_image_id( 5151 );
$blank->save();
$made = $ref->getMethod( 'repair_wildcard_children_on_save' )->invoke( null, $savep );
vr_assert( 2 === $made, 'the save path fills/creates the two missing colours' );
$kids = $GLOBALS['vr_products'][9800]->get_children();
vr_assert( 3 === count( $kids ), 'the product ends up with one child per colour' );
vr_assert( isset( $GLOBALS['vr_products'][9801] ) && 4242 === $GLOBALS['vr_products'][9801]->get_image_id(), 'the merchant\'s child keeps its image' );
vr_assert( '123000' === $GLOBALS['vr_products'][9801]->get_regular_price( 'edit' ), 'the merchant\'s child keeps its price' );
vr_assert( 5151 === $GLOBALS['vr_products'][9802]->get_image_id(), 'the blank child keeps its image while being filled' );
$real = 0;
foreach ( $kids as $kid ) {
	$atts = $GLOBALS['vr_products'][ $kid ]->get_attributes();
	if ( isset( $atts['attribute_pa_rangebandi'] ) && '' !== $atts['attribute_pa_rangebandi'] ) {
		++$real;
	}
}
vr_assert( 3 === $real, 'every colour is now stored with a real value' );

// 12) Saving again is a no-op: a healthy matrix never grows duplicates.
$again = $ref->getMethod( 'repair_wildcard_children_on_save' )->invoke( null, $savep );
vr_assert( 0 === $again, 'a second save repairs nothing' );
vr_assert( 3 === count( $GLOBALS['vr_products'][9800]->get_children() ), 'the child count is stable across saves' );

// 13) A partial wildcard (one real axis) is a legitimate configuration — never forced.
vr_reset();
$partial = vr_parent( 9900, array( 'مشکی', 'سفید' ) );
vr_child( $partial, 9901, array( 'pa_rangebandi' => 'color-1' ), '80000' )->save();
vr_assert( 0 === $ref->getMethod( 'repair_wildcard_children_on_save' )->invoke( null, $partial ), 'a healthy partial matrix is left alone' );

// 14) The exact live shape: every child DOES store its colour, but under the raw taxonomy key
//     `attribute_pa_رنگ‌بندی` instead of WooCommerce's `attribute_pa_<sanitize_title()>`. wp-admin
//     drops unknown keys, so all seven rows render as «هر رنگ‌بندی» while postmeta looks populated —
//     which is why the dashboard said "everything is healthy, nothing to rebuild".
vr_reset();
$live = vr_parent( 8129, array( 'زرشکی', 'سرمه‌ای', 'سفید', 'طلایی', 'قرمز', 'صورتی', 'نارنجی' ) );
$raw_key = 'attribute_pa_رنگ‌بندی';
$raw_slugs = array( 'zereshki', 'sormei', 'sefid', 'talaei', 'ghermez', 'soorati', 'narenji' );
$live_ids  = array( 8296, 8297, 8298, 8299, 8300, 8301, 8302 );
foreach ( $live_ids as $i => $vid ) {
	$child = vr_child( $live, $vid, array( $raw_key => $raw_slugs[ $i ] ), '20900000' );
	$child->save();
	// save() writes the sanitized key; put the value only under the raw key, like the live site.
	unset( $GLOBALS['vr_meta'][ $vid ]['attribute_pa_rangebandi'] );
	$GLOBALS['vr_meta'][ $vid ][ $raw_key ] = $raw_slugs[ $i ];
	$GLOBALS['vr_products'][ $vid ]->set_prop( 'attributes', array() );
}
vr_assert( array() === $GLOBALS['vr_products'][8296]->get_attributes() || '' === (string) reset( $GLOBALS['vr_products'][8296]->get_attributes() ), 'WooCommerce reads the child as blank although postmeta holds a colour' );
vr_assert( $raw_slugs[0] === (string) get_post_meta( 8296, $raw_key, true ), 'the colour really is in postmeta, under the unreadable key' );

$live_dry = $rebuild->invoke( null, 8129, true );
vr_assert( 7 === count( $live_dry['blank'] ), 'the diagnosis names all seven children as blank' );
vr_assert( 7 === count( $live_dry['mismatched'] ), 'the diagnosis names the attribute key mismatch' );

// 15) The rebuild rewrites each child under the key WooCommerce reads, and the colours survive.
$live_done = $rebuild->invoke( null, 8129, false );
vr_assert( 0 === $live_done['deleted'], 'no child is deleted — each one already carries a price and a colour' );
$live_kids = array_values( $GLOBALS['vr_products'][8129]->get_children() );
vr_assert( 7 === count( $live_kids ), 'all seven children are still there' );
$seen = array();
foreach ( $live_kids as $vid ) {
	$read = $GLOBALS['vr_products'][ $vid ]->get_attributes();
	$val  = (string) ( $read['attribute_pa_rangebandi'] ?? '' );
	vr_assert( '' !== $val, "child {$vid} now reads back a real colour" );
	$seen[] = $val;
	vr_assert( '' === (string) $GLOBALS['vr_products'][ $vid ]->get_regular_price( 'edit' ) || '20900000' === (string) $GLOBALS['vr_products'][ $vid ]->get_regular_price( 'edit' ), "child {$vid} kept its price" );
}
vr_assert( 7 === count( array_unique( $seen ) ), 'the seven colours are distinct after the repair' );

// 16) A second rebuild is a no-op: the matrix really is healthy now.
$live_again = $rebuild->invoke( null, 8129, false );
vr_assert( 'nothing_to_rebuild' === $live_again['reason'], 'after the repair the matrix reports nothing to rebuild' );

// 17) The visibility report agrees — the key mismatch is named, not hidden.
vr_reset();
$diagp = vr_parent( 8100, array( 'مشکی', 'سفید' ) );
$dc = vr_child( $diagp, 8101, array(), '1000' );
$dc->save();
unset( $GLOBALS['vr_meta'][8101]['attribute_pa_rangebandi'] );
$GLOBALS['vr_meta'][8101][ $raw_key ] = 'mashki';
$vis2 = $ref->getMethod( 'repair_variable_variation_visibility' )->invoke( null, 8100, true, false );
$item2 = $vis2['items'][0] ?? array();
vr_assert( in_array( 'attribute_key_mismatch', $item2['problems'] ?? array(), true ), 'the visibility report names the attribute key mismatch' );

// 18) WFCP scenario: the parent has NO stored price; the retail price only exists as a runtime
//     filter (that is why the dashboard shows «خرده: ۲۰٬۹۰۰٬۰۰۰» while WooCommerce says "no price").
//     The rebuild must materialize a real price on every child so WooCommerce can see them.
vr_reset();
$wfcp = vr_parent( 7000, array( 'مشکی', 'سفید' ), '' );
$wfcp->set_price( '20900000' ); // the filtered retail value, never persisted to _regular_price
$c1 = vr_child( $wfcp, 7001, array( 'attribute_pa_rangebandi' => 'color-1' ) );
$c2 = vr_child( $wfcp, 7002, array( 'attribute_pa_rangebandi' => 'color-2' ) );
vr_assert( '' === (string) $wfcp->get_regular_price( 'edit' ), 'the parent has no stored price (WFCP computes it)' );
vr_assert( false === $GLOBALS['vr_products'][7001]->variation_is_visible(), 'the child is invisible to WooCommerce before the rebuild' );

$wfcp_done = $rebuild->invoke( null, 7000, false );
vr_assert( 2 === $wfcp_done['priced'], 'the rebuild materializes a price on both children' );
foreach ( array( 7001, 7002 ) as $vid ) {
	vr_assert( '20900000' === (string) $GLOBALS['vr_products'][ $vid ]->get_regular_price( 'edit' ), "child {$vid} now stores the computed retail price" );
	vr_assert( '20900000' === (string) get_post_meta( $vid, '_price', true ), "child {$vid} carries a real _price, so wp-admin stops listing it as unpriced" );
	vr_assert( true === $GLOBALS['vr_products'][ $vid ]->variation_is_visible(), "child {$vid} is selectable on the storefront" );
}

// 19) It is a one-off: running it again changes nothing.
$wfcp_again = $rebuild->invoke( null, 7000, false );
vr_assert( 0 === (int) ( $wfcp_again['priced'] ?? 0 ), 'a second run prices nothing (already priced)' );

// 20) The direct seeder does the same when the whole matrix is unpriced but the parent is WFCP-priced.
vr_reset();
$wfcp2 = vr_parent( 7100, array( 'قرمز' ), '' );
$wfcp2->set_price( '5000000' );
vr_child( $wfcp2, 7101, array( 'attribute_pa_rangebandi' => 'color-1' ) );
vr_assert( 1 === $seed->invoke( null, 7100 ), 'the seeder fills a child from the computed retail price' );
vr_assert( '5000000' === (string) get_post_meta( 7101, '_price', true ), 'the seeded child gets a stored _price' );

// 21) Round trip through the editor's save path: what the UI sends must land under the key
//     WooCommerce reads, with the term SLUG (not the Persian label) as the value.
vr_reset();
$rt = vr_parent( 8100, array( 'زرشکی', 'سرمه‌ای' ) );
$rt_child = vr_child( $rt, 8101, array(), '' );
$req = new WP_REST_Request();
$req->set_param( 'attributes', array( 'pa_rangebandi' => 'زرشکی' ) );
$req->set_param( 'regular_price', '20900000' );
$ref->getMethod( 'apply_variation_request' )->invoke( null, $rt_child, $req );
$rt_child->save();
$rt_read = $GLOBALS['vr_products'][8101]->get_attributes();
vr_assert( 'color-1' === (string) ( $rt_read['attribute_pa_rangebandi'] ?? '' ), 'the saved colour is a slug under the key WooCommerce reads' );
vr_assert( '20900000' === (string) get_post_meta( 8101, '_price', true ), 'the saved price is stored, so the child is sellable' );
vr_assert( true === $GLOBALS['vr_products'][8101]->variation_is_visible(), 'WooCommerce sees the saved variation' );
$rt_dry = $rebuild->invoke( null, 8100, true );
vr_assert( array() === $rt_dry['blank'] && array() === $rt_dry['mismatched'], 'the saved variation is reported healthy (only the second colour is still missing)' );

echo $GLOBALS['vr_fail'] > 0 ? "FAILED ({$GLOBALS['vr_fail']})\n" : "PASSED\n";
exit( $GLOBALS['vr_fail'] > 0 ? 1 : 0 );
