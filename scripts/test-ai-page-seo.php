<?php
define( 'ABSPATH', __DIR__ );
class WP_Error { public $code; public function __construct( $code, $message = '' ) { $this->code = $code; } }
class Webino_Dashboard_AI_Prompts { public static function system_rules() { return 'rules'; } }
class Webino_Dashboard_AI_Providers {
	public static function complete( $system, $user, $schema ) {
		$GLOBALS['requested_schema'] = $schema;
		return array( 'ok' => true, 'data' => array( 'title' => 'SEO title', 'description' => 'Unselected' ) );
	}
}
function user_can( $user, $cap, $id ) { return 7 === $user && 12 === $id; }
function get_post( $id ) { return (object) array( 'post_type' => 'page', 'post_title' => 'Page', 'post_excerpt' => '', 'post_content' => '<p>Text</p>' ); }
function get_permalink( $post ) { return 'https://example.local/page'; }
function wp_strip_all_tags( $value ) { return strip_tags( $value ); }
function strip_shortcodes( $value ) { return $value; }
function wp_html_excerpt( $value, $length, $more ) { return substr( $value, 0, $length ); }
function wp_json_encode( $value, $flags = 0 ) { return json_encode( $value, $flags ); }
function sanitize_text_field( $value ) { return trim( $value ); }
function update_post_meta( $id, $key, $value ) { $GLOBALS['meta'][ $key ] = $value; }
function is_wp_error( $value ) { return $value instanceof WP_Error; }
function __( $value, $domain = '' ) { return $value; }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-writer.php';
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-queue.php';
$method = new ReflectionMethod( 'Webino_Dashboard_AI_Queue', 'job_page_seo' );
$method->setAccessible( true );
$GLOBALS['meta'] = array();
$result = $method->invoke( null, 12, array( 'seo_editor_id' => 7, 'fields' => array( 'title' ) ) );
if ( is_wp_error( $result ) || array_keys( $GLOBALS['requested_schema'] ) !== array( 'title' ) || $GLOBALS['meta'] !== array( 'rank_math_title' => 'SEO title', '_yoast_wpseo_title' => 'SEO title' ) ) {
	fwrite( STDERR, "Selected page SEO fields were not isolated\n" ); exit( 1 );
}
$GLOBALS['meta'] = array();
$result = $method->invoke( null, 12, array( 'seo_editor_id' => 8, 'fields' => array( 'title' ) ) );
if ( ! is_wp_error( $result ) || $GLOBALS['meta'] ) { fwrite( STDERR, "Unauthorized page SEO was applied\n" ); exit( 1 ); }
echo "Page SEO selection and permissions passed\n";
