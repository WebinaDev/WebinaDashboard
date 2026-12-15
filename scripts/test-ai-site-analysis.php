<?php
define( 'ABSPATH', __DIR__ );
class WP_Error { public $code; public function __construct( $code, $message = '', $data = array() ) { $this->code = $code; } }
class WP_REST_Response { public $data; public function __construct( $data ) { $this->data = $data; } }
class Webino_Dashboard_Rest_Base { public static function can( $cap ) { return $GLOBALS['allowed']; } }
class Webino_Dashboard_AI_Content { public static function is_enabled() { return true; } }
class Webino_Dashboard_AI_Content_Settings { public static function has_any_provider_key() { return true; } }
class Webino_Dashboard_AI_Prompts { public static function system_rules() { return ''; } }
class Webino_Dashboard_AI_Providers {
	public static function complete( $system, $user, $schema ) {
		$GLOBALS['prompt'] = $user;
		return array( 'ok' => true, 'data' => array( 'findings' => array(), 'limitations' => array() ) );
	}
}
function __( $value, $domain = '' ) { return $value; }
function is_wp_error( $value ) { return $value instanceof WP_Error; }
function post_type_exists( $type ) { return 'product' !== $type; }
function wp_count_posts( $type ) { return (object) array( 'publish' => 100 ); }
function get_posts( $args ) { return array( 1, 2 ); }
function get_post_meta( $id, $key, $single ) { return 100 === $id && '_wp_attachment_image_alt' === $key ? ( $GLOBALS['image_alt'] ?? '' ) : ( 1 === $id && 'rank_math_title' === $key ? 'Existing' : '' ); }
function current_user_can( $cap ) { return ( 'manage_woocommerce' === $cap && ! empty( $GLOBALS['woocommerce_allowed'] ) ) || ( in_array( $cap, array( 'upload_files', 'edit_post' ), true ) && ! empty( $GLOBALS['media_allowed'] ) ); }
function wp_json_encode( $value, $flags = 0 ) { return json_encode( $value, $flags ); }
function get_option( $key, $default = false ) { return $GLOBALS['options'][ $key ] ?? $default; }
function update_option( $key, $value, $autoload = null ) { $GLOBALS['options'][ $key ] = $value; return true; }
function current_time( $type, $gmt = 0 ) { return '2026-12-15 00:00:00'; }
function get_post_thumbnail_id( $id ) { return 1 === $id ? ( $GLOBALS['thumbnail_id'] ?? 100 ) : 0; }
function home_url( $path ) { return 'https://example.test/'; }
function wp_safe_remote_get( $url, $args ) { return ! empty( $GLOBALS['probe_fails'] ) ? new WP_Error( 'probe' ) : array( 'response' => array( 'code' => 200 ) ); }
function wp_remote_retrieve_response_code( $response ) { return $response['response']['code']; }
function wc_get_products( $args ) { return (object) array( 'total' => 'instock' === $args['stock_status'] ? 12 : 3 ); }
function get_post_type( $id ) { return 1 === $id ? 'product' : ( 100 === $id ? 'attachment' : 'page' ); }
function get_post_status( $id ) { return 'publish'; }
function get_the_title( $id ) { return 'Sample product'; }
function sanitize_text_field( $value ) { return trim( $value ); }
function update_post_meta( $id, $key, $value ) { $GLOBALS['image_alt'] = $value; return 1; }
class Mock_Analysis_Request { public function get_json_params() { return array( 'product_id' => 1, 'image_id' => 100 ); } }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-rest-ai-content.php';
$GLOBALS['allowed'] = false;
if ( ! is_wp_error( Webino_Dashboard_REST_AI_Content::site_analysis() ) ) { fwrite( STDERR, "Analysis permissions failed\n" ); exit( 1 ); }
if ( ! is_wp_error( Webino_Dashboard_REST_AI_Content::site_analysis_history() ) ) { fwrite( STDERR, "History permissions failed\n" ); exit( 1 ); }
$GLOBALS['allowed'] = true;
$response = Webino_Dashboard_REST_AI_Content::site_analysis();
$sample = $response->data['measurements']['seo_sample']['page'];
if ( 2 !== $sample['sample_size'] || 1 !== $sample['missing_seo_title'] || 2 !== $sample['missing_meta_description'] || 1 !== $sample['missing_featured_image'] || 1 !== $sample['featured_image_missing_alt'] || false === strpos( $GLOBALS['prompt'], 'sample' ) || $response->data['measurements']['order_counts_all_time'] || 200 !== $response->data['measurements']['homepage_probe']['http_status'] || isset( $response->data['measurements']['published_product_stock'] ) ) {
	fwrite( STDERR, "Analysis measurements or limitations failed\n" ); exit( 1 );
}
$GLOBALS['woocommerce_allowed'] = true;
$GLOBALS['probe_fails'] = true;
$response = Webino_Dashboard_REST_AI_Content::site_analysis();
$history = Webino_Dashboard_REST_AI_Content::site_analysis_history();
if ( 2 !== count( $history->data['items'] ) || false === strpos( $GLOBALS['prompt'], '2026-12-15 00:00:00' ) || 12 !== $response->data['measurements']['published_product_stock']['instock'] || false !== $response->data['measurements']['homepage_probe']['available'] ) { fwrite( STDERR, "Analysis history comparison or measurements failed\n" ); exit( 1 ); }
for ( $index = 0; $index < 12; ++$index ) { Webino_Dashboard_REST_AI_Content::site_analysis(); }
if ( 10 !== count( Webino_Dashboard_REST_AI_Content::site_analysis_history()->data['items'] ) ) { fwrite( STDERR, "History limit failed\n" ); exit( 1 ); }
if ( ! is_wp_error( Webino_Dashboard_REST_AI_Content::site_analysis_fix_image_alt( new Mock_Analysis_Request() ) ) ) { fwrite( STDERR, "Image permissions failed\n" ); exit( 1 ); }
$GLOBALS['media_allowed'] = true;
$GLOBALS['thumbnail_id'] = 101;
if ( ! is_wp_error( Webino_Dashboard_REST_AI_Content::site_analysis_fix_image_alt( new Mock_Analysis_Request() ) ) || ! empty( $GLOBALS['image_alt'] ) ) { fwrite( STDERR, "Changed image must not be modified\n" ); exit( 1 ); }
$GLOBALS['thumbnail_id'] = 100;
$fixed = Webino_Dashboard_REST_AI_Content::site_analysis_fix_image_alt( new Mock_Analysis_Request() );
if ( is_wp_error( $fixed ) || 'Sample product' !== $GLOBALS['image_alt'] ) { fwrite( STDERR, "Image fix failed\n" ); exit( 1 ); }
if ( ! is_wp_error( Webino_Dashboard_REST_AI_Content::site_analysis_fix_image_alt( new Mock_Analysis_Request() ) ) || 'Sample product' !== $GLOBALS['image_alt'] ) { fwrite( STDERR, "Existing image alt must be preserved\n" ); exit( 1 ); }
echo "Site analysis permissions and sample counts passed\n";
