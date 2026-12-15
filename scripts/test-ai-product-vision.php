<?php
define( 'ABSPATH', dirname( __DIR__ ) . '/' );
function wp_json_encode( $value, $flags = 0 ) { return json_encode( $value, $flags ); }
function sanitize_text_field( $value ) { return (string) $value; }
function wp_parse_url( $url, $component = -1 ) { return parse_url( $url, $component ); }
function is_wp_error( $value ) { return false; }
function wp_remote_post( $url, $args ) {
	$GLOBALS['request_body'] = json_decode( $args['body'], true );
	return array( 'response' => array( 'code' => 200 ), 'body' => '{"choices":[{"message":{"content":"ok"}}],"candidates":[{"content":{"parts":[{"text":"ok"}]}}]}' );
}
function wp_remote_retrieve_response_code( $response ) { return $response['response']['code']; }
function wp_remote_retrieve_body( $response ) { return $response['body']; }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-providers.php';
$images = array( array( 'id' => 9, 'mime' => 'image/png', 'data' => base64_encode( 'test' ) ) );
$openai = new ReflectionMethod( 'Webino_Dashboard_AI_Providers', 'call_openai_compatible' );
$openai->invoke( null, 'https://example.local/chat', 'test-key', 'test-model', 'system', 'product', array(), array( 'images' => $images ) );
$parts = $GLOBALS['request_body']['messages'][1]['content'];
if ( $parts[0]['text'] !== 'product' || $parts[1]['text'] !== 'Attachment ID: 9' || $parts[2]['image_url']['url'] !== 'data:image/png;base64,dGVzdA==' ) {
	fwrite( STDERR, "OpenAI-compatible image request failed\n" );
	exit( 1 );
}
$gemini = new ReflectionMethod( 'Webino_Dashboard_AI_Providers', 'call_gemini' );
$gemini->invoke( null, 'test-key', 'test-model', 'system', 'product', array(), array( 'images' => $images ) );
$parts = $GLOBALS['request_body']['contents'][0]['parts'];
if ( $parts[0]['text'] !== 'product' || $parts[1]['text'] !== 'Attachment ID: 9' || $parts[2]['inline_data']['mime_type'] !== 'image/png' || $parts[2]['inline_data']['data'] !== 'dGVzdA==' ) {
	fwrite( STDERR, "Gemini image request failed\n" );
	exit( 1 );
}
echo "AI product image requests passed\n";
