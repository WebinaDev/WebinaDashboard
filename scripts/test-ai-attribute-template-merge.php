<?php
define( 'ABSPATH', __DIR__ );
define( 'ARRAY_A', 'ARRAY_A' );
class WP_Error {}
class Webino_Dashboard_AI_Content_Db { public static function table( $name ) { return $name; } }
class FakeDB {
	public $row = array( 'id' => 1, 'product_cat_id' => 7, 'attribute_ids' => '[1]', 'labels' => '[]', 'updated_at' => '' );
	public function prepare( $query, ...$args ) { return $query; }
	public function get_row( $query, $format ) { return $this->row; }
	public function update( $table, $data, $where ) { $this->row = array_merge( $this->row, $data ); }
}
$GLOBALS['wpdb'] = new FakeDB();
function is_wp_error( $value ) { return $value instanceof WP_Error; }
function sanitize_text_field( $value ) { return trim( $value ); }
function sanitize_title( $value ) { return strtolower( $value ); }
function wc_get_attribute_taxonomies() { return array( (object) array( 'attribute_id' => 2, 'attribute_name' => 'material', 'attribute_label' => 'Material' ) ); }
function wc_create_attribute( $data ) { return new WP_Error(); }
function wc_attribute_taxonomy_name_by_id( $id ) { return 'pa_' . $id; }
function wc_get_attribute( $id ) { return (object) array( 'name' => 1 === $id ? 'Color' : 'Material', 'slug' => (string) $id ); }
function taxonomy_exists( $taxonomy ) { return false; }
function wp_json_encode( $data ) { return json_encode( $data ); }
function current_time( $type, $gmt ) { return '2026-01-01'; }
function delete_transient( $key ) {}
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-attributes.php';
$result = Webino_Dashboard_AI_Attributes::confirm_template( 7, array( 'attributes' => array( array( 'label' => 'Material', 'slug' => 'material' ), array( 'label' => 'Bad', 'slug' => 'bad' ) ) ) );
if ( is_wp_error( $result ) || $result['attribute_ids'] !== array( 1, 2 ) ) {
	fwrite( STDERR, "Existing attribute mapping was not preserved\n" );
	exit( 1 );
}
echo "Attribute template merge passed\n";
