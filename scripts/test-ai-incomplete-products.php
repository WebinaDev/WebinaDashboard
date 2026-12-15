<?php
define( 'ABSPATH', __DIR__ );
class WP_Error { public $code; public function __construct( $code, $message = '', $data = array() ) { $this->code = $code; } }
class Webino_Dashboard_AI_Content_Settings {
	public static function field_enabled( $entity, $field ) { return in_array( $field, $GLOBALS['criteria'], true ); }
}
class WP_Query {
	public $posts;
	public function __construct( $args ) {
		$ids = range( 1, 2505 );
		if ( ! empty( $args['tax_query'] ) ) { $ids = array_values( array_filter( $ids, static function ( $id ) { return $id >= 2100; } ) ); }
		$this->posts = array_slice( $ids, $args['offset'], $args['posts_per_page'] );
	}
}
class Fake_Product {
	private $id;
	public function __construct( $id ) { $this->id = $id; }
	public function get_description( $context = '' ) { return $this->id >= 2100 ? '' : str_repeat( 'a', 130 ); }
	public function get_short_description( $context = '' ) { return str_repeat( 'b', 30 ); }
	public function get_attributes() { return array( 'color' ); }
	public function get_stock_status() { return 2101 === $this->id ? 'outofstock' : 'instock'; }
	public function get_tag_ids() { return array( 1 ); }
	public function get_category_ids() { return array( 2 ); }
	public function get_name() { return 'Product ' . $this->id; }
	public function get_status() { return 'publish'; }
}
function wc_get_products( $args ) { return array(); }
function wc_get_product( $id ) { return new Fake_Product( $id ); }
function current_user_can( $cap, $id ) { return 2102 !== $id; }
function taxonomy_exists( $name ) { return true; }
function term_exists( $id, $taxonomy ) { return 7 === $id; }
function has_term( $term, $taxonomy, $id ) { return true; }
function get_post_meta( $id, $key, $single ) { return '_yoast_wpseo_focuskw' === $key ? 'keyword' : ''; }
function sanitize_text_field( $value ) { return $value; }
function wp_strip_all_tags( $value ) { return strip_tags( $value ); }
function __( $text, $domain = '' ) { return $text; }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-content.php';
function check_incomplete( $condition, $message ) { if ( ! $condition ) { fwrite( STDERR, "FAIL: $message\n" ); exit( 1 ); } }
$GLOBALS['criteria'] = array( 'description' );
$first = Webino_Dashboard_AI_Content::incomplete_products( 3 );
check_incomplete( ! $first['items'] && $first['has_more'] && 2000 === $first['next_cursor'], 'continues past the scan limit without claiming completion' );
$next = Webino_Dashboard_AI_Content::incomplete_products( 3, array( 'cursor' => $first['next_cursor'] ) );
check_incomplete( array_column( $next['items'], 'id' ) === array( 2100, 2101, 2103 ), 'finds old products and excludes unauthorized product' );
$stock = Webino_Dashboard_AI_Content::incomplete_products( 1, array( 'category' => 7, 'stock' => 'outofstock' ) );
check_incomplete( 2101 === $stock['items'][0]['id'], 'applies category and stock filters' );
$invalid = Webino_Dashboard_AI_Content::incomplete_products( 3, array( 'brand' => 999 ) );
check_incomplete( $invalid instanceof WP_Error, 'rejects unknown taxonomy filter' );
$GLOBALS['criteria'] = array( 'seo' );
$yoast = Webino_Dashboard_AI_Content::incomplete_products( 1 );
check_incomplete( ! $yoast['items'], 'accepts Yoast focus keyword' );
$GLOBALS['criteria'] = array();
$disabled = Webino_Dashboard_AI_Content::incomplete_products();
check_incomplete( ! $disabled['criteria'] && 0 === $disabled['scanned'], 'reports disabled criteria' );
echo "Incomplete product scan, filters, permissions and Yoast passed\n";
