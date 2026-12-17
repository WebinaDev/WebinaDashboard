<?php
define( 'ABSPATH', dirname( __DIR__ ) . '/' );
class WC_Product {
	public $meta = array();
	public function update_meta_data( $key, $value ) { $this->meta[ $key ] = $value; }
}
function get_post_meta( $id, $key, $single ) { return $GLOBALS['post_meta'][ $key ] ?? ''; }
function sanitize_text_field( $value ) { return trim( (string) $value ); }
function sanitize_textarea_field( $value ) { return trim( (string) $value ); }
function esc_url_raw( $value ) { return (string) $value; }
require dirname( __DIR__ ) . '/includes/class-webino-dashboard-rest.php';
eval( 'namespace RankMath\\Schema; class DB { public static function get_schemas( $id ) { return $GLOBALS["schemas"] ?? array(); } }' );
eval( 'namespace RankMath; class Helper { public static function get_default_schema_type( $id ) { return $GLOBALS["default_schema"] ?? ""; } }' );
$GLOBALS['post_meta'] = array( 'rank_math_seo_score' => '79', '_yoast_wpseo_title' => 'Yoast title', '_yoast_wpseo_opengraph-title' => 'Social title' );
$GLOBALS['schemas'] = array( array( '@type' => 'WooCommerceProduct' ) );
$mapped = Webino_Dashboard_REST::map_product_seo( 1 );
if ( 79 !== $mapped['rank_math_score'] || 'Yoast title' !== $mapped['title'] || 'Social title' !== $mapped['facebook_title'] || 'configured' !== $mapped['rank_math_schema_status'] ) {
	fwrite( STDERR, "SEO score or Yoast fallback was not mapped\n" );
	exit( 1 );
}
$GLOBALS['post_meta']['rank_math_seo_score'] = '';
$GLOBALS['schemas'] = array();
$GLOBALS['default_schema'] = 'product';
$mapped = Webino_Dashboard_REST::map_product_seo( 1 );
if ( null !== $mapped['rank_math_score'] || 'default' !== $mapped['rank_math_schema_status'] ) {
	fwrite( STDERR, "Missing score was treated as zero\n" );
	exit( 1 );
}
$product = new WC_Product();
Webino_Dashboard_REST::apply_product_seo( $product, array( 'facebook_title' => 'Title', 'facebook_image' => 'https://example.org/image.jpg', 'schema_type' => 'product' ) );
if ( 'Title' !== $product->meta['rank_math_facebook_title'] || 'Title' !== $product->meta['_yoast_wpseo_opengraph-title'] || 'https://example.org/image.jpg' !== $product->meta['_yoast_wpseo_opengraph-image'] || 'product' !== $product->meta['rank_math_rich_snippet'] ) {
	fwrite( STDERR, "SEO metadata was not written to the expected keys\n" );
	exit( 1 );
}
echo "Product SEO contract passed\n";
