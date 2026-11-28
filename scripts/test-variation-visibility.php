<?php
/**
 * Regression tests: a variation the storefront cannot sell must be diagnosable and repairable.
 *
 * Bug being guarded: on a variable product every colour rendered «ناموجود» and none was
 * selectable, while the dashboard editor showed the same variations fine. WooCommerce greys a
 * choice out when the variation JSON says `variation_is_active === false`, and that flag is only
 * true when the child is **published** *and* `get_price() !== ''`:
 *
 *     variation_is_visible() = PUBLISH === get_post_status( $id ) && '' !== get_price()
 *
 * The editor is blind to this because it reads the WP post status and the raw price props
 * directly. Two of this plugin's own write paths produce the broken state:
 *
 *   - `create_variations_from_slug_map()` (and WC's `create_all_product_variations()`) insert
 *     children with no price at all — a freshly generated matrix is entirely invisible until the
 *     merchant prices every single row by hand;
 *   - variations that inherit their price from the parent are never filled in either.
 *
 * Run: php scripts/test-variation-visibility.php
 *
 * @package WebinoDashboard
 */

declare(strict_types=1);

$root = dirname( __DIR__ );
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', $root . '/' );
}

$GLOBALS['vv_fail'] = 0;

function vv_assert( $cond, $label ) {
	if ( $cond ) {
		echo "  ok: {$label}\n";
		return;
	}
	++$GLOBALS['vv_fail'];
	echo "  FAIL: {$label}\n";
}

// ---- Minimal WordPress / WooCommerce stubs ---------------------------------

function __( $v, $d = null ) { return $v; }
function apply_filters( $hook, $value, ...$args ) { return $value; }
function sanitize_key( $v ) { return strtolower( preg_replace( '/[^a-z0-9_\-]/i', '', (string) $v ) ); }
function sanitize_text_field( $v ) { return trim( (string) $v ); }
function sanitize_title( $v ) { return strtolower( trim( (string) $v ) ); }
function wc_delete_product_transients( $id ) {}
function wc_get_product( $id ) { return $GLOBALS['vv_products'][ (int) $id ] ?? false; }
function wc_format_decimal( $v, $dp = false ) {
	$v = (string) $v;
	if ( '' === trim( $v ) || ! is_numeric( $v ) ) {
		return '';
	}
	return false === $dp ? (string) ( 0 + $v ) : number_format( (float) $v, (int) $dp, '.', '' );
}

/** Post status / meta backends: the real source of `variation_is_visible()`. */
function get_post_status( $id ) { return $GLOBALS['vv_status'][ (int) $id ] ?? 'publish'; }
function get_post_meta( $id, $key = '', $single = false ) {
	return $GLOBALS['vv_meta'][ (int) $id ][ (string) $key ] ?? '';
}
function update_post_meta( $id, $key, $value ) {
	$GLOBALS['vv_meta'][ (int) $id ][ (string) $key ] = $value;
	return true;
}

class WP_Error {
	public $code;
	public function __construct( $code = '', $message = '', $data = null ) { $this->code = $code; }
	public function get_error_code() { return $this->code; }
}
function is_wp_error( $e ) { return $e instanceof WP_Error; }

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
	public function get_parent_id() { return (int) ( $this->props['parent_id'] ?? 0 ); }
	public function set_parent_id( $v ) { $this->props['parent_id'] = (int) $v; }
	public function is_type( $t ) { return $t === ( $this->props['type'] ?? 'simple' ); }

	/**
	 * Mirrors WC_Product::save(): recompute `_price` from the props, like WC's data store does.
	 */
	public function save() {
		$id = $this->get_id();
		if ( $id <= 0 ) {
			return 0;
		}
		update_post_meta( $id, '_price', $this->compute_price() );
		update_post_meta( $id, '_regular_price', $this->get_regular_price() );
		update_post_meta( $id, '_sale_price', $this->get_sale_price() );
		$GLOBALS['vv_status'][ $id ] = $this->get_status();
		$GLOBALS['vv_saves'][ $id ]  = ( $GLOBALS['vv_saves'][ $id ] ?? 0 ) + 1;
		return $id;
	}

	private function compute_price() {
		$regular = $this->get_regular_price();
		$sale    = $this->get_sale_price();
		if ( '' !== $sale && ( '' === $regular || (float) $sale < (float) $regular ) ) {
			return $sale;
		}
		return $regular;
	}

	/** Exactly WooCommerce's rule, driven by the stubbed post status + `_price` meta. */
	public function variation_is_visible() {
		return 'publish' === get_post_status( $this->get_id() ) && '' !== $this->effective_price();
	}

	public function variation_is_active() {
		return true; // WC's default filter value.
	}

	private function effective_price() {
		$meta = (string) get_post_meta( $this->get_id(), '_price', true );
		return '' !== trim( $meta ) ? $meta : $this->get_price();
	}

	public function get_stock_status( $context = 'view' ) { return (string) ( $this->props['stock_status'] ?? 'instock' ); }
	public function set_stock_status( $s = 'instock' ) { $this->props['stock_status'] = (string) $s; }
	public function get_manage_stock( $context = 'view' ) { return (bool) ( $this->props['manage_stock'] ?? false ); }
	public function get_stock_quantity( $context = 'view' ) { return $this->props['stock_quantity'] ?? null; }
	public function is_in_stock() { return 'outofstock' !== $this->get_stock_status(); }
}

