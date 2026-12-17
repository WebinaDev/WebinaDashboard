<?php
define( 'ABSPATH', dirname( __DIR__ ) . '/' );
class WC_Product {
	public $name = 'Original';
	public $description = '';
	public $short = '';
	public $tags = array( 1 );
	public $categories = array( 2 );
	public $meta = array();
	public function get_name() { return $this->name; }
	public function get_sku() { return ''; }
	public function get_image_id() { return 9; }
	public function get_gallery_image_ids() { return array( 10 ); }
	public function get_description() { return $this->description; }
	public function get_short_description() { return $this->short; }
	public function get_meta( $key, $single = true ) { return $this->meta[ $key ] ?? ''; }
	public function set_name( $value ) { $this->name = $value; }
	public function set_short_description( $value ) { $this->short = $value; }
	public function set_description( $value ) { $this->description = $value; }
	public function get_tag_ids() { return $this->tags; }
	public function set_tag_ids( $value ) { $this->tags = $value; }
	public function get_category_ids() { return $this->categories; }
	public function set_category_ids( $value ) { $this->categories = $value; }
	public function update_meta_data( $key, $value ) { $this->meta[ $key ] = $value; }
	public function save() {}
}
class Webino_Dashboard_AI_Content_Settings {
	public static function field_enabled( $entity, $field ) { return true; }
	public static function coffee_enabled() { return false; }
	public static function entity_for_type( $entity ) { return $entity; }
}
class Webino_Dashboard_REST {
	public static function apply_product_seo( $product, $seo ) {
		foreach ( $seo as $key => $value ) { $product->meta[ 'rank_math_' . $key ] = $value; }
		foreach ( array( 'focus_keyword' => '_yoast_wpseo_focuskw', 'twitter_description' => '_yoast_wpseo_twitter-description' ) as $key => $meta_key ) {
			if ( isset( $seo[ $key ] ) ) { $product->meta[ $meta_key ] = $seo[ $key ]; }
		}
	}
	public static function apply_product_ishop( $product, $ishop ) { $product->meta['_ishop_english_name'] = $ishop['english_name']; }
}
class Webino_Dashboard_AI_Seo_Gate { public static function record_run( ...$args ) {} }
class WP_HTML_Tag_Processor {
	private $html;
	private $visited = false;
	public function __construct( $html ) { $this->html = $html; }
	public function next_tag( $tag ) { if ( $this->visited || strpos( $this->html, '<img ' ) === false ) return false; $this->visited = true; return true; }
	public function get_attribute( $name ) { return 'src' === $name ? 'https://example.local/gallery.jpg' : ''; }
	public function set_attribute( $name, $value ) { $this->html = str_replace( '<img ', '<img ' . $name . '="' . htmlspecialchars( $value, ENT_QUOTES ) . '" ', $this->html ); }
	public function get_updated_html() { return $this->html; }
}
function wc_get_product( $id ) { return $GLOBALS['product']; }
function sanitize_text_field( $value ) { return trim( (string) $value ); }
function sanitize_textarea_field( $value ) { return trim( (string) $value ); }
function absint( $value ) { return abs( (int) $value ); }
function attachment_url_to_postid( $url ) { return 'https://example.local/gallery.jpg' === $url ? 9 : 0; }
function update_post_meta( $id, $key, $value ) { $GLOBALS['image_meta'][ $id ][ $key ] = $value; }
function wp_update_post( $value, $error = false ) { $GLOBALS['image_posts'][] = $value; return $value['ID']; }
function wp_kses_post( $value ) { return $value; }
function esc_url( $value ) { return $value; }
function esc_url_raw( $value ) { return $value; }
function esc_html( $value ) { return htmlspecialchars( $value, ENT_QUOTES ); }
function is_wp_error( $value ) { return false; }
function taxonomy_exists( $taxonomy ) { return true; }
function term_exists( $name, $taxonomy ) { return array( 'term_id' => 3 ); }
function get_term_by( $field, $value, $taxonomy ) { return (object) array( 'term_id' => 'product_cat' === $taxonomy ? 4 : 5 ); }
function wp_set_object_terms( $id, $terms, $taxonomy, $append ) { $GLOBALS['brand_terms'] = array( $terms, $append ); }
function get_term( $id, $taxonomy ) { return (object) array( 'name' => 'Term' ); }
function sanitize_key( $value ) { return $value; }
function wp_update_term( $id, $taxonomy, $data ) { $GLOBALS['updated_term'] = $data; }
function wp_get_attachment_image_url( $id, $size ) { return 'https://example.local/gallery.jpg'; }
function wp_get_attachment_image( $id, $size, $icon, $attrs ) { return '<img src="https://example.local/gallery.jpg">'; }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-writer.php';
$GLOBALS['product'] = new WC_Product();
$data = array(
	'name' => 'Generated', 'english_name' => 'Example', 'description' => '<p>Review</p>',
	'short_description' => 'Summary', 'tags' => array( 'tag' ), 'categories' => array( 'category' ),
	'brands' => array( 'brand' ), 'seo' => array( 'title' => 'SEO title', 'description' => 'SEO description', 'focus_keyword' => 'keyword' ),
);
$opts = array( 'gallery_ids' => array( 9 ), 'related_links' => array( array( 'name' => 'Related', 'url' => 'https://example.local/product' ) ), 'source_url' => 'https://schon.ir/product/hydrating-cream/' );
Webino_Dashboard_AI_Writer::apply_product( 10, $data, $opts );
$product = $GLOBALS['product'];
if ( $product->tags !== array( 1, 3 ) || $product->categories !== array( 2, 4 ) || $GLOBALS['brand_terms'] !== array( array( 5 ), true ) || $product->meta['_yoast_wpseo_focuskw'] !== 'keyword' || $product->meta['rank_math_title'] !== 'Original' || strpos( $product->description, 'gallery.jpg' ) === false || strpos( $product->description, 'https://example.local/product' ) === false ) {
	fwrite( STDERR, "AI product writer failed\n" );
	exit( 1 );
}
echo "AI product writer passed\n";
if ( $product->meta['rank_math_facebook_description'] !== 'SEO description' || $product->meta['_yoast_wpseo_twitter-description'] !== 'SEO description' || $product->meta['rank_math_facebook_image'] !== 'https://example.local/gallery.jpg' ) {
	fwrite( STDERR, "Social metadata was not populated from product data\n" );
	exit( 1 );
}
$product->meta['rank_math_facebook_title'] = 'Existing social title';
if ( false === strpos( $product->description, '<a href="https://schon.ir/product/hydrating-cream/">' ) ) {
	fwrite( STDERR, "Manufacturer link was not written as a normal external link\n" );
	exit( 1 );
}
$product->name = 'کرم آبرسان شون حاوی عصاره آلوئه‌ورا حجم ۵۰ میلی‌لیتر';
Webino_Dashboard_AI_Writer::apply_product( 10, array( 'seo' => array( 'title' => 'کرم آبرسان شون', 'focus_keyword' => 'کرم آبرسان شون' ) ), array( 'fields' => array( 'seo' ) ) );
if ( $product->meta['rank_math_title'] !== 'کرم آبرسان شون حاوی عصاره آلوئه‌ورا حجم 50 میلی‌لیتر' || $product->meta['rank_math_facebook_title'] !== 'Existing social title' ) {
	fwrite( STDERR, "Product SEO title did not preserve the original name and normalize digits\n" );
	exit( 1 );
}
$before_description = $product->description;
$before_tags = $product->tags;
Webino_Dashboard_AI_Writer::apply_product( 10, array( 'name' => 'Selected name', 'description' => 'Unexpected', 'tags' => array( 'unexpected' ) ), array( 'fields' => array( 'name' ) ) );
if ( $product->name !== 'Selected name' || $product->description !== $before_description || $product->tags !== $before_tags ) {
	fwrite( STDERR, "Unselected product fields changed\n" );
	exit( 1 );
}
$GLOBALS['image_meta'] = array();
$GLOBALS['image_posts'] = array();
Webino_Dashboard_AI_Writer::apply_product( 10, array( 'image_seo' => array( array( 'id' => 9, 'alt' => 'Accessible image', 'title' => 'Photo' ), array( 'id' => 10, 'alt' => 'Not authorized' ), array( 'id' => 999, 'alt' => 'Unrelated' ) ) ), array( 'fields' => array( 'image_seo' ), 'image_ids' => array( 9 ) ) );
if ( $GLOBALS['image_meta'] !== array( 9 => array( '_wp_attachment_image_alt' => 'Accessible image' ) ) || count( $GLOBALS['image_posts'] ) !== 1 || $product->description !== str_replace( '<img ', '<img alt="Accessible image" ', $before_description ) ) {
	fwrite( STDERR, "Image SEO escaped its selected or authorized scope\n" );
	exit( 1 );
}
echo "Selective product and image SEO passed\n";
$GLOBALS['image_posts'] = array();
Webino_Dashboard_AI_Writer::create_or_update_post( array( 'title' => 'New title', 'content' => 'Unexpected' ), array( 'post_id' => 50, 'fields' => array( 'title' ) ) );
if ( $GLOBALS['image_posts'] !== array( array( 'ID' => 50, 'post_title' => 'New title' ) ) ) { fwrite( STDERR, "Unselected blog fields changed\n" ); exit( 1 ); }
$GLOBALS['updated_term'] = null;
Webino_Dashboard_AI_Writer::apply_term( 3, 'category', array( 'description' => 'New description', 'seo' => array( 'title' => 'Unexpected' ) ), array( 'description' ) );
if ( $GLOBALS['updated_term'] !== array( 'description' => 'New description' ) ) { fwrite( STDERR, "Selected term description failed\n" ); exit( 1 ); }
echo "Selective blog and term fields passed\n";
