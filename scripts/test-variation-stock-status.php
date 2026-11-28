<?php
/**
 * Regression tests: a variation with stock must never stay flagged «ناموجود».
 *
 * Bug being guarded: the editor autosaves the quantity field and the «ردیابی موجودی» toggle as
 * separate requests. When a quantity arrived while the status/manage_stock flags were absent, the
 * save path derived nothing — so a variation left with `_stock_status=outofstock` from an earlier
 * zero-quantity save kept that flag forever. WooCommerce keys `is_in_stock()` off `_stock_status`
 * alone, so every colour of a variable product showed ناموجود on the storefront even after the
 * merchant refilled stock.
 *
 * Run: php scripts/test-variation-stock-status.php
 *
 * @package WebinoDashboard
 */

declare(strict_types=1);

$root = dirname( __DIR__ );
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', $root . '/' );
}

$GLOBALS['vs_fail'] = 0;

function vs_assert( $cond, $label ) {
	if ( $cond ) {
		echo "  ok: {$label}\n";
		return;
	}
	++$GLOBALS['vs_fail'];
	echo "  FAIL: {$label}\n";
}

// ---- Minimal WordPress / WooCommerce stubs ---------------------------------

function __( $v, $d = null ) { return $v; }
function apply_filters( $hook, $value, ...$args ) { return $value; }
function sanitize_key( $v ) { return strtolower( preg_replace( '/[^a-z0-9_\-]/i', '', (string) $v ) ); }
function sanitize_text_field( $v ) { return trim( (string) $v ); }
function sanitize_title( $v ) { return strtolower( trim( (string) $v ) ); }
function get_post_meta( $id, $key = '', $single = false ) { return ''; }
function update_post_meta( $id, $key, $value ) { return true; }
function wc_delete_product_transients( $id ) {}
function wc_get_product( $id ) { return $GLOBALS['vs_products'][ (int) $id ] ?? false; }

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
	public function get_manage_stock( $context = 'view' ) { return (bool) ( $this->props['manage_stock'] ?? false ); }
	public function set_manage_stock( $v ) { $this->props['manage_stock'] = (bool) $v; }
	public function get_stock_quantity( $context = 'view' ) { return $this->props['stock_quantity'] ?? null; }
	public function set_stock_quantity( $q ) { $this->props['stock_quantity'] = ( '' !== $q && null !== $q ) ? (float) $q : null; }
	public function get_stock_status( $context = 'view' ) { return (string) ( $this->props['stock_status'] ?? 'instock' ); }
	public function set_stock_status( $s = 'instock' ) {
		$this->props['stock_status'] = in_array( $s, array( 'instock', 'outofstock', 'onbackorder' ), true ) ? $s : 'instock';
	}
	public function get_backorders( $context = 'view' ) { return (string) ( $this->props['backorders'] ?? 'no' ); }
	public function set_backorders( $v ) { $this->props['backorders'] = (string) $v; }
	public function save() {
		$id = $this->get_id();
		$GLOBALS['vs_saves'][ $id ] = ( $GLOBALS['vs_saves'][ $id ] ?? 0 ) + 1;
		return $id;
	}
	public function get_id() { return (int) ( $this->props['id'] ?? 0 ); }
	public function set_sku( $v ) { $this->props['sku'] = (string) $v; }
	public function get_sku( $v = '' ) { return (string) ( $this->props['sku'] ?? '' ); }
	public function is_in_stock() { return 'outofstock' !== $this->get_stock_status(); }
}

class WC_Product_Variation extends WC_Product {
	public function is_type( $t ) { return 'variation' === $t; }
	public function set_parent_id( $v ) { $this->props['parent_id'] = (int) $v; }
	public function get_parent_id() { return (int) ( $this->props['parent_id'] ?? 0 ); }
}

class WC_Product_Variable extends WC_Product {
	public function is_type( $t ) { return 'variable' === $t; }
	public function get_children() { return $this->props['children'] ?? array(); }
	public function set_children_ids( array $ids ) { $this->props['children'] = $ids; }
}

class WP_REST_Request {
	private $params = array();
	public function __construct( $method = 'POST' ) {}
	public function set_param( $k, $v ) { $this->params[ (string) $k ] = $v; }
	public function get_param( $k ) { return $this->params[ (string) $k ] ?? null; }
}

/**
 * Price writes are irrelevant to stock derivation — record the call and move on.
 */
class Webino_Dashboard_Pricing {
	public static $applied = 0;
	public static function apply( $product, $regular = null, $sale = null ) {
		++self::$applied;
		if ( null !== $regular ) { $product->set_regular_price( $regular ); }
		if ( null !== $sale ) { $product->set_sale_price( $sale ); }
		return true;
	}
}

require_once $root . '/includes/class-webino-dashboard-rest-crud.php';

echo "== variation stock status ==\n";

$ref    = new ReflectionClass( 'Webino_Dashboard_REST_Crud' );
$align  = $ref->getMethod( 'align_variation_stock_status_with_qty' );
$apply  = $ref->getMethod( 'apply_variation_request' );
$repair = $ref->getMethod( 'repair_variable_children_stock_status' );

$GLOBALS['vs_products'] = array();
$GLOBALS['vs_saves']    = array();

/**
 * Build a variation with an explicit starting state.
 */