class WC_Product_Variation extends WC_Product {
	public function __construct() { $this->props['type'] = 'variation'; }
	public function get_attributes() { return $this->props['attributes'] ?? array(); }
	public function set_attributes( $a ) { $this->props['attributes'] = $a; }
}

class WC_Product_Variable extends WC_Product {
	public function __construct() { $this->props['type'] = 'variable'; }
	public function get_children() { return $this->props['children'] ?? array(); }
	public function set_children_ids( array $ids ) { $this->props['children'] = $ids; }
	/** WC_Product_Variable::sync() — no-op here; the stubs already write `_price` on save(). */
	public static function sync( $id ) {}
}

class WP_REST_Request {
	private $params = array();
	public function __construct( $method = 'POST' ) {}
	public function set_param( $k, $v ) { $this->params[ (string) $k ] = $v; }
	public function get_param( $k ) { return $this->params[ (string) $k ] ?? null; }
}

class Webino_Dashboard_Pricing {
	public static function apply( $product, $regular = null, $sale = null ) { return true; }
}

require_once $root . '/includes/class-webino-dashboard-rest-crud.php';

echo "== variation visibility / storefront selectability ==\n";

$ref    = new ReflectionClass( 'Webino_Dashboard_REST_Crud' );
$repair = $ref->getMethod( 'repair_variable_variation_visibility' );
$seed   = $ref->getMethod( 'seed_child_prices_from_parent' );

/**
 * Build a parent + children in the exact broken shape the generate path produces.
 *
 * @param array<int,array<string,mixed>> $children Child specs.
 */
function vv_parent( $parent_id, $parent_regular, array $children ) {
	$parent = new WC_Product_Variable();
	$parent->set_prop( 'id', $parent_id );
	$parent->set_regular_price( $parent_regular );
	$GLOBALS['vv_products'][ $parent_id ] = $parent;

	$ids = array();
	foreach ( $children as $spec ) {
		$v = new WC_Product_Variation();
		$v->set_prop( 'id', $spec['id'] );
		$v->set_parent_id( $parent_id );
		$v->set_regular_price( $spec['regular'] ?? '' );
		$v->set_sale_price( $spec['sale'] ?? '' );
		$GLOBALS['vv_status'][ $spec['id'] ] = $spec['status'] ?? 'publish';
		$GLOBALS['vv_meta'][ $spec['id'] ]['_price'] = $spec['price_meta'] ?? '';
		$GLOBALS['vv_products'][ $spec['id'] ] = $v;
		$ids[] = $spec['id'];
	}
	$parent->set_children_ids( $ids );
	return $parent;
}

function vv_reset() {
	$GLOBALS['vv_products'] = array();
	$GLOBALS['vv_meta']     = array();
	$GLOBALS['vv_status']   = array();
	$GLOBALS['vv_saves']    = array();
}

// 1) The reported symptom: every child was created by "generate" with no price → not visible.
vv_reset();
vv_parent( 500, '250000', array(
	array( 'id' => 501 ), // no price at all, exactly what create_variations_from_slug_map() leaves
	array( 'id' => 502 ),
	array( 'id' => 503 ),
) );
$GLOBALS['vv_products'][501]->save(); // publish meta exists, price is ''
vv_assert( false === $GLOBALS['vv_products'][501]->variation_is_visible(), 'a priced-less child is invisible to WooCommerce (matches the bug report)' );

// 2) The diagnosis must name the problem instead of silently passing.
$dry = $repair->invoke( null, 500, true, false );
vv_assert( 3 === $dry['checked'], 'diagnosis walks every child' );
vv_assert( 3 === $dry['blocking'], 'diagnosis reports the children nobody can buy' );
vv_assert( false === $dry['items'][0]['visible'], 'diagnosis reports WooCommerce\'s own visibility flag' );
vv_assert( in_array( 'empty_price', $dry['items'][0]['problems'], true ), 'diagnosis names the empty price' );

// 3) Applying without the parent fill cannot invent a price, so it must stay blocked and honest.
$applied = $repair->invoke( null, 500, false, false );
vv_assert( 3 === $applied['blocking'], 'applying without a parent fill still reports the blocked children' );

