<?php
define( 'ABSPATH', dirname( __DIR__ ) . '/' );
define( 'ARRAY_A', 'ARRAY_A' );
class WP_Error {
	public $code;
	public function __construct( $code, $message = '', $data = null ) { $this->code = $code; }
}
class Webino_Dashboard_AI_Content_Settings {
	public static function get() { return array( 'min_product_words' => 900, 'min_blog_words' => 50, 'require_site_name' => false, 'seo_sep' => '-' ); }
	public static function resolved_site_name( $settings ) { return ''; }
	public static function field_enabled( $entity, $field ) { return true; }
	public static function entity_for_type( $type ) { return $type; }
}
class Webino_Dashboard_AI_Content_Db {
	public static function table( $name ) { return 'test_runs'; }
}
class TestWpdb {
	public $queries = 0;
	public function prepare( $query, ...$args ) { return $query; }
	public function get_row( $query, $format ) { ++$this->queries; return array( 'target_type' => 'product', 'target_id' => 4 ); }
}
function __( $message, $domain ) { return $message; }
function is_wp_error( $value ) { return $value instanceof WP_Error; }
function wp_strip_all_tags( $text ) { return strip_tags( $text ); }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-seo-gate.php';
$GLOBALS['wpdb'] = new TestWpdb();
$focus = 'کرم آبرسان شون';
$data = array(
	'name' => $focus . ' حاوی عصاره آلوئه‌ورا حجم ۵۰ میلی‌لیتر',
	'description' => $focus . ' ' . str_repeat( 'useful ', 910 ),
	'seo' => array( 'title' => $focus, 'description' => $focus . ' ' . str_repeat( 'description ', 6 ) ),
);
$product = Webino_Dashboard_AI_Seo_Gate::validate( $data, 'product', array( 'focus_keyword' => $focus, 'exclude_type' => 'product', 'exclude_id' => 10 ) );
if ( true !== $product || 0 !== $GLOBALS['wpdb']->queries ) {
	fwrite( STDERR, "Product generation was blocked by a duplicate keyword\n" );
	exit( 1 );
}
$data['content'] = $data['description'];
$blog = Webino_Dashboard_AI_Seo_Gate::validate( $data, 'blog', array( 'focus_keyword' => $focus, 'exclude_type' => 'blog', 'exclude_id' => 11 ) );
if ( ! is_wp_error( $blog ) || 'ai_cannibal' !== $blog->code ) {
	fwrite( STDERR, "Non-product duplicate check was not preserved\n" );
	exit( 1 );
}
echo "Product duplicate focus validation passed\n";