function vs_variation( $id, $qty, $status, $manage = false, $backorders = 'no' ) {
	$v = new WC_Product_Variation();
	$v->set_prop( 'id', $id );
	$v->set_manage_stock( $manage );
	$v->set_stock_quantity( $qty );
	$v->set_stock_status( $status );
	$v->set_backorders( $backorders );
	$GLOBALS['vs_products'][ $id ] = $v;
	return $v;
}

// 1) The core regression: quantity arrives without status/manage_stock (the editor autosave shape).
//    A stale outofstock flag must be cleared once the variation really holds stock.
$v = vs_variation( 101, 0, 'outofstock' );
$req = new WP_REST_Request( 'PATCH' );
$req->set_param( 'stock_quantity', 12 );
$apply->invoke( null, $v, $req );
vs_assert( 'instock' === $v->get_stock_status(), 'qty > 0 without status clears a stale outofstock flag' );
vs_assert( true === $v->is_in_stock(), 'WooCommerce is_in_stock() follows the derived status' );

// 2) The reverse direction must also work: dropping the last unit flags the variation out of stock.
$v = vs_variation( 102, 5, 'instock' );
$req = new WP_REST_Request( 'PATCH' );
$req->set_param( 'stock_quantity', 0 );
$apply->invoke( null, $v, $req );
vs_assert( 'outofstock' === $v->get_stock_status(), 'qty 0 without status flags the variation out of stock' );

// 3) Backorders allowed → zero quantity is sellable as onbackorder, never plain ناموجود.
$v = vs_variation( 103, 0, 'instock', false, 'yes' );
$align->invoke( null, $v );
vs_assert( 'onbackorder' === $v->get_stock_status(), 'zero qty with backorders becomes onbackorder' );
vs_assert( true === $v->is_in_stock(), 'a backordered variation stays purchasable' );

$v = vs_variation( 104, 0, 'instock', false, 'notify' );
$align->invoke( null, $v );
vs_assert( 'onbackorder' === $v->get_stock_status(), 'notify-backorders also becomes onbackorder' );

// 4) An uncounted variation (quantity unknown) keeps the merchant's status — never silently forced.
$v = vs_variation( 105, null, 'outofstock' );
$align->invoke( null, $v );
vs_assert( 'outofstock' === $v->get_stock_status(), 'unknown quantity leaves the stored status untouched' );

// 5) The manage_stock branch must no longer force outofstock when no quantity was ever counted.
//    (Previously a null quantity fell into the `> 0 ? instock : outofstock` else-branch.)
$v = vs_variation( 106, null, 'instock', true );
$req = new WP_REST_Request( 'PATCH' );
$req->set_param( 'manage_stock', true );
$apply->invoke( null, $v, $req );
vs_assert( 'instock' === $v->get_stock_status(), 'enabling stock tracking with no qty does not force ناموجود' );

// 6) An explicit status still wins over any derivation.
$v = vs_variation( 107, 40, 'outofstock' );
$req = new WP_REST_Request( 'PATCH' );
$req->set_param( 'stock_status', 'outofstock' );
$req->set_param( 'stock_quantity', 40 );
$apply->invoke( null, $v, $req );
vs_assert( 'outofstock' === $v->get_stock_status(), 'an explicit status is respected even with stock on hand' );

// 7) Turning tracking off without an explicit status treats the variation as available.
$v = vs_variation( 108, 0, 'outofstock', true );
$req = new WP_REST_Request( 'PATCH' );
$req->set_param( 'manage_stock', false );
$apply->invoke( null, $v, $req );
vs_assert( 'instock' === $v->get_stock_status(), 'disabling stock tracking makes the variation available' );

// 7b) An unrelated save (sku/weight) must not override a status the merchant set on purpose.
$v = vs_variation( 109, 5, 'outofstock' );
$req = new WP_REST_Request( 'PATCH' );
$req->set_param( 'sku', 'COLOR-RED' );
$apply->invoke( null, $v, $req );
vs_assert( 'outofstock' === $v->get_stock_status(), 'a sku-only save leaves an intentional status alone' );

// 8) Existing broken data must be repairable: the bulk repair walks children and fixes stale flags.
$parent = new WC_Product_Variable();
$parent->set_prop( 'id', 200 );
$stale_out  = vs_variation( 201, 7, 'outofstock', true );
$stale_in   = vs_variation( 202, 0, 'instock', true );
$untracked  = vs_variation( 203, 3, 'outofstock', false );
$unknown    = vs_variation( 204, null, 'outofstock', true );
$parent->set_children_ids( array( 201, 202, 203, 204 ) );
$GLOBALS['vs_products'][200] = $parent;

$repair->invoke( null, 200 );
vs_assert( 'instock' === $stale_out->get_stock_status(), 'repair restores a tracked variation that holds stock' );
vs_assert( 'outofstock' === $stale_in->get_stock_status(), 'repair drains a tracked variation sitting at zero' );
vs_assert( 'outofstock' === $untracked->get_stock_status(), 'repair leaves variations that do not track stock alone' );
vs_assert( 'outofstock' === $unknown->get_stock_status(), 'repair leaves uncounted variations alone' );

if ( $GLOBALS['vs_fail'] > 0 ) {
	exit( 1 );
}
echo "OK: variation stock status\n";