// 4) The opt-in fill gives every child the parent's price and makes them sellable again.
$filled = $repair->invoke( null, 500, false, true );
vv_assert( 3 === $filled['fixed'], 'opt-in fill repairs all three children' );
vv_assert( 0 === $filled['blocking'], 'nothing stays blocked after the fill' );
foreach ( array( 501, 502, 503 ) as $vid ) {
	vv_assert( '250000' === (string) get_post_meta( $vid, '_price', true ), "child {$vid} now carries _price" );
	vv_assert( true === $GLOBALS['vv_products'][ $vid ]->variation_is_visible(), "child {$vid} is visible to WooCommerce" );
}

// 5) An unpublished child is the other way to be unselectable; it must be published.
vv_reset();
vv_parent( 600, '100000', array(
	array( 'id' => 601, 'regular' => '90000', 'price_meta' => '90000', 'status' => 'draft' ),
) );
vv_assert( false === $GLOBALS['vv_products'][601]->variation_is_visible(), 'a draft child is invisible even with a price' );
$pub = $repair->invoke( null, 600, false, false );
vv_assert( 1 === $pub['fixed'], 'a draft child is repaired' );
vv_assert( 'publish' === get_post_status( 601 ), 'the child is published' );
vv_assert( true === $GLOBALS['vv_products'][601]->variation_is_visible(), 'the repaired child is selectable' );

// 6) A healthy matrix must be left completely alone.
vv_reset();
vv_parent( 700, '100000', array(
	array( 'id' => 701, 'regular' => '100000', 'price_meta' => '100000' ),
	array( 'id' => 702, 'regular' => '200000', 'price_meta' => '200000' ),
) );
$clean = $repair->invoke( null, 700, false, true );
vv_assert( 2 === $clean['checked'], 'healthy children are checked' );
vv_assert( 0 === $clean['fixed'], 'healthy children are not rewritten' );
vv_assert( array() === $clean['items'], 'a healthy matrix reports no issues' );
vv_assert( ! isset( $GLOBALS['vv_saves'][701] ), 'a healthy child is never re-saved' );

// 7) Sale price must survive the repair: `_price` follows the sale, not the regular price.
vv_reset();
vv_parent( 800, '300000', array(
	array( 'id' => 801, 'regular' => '300000', 'sale' => '240000', 'price_meta' => '' ),
) );
$sale = $repair->invoke( null, 800, false, false );
vv_assert( 1 === $sale['fixed'], 'a child with a stale price meta is repaired' );
vv_assert( '240000' === (string) get_post_meta( 801, '_price', true ), '_price mirrors the active sale price' );
vv_assert( true === $GLOBALS['vv_products'][801]->variation_is_visible(), 'the sale-priced child is selectable' );

// 8) A non-variable product is refused, not silently "repaired".
vv_reset();
$simple = new WC_Product();
$simple->set_prop( 'id', 900 );
$GLOBALS['vv_products'][900] = $simple;
$noop = $repair->invoke( null, 900, false, true );
vv_assert( 0 === $noop['checked'], 'a simple product has no variations to check' );

// 9) Generation-time prevention: price-less children inherit the parent's price, so a freshly
//    generated matrix is sellable immediately instead of looking entirely ناموجود.
vv_reset();
vv_parent( 1000, '150000', array(
	array( 'id' => 1001 ),
	array( 'id' => 1002 ),
) );
$GLOBALS['vv_products'][1002]->set_regular_price( '175000' ); // merchant already priced this one
$seeded = $seed->invoke( null, 1000 );
vv_assert( 1 === $seeded, 'only the price-less child is seeded' );
vv_assert( '150000' === (string) $GLOBALS['vv_products'][1001]->get_regular_price( 'edit' ), 'the empty child inherits the parent price' );
vv_assert( '175000' === (string) $GLOBALS['vv_products'][1002]->get_regular_price( 'edit' ), 'an already-priced child is never overwritten' );
vv_assert( '150000' === (string) get_post_meta( 1001, '_price', true ), 'the seeded child persists a real _price' );
vv_assert( true === $GLOBALS['vv_products'][1001]->variation_is_visible(), 'the seeded child is selectable straight away' );

// 10) A parent with sale price seeds the sale so the storefront shows the discounted price.
vv_reset();
$p2 = vv_parent( 1100, '150000', array( array( 'id' => 1101 ) ) );
$p2->set_sale_price( '120000' );
$seed->invoke( null, 1100 );
vv_assert( '120000' === (string) get_post_meta( 1101, '_price', true ), 'the inherited sale becomes the child price' );

// 11) A parent with no price at all seeds nothing (nothing to inherit).
vv_reset();
vv_parent( 1200, '', array( array( 'id' => 1201 ) ) );
vv_assert( 0 === $seed->invoke( null, 1200 ), 'an unpriced parent seeds nothing' );

echo $GLOBALS['vv_fail'] > 0 ? "FAILED ({$GLOBALS['vv_fail']})\n" : "PASSED\n";
exit( $GLOBALS['vv_fail'] > 0 ? 1 : 0 );
