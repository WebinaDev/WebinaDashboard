<?php
define( 'ABSPATH', dirname( __DIR__ ) . '/' );
function wp_parse_url( $url, $component = -1 ) { return parse_url( $url, $component ); }
function home_url( $path ) { return 'https://venus-beauty.ir' . $path; }
function esc_url_raw( $url ) { return $url; }
function wp_safe_remote_get( $url, $args ) { return array( 'url' => $url, 'code' => 200, 'body' => '<html>Hydrating cream</html>' ); }
function is_wp_error( $value ) { return false; }
function wp_remote_retrieve_response_code( $response ) { return $response['code']; }
function wp_remote_retrieve_body( $response ) { return $response['body']; }
function wp_strip_all_tags( $value ) { return strip_tags( $value ); }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-queue.php';
$context = array(
	'product_url' => 'https://venus-beauty.ir/product/schon-aloe-vera-hydrating-cream/',
	'brands' => array( array( 'name' => 'شون' ) ),
	'research_notes' => 'https://schon.ir/product/hydrating-cream/',
);
if ( 'https://schon.ir/product/hydrating-cream/' !== Webino_Dashboard_AI_Queue::verified_product_source( $context ) ) {
	fwrite( STDERR, "Matching manufacturer source was not found\n" );
	exit( 1 );
}
$context['research_notes'] = 'https://venus-beauty.ir/product/schon-aloe-vera-hydrating-cream/';
if ( '' !== Webino_Dashboard_AI_Queue::verified_product_source( $context ) ) {
	fwrite( STDERR, "Internal link accepted as an external source\n" );
	exit( 1 );
}
$context['research_notes'] = 'https://shop.example/product/hydrating-cream/';
if ( '' !== Webino_Dashboard_AI_Queue::verified_product_source( $context ) ) {
	fwrite( STDERR, "Unmatched source accepted\n" );
	exit( 1 );
}
echo "Product source checks passed\n";
