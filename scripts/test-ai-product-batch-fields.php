<?php
define( 'ABSPATH', __DIR__ );
class WP_Error {
	public $code;
	public function __construct( $code, $message = '', $data = array() ) { $this->code = $code; }
}
class WP_REST_Response {
	public $data;
	public function __construct( $data ) { $this->data = $data; }
}
class Webino_Dashboard_AI_Content {
	public static function is_enabled() { return true; }
}
class Webino_Dashboard_AI_Content_Settings {
	public static function has_any_provider_key() { return true; }
	public static function assert_entity( $entity ) { return true; }
}
class Webino_Dashboard_AI_Writer {
	public static function product_image_ids( $product ) { return array( 9, 10 ); }
}
class Webino_Dashboard_AI_Queue {
	public static $jobs = array();
	public static function enqueue( $type, $target, $id, $payload ) {
		self::$jobs[] = array( 'id' => $id, 'payload' => $payload );
		return count( self::$jobs );
	}
}
class Test_Request {
	private $body;
	public function __construct( $body ) { $this->body = $body; }
	public function get_json_params() { return $this->body; }
}
function __( $text, $domain = '' ) { return $text; }
function is_wp_error( $value ) { return $value instanceof WP_Error; }
function sanitize_key( $value ) { return strtolower( preg_replace( '/[^a-z0-9_\-]/', '', $value ) ); }
function current_user_can( $cap, $id = 0 ) { return 'upload_files' === $cap || ( 'edit_post' === $cap && 10 !== $id && 99 !== $id ); }
function get_current_user_id() { return 42; }
function get_post_type( $id ) { return 'attachment'; }
function wc_get_product( $id ) { return (object) array( 'id' => $id ); }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-rest-ai-content.php';
function check_batch( $condition, $message ) {
	if ( ! $condition ) { fwrite( STDERR, "FAIL: $message\n" ); exit( 1 ); }
}
$result = Webino_Dashboard_REST_AI_Content::products_fill_batch( new Test_Request( array( 'ids' => array( 1, 2 ), 'fields' => array( 'name', 'image_seo' ) ) ) );
check_batch( ! is_wp_error( $result ) && 2 === $result->data['count'], 'queues both products' );
check_batch( array( 'name', 'image_seo' ) === Webino_Dashboard_AI_Queue::$jobs[0]['payload']['fields'], 'preserves selected fields' );
check_batch( array( 9 ) === Webino_Dashboard_AI_Queue::$jobs[0]['payload']['image_authorized_ids'], 'limits image edits to authorized attachments' );
check_batch( 42 === Webino_Dashboard_AI_Queue::$jobs[0]['payload']['image_editor_id'], 'records initiating editor' );
Webino_Dashboard_AI_Queue::$jobs = array();
$result = Webino_Dashboard_REST_AI_Content::products_fill_batch( new Test_Request( array( 'ids' => array( 1, 99 ), 'fields' => array( 'name' ) ) ) );
check_batch( is_wp_error( $result ) && ! Webino_Dashboard_AI_Queue::$jobs, 'rejects unauthorized batch before enqueue' );
$result = Webino_Dashboard_REST_AI_Content::products_fill_batch( new Test_Request( array( 'ids' => array( 1 ), 'fields' => array( array( 'name' ) ) ) ) );
check_batch( is_wp_error( $result ) && 'invalid_fields' === $result->code, 'rejects invalid field types' );
echo "AI batch field scope and permissions passed\n";
