<?php
define( 'ABSPATH', __DIR__ );
class WP_Error { public $code; public function __construct( $code, $message = '', $data = array() ) { $this->code = $code; } }
class WP_REST_Response { public $data; public function __construct( $data ) { $this->data = $data; } }
class Request { private $data; public function __construct( $data ) { $this->data = $data; } public function get_json_params() { return $this->data; } }
function __( $text, $domain = '' ) { return $text; }
function get_transient( $key ) { return $GLOBALS['drafts'][ $key ] ?? false; }
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-rest-ai-content.php';
$GLOBALS['drafts'] = array( 'webino_ai_attr_draft_2' => array( 'attributes' => array( array( 'label' => 'Color' ) ) ), 'webino_ai_attr_draft_3' => array( 'attributes' => array() ) );
$result = Webino_Dashboard_REST_AI_Content::attr_draft_status( new Request( array( 'category_ids' => array( 1, 2, 2, 3, 0, -1 ) ) ) );
if ( $result->data['ready_ids'] !== array( 2 ) ) { fwrite( STDERR, "Draft status returned incorrect categories\n" ); exit( 1 ); }
$limit = Webino_Dashboard_REST_AI_Content::attr_draft_status( new Request( array( 'category_ids' => range( 1, 101 ) ) ) );
if ( ! ( $limit instanceof WP_Error ) || 'too_many_categories' !== $limit->code ) { fwrite( STDERR, "Draft status batch limit failed\n" ); exit( 1 ); }
echo "Attribute draft status and batch limit passed\n";
