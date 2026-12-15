<?php
define( 'ABSPATH', dirname( __DIR__ ) . '/' );
if ( ! function_exists( 'mb_strtolower' ) ) {
	function mb_strtolower( $value ) { return strtolower( $value ); }
}
function sanitize_text_field( $value ) { return trim( (string) $value ); }
function wc_attribute_label( $name ) { return 'pa_color' === $name ? 'Color' : $name; }
function wc_get_attribute( $id ) { return 1 === $id ? (object) array( 'name' => 'Color' ) : null; }
function wc_attribute_taxonomy_name_by_id( $id ) { return 1 === $id ? 'pa_color' : ''; }
function term_exists( $name, $taxonomy ) { return false; }
function wp_insert_term( $name, $taxonomy ) { $GLOBALS['inserted_terms'][] = $name; }
class WC_Product_Attribute {
	private $id = 0;
	private $name = '';
	private $options = array();
	private $variation = false;
	public function set_id( $value ) { $this->id = $value; }
	public function set_name( $value ) { $this->name = $value; }
	public function set_options( $value ) { $this->options = $value; }
	public function set_visible( $value ) {}
	public function set_variation( $value ) { $this->variation = $value; }
	public function get_name() { return $this->name; }
	public function get_options() { return $this->options; }
	public function get_variation() { return $this->variation; }
	public function is_taxonomy() { return $this->id > 0; }
}
class TestProduct {
	public $attributes;
	public function __construct( $attributes ) { $this->attributes = $attributes; }
	public function get_attributes() { return $this->attributes; }
	public function set_attributes( $attributes ) { $this->attributes = $attributes; }
}
require dirname( __DIR__ ) . '/Modules/ai-content-module/includes/class-webino-dashboard-ai-writer.php';
$method = new ReflectionMethod( 'Webino_Dashboard_AI_Writer', 'apply_product_attributes' );
$variation = new WC_Product_Attribute();
$variation->set_id( 1 );
$variation->set_name( 'pa_color' );
$variation->set_options( array( 11, 12 ) );
$variation->set_variation( true );
$material = new WC_Product_Attribute();
$material->set_name( 'Material' );
$material->set_options( array( 'Cotton' ) );
$product = new TestProduct( array( 'pa_color' => $variation, 'material' => $material ) );
$GLOBALS['inserted_terms'] = array();
$method->invoke( null, $product, array( array( 'name' => 'Color', 'options' => array( 'Blue' ) ) ), array( 'attribute_ids' => array( 1 ) ) );
if ( $variation->get_options() !== array( 11, 12 ) || $GLOBALS['inserted_terms'] ) {
	fwrite( STDERR, "Variation attribute changed\n" );
	exit( 1 );
}
$method->invoke( null, $product, array( array( 'name' => 'Material', 'options' => array( 'Linen' ) ), array( 'name' => 'Weight', 'options' => array( 'Light' ) ) ), array() );
if ( $material->get_options() !== array( 'Cotton', 'Linen' ) || count( $product->attributes ) !== 3 || $variation->get_options() !== array( 11, 12 ) ) {
	fwrite( STDERR, "Attributes were not merged safely\n" );
	exit( 1 );
}
echo "AI product attribute preservation passed\n";
