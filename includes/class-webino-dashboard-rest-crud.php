<?php
/**
 * Extended REST: home widgets, post/page CRUD, media upload, orders, coupons, comments, brands, reports.
 *
 * @package WebinoDashboard
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registers additional routes.
 */
class Webino_Dashboard_REST_Crud {

	const NS = 'webino-dashboard/v1';

	/**
	 * @return void
	 */
	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'register' ), 11 );
	}

	/**
	 * @return void
	 */
	public static function register() {
		register_rest_route(
			self::NS,
			'/products/(?P<id>\d+)/order-config-picker',
			array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'order_config_picker' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			self::NS,
			'/dashboard/home',
			array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'dashboard_home' ),
				'permission_callback' => array( 'Webino_Dashboard_Rest_Base', 'can_read' ),
			)
		);

		register_rest_route(
			self::NS,
			'/dashboard/overview',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Home_Overview', 'rest_get' ),
				'permission_callback' => array( 'Webino_Dashboard_Rest_Base', 'can_read' ),
			)
		);

		register_rest_route(
			self::NS,
			'/dashboard/sms-panel',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Home_Overview', 'rest_sms_panel' ),
				'permission_callback' => array( 'Webino_Dashboard_Rest_Base', 'can_read' ),
			)
		);

		register_rest_route(
			self::NS,
			'/content/posts/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'post_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_posts' );
					},
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'post_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_posts' );
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'post_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'delete_posts' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/posts',
			array(
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'post_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_posts' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/categories',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'categories_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_posts' );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'categories_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_categories' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/tags',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'tags_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_posts' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/categories/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'categories_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_categories' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'categories_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_categories' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/pages/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'page_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_pages' ); },
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'page_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_pages' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'page_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'delete_pages' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/pages',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'page_create' ),
				'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_pages' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/content/media',
			array(
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'media_upload' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'upload_files' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/media/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'media_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'upload_files' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'media_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'delete_posts' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/media/terms',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'media_terms_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'upload_files' ); },
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'media_terms_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'upload_files' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/content/media/terms/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'media_terms_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'upload_files' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'media_terms_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'upload_files' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/product-categories',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'product_categories_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' )
							|| Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'product_category_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/product-categories/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'product_category_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' )
							|| Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'product_category_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'product_category_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/global-attributes',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'global_attribute_create' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/shop/global-attributes/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'global_attribute_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'global_attribute_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'global_attribute_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/global-attributes/(?P<id>\d+)/terms',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'global_attribute_terms_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'global_attribute_term_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/attribute-groups',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Attribute_Groups', 'rest_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( 'Webino_Dashboard_Attribute_Groups', 'rest_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/attribute-groups/(?P<id>[a-z0-9_]+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( 'Webino_Dashboard_Attribute_Groups', 'rest_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( 'Webino_Dashboard_Attribute_Groups', 'rest_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/global-attributes/(?P<id>\d+)/terms/(?P<term_id>\d+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'global_attribute_term_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'global_attribute_term_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/users/me',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'user_get_me' ),
					'permission_callback' => function () {
						return is_user_logged_in();
					},
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'user_patch_me' ),
					'permission_callback' => function () {
						return is_user_logged_in() && (
							current_user_can( 'edit_user', get_current_user_id() )
							|| Webino_Dashboard_Rest_Base::has_account_portal()
						);
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'user_get' ),
					'permission_callback' => function ( $request ) {
						$uid = (int) $request['id'];
						return Webino_Dashboard_Rest_Base::can( 'list_users' ) || get_current_user_id() === $uid;
					},
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'user_patch' ),
					'permission_callback' => function ( $request ) {
						$uid = (int) $request['id'];
						if ( current_user_can( 'edit_user', $uid ) ) {
							return true;
						}
						return get_current_user_id() === $uid && Webino_Dashboard_Rest_Base::has_account_portal();
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'user_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'delete_users' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/reset-password',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'user_reset_password' ),
				'permission_callback' => function ( $request ) {
					return current_user_can( 'edit_user', (int) $request['id'] );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/change-role',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'user_change_role' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'promote_users' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/send-message',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'user_send_message' ),
				'permission_callback' => function ( $request ) {
					return current_user_can( 'edit_user', (int) $request['id'] );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/disconnect-bot',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'user_disconnect_bot' ),
				'permission_callback' => function ( $request ) {
					return current_user_can( 'edit_user', (int) $request['id'] );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/wishlist',
			array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'user_wishlist' ),
				'permission_callback' => function ( $request ) {
					return Webino_Dashboard_Rest_Base::can( 'list_users' ) || get_current_user_id() === (int) $request['id'];
				},
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/addresses',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'user_addresses_list' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can_edit_profile_user( (int) $request['id'] );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'user_address_create' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can_edit_profile_user( (int) $request['id'] );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/addresses/(?P<address_id>[a-zA-Z0-9\-]+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'user_address_patch' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can_edit_profile_user( (int) $request['id'] );
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'user_address_delete' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can_edit_profile_user( (int) $request['id'] );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/addresses/(?P<address_id>[a-zA-Z0-9\-]+)/default',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'user_address_set_default' ),
				'permission_callback' => function ( $request ) {
					return Webino_Dashboard_Rest_Base::can_edit_profile_user( (int) $request['id'] );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/notes',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'user_notes_list' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can( 'list_users' ) || get_current_user_id() === (int) $request['id'];
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'user_notes_create' ),
					'permission_callback' => function ( $request ) {
						return current_user_can( 'edit_user', (int) $request['id'] );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/users/(?P<id>\d+)/notes/(?P<note_id>[a-zA-Z0-9\-]+)',
			array(
				'methods'             => 'DELETE',
				'callback'            => array( __CLASS__, 'user_notes_delete' ),
				'permission_callback' => function ( $request ) {
					return current_user_can( 'edit_user', (int) $request['id'] );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/duplicate',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_duplicate' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/sync-channel',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_sync_channel' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'product_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'product_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'product_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'product_variations_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'product_variation_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'product_variations_delete_all' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/repair-links',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_variations_repair_links' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/rebuild-matrix',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_variations_rebuild_matrix' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/repair-visibility',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_variations_repair_visibility' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/repair-stock',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_variations_repair_stock' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/bulk',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_variations_bulk' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/generate',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_variations_generate' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/default',
			array(
				'methods'             => 'PUT',
				'callback'            => array( __CLASS__, 'product_variation_set_default' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/(?P<id>\d+)/variations/(?P<vid>\d+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'product_variation_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'product_variation_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'product_create' ),
				'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/bulk-sale',
			array(
				'methods'             => 'POST',
				'callback'            => array( 'Webino_Dashboard_Bulk_Sale', 'rest' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/bulk-sale/job',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Bulk_Sale', 'rest_job_state' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_products' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/shop/brands',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'brands_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'brands_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/brands/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'brands_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' ); },
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'brands_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'brands_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/orders/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'order_get' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can_view_order( (int) $request['id'] );
					},
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'order_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_orders' ); },
				),
				array(
					'methods'             => 'PUT',
					'callback'            => array( __CLASS__, 'order_put' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can_create_orders();
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/orders/(?P<id>\d+)/notes',
			array(
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'order_note_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_orders' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/orders/(?P<id>\d+)/notes/(?P<note_id>\d+)',
			array(
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'order_note_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_orders' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/orders/(?P<id>\d+)/returns',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'order_returns_list' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can_view_order( (int) $request['id'] );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'order_returns_create' ),
					'permission_callback' => function ( $request ) {
						$order_id = (int) $request['id'];
						if ( Webino_Dashboard_Rest_Base::can( 'edit_shop_orders' ) ) {
							return true;
						}
						return Webino_Dashboard_Rest_Base::can_view_order( $order_id );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/orders/(?P<id>\d+)/returns/(?P<return_id>\d+)/(?P<action>approve|reject|receive|refund|exchange)',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'order_returns_action' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_shop_orders' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/orders/(?P<id>\d+)/print',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'order_print' ),
					'permission_callback' => function ( $request ) {
						return Webino_Dashboard_Rest_Base::can_view_order( (int) $request['id'] );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/orders/print-labels',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'orders_print_labels' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_orders' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/print-labels',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'products_print_labels' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/products/apply-english-slugs',
			array(
				array(
					'methods'             => 'POST',
					'callback'            => array( __CLASS__, 'products_apply_english_slugs' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_products' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/sales',
			array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'reports_sales' ),
				'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/orders',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Order_Reports', 'rest_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/orders/export',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Order_Reports', 'rest_export_csv' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/financial',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Order_Reports', 'rest_financial' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/revenue',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Order_Reports', 'rest_revenue' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/stock',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Inventory_Reports', 'rest_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/stock/export',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Inventory_Reports', 'rest_export_csv' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/(?P<section>products|variations|categories|brands|coupons|taxes|customers|downloads)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Order_Reports', 'rest_list' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/shop/reports/(?P<section>overview|revenue|orders|products|variations|categories|brands|coupons|taxes|customers|downloads|sales|financial)/export',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Order_Reports', 'rest_section_export' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'view_woocommerce_reports' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons/bulk',
			array(
				'methods'             => 'POST',
				'callback'            => array( 'Webino_Dashboard_Coupons', 'bulk_action' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons/generate-code',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Coupons', 'generate_code' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons/templates',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Offer_Engine', 'rest_templates' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons/from-template',
			array(
				'methods'             => 'POST',
				'callback'            => static function ( WP_REST_Request $request ) {
					return Webino_Dashboard_Offer_Engine::create_from_template( (string) $request->get_param( 'template_id' ) );
				},
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons/offers',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Offer_Engine', 'rest_owned_offers' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
				},
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons/storefront-settings',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Coupon_Storefront', 'rest_get_settings' ),
					'permission_callback' => static function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( 'Webino_Dashboard_Coupon_Storefront', 'rest_save_settings' ),
					'permission_callback' => static function () {
						return Webino_Dashboard_Rest_Base::can( 'manage_woocommerce' ) || Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/gateway-discounts',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( 'Webino_Dashboard_Gateway_Discount', 'rest_items' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
					},
				),
				array(
					'methods'             => 'POST',
					'callback'            => array( 'Webino_Dashboard_Gateway_Discount', 'rest_create' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
					},
				),
			)
		);
		register_rest_route(
			self::NS,
			'/marketing/gateway-discounts/gateways',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Gateway_Discount', 'rest_gateways' ),
				'permission_callback' => function () {
					return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
				},
			)
		);
		register_rest_route(
			self::NS,
			'/marketing/gateway-discounts/(?P<id>gd_[A-Za-z0-9_\-]+)',
			array(
				array(
					'methods'             => 'PATCH',
					'callback'            => array( 'Webino_Dashboard_Gateway_Discount', 'rest_update' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
					},
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( 'Webino_Dashboard_Gateway_Discount', 'rest_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' );
					},
				),
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/offers/eligible',
			array(
				'methods'             => 'GET',
				'callback'            => array( 'Webino_Dashboard_Offer_Engine', 'rest_eligible' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'coupon_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' ); },
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'coupon_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'coupon_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' ); },
				),
			)
		);

		register_rest_route(
			self::NS,
			'/marketing/coupons',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'coupon_create' ),
				'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'edit_shop_coupons' ); },
			)
		);

		register_rest_route(
			self::NS,
			'/comments/(?P<id>\d+)',
			array(
				array(
					'methods'             => 'GET',
					'callback'            => array( __CLASS__, 'comment_get' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'moderate_comments' ); },
				),
				array(
					'methods'             => 'PATCH',
					'callback'            => array( __CLASS__, 'comment_patch' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'moderate_comments' ); },
				),
				array(
					'methods'             => 'DELETE',
					'callback'            => array( __CLASS__, 'comment_delete' ),
					'permission_callback' => function () {
						return Webino_Dashboard_Rest_Base::can( 'moderate_comments' ); },
				),
			)
		);
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function dashboard_home() {
		$recent_posts = array();
		$post_status    = current_user_can( 'edit_posts' ) ? 'any' : 'publish';
		$q              = new WP_Query(
			array(
				'post_type'      => 'post',
				'posts_per_page' => 5,
				'post_status'    => $post_status,
			)
		);
		while ( $q->have_posts() ) {
			$q->the_post();
			$recent_posts[] = array(
				'id'    => get_the_ID(),
				'title' => get_the_title(),
			);
		}
		wp_reset_postdata();

		$orders = array();
		if ( function_exists( 'wc_get_orders' ) && current_user_can( 'edit_shop_orders' ) ) {
			foreach ( wc_get_orders( array( 'limit' => 5, 'orderby' => 'date', 'order' => 'DESC' ) ) as $o ) {
				$orders[] = array(
					'id'     => $o->get_id(),
					'total'  => $o->get_total(),
					'status' => $o->get_status(),
				);
			}
		}

		return new WP_REST_Response(
			array(
				'recent_posts' => $recent_posts,
				'recent_orders'=> $orders,
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function post_get( $request ) {
		$p = Webino_Dashboard_Rest_Base::get_post_for_type( (int) $request['id'], 'post' );
		if ( is_wp_error( $p ) ) {
			return $p;
		}
		$cap = 'publish' === $p->post_status ? 'read_post' : 'edit_post';
		$ok  = Webino_Dashboard_Rest_Base::assert_post_cap( $p, $cap );
		if ( is_wp_error( $ok ) ) {
			return $ok;
		}
		return new WP_REST_Response( self::serialize_post( $p ) );
	}

	/**
	 * @param WP_Post $p Post.
	 * @return string
	 */
	private static function post_visibility_from_post( $p ) {
		if ( 'private' === $p->post_status ) {
			return 'private';
		}
		if ( ! empty( $p->post_password ) ) {
			return 'password';
		}
		return 'public';
	}

	/**
	 * @param WP_Post|null $existing Existing post when patching.
	 * @param WP_REST_Request $request Request.
	 * @return array<string,mixed>
	 */
	private static function build_post_args_from_request( $existing, $request ) {
		$args = array();

		$status     = $request->get_param( 'status' );
		$visibility = $request->get_param( 'visibility' );

		if ( null !== $visibility ) {
			$visibility = sanitize_key( (string) $visibility );
			if ( 'private' === $visibility ) {
				$args['post_status']  = 'private';
				$args['post_password'] = '';
			} elseif ( 'password' === $visibility ) {
				$fallback_status = $existing ? $existing->post_status : 'draft';
				$args['post_status'] = sanitize_key( (string) $status ) ?: $fallback_status;
				if ( 'private' === $args['post_status'] ) {
					$args['post_status'] = 'publish';
				}
				$pw = $request->get_param( 'password' );
				if ( null !== $pw && '' !== (string) $pw ) {
					$args['post_password'] = (string) $pw;
				}
			} else {
				$args['post_password'] = '';
				if ( null !== $status ) {
					$args['post_status'] = sanitize_key( (string) $status ) ?: 'draft';
				}
			}
		} elseif ( null !== $status ) {
			$args['post_status'] = sanitize_key( (string) $status ) ?: 'draft';
		}

		$comment_status = $request->get_param( 'comment_status' );
		if ( null !== $comment_status ) {
			$cs = sanitize_key( (string) $comment_status );
			if ( in_array( $cs, array( 'open', 'closed' ), true ) ) {
				$args['comment_status'] = $cs;
			}
		}

		$date = $request->get_param( 'date' );
		if ( null !== $date && '' !== (string) $date ) {
			$ts = strtotime( (string) $date );
			if ( $ts ) {
				$args['post_date']     = wp_date( 'Y-m-d H:i:s', $ts );
				$args['post_date_gmt'] = get_gmt_from_date( $args['post_date'] );
			}
		}

		return $args;
	}

	/**
	 * @param int             $id Post ID.
	 * @param WP_REST_Request $request Request.
	 * @return void
	 */
	private static function apply_post_taxonomy_and_meta( $id, $request ) {
		$cats = $request->get_param( 'categories' );
		if ( is_array( $cats ) ) {
			wp_set_post_categories( $id, array_map( 'intval', $cats ) );
		}

		$tags = $request->get_param( 'tags' );
		if ( is_array( $tags ) ) {
			$names = array_filter(
				array_map(
					static function ( $tag ) {
						return sanitize_text_field( (string) $tag );
					},
					$tags
				)
			);
			wp_set_post_tags( $id, $names, false );
		}

		if ( null !== $request->get_param( 'featured_image_id' ) ) {
			$thumb_id = (int) $request->get_param( 'featured_image_id' );
			if ( $thumb_id > 0 ) {
				set_post_thumbnail( $id, $thumb_id );
			} else {
				delete_post_thumbnail( $id );
			}
		}

		$seo = $request->get_param( 'seo' );
		if ( is_array( $seo ) ) {
			if ( class_exists( 'Webino_Dashboard_AI_Writer', false ) ) {
				Webino_Dashboard_AI_Writer::apply_post_seo( (int) $id, $seo );
			} else {
				self::apply_post_seo_fallback( (int) $id, $seo );
			}
		}
		return true;
	}

	/**
	 * @param int                 $post_id Post ID.
	 * @param array<string,mixed> $seo SEO.
	 * @return void
	 */
	private static function apply_post_seo_fallback( $post_id, $seo ) {
		$map = array(
			'title'                => 'rank_math_title',
			'description'          => 'rank_math_description',
			'focus_keyword'        => 'rank_math_focus_keyword',
			'canonical_url'        => 'rank_math_canonical_url',
			'breadcrumb_title'     => 'rank_math_breadcrumb_title',
			'facebook_title'       => 'rank_math_facebook_title',
			'facebook_description' => 'rank_math_facebook_description',
			'facebook_image'       => 'rank_math_facebook_image',
			'twitter_title'        => 'rank_math_twitter_title',
			'twitter_description'  => 'rank_math_twitter_description',
			'twitter_image'        => 'rank_math_twitter_image',
			'twitter_card_type'    => 'rank_math_twitter_card_type',
			'schema_type'          => 'rank_math_rich_snippet',
		);
		foreach ( $map as $key => $meta ) {
			if ( array_key_exists( $key, $seo ) ) {
				update_post_meta( (int) $post_id, $meta, sanitize_text_field( (string) $seo[ $key ] ) );
			}
		}
		if ( array_key_exists( 'pillar_content', $seo ) ) {
			update_post_meta( (int) $post_id, 'rank_math_pillar_content', ! empty( $seo['pillar_content'] ) ? 'on' : 'off' );
		}
	}

	/**
	 * @param WP_Post $p Post.
	 * @return array<string,mixed>
	 */
	private static function serialize_post( $p ) {
		$thumb_id = (int) get_post_thumbnail_id( $p->ID );
		$tags     = wp_get_post_tags( $p->ID );
		if ( ! is_array( $tags ) ) {
			$tags = array();
		}
		$tag_items = array();
		foreach ( $tags as $t ) {
			$tag_items[] = array(
				'id'   => (int) $t->term_id,
				'name' => $t->name,
			);
		}

		return array(
			'id'                 => (int) $p->ID,
			'title'              => $p->post_title,
			'content'            => $p->post_content,
			'excerpt'            => $p->post_excerpt,
			'status'             => $p->post_status,
			'categories'         => wp_get_post_categories( $p->ID ),
			'tags'               => $tag_items,
			'featured_image_id'  => $thumb_id,
			'featured_image_url' => $thumb_id ? (string) wp_get_attachment_image_url( $thumb_id, 'medium' ) : '',
			'comment_status'     => $p->comment_status,
			'visibility'         => self::post_visibility_from_post( $p ),
			'password'           => '',
			'date'               => mysql2date( 'c', $p->post_date, false ),
			'seo'                => class_exists( 'Webino_Dashboard_AI_Writer', false )
				? Webino_Dashboard_AI_Writer::map_post_seo( (int) $p->ID )
				: self::map_post_seo_fallback( (int) $p->ID ),
			'rank_math_available'=> class_exists( 'RankMath', false ) || defined( 'RANK_MATH_VERSION' ),
		);
	}

	/**
	 * Fallback Rank Math map when AI module is inactive.
	 *
	 * @param int $post_id Post ID.
	 * @return array<string,mixed>
	 */
	private static function map_post_seo_fallback( $post_id ) {
		$id = (int) $post_id;
		return array(
			'title'                => (string) get_post_meta( $id, 'rank_math_title', true ),
			'description'          => (string) get_post_meta( $id, 'rank_math_description', true ),
			'focus_keyword'        => (string) get_post_meta( $id, 'rank_math_focus_keyword', true ),
			'canonical_url'        => (string) get_post_meta( $id, 'rank_math_canonical_url', true ),
			'breadcrumb_title'     => (string) get_post_meta( $id, 'rank_math_breadcrumb_title', true ),
			'pillar_content'       => 'on' === (string) get_post_meta( $id, 'rank_math_pillar_content', true ),
			'facebook_title'       => (string) get_post_meta( $id, 'rank_math_facebook_title', true ),
			'facebook_description' => (string) get_post_meta( $id, 'rank_math_facebook_description', true ),
			'facebook_image'       => (string) get_post_meta( $id, 'rank_math_facebook_image', true ),
			'twitter_title'        => (string) get_post_meta( $id, 'rank_math_twitter_title', true ),
			'twitter_description'  => (string) get_post_meta( $id, 'rank_math_twitter_description', true ),
			'twitter_image'        => (string) get_post_meta( $id, 'rank_math_twitter_image', true ),
			'twitter_card_type'    => (string) get_post_meta( $id, 'rank_math_twitter_card_type', true ) ?: 'summary_large_image',
			'schema_type'          => (string) get_post_meta( $id, 'rank_math_rich_snippet', true ) ?: 'article',
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function post_create( $request ) {
		$insert = array_merge(
			array(
				'post_title'   => sanitize_text_field( (string) $request->get_param( 'title' ) ),
				'post_content' => (string) $request->get_param( 'content' ),
				'post_status'  => sanitize_key( (string) $request->get_param( 'status' ) ) ?: 'draft',
				'post_type'    => 'post',
			),
			self::build_post_args_from_request( null, $request )
		);
		if ( null !== $request->get_param( 'excerpt' ) ) {
			$insert['post_excerpt'] = sanitize_textarea_field( (string) $request->get_param( 'excerpt' ) );
		}
		$id = wp_insert_post( $insert, true );
		if ( is_wp_error( $id ) ) {
			return $id;
		}
		self::apply_post_taxonomy_and_meta( $id, $request );
		return new WP_REST_Response( self::serialize_post( get_post( $id ) ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function post_patch( $request ) {
		$id = (int) $request['id'];
		$p  = Webino_Dashboard_Rest_Base::get_post_for_type( $id, 'post' );
		if ( is_wp_error( $p ) ) {
			return $p;
		}
		$ok = Webino_Dashboard_Rest_Base::assert_post_cap( $p, 'edit_post' );
		if ( is_wp_error( $ok ) ) {
			return $ok;
		}
		$args = array_merge(
			array( 'ID' => $id ),
			self::build_post_args_from_request( $p, $request )
		);
		if ( null !== $request->get_param( 'title' ) ) {
			$args['post_title'] = sanitize_text_field( (string) $request->get_param( 'title' ) );
		}
		if ( null !== $request->get_param( 'content' ) ) {
			$args['post_content'] = (string) $request->get_param( 'content' );
		}
		if ( null !== $request->get_param( 'excerpt' ) ) {
			$args['post_excerpt'] = sanitize_textarea_field( (string) $request->get_param( 'excerpt' ) );
		}
		$updated = wp_update_post( $args, true );
		if ( is_wp_error( $updated ) ) {
			return $updated;
		}
		self::apply_post_taxonomy_and_meta( $id, $request );
		return new WP_REST_Response( self::serialize_post( get_post( $id ) ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function post_delete( $request ) {
		$id = (int) $request['id'];
		$r  = wp_delete_post( $id, true );
		if ( ! $r ) {
			return new WP_Error( 'fail', 'Delete failed', array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function tags_list() {
		$terms = get_terms(
			array(
				'taxonomy'   => 'post_tag',
				'hide_empty' => false,
				'number'     => 1000,
			)
		);
		if ( is_wp_error( $terms ) ) {
			return new WP_REST_Response( array( 'items' => array() ) );
		}
		$items = array();
		foreach ( $terms as $t ) {
			$items[] = array(
				'id'    => (int) $t->term_id,
				'name'  => $t->name,
				'slug'  => $t->slug,
				'count' => (int) $t->count,
			);
		}
		return new WP_REST_Response( array( 'items' => $items ) );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function categories_list() {
		$terms = get_terms(
			array(
				'taxonomy'   => 'category',
				'hide_empty' => false,
				'orderby'    => 'name',
				'order'      => 'ASC',
				'number'     => 1000,
			)
		);
		if ( is_wp_error( $terms ) ) {
			return new WP_REST_Response( array( 'items' => array() ) );
		}
		$items = array();
		$with_posts = 0;
		foreach ( $terms as $t ) {
			$link  = get_term_link( $t );
			$count = (int) $t->count;
			if ( $count > 0 ) {
				++$with_posts;
			}
			$items[] = array(
				'id'          => (int) $t->term_id,
				'name'        => $t->name,
				'slug'        => $t->slug,
				'parent'      => (int) $t->parent,
				'description' => $t->description,
				'count'       => $count,
				'url'         => is_wp_error( $link ) ? '' : (string) $link,
				'seo'         => self::map_term_seo_fields( (int) $t->term_id ),
			);
		}
		return new WP_REST_Response(
			array(
				'items' => $items,
				'stats' => array(
					'total'      => count( $items ),
					'with_posts' => $with_posts,
					'empty'      => max( 0, count( $items ) - $with_posts ),
				),
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function categories_create( $request ) {
		$args = array(
			'slug'        => sanitize_title( (string) $request->get_param( 'slug' ) ),
			'description' => (string) $request->get_param( 'description' ),
			'parent'      => max( 0, (int) $request->get_param( 'parent' ) ),
		);
		$r = wp_insert_term(
			sanitize_text_field( (string) $request->get_param( 'name' ) ),
			'category',
			$args
		);
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		self::save_term_seo_from_request( (int) $r['term_id'], $request );
		return new WP_REST_Response( array( 'id' => (int) $r['term_id'] ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function categories_patch( $request ) {
		$id = (int) $request['id'];
		$args = array(
			'name'        => sanitize_text_field( (string) $request->get_param( 'name' ) ),
			'slug'        => sanitize_title( (string) $request->get_param( 'slug' ) ),
			'description' => (string) $request->get_param( 'description' ),
		);
		if ( null !== $request->get_param( 'parent' ) ) {
			$args['parent'] = max( 0, (int) $request->get_param( 'parent' ) );
		}
		$r  = wp_update_term(
			$id,
			'category',
			$args
		);
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		self::save_term_seo_from_request( $id, $request );
		return new WP_REST_Response( array( 'ok' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function categories_delete( $request ) {
		$r = wp_delete_term( (int) $request['id'], 'category' );
		if ( is_wp_error( $r ) || ! $r ) {
			return new WP_Error( 'fail', 'Delete failed', array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param int $post_id Page ID.
	 * @return array<string, string>
	 */
	public static function page_action_urls( $post_id ) {
		$post_id = (int) $post_id;
		$urls    = array(
			'url'           => (string) get_permalink( $post_id ),
			'elementor_url' => '',
			'trash_url'     => (string) wp_nonce_url(
				admin_url( 'post.php?post=' . $post_id . '&action=trash' ),
				'trash-post_' . $post_id
			),
		);
		if ( defined( 'ELEMENTOR_VERSION' ) ) {
			$urls['elementor_url'] = admin_url( 'post.php?post=' . $post_id . '&action=elementor' );
		}
		return $urls;
	}

	/**
	 * @param WP_Post $p Page.
	 * @return array<string, mixed>
	 */
	public static function serialize_page_list_item( $p ) {
		$urls = self::page_action_urls( $p->ID );
		return array(
			'id'            => (int) $p->ID,
			'title'         => $p->post_title,
			'status'        => $p->post_status,
			'date'          => mysql2date( 'c', $p->post_date, false ),
			'excerpt'       => $p->post_excerpt,
			'parent'        => (int) $p->post_parent,
			'url'           => $urls['url'],
			'elementor_url' => $urls['elementor_url'],
			'trash_url'     => $urls['trash_url'],
		);
	}

	/**
	 * @param WP_Post $p Page.
	 * @return array<string, mixed>
	 */
	private static function serialize_page( $p ) {
		$thumb_id = (int) get_post_thumbnail_id( $p->ID );
		$urls     = self::page_action_urls( $p->ID );
		return array(
			'id'                 => (int) $p->ID,
			'title'              => $p->post_title,
			'content'            => $p->post_content,
			'excerpt'            => $p->post_excerpt,
			'status'             => $p->post_status,
			'parent'             => (int) $p->post_parent,
			'featured_image_id'  => $thumb_id,
			'featured_image_url' => $thumb_id ? (string) wp_get_attachment_image_url( $thumb_id, 'medium' ) : '',
			'comment_status'     => $p->comment_status,
			'visibility'         => self::post_visibility_from_post( $p ),
			'password'           => '',
			'date'               => mysql2date( 'c', $p->post_date, false ),
			'url'                => $urls['url'],
			'elementor_url'      => $urls['elementor_url'],
			'trash_url'          => $urls['trash_url'],
			'seo'                => class_exists( 'Webino_Dashboard_AI_Writer', false )
				? Webino_Dashboard_AI_Writer::map_post_seo( (int) $p->ID )
				: self::map_post_seo_fallback( (int) $p->ID ),
			'rank_math_available'=> class_exists( 'RankMath', false ) || defined( 'RANK_MATH_VERSION' ),
			'ai_page_prompt'     => (string) get_post_meta( (int) $p->ID, '_webino_ai_page_prompt', true ),
		);
	}

	/**
	 * @param int             $id Page ID.
	 * @param WP_REST_Request $request Request.
	 * @return true|WP_Error
	 */
	private static function apply_page_meta( $id, $request ) {
		if ( null !== $request->get_param( 'parent' ) ) {
			$parent = (int) $request->get_param( 'parent' );
			$updated = wp_update_post(
				array(
					'ID'          => $id,
					'post_parent' => max( 0, $parent ),
				),
				true
			);
			if ( is_wp_error( $updated ) ) {
				return $updated;
			}
		}

		if ( null !== $request->get_param( 'featured_image_id' ) ) {
			$thumb_id = (int) $request->get_param( 'featured_image_id' );
			if ( $thumb_id > 0 ) {
				set_post_thumbnail( $id, $thumb_id );
			} else {
				delete_post_thumbnail( $id );
			}
		}

		$seo = $request->get_param( 'seo' );
		if ( is_array( $seo ) ) {
			if ( class_exists( 'Webino_Dashboard_AI_Writer', false ) ) {
				Webino_Dashboard_AI_Writer::apply_post_seo( (int) $id, $seo );
			} else {
				self::apply_post_seo_fallback( (int) $id, $seo );
			}
		}

		if ( null !== $request->get_param( 'ai_page_prompt' ) ) {
			update_post_meta( $id, '_webino_ai_page_prompt', sanitize_textarea_field( (string) $request->get_param( 'ai_page_prompt' ) ) );
		} else {
			$json = $request->get_json_params();
			if ( is_array( $json ) && array_key_exists( 'ai_page_prompt', $json ) ) {
				update_post_meta( $id, '_webino_ai_page_prompt', sanitize_textarea_field( (string) $json['ai_page_prompt'] ) );
			}
		}
		return true;
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function page_get( $request ) {
		$p = Webino_Dashboard_Rest_Base::get_post_for_type( (int) $request['id'], 'page' );
		if ( is_wp_error( $p ) ) {
			return $p;
		}
		$ok = Webino_Dashboard_Rest_Base::assert_post_cap( $p, 'edit_page' );
		if ( is_wp_error( $ok ) ) {
			return $ok;
		}
		return new WP_REST_Response( self::serialize_page( $p ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function page_create( $request ) {
		$insert = array_merge(
			array(
				'post_title'   => sanitize_text_field( (string) $request->get_param( 'title' ) ),
				'post_content' => (string) $request->get_param( 'content' ),
				'post_status'  => sanitize_key( (string) $request->get_param( 'status' ) ) ?: 'draft',
				'post_type'    => 'page',
			),
			self::build_post_args_from_request( null, $request )
		);
		if ( null !== $request->get_param( 'excerpt' ) ) {
			$insert['post_excerpt'] = sanitize_textarea_field( (string) $request->get_param( 'excerpt' ) );
		}
		if ( null !== $request->get_param( 'parent' ) ) {
			$insert['post_parent'] = max( 0, (int) $request->get_param( 'parent' ) );
		}
		$id = wp_insert_post( $insert, true );
		if ( is_wp_error( $id ) ) {
			return $id;
		}
		$meta_err = self::apply_page_meta( (int) $id, $request );
		if ( is_wp_error( $meta_err ) ) {
			return $meta_err;
		}
		return new WP_REST_Response( self::serialize_page( get_post( $id ) ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function page_patch( $request ) {
		$id = (int) $request['id'];
		$p  = Webino_Dashboard_Rest_Base::get_post_for_type( $id, 'page' );
		if ( is_wp_error( $p ) ) {
			return $p;
		}
		$ok = Webino_Dashboard_Rest_Base::assert_post_cap( $p, 'edit_page' );
		if ( is_wp_error( $ok ) ) {
			return $ok;
		}
		$args = array_merge(
			array( 'ID' => $id ),
			self::build_post_args_from_request( $p, $request )
		);
		if ( null !== $request->get_param( 'title' ) ) {
			$args['post_title'] = sanitize_text_field( (string) $request->get_param( 'title' ) );
		}
		if ( null !== $request->get_param( 'content' ) ) {
			$args['post_content'] = (string) $request->get_param( 'content' );
		}
		if ( null !== $request->get_param( 'excerpt' ) ) {
			$args['post_excerpt'] = sanitize_textarea_field( (string) $request->get_param( 'excerpt' ) );
		}
		if ( null !== $request->get_param( 'parent' ) ) {
			$args['post_parent'] = max( 0, (int) $request->get_param( 'parent' ) );
		}
		$r = wp_update_post( $args, true );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$meta_err = self::apply_page_meta( $id, $request );
		if ( is_wp_error( $meta_err ) ) {
			return $meta_err;
		}
		return new WP_REST_Response( self::serialize_page( get_post( $id ) ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function page_delete( $request ) {
		$id = (int) $request['id'];
		$p  = Webino_Dashboard_Rest_Base::get_post_for_type( $id, 'page' );
		if ( is_wp_error( $p ) ) {
			return $p;
		}
		$ok = Webino_Dashboard_Rest_Base::assert_post_cap( $p, 'delete_page' );
		if ( is_wp_error( $ok ) ) {
			return $ok;
		}
		$r = wp_delete_post( $id, true );
		if ( ! $r ) {
			return new WP_Error( 'fail', __( 'Delete failed.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function media_upload( $request ) {
		if ( empty( $_FILES['file'] ) ) {
			return new WP_Error( 'no_file', __( 'No file uploaded.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		require_once ABSPATH . 'wp-admin/includes/file.php';
		require_once ABSPATH . 'wp-admin/includes/media.php';
		require_once ABSPATH . 'wp-admin/includes/image.php';
		$aid = media_handle_upload( 'file', 0 );
		if ( is_wp_error( $aid ) ) {
			return $aid;
		}
		self::apply_media_term_assignments( (int) $aid, $request, true );
		return new WP_REST_Response(
			array(
				'id'  => (int) $aid,
				'url' => (string) wp_get_attachment_url( (int) $aid ),
			),
			201
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function media_delete( $request ) {
		if ( ! wp_delete_attachment( (int) $request['id'], true ) ) {
			return new WP_Error( 'fail', 'Delete failed', array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * Assign media categories / folder to an attachment.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function media_patch( $request ) {
		$id = (int) $request['id'];
		if ( ! get_post( $id ) || 'attachment' !== get_post_type( $id ) ) {
			return new WP_Error( 'not_found', __( 'Attachment not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}

		$post_update = array( 'ID' => $id );
		$has_update  = false;

		if ( null !== $request->get_param( 'title' ) ) {
			$post_update['post_title'] = sanitize_text_field( (string) $request->get_param( 'title' ) );
			$has_update                = true;
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$post_update['post_name'] = sanitize_title( (string) $request->get_param( 'slug' ) );
			$has_update               = true;
		}
		if ( null !== $request->get_param( 'caption' ) ) {
			$post_update['post_excerpt'] = sanitize_textarea_field( (string) $request->get_param( 'caption' ) );
			$has_update                  = true;
		}
		if ( null !== $request->get_param( 'description' ) ) {
			$post_update['post_content'] = sanitize_textarea_field( (string) $request->get_param( 'description' ) );
			$has_update                  = true;
		}
		if ( $has_update ) {
			$r = wp_update_post( $post_update, true );
			if ( is_wp_error( $r ) ) {
				return $r;
			}
		}

		if ( null !== $request->get_param( 'alt_text' ) ) {
			update_post_meta( $id, '_wp_attachment_image_alt', sanitize_text_field( (string) $request->get_param( 'alt_text' ) ) );
		}

		self::apply_media_term_assignments( $id, $request );

		return new WP_REST_Response( self::serialize_media_attachment( $id ) );
	}

	/**
	 * Assign folder/category/tag terms from request params.
	 *
	 * @param int             $id          Attachment ID.
	 * @param WP_REST_Request $request     Request.
	 * @param bool            $from_upload Whether this is a multipart upload.
	 * @return void
	 */
	private static function apply_media_term_assignments( $id, $request, $from_upload = false ) {
		$cats = $request->get_param( 'category_ids' );
		if ( ! is_array( $cats ) && $from_upload && ! empty( $_POST['category_ids'] ) ) {
			$decoded = json_decode( wp_unslash( (string) $_POST['category_ids'] ), true );
			if ( is_array( $decoded ) ) {
				$cats = $decoded;
			}
		}
		if ( is_array( $cats ) && taxonomy_exists( 'webino_media_category' ) ) {
			$ids = array_values( array_filter( array_map( 'intval', $cats ) ) );
			wp_set_object_terms( $id, $ids, 'webino_media_category', false );
		}

		$has_folder = null !== $request->get_param( 'folder_id' );
		$fid        = $request->get_param( 'folder_id' );
		if ( ! $has_folder && $from_upload && isset( $_POST['folder_id'] ) ) {
			$has_folder = true;
			$fid        = sanitize_text_field( wp_unslash( (string) $_POST['folder_id'] ) );
		}
		if ( $has_folder && taxonomy_exists( 'webino_media_folder' ) ) {
			if ( null === $fid || '' === $fid ) {
				wp_set_object_terms( $id, array(), 'webino_media_folder', false );
			} else {
				$fid = (int) $fid;
				if ( $fid > 0 ) {
					wp_set_object_terms( $id, array( $fid ), 'webino_media_folder', false );
				}
			}
		}

		$tags = $request->get_param( 'tag_ids' );
		if ( ! is_array( $tags ) && $from_upload && ! empty( $_POST['tag_ids'] ) ) {
			$decoded = json_decode( wp_unslash( (string) $_POST['tag_ids'] ), true );
			if ( is_array( $decoded ) ) {
				$tags = $decoded;
			}
		}
		if ( is_array( $tags ) && taxonomy_exists( 'webino_media_tag' ) ) {
			$ids = array_values( array_filter( array_map( 'intval', $tags ) ) );
			wp_set_object_terms( $id, $ids, 'webino_media_tag', false );
		}
	}

	/**
	 * Serialize attachment for API responses.
	 *
	 * @param int $aid Attachment ID.
	 * @return array<string, mixed>
	 */
	public static function serialize_media_attachment( $aid ) {
		$post = get_post( $aid );
		if ( ! $post || 'attachment' !== $post->post_type ) {
			return array();
		}

		$cats  = taxonomy_exists( 'webino_media_category' )
			? wp_get_post_terms( $aid, 'webino_media_category', array( 'fields' => 'all' ) ) : array();
		$folds = taxonomy_exists( 'webino_media_folder' )
			? wp_get_post_terms( $aid, 'webino_media_folder', array( 'fields' => 'all' ) ) : array();
		$tags  = taxonomy_exists( 'webino_media_tag' )
			? wp_get_post_terms( $aid, 'webino_media_tag', array( 'fields' => 'all' ) ) : array();
		if ( is_wp_error( $cats ) ) {
			$cats = array();
		}
		if ( is_wp_error( $folds ) ) {
			$folds = array();
		}
		if ( is_wp_error( $tags ) ) {
			$tags = array();
		}

		return array(
			'id'          => (int) $aid,
			'title'       => get_the_title( $aid ),
			'slug'        => $post->post_name,
			'url'         => wp_get_attachment_url( $aid ),
			'mime'        => get_post_mime_type( $aid ),
			'caption'     => $post->post_excerpt,
			'description' => $post->post_content,
			'alt_text'    => (string) get_post_meta( $aid, '_wp_attachment_image_alt', true ),
			'categories'  => array_map( array( __CLASS__, 'serialize_media_term' ), $cats ),
			'folders'     => array_map( array( __CLASS__, 'serialize_media_term' ), $folds ),
			'tags'        => array_map( array( __CLASS__, 'serialize_media_term' ), $tags ),
		);
	}

	/**
	 * @param WP_Term $term Term.
	 * @return array<string, mixed>
	 */
	public static function serialize_media_term( $term ) {
		return array(
			'id'          => (int) $term->term_id,
			'name'        => $term->name,
			'slug'        => $term->slug,
			'parent'      => (int) $term->parent,
			'description' => $term->description,
			'count'       => (int) $term->count,
		);
	}

	/**
	 * Resolve taxonomy slug from media term kind.
	 *
	 * @param string $kind folder|category|tag.
	 * @return string
	 */
	private static function media_term_taxonomy( $kind ) {
		if ( 'folder' === $kind ) {
			return 'webino_media_folder';
		}
		if ( 'category' === $kind ) {
			return 'webino_media_category';
		}
		if ( 'tag' === $kind ) {
			return 'webino_media_tag';
		}
		return '';
	}

	/**
	 * List media category + folder terms.
	 *
	 * @return WP_REST_Response
	 */
	public static function media_terms_list() {
		$categories = array();
		$folders    = array();
		$tags       = array();

		if ( taxonomy_exists( 'webino_media_category' ) ) {
			$terms = get_terms( array( 'taxonomy' => 'webino_media_category', 'hide_empty' => false ) );
			if ( ! is_wp_error( $terms ) ) {
				foreach ( $terms as $t ) {
					$categories[] = self::serialize_media_term( $t );
				}
			}
		}
		if ( taxonomy_exists( 'webino_media_folder' ) ) {
			$terms = get_terms(
				array(
					'taxonomy'   => 'webino_media_folder',
					'hide_empty' => false,
				)
			);
			if ( ! is_wp_error( $terms ) ) {
				foreach ( $terms as $t ) {
					$folders[] = self::serialize_media_term( $t );
				}
			}
		}
		if ( taxonomy_exists( 'webino_media_tag' ) ) {
			$terms = get_terms(
				array(
					'taxonomy'   => 'webino_media_tag',
					'hide_empty' => false,
				)
			);
			if ( ! is_wp_error( $terms ) ) {
				foreach ( $terms as $t ) {
					$tags[] = self::serialize_media_term( $t );
				}
			}
		}
		return new WP_REST_Response(
			array(
				'categories' => $categories,
				'folders'    => $folders,
				'tags'       => $tags,
			)
		);
	}

	/**
	 * Create a media category or folder term.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function media_terms_create( $request ) {
		$kind        = sanitize_key( (string) $request->get_param( 'kind' ) );
		$name        = sanitize_text_field( (string) $request->get_param( 'name' ) );
		$parent      = (int) $request->get_param( 'parent' );
		$slug        = sanitize_title( (string) $request->get_param( 'slug' ) );
		$description = sanitize_textarea_field( (string) $request->get_param( 'description' ) );
		if ( '' === $name ) {
			return new WP_Error( 'invalid', __( 'Name required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}

		$taxonomy = self::media_term_taxonomy( $kind );
		if ( '' === $taxonomy || ! taxonomy_exists( $taxonomy ) ) {
			return new WP_Error( 'invalid', __( 'kind must be folder, category, or tag.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}

		$args = array();
		if ( '' !== $slug ) {
			$args['slug'] = $slug;
		} else {
			$args['slug'] = sanitize_title( $name );
		}
		if ( '' !== $description ) {
			$args['description'] = $description;
		}
		if ( 'tag' !== $kind && $parent > 0 ) {
			$args['parent'] = $parent;
		}

		$r = wp_insert_term( $name, $taxonomy, $args );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$term = get_term( (int) $r['term_id'], $taxonomy );
		return new WP_REST_Response( self::serialize_media_term( $term ), 201 );
	}

	/**
	 * Update a media term.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function media_terms_patch( $request ) {
		$kind     = sanitize_key( (string) $request->get_param( 'kind' ) );
		$term_id  = (int) $request['id'];
		$taxonomy = self::media_term_taxonomy( $kind );
		if ( '' === $taxonomy ) {
			return new WP_Error( 'invalid', __( 'kind must be folder, category, or tag.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$term = get_term( $term_id, $taxonomy );
		if ( ! $term || is_wp_error( $term ) ) {
			return new WP_Error( 'not_found', __( 'Term not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}

		$args = array();
		if ( null !== $request->get_param( 'name' ) ) {
			$args['name'] = sanitize_text_field( (string) $request->get_param( 'name' ) );
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$args['slug'] = sanitize_title( (string) $request->get_param( 'slug' ) );
		}
		if ( null !== $request->get_param( 'description' ) ) {
			$args['description'] = sanitize_textarea_field( (string) $request->get_param( 'description' ) );
		}
		if ( 'tag' !== $kind && null !== $request->get_param( 'parent' ) ) {
			$args['parent'] = (int) $request->get_param( 'parent' );
		}
		if ( array() === $args ) {
			return new WP_REST_Response( self::serialize_media_term( $term ) );
		}

		$r = wp_update_term( $term_id, $taxonomy, $args );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$updated = get_term( $term_id, $taxonomy );
		return new WP_REST_Response( self::serialize_media_term( $updated ) );
	}

	/**
	 * Delete a media term.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function media_terms_delete( $request ) {
		$kind     = sanitize_key( (string) $request->get_param( 'kind' ) );
		$term_id  = (int) $request['id'];
		$taxonomy = self::media_term_taxonomy( $kind );
		if ( '' === $taxonomy ) {
			return new WP_Error( 'invalid', __( 'kind must be folder, category, or tag.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$term = get_term( $term_id, $taxonomy );
		if ( ! $term || is_wp_error( $term ) ) {
			return new WP_Error( 'not_found', __( 'Term not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$r = wp_delete_term( $term_id, $taxonomy );
		if ( is_wp_error( $r ) || ! $r ) {
			return new WP_Error( 'fail', __( 'Delete failed.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WP_Term                $t            Term.
	 * @param array<int,string>|null $parent_names Optional id => name map.
	 * @return array<string,mixed>
	 */
	private static function map_product_category_item( $t, $parent_names = null ) {
		$id       = (int) $t->term_id;
		$thumb_id = (int) get_term_meta( $id, 'thumbnail_id', true );

		$views_raw = get_term_meta( $id, 'post_views_count', true );
		if ( '' === $views_raw || false === $views_raw ) {
			$views_raw = get_term_meta( $id, 'views', true );
		}
		$views = ( '' !== $views_raw && false !== $views_raw ) ? (int) $views_raw : null;

		$parent = (int) $t->parent;
		$parent_name = '';
		if ( $parent > 0 ) {
			if ( is_array( $parent_names ) && isset( $parent_names[ $parent ] ) ) {
				$parent_name = $parent_names[ $parent ];
			} else {
				$pterm = get_term( $parent, 'product_cat' );
				$parent_name = ( $pterm && ! is_wp_error( $pterm ) ) ? $pterm->name : '';
			}
		}

		$link = get_term_link( $t );

		$item = array(
			'id'            => $id,
			'name'          => $t->name,
			'slug'          => $t->slug,
			'description'   => $t->description,
			'parent'        => $parent,
			'parent_name'   => $parent_name,
			'count'         => (int) $t->count,
			'thumbnail_id'  => $thumb_id > 0 ? $thumb_id : null,
			'thumbnail_url' => $thumb_id > 0 ? (string) wp_get_attachment_image_url( $thumb_id, 'thumbnail' ) : '',
			'views'         => $views,
			'url'           => is_wp_error( $link ) ? '' : (string) $link,
			'seo'           => self::map_term_seo_fields( $id ),
		);
		return $item;
	}

	/**
	 * Rank Math term meta for brand/category editors.
	 *
	 * @param int $term_id Term ID.
	 * @return array<string,mixed>
	 */
	private static function map_term_seo_fields( $term_id ) {
		if ( class_exists( 'Webino_Dashboard_AI_Writer', false ) ) {
			return Webino_Dashboard_AI_Writer::map_term_seo( (int) $term_id );
		}
		$id = (int) $term_id;
		return array(
			'title'                => (string) get_term_meta( $id, 'rank_math_title', true ),
			'description'          => (string) get_term_meta( $id, 'rank_math_description', true ),
			'focus_keyword'        => (string) get_term_meta( $id, 'rank_math_focus_keyword', true ),
			'facebook_title'       => (string) get_term_meta( $id, 'rank_math_facebook_title', true ),
			'facebook_description' => (string) get_term_meta( $id, 'rank_math_facebook_description', true ),
			'schema_type'          => (string) get_term_meta( $id, 'rank_math_rich_snippet', true ) ?: 'collectionpage',
		);
	}

	/**
	 * @param int             $term_id Term ID.
	 * @param WP_REST_Request $request Request.
	 * @return void
	 */
	private static function save_term_seo_from_request( $term_id, $request ) {
		$seo = $request->get_param( 'seo' );
		if ( ! is_array( $seo ) ) {
			return;
		}
		if ( class_exists( 'Webino_Dashboard_AI_Writer', false ) ) {
			Webino_Dashboard_AI_Writer::apply_term_seo( (int) $term_id, $seo );
			return;
		}
		$map = array(
			'title'                => 'rank_math_title',
			'description'          => 'rank_math_description',
			'focus_keyword'        => 'rank_math_focus_keyword',
			'facebook_title'       => 'rank_math_facebook_title',
			'facebook_description' => 'rank_math_facebook_description',
			'schema_type'          => 'rank_math_rich_snippet',
		);
		foreach ( $map as $key => $meta ) {
			if ( array_key_exists( $key, $seo ) ) {
				update_term_meta( (int) $term_id, $meta, sanitize_text_field( (string) $seo[ $key ] ) );
			}
		}
	}

	/**
	 * @param array<string,mixed> $a Item A.
	 * @param array<string,mixed> $b Item B.
	 * @param string              $sort Sort key.
	 * @return int
	 */
	private static function compare_product_category_items( $a, $b, $sort ) {
		switch ( $sort ) {
			case 'name_desc':
				return strcasecmp( (string) $b['name'], (string) $a['name'] );
			case 'count_desc':
				return ( (int) $b['count'] ) <=> ( (int) $a['count'] );
			case 'count_asc':
				return ( (int) $a['count'] ) <=> ( (int) $b['count'] );
			case 'name_asc':
			default:
				return strcasecmp( (string) $a['name'], (string) $b['name'] );
		}
	}

	/**
	 * @param int                  $term_id Term ID.
	 * @param WP_REST_Request|null $request Request for thumbnail_id.
	 * @return void
	 */
	private static function product_categories_save_thumbnail_meta( $term_id, $request ) {
		if ( ! $request || null === $request->get_param( 'thumbnail_id' ) ) {
			return;
		}
		$thumb_id = max( 0, (int) $request->get_param( 'thumbnail_id' ) );
		if ( $thumb_id > 0 ) {
			update_term_meta( $term_id, 'thumbnail_id', $thumb_id );
		} else {
			delete_term_meta( $term_id, 'thumbnail_id' );
		}
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function product_categories_list( $request ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return new WP_REST_Response( array( 'items' => array(), 'found' => 0 ) );
		}
		$terms = get_terms(
			array(
				'taxonomy'   => 'product_cat',
				'hide_empty' => false,
			)
		);
		if ( is_wp_error( $terms ) ) {
			return new WP_REST_Response( array( 'items' => array(), 'found' => 0 ) );
		}

		$search = sanitize_text_field( (string) $request->get_param( 'search' ) );
		$sort   = sanitize_key( (string) ( $request->get_param( 'sort' ) ?: 'name_asc' ) );
		$parent_param = $request->get_param( 'parent' );
		$has_parent_filter = null !== $parent_param && '' !== (string) $parent_param;
		$parent_filter = $has_parent_filter ? (int) $parent_param : null;

		$parent_names = array();
		foreach ( $terms as $t ) {
			$parent_names[ (int) $t->term_id ] = $t->name;
		}

		$items = array();
		foreach ( $terms as $t ) {
			if ( '' !== $search ) {
				$hay = strtolower( $t->name . ' ' . $t->slug );
				if ( false === strpos( $hay, strtolower( $search ) ) ) {
					continue;
				}
			}
			if ( $has_parent_filter && (int) $t->parent !== $parent_filter ) {
				continue;
			}
			$items[] = self::map_product_category_item( $t, $parent_names );
		}

		usort(
			$items,
			function ( $a, $b ) use ( $sort ) {
				return self::compare_product_category_items( $a, $b, $sort );
			}
		);

		return new WP_REST_Response(
			array(
				'items' => $items,
				'found' => count( $items ),
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_category_get( $request ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return new WP_Error( 'no_tax', __( 'Taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$t = get_term( (int) $request['id'], 'product_cat' );
		if ( ! $t || is_wp_error( $t ) ) {
			return new WP_Error( 'not_found', __( 'Category not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( self::map_product_category_item( $t ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_category_create( $request ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return new WP_Error( 'no_tax', __( 'Taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$name = sanitize_text_field( (string) $request->get_param( 'name' ) );
		if ( '' === $name ) {
			return new WP_Error( 'invalid', __( 'Name required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$slug   = sanitize_title( (string) ( $request->get_param( 'slug' ) ?: $name ) );
		$parent = max( 0, (int) $request->get_param( 'parent' ) );
		$args   = array(
			'slug'        => $slug,
			'description' => (string) $request->get_param( 'description' ),
		);
		if ( $parent > 0 ) {
			$args['parent'] = $parent;
		}
		$r = wp_insert_term( $name, 'product_cat', $args );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$term_id = (int) $r['term_id'];
		self::product_categories_save_thumbnail_meta( $term_id, $request );
		self::save_term_seo_from_request( $term_id, $request );
		$t = get_term( $term_id, 'product_cat' );
		return new WP_REST_Response(
			array(
				'id'   => $term_id,
				'item' => ( $t && ! is_wp_error( $t ) ) ? self::map_product_category_item( $t ) : null,
			),
			201
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_category_patch( $request ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return new WP_Error( 'no_tax', __( 'Taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$id = (int) $request['id'];
		if ( ! get_term( $id, 'product_cat' ) ) {
			return new WP_Error( 'not_found', __( 'Category not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$args = array();
		if ( null !== $request->get_param( 'name' ) ) {
			$args['name'] = sanitize_text_field( (string) $request->get_param( 'name' ) );
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$args['slug'] = sanitize_title( (string) $request->get_param( 'slug' ) );
		}
		if ( null !== $request->get_param( 'description' ) ) {
			$args['description'] = (string) $request->get_param( 'description' );
		}
		if ( null !== $request->get_param( 'parent' ) ) {
			$args['parent'] = max( 0, (int) $request->get_param( 'parent' ) );
		}
		if ( array() !== $args ) {
			$r = wp_update_term( $id, 'product_cat', $args );
			if ( is_wp_error( $r ) ) {
				return $r;
			}
		}
		self::product_categories_save_thumbnail_meta( $id, $request );
		self::save_term_seo_from_request( $id, $request );
		$t = get_term( $id, 'product_cat' );
		return new WP_REST_Response(
			array(
				'ok'   => true,
				'item' => ( $t && ! is_wp_error( $t ) ) ? self::map_product_category_item( $t ) : null,
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_category_delete( $request ) {
		if ( ! taxonomy_exists( 'product_cat' ) ) {
			return new WP_Error( 'no_tax', __( 'Taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$id = (int) $request['id'];
		$r   = wp_delete_term( $id, 'product_cat' );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		if ( ! $r ) {
			return new WP_Error( 'not_found', __( 'Term not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param object|array|int $attr Attribute row or ID.
	 * @return array<string,mixed>
	 */
	public static function map_global_attribute_item( $attr ) {
		$row = null;
		if ( is_numeric( $attr ) && function_exists( 'wc_get_attribute' ) ) {
			$row = wc_get_attribute( (int) $attr );
		} elseif ( is_object( $attr ) ) {
			$row = $attr;
		} elseif ( is_array( $attr ) ) {
			$row = (object) $attr;
		}
		if ( ! $row ) {
			return array();
		}
		$id   = isset( $row->id ) ? (int) $row->id : ( isset( $row->attribute_id ) ? (int) $row->attribute_id : 0 );
		$slug = isset( $row->slug ) ? (string) $row->slug : ( isset( $row->attribute_name ) ? (string) $row->attribute_name : '' );
		$type = isset( $row->type ) ? (string) $row->type : ( isset( $row->attribute_type ) ? (string) $row->attribute_type : 'select' );
		$label = isset( $row->name ) ? (string) $row->name : ( isset( $row->attribute_label ) ? (string) $row->attribute_label : $slug );
		$order_by = isset( $row->order_by ) ? (string) $row->order_by : ( isset( $row->attribute_orderby ) ? (string) $row->attribute_orderby : 'menu_order' );
		$has_archives = isset( $row->has_archives ) ? (bool) $row->has_archives : ( isset( $row->attribute_public ) ? (bool) (int) $row->attribute_public : false );
		$taxonomy     = self::resolve_attribute_taxonomy( $id, $slug );
		$term_count   = 0;
		if ( $taxonomy && taxonomy_exists( $taxonomy ) ) {
			$count = wp_count_terms(
				array(
					'taxonomy'   => $taxonomy,
					'hide_empty' => false,
				)
			);
			$term_count = is_wp_error( $count ) ? 0 : (int) $count;
		}
		$show_label = true;
		if ( class_exists( 'Webino_Dashboard_Variation_Swatches', false ) ) {
			$show_label = Webino_Dashboard_Variation_Swatches::show_swatch_label( $id );
		}
		return array(
			'id'                => $id,
			'label'             => $label,
			'slug'              => $slug,
			'type'              => self::sanitize_attribute_type( $type ),
			'order_by'          => $order_by,
			'has_archives'      => $has_archives,
			'show_swatch_label' => $show_label,
			'taxonomy'          => $taxonomy,
			'term_count'        => $term_count,
		);
	}

	/**
	 * @param int             $attribute_id Attribute ID.
	 * @param WP_REST_Request $request Request.
	 * @return void
	 */
	private static function maybe_save_show_swatch_label( $attribute_id, $request ) {
		if ( null === $request->get_param( 'show_swatch_label' ) ) {
			return;
		}
		if ( ! class_exists( 'Webino_Dashboard_Variation_Swatches', false ) ) {
			return;
		}
		Webino_Dashboard_Variation_Swatches::set_show_swatch_label(
			(int) $attribute_id,
			(bool) rest_sanitize_boolean( $request->get_param( 'show_swatch_label' ) )
		);
	}

	/**
	 * @param string $type Attribute type.
	 * @return string
	 */
	private static function sanitize_attribute_type( $type ) {
		$type = sanitize_key( (string) $type );
		// YITH WooCommerce Color and Label Swatches aliases.
		if ( 'colorpicker' === $type ) {
			$type = 'color';
		} elseif ( in_array( $type, array( 'label', 'radio' ), true ) ) {
			$type = 'button';
		}
		$allowed = array( 'select', 'text', 'color', 'image', 'button' );
		return in_array( $type, $allowed, true ) ? $type : 'select';
	}

	/**
	 * Persist type using YITH-registered keys when available.
	 *
	 * @param string $type Sanitized dashboard type.
	 * @return string
	 */
	private static function to_wc_attribute_type( $type ) {
		$type  = self::sanitize_attribute_type( $type );
		$types = function_exists( 'wc_get_attribute_types' ) ? wc_get_attribute_types() : array();
		if ( ! is_array( $types ) ) {
			$types = array();
		}
		if ( 'color' === $type && isset( $types['colorpicker'] ) ) {
			return 'colorpicker';
		}
		if ( 'button' === $type && isset( $types['label'] ) && ! isset( $types['button'] ) ) {
			return 'label';
		}
		return $type;
	}

	/**
	 * Non-empty Latin slug for global attribute taxonomies (Persian labels sanitize to empty).
	 *
	 * @param string $name  Raw attribute name or pa_* key.
	 * @param string $label Human-readable label fallback.
	 * @return string
	 */
	private static function latin_attribute_slug( $name, $label = '' ) {
		$raw = (string) $name;
		if ( 0 === strpos( $raw, 'pa_' ) ) {
			$raw = substr( $raw, 3 );
		}
		if ( '' === $raw && '' !== (string) $label ) {
			$raw = (string) $label;
		}
		$slug = function_exists( 'wc_sanitize_taxonomy_name' )
			? wc_sanitize_taxonomy_name( $raw )
			: sanitize_title( $raw );
		if ( '' === $slug || 'pa' === $slug || 'pa_' === $slug ) {
			$slug = 'a' . substr( md5( (string) $name . '|' . (string) $label ), 0, 8 );
		}
		if ( function_exists( 'wc_get_attribute_slug_max_byte_length' ) ) {
			$max = (int) wc_get_attribute_slug_max_byte_length();
			if ( $max > 0 && strlen( $slug ) > $max ) {
				$slug = substr( $slug, 0, $max );
			}
		}
		return $slug;
	}

	/**
	 * Resolve WooCommerce attribute taxonomy name (never invent empty pa_*).
	 *
	 * @param int    $attr_id Attribute ID.
	 * @param string $slug    Raw slug from attribute row.
	 * @return string
	 */
	private static function resolve_attribute_taxonomy( $attr_id, $slug = '' ) {
		$attr_id = (int) $attr_id;
		if ( $attr_id > 0 && function_exists( 'wc_attribute_taxonomy_name_by_id' ) ) {
			$tax = wc_attribute_taxonomy_name_by_id( $attr_id );
			if ( is_string( $tax ) && '' !== $tax ) {
				return $tax;
			}
		}
		$slug = (string) $slug;
		$raw  = $slug;
		if ( 0 === strpos( $slug, 'pa_' ) ) {
			$slug = substr( $slug, 3 );
			$raw  = $slug;
		}
		$slug = function_exists( 'wc_sanitize_taxonomy_name' )
			? wc_sanitize_taxonomy_name( $slug )
			: sanitize_title( $slug );
		if ( '' === $slug ) {
			$slug = self::latin_attribute_slug( $raw, $raw );
		}
		if ( '' === $slug ) {
			return '';
		}
		if ( function_exists( 'wc_attribute_taxonomy_name' ) ) {
			return wc_attribute_taxonomy_name( $slug );
		}
		return 'pa_' . $slug;
	}

	/**
	 * True when an attribute key survives sanitize_title unchanged (no DB/taxonomy lookup).
	 *
	 * @param string $name Attribute or pa_* taxonomy name.
	 * @return bool
	 */
	private static function attribute_key_is_sanitize_stable( $name ) {
		$name = (string) $name;
		if ( '' === $name ) {
			return false;
		}
		$san = sanitize_title( $name );
		if ( '' === $san || 'pa' === $san || 'pa_' === $san ) {
			return false;
		}
		return $san === $name;
	}

	/**
	 * True when a taxonomy name survives WooCommerce sanitize_title unchanged.
	 *
	 * @param string $name Taxonomy name (usually pa_*).
	 * @return bool
	 */
	private static function is_sanitize_stable_taxonomy_name( $name ) {
		if ( ! self::attribute_key_is_sanitize_stable( $name ) ) {
			return false;
		}
		return taxonomy_exists( (string) $name );
	}

	/**
	 * Register taxonomy and return a validated global attribute context.
	 *
	 * @param string $taxonomy pa_* taxonomy name.
	 * @param int    $aid      Attribute ID.
	 * @param string $label    Human-readable label.
	 * @return array{taxonomy:string,attribute_id:int}
	 */
	private static function finalize_global_attribute_context( $taxonomy, $aid, $label = '' ) {
		$empty = array(
			'taxonomy'     => '',
			'attribute_id' => 0,
		);
		$taxonomy = (string) $taxonomy;
		$aid        = (int) $aid;
		if ( '' === $taxonomy || $aid <= 0 || ! self::attribute_key_is_sanitize_stable( $taxonomy ) ) {
			return $empty;
		}
		self::register_global_attribute_taxonomy_if_needed( $taxonomy, $label );
		if ( ! taxonomy_exists( $taxonomy ) ) {
			return $empty;
		}
		return array(
			'taxonomy'     => $taxonomy,
			'attribute_id' => $aid,
		);
	}

	/**
	 * Attribute ID for a global pa_* taxonomy.
	 *
	 * @param string $taxonomy Taxonomy name.
	 * @return int
	 */
	private static function attribute_id_from_taxonomy( $taxonomy ) {
		if ( ! function_exists( 'wc_get_attribute_taxonomies' ) ) {
			return 0;
		}
		$taxonomy = (string) $taxonomy;
		$bare       = 0 === strpos( $taxonomy, 'pa_' ) ? substr( $taxonomy, 3 ) : $taxonomy;
		foreach ( wc_get_attribute_taxonomies() as $tax ) {
			if ( $tax->attribute_name === $bare ) {
				return (int) $tax->attribute_id;
			}
		}
		return 0;
	}

	/**
	 * Human-readable option labels for a parent product attribute.
	 *
	 * @param WC_Product           $parent Parent product.
	 * @param WC_Product_Attribute $attr   Attribute object.
	 * @return array<int,string>
	 */
	private static function parent_attribute_option_labels( $parent, $attr ) {
		$labels = array();
		if ( ! $parent || ! is_a( $attr, 'WC_Product_Attribute' ) ) {
			return $labels;
		}
		if ( $attr->is_taxonomy() ) {
			$pid = (int) $parent->get_id();
			if ( $pid > 0 && function_exists( 'wc_get_product_terms' ) ) {
				$names = wc_get_product_terms( $pid, $attr->get_name(), array( 'fields' => 'names' ) );
				if ( ! is_wp_error( $names ) && is_array( $names ) ) {
					foreach ( $names as $name ) {
						$name = (string) $name;
						if ( '' !== $name ) {
							$labels[] = $name;
						}
					}
				}
			}
			if ( array() === $labels ) {
				foreach ( (array) $attr->get_options() as $term_id ) {
					if ( is_numeric( $term_id ) ) {
						$term = get_term( (int) $term_id, $attr->get_name() );
						if ( $term && ! is_wp_error( $term ) ) {
							$labels[] = (string) $term->name;
						}
					} else {
						$opt = (string) $term_id;
						if ( '' !== $opt ) {
							$labels[] = $opt;
						}
					}
				}
			}
			return $labels;
		}
		foreach ( (array) $attr->get_options() as $opt ) {
			$opt = (string) $opt;
			if ( '' !== $opt ) {
				$labels[] = $opt;
			}
		}
		return $labels;
	}

	/**
	 * Option labels/slugs for a parent variation axis (labels, slugs, and get_variation_attributes fallback).
	 *
	 * @param WC_Product           $parent   Parent product.
	 * @param WC_Product_Attribute $attr     Attribute object.
	 * @param string               $axis_key Parent attribute array key.
	 * @return array<int,string>
	 */
	private static function parent_variation_axis_option_values( $parent, $attr, $axis_key = '' ) {
		$values = array();
		if ( ! $parent || ! is_a( $attr, 'WC_Product_Attribute' ) ) {
			return $values;
		}
		foreach ( self::parent_attribute_option_labels( $parent, $attr ) as $opt ) {
			$opt = (string) $opt;
			if ( '' !== $opt ) {
				$values[] = $opt;
			}
		}
		if ( method_exists( $attr, 'get_slugs' ) ) {
			foreach ( (array) $attr->get_slugs() as $slug ) {
				$slug = (string) $slug;
				if ( '' !== $slug ) {
					$values[] = $slug;
				}
			}
		}
		$axes = $parent->get_variation_attributes();
		if ( is_array( $axes ) ) {
			$keys = array();
			$axis_key = (string) $axis_key;
			if ( '' !== $axis_key ) {
				$keys[] = $axis_key;
			}
			$name = (string) $attr->get_name();
			if ( '' !== $name && ! in_array( $name, $keys, true ) ) {
				$keys[] = $name;
			}
			foreach ( $keys as $key ) {
				if ( ! isset( $axes[ $key ] ) || ! is_array( $axes[ $key ] ) ) {
					continue;
				}
				foreach ( $axes[ $key ] as $opt ) {
					$opt = (string) $opt;
					if ( '' !== $opt ) {
						$values[] = $opt;
					}
				}
			}
		}
		return array_values( array_unique( $values ) );
	}

	/**
	 * Assign variation taxonomy term IDs to the parent product (WooCommerce expects this for combos).
	 *
	 * @param WC_Product $parent Variable parent.
	 * @return void
	 */
	private static function sync_parent_variation_taxonomy_terms( $parent ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return;
		}
		$parent_id = (int) $parent->get_id();
		if ( $parent_id <= 0 ) {
			return;
		}
		foreach ( $parent->get_attributes() as $axis_key => $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) || ! $attr->get_variation() || ! $attr->is_taxonomy() ) {
				continue;
			}
			$term_ids = self::resolve_variation_taxonomy_term_ids( $parent, $attr, (string) $axis_key );
			if ( array() !== $term_ids ) {
				wp_set_object_terms( $parent_id, $term_ids, $attr->get_name() );
			}
		}
	}

	/**
	 * Resolve global attribute term IDs from numeric options, labels, or slugs.
	 *
	 * @param WC_Product           $parent   Variable parent.
	 * @param WC_Product_Attribute $attr     Attribute object.
	 * @param string               $axis_key Parent attribute array key.
	 * @return array<int,int>
	 */
	private static function resolve_variation_taxonomy_term_ids( $parent, $attr, $axis_key = '' ) {
		$term_ids = array();
		if ( ! $parent || ! is_a( $attr, 'WC_Product_Attribute' ) || ! $attr->is_taxonomy() ) {
			return $term_ids;
		}
		$tax = (string) $attr->get_name();
		if ( ! taxonomy_exists( $tax ) ) {
			return $term_ids;
		}
		$seen = array();
		$add  = static function ( $term_id ) use ( &$term_ids, &$seen ) {
			$term_id = (int) $term_id;
			if ( $term_id <= 0 || isset( $seen[ $term_id ] ) ) {
				return;
			}
			$seen[ $term_id ] = true;
			$term_ids[]         = $term_id;
		};
		foreach ( (array) $attr->get_options() as $opt ) {
			if ( is_numeric( $opt ) && (int) $opt > 0 ) {
				$add( (int) $opt );
				continue;
			}
			$slug = self::ensure_term_slug( $tax, (string) $opt );
			if ( '' === $slug ) {
				continue;
			}
			$term = get_term_by( 'slug', $slug, $tax );
			if ( $term && ! is_wp_error( $term ) ) {
				$add( (int) $term->term_id );
			}
		}
		foreach ( self::parent_variation_axis_option_values( $parent, $attr, $axis_key ) as $opt ) {
			$slug = self::ensure_term_slug( $tax, $opt );
			if ( '' === $slug ) {
				continue;
			}
			$term = get_term_by( 'slug', $slug, $tax );
			if ( $term && ! is_wp_error( $term ) ) {
				$add( (int) $term->term_id );
			}
		}
		return array_values( $term_ids );
	}

	/**
	 * Slugs or labels for one variation axis from get_variation_attributes() fallback.
	 *
	 * @param array<string,array<int,string>> $axes           Variation axes.
	 * @param string                          $attribute_key  Parent attribute key.
	 * @param string                          $name           Attribute name.
	 * @param string                          $taxonomy       pa_* taxonomy when resolving slugs.
	 * @param bool                            $resolve_slugs  Resolve taxonomy term slugs.
	 * @return array<int,string>
	 */
	private static function variation_axis_slugs_from_axes( $axes, $attribute_key, $name, $taxonomy, $resolve_slugs ) {
		$out  = array();
		$keys = array( (string) $attribute_key, (string) $name );
		if ( ! is_array( $axes ) ) {
			return $out;
		}
		foreach ( array_unique( $keys ) as $key ) {
			if ( '' === $key || ! isset( $axes[ $key ] ) || ! is_array( $axes[ $key ] ) ) {
				continue;
			}
			foreach ( $axes[ $key ] as $opt ) {
				$opt = (string) $opt;
				if ( '' === $opt ) {
					continue;
				}
				if ( $resolve_slugs && taxonomy_exists( (string) $taxonomy ) ) {
					$slug = self::ensure_term_slug( (string) $taxonomy, $opt );
					if ( '' !== $slug ) {
						$out[] = $slug;
					}
				} else {
					$out[] = $opt;
				}
			}
		}
		return array_values( array_unique( $out ) );
	}

	/**
	 * Build parent-keyed slug map the way WooCommerce create_all_product_variations expects.
	 *
	 * @param WC_Product $parent Variable parent.
	 * @return array<string,array<int,string>>
	 */
	private static function prime_variation_attribute_slug_map( $parent ) {
		$map = array();
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return $map;
		}
		$parent_id = (int) $parent->get_id();
		if ( $parent_id <= 0 ) {
			return $map;
		}
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) ) {
			$axes = array();
		}
		$variation_attrs = $parent->get_attributes();
		if ( function_exists( 'wc_attributes_array_filter_variation' ) ) {
			$variation_attrs = array_filter( $variation_attrs, 'wc_attributes_array_filter_variation' );
		} else {
			$variation_attrs = array_filter(
				$variation_attrs,
				static function ( $attr ) {
					return is_a( $attr, 'WC_Product_Attribute' ) && $attr->get_variation();
				}
			);
		}
		foreach ( $variation_attrs as $attribute_key => $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) ) {
				continue;
			}
			$name  = (string) $attr->get_name();
			$slugs = array();
			if ( $attr->is_taxonomy() && taxonomy_exists( $name ) ) {
				$axis_label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name, $parent ) : $name;
				self::register_global_attribute_taxonomy_if_needed( $name, is_string( $axis_label ) ? $axis_label : $name );
				if ( function_exists( 'wc_get_product_terms' ) ) {
					$terms = wc_get_product_terms( $parent_id, $name, array( 'fields' => 'slugs' ) );
					if ( is_array( $terms ) ) {
						$slugs = $terms;
					}
				}
				if ( array() === $slugs && method_exists( $attr, 'get_slugs' ) ) {
					$slugs = array_values(
						array_filter(
							array_map( 'strval', (array) $attr->get_slugs() ),
							static function ( $v ) {
								return '' !== $v;
							}
						)
					);
				}
				if ( array() === $slugs ) {
					foreach ( self::parent_variation_axis_option_values( $parent, $attr, (string) $attribute_key ) as $opt ) {
						$slug = self::ensure_term_slug( $name, $opt );
						if ( '' !== $slug ) {
							$slugs[] = $slug;
						}
					}
				}
				$axis_slugs = self::variation_axis_slugs_from_axes( $axes, (string) $attribute_key, $name, $name, true );
				if ( array() === $slugs && array() !== $axis_slugs ) {
					$slugs = $axis_slugs;
				}
				$term_ids = self::resolve_variation_taxonomy_term_ids( $parent, $attr, (string) $attribute_key );
				if ( array() !== $term_ids ) {
					wp_set_object_terms( $parent_id, $term_ids, $name );
				}
			} else {
				if ( method_exists( $attr, 'get_slugs' ) ) {
					$slugs = array_values(
						array_filter(
							array_map( 'strval', (array) $attr->get_slugs() ),
							static function ( $v ) {
								return '' !== $v;
							}
						)
					);
				}
				if ( array() === $slugs ) {
					$slugs = array_values(
						array_filter(
							array_map( 'strval', (array) $attr->get_options() ),
							static function ( $v ) {
								return '' !== $v;
							}
						)
					);
				}
				$axis_values = self::variation_axis_slugs_from_axes( $axes, (string) $attribute_key, $name, $name, false );
				if ( array() === $slugs && array() !== $axis_values ) {
					$slugs = $axis_values;
				}
			}
			$slugs = array_values(
				array_unique(
					array_filter(
						array_map( 'strval', $slugs ),
						static function ( $v ) {
							return '' !== $v;
						}
					)
				)
			);
			if ( array() !== $slugs ) {
				$map[ (string) $attribute_key ] = $slugs;
			}
		}
		return $map;
	}

	/**
	 * Repair an all-wildcard child matrix as a side effect of saving the product.
	 *
	 * A child whose every axis is blank is WooCommerce's "Any" wildcard — wp-admin renders it as
	 * «هر رنگ‌بندی» — and it matches no combination the shopper can pick, yet it still matches every
	 * request during variant lookup. That is the state the reported product was stuck in: seven
	 * blank children, a parent that looks variable in the dashboard, nothing selectable on the
	 * storefront. A child that keeps a real value on at least one axis is a legitimate partial
	 * wildcard and is never touched.
	 *
	 * Runs the full rebuild so blank rows are filled in place (keeping their image/gallery/price)
	 * and only the surplus is dropped. A no-op for a healthy matrix.
	 *
	 * @param WC_Product $parent Variable parent, just saved.
	 * @return int Number of variations filled or created.
	 */
	private static function repair_wildcard_children_on_save( $parent ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) || ! function_exists( 'wc_get_product' ) ) {
			return 0;
		}
		$parent_id = (int) $parent->get_id();
		if ( $parent_id <= 0 ) {
			return 0;
		}
		// Dry run first: it is the only trustworthy answer to "is this matrix actually usable?"
		// (it compares the expected combinations, and spots children stored under a key WooCommerce
		// refuses to read). Nothing is written when the matrix is fine.
		$dry = self::rebuild_variable_variation_matrix( $parent_id, true );
		// Only broken children trigger this, never "a combination is missing": dropping a colour on
		// purpose is a legitimate merchant decision, and a save must not resurrect it.
		$needs_work = array() !== ( $dry['blank'] ?? array() )
			|| array() !== ( $dry['mismatched'] ?? array() );
		if ( ! $needs_work ) {
			return 0;
		}
		$report = self::rebuild_variable_variation_matrix( $parent_id, false );
		return (int) ( $report['filled'] ?? 0 ) + (int) ( $report['created'] ?? 0 );
	}

	/**
	 * Create variations from a slug map (WooCommerce core cartesian loop).
	 *
	 * @param WC_Product                        $parent   Variable parent.
	 * @param array<string,array<int,string>>   $slug_map Attribute key => slugs or custom values.
	 * @param int                               $batch    Max creations this call.
	 * @return int
	 */
	private static function create_variations_from_slug_map( $parent, $slug_map, $batch = 40 ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) || ! is_array( $slug_map ) || array() === $slug_map ) {
			return 0;
		}
		if ( function_exists( 'wc_array_cartesian' ) ) {
			$possible = array_reverse( wc_array_cartesian( $slug_map ) );
		} else {
			$possible = self::cartesian_variation_combos( $slug_map );
		}
		if ( ! is_array( $possible ) || array() === $possible ) {
			return 0;
		}
		$existing_attributes = array();
		foreach ( $parent->get_children() as $child_id ) {
			$child = wc_get_product( (int) $child_id );
			if ( ! $child || ! $child->is_type( 'variation' ) ) {
				continue;
			}
			// Canonical keys on both sides: `$slug_map` combos are keyed by the parent's axis key
			// (`pa_x`) while WooCommerce reads a child back as `attribute_pa_x`.
			$child_attrs = self::canonical_variation_attributes( $child->get_attributes() );
			// A child with a blank value on every axis is WooCommerce's "Any" wildcard (wp-admin
			// renders it as «هر رنگ‌بندی»). It does not reserve a combination — treating it as an
			// existing combo is exactly how a product ends up with seven blank rows and zero
			// selectable variations.
			if ( array() === $child_attrs ) {
				continue;
			}
			$existing_attributes[] = $child_attrs;
		}
		$created   = 0;
		$parent_id = (int) $parent->get_id();
		$batch     = max( 0, (int) $batch );
		// A child saved without a price is invisible to WooCommerce (variation_is_visible() needs a
		// non-empty `_price`), so a freshly generated matrix would look entirely ناموجود and
		// unselectable on the storefront until every row is priced by hand. Seed the parent's
		// regular price so the matrix is sellable immediately and obvious to the merchant.
		$seed_regular = (string) $parent->get_regular_price( 'edit' );
		$seed_sale    = (string) $parent->get_sale_price( 'edit' );
		foreach ( $possible as $combo ) {
			if ( ! is_array( $combo ) || array() === $combo ) {
				continue;
			}
			$canonical_combo = self::canonical_variation_attributes( $combo );
			if ( array() === $canonical_combo ) {
				continue;
			}
			$taken = false;
			foreach ( $existing_attributes as $existing ) {
				if ( $existing === $canonical_combo ) {
					$taken = true;
					break;
				}
			}
			if ( $taken ) {
				continue;
			}
			// Store the combination in WooCommerce's own shape. `$combo` is keyed by the parent's
			// axis key (`pa_x`), but WooCommerce reads a variation back from postmeta as
			// `attribute_pa_x` and DISCARDS anything else — writing the bare key is what made every
			// freshly generated child show up as «هر رنگ‌بندی» in wp-admin.
			$storage = self::build_wc_variation_attributes( $parent, $combo, true );
			if ( array() === $storage ) {
				$storage = $combo;
			}
			$variation = new WC_Product_Variation();
			$variation->set_parent_id( $parent_id );
			$variation->set_status( 'publish' );
			$variation->set_attributes( $storage );
			if ( '' !== trim( $seed_regular ) ) {
				$variation->set_regular_price( $seed_regular );
			}
			if ( '' !== trim( $seed_sale ) ) {
				$variation->set_sale_price( $seed_sale );
			}
			$variation_id = $variation->save();
			if ( $variation_id > 0 ) {
				do_action( 'product_variation_linked', $variation_id );
				++$created;
			}
			if ( $batch > 0 && $created >= $batch ) {
				break;
			}
		}
		return $created;
	}

	/**
	 * Migrate custom / Persian variation axes on the parent to global pa_* taxonomies.
	 *
	 * @param WC_Product $parent Variable parent.
	 * @return WC_Product Refreshed parent (same instance if unchanged).
	 */
	private static function migrate_parent_variation_attributes_to_global( $parent, $allow_write = false ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) || ! class_exists( 'WC_Product_Attribute' ) ) {
			return $parent;
		}
		if ( ! $allow_write ) {
			// READ-ONLY mode: never create attribute taxonomies/terms and never rewrite the parent or
			// its children unless the caller explicitly asked for the storage migration. Listing,
			// reading and saving a variation used to run the migration as a side effect, which changed
			// variation data behind the merchant's back and broke the storefront attribute lookup.
			self::register_readonly_parent_attributes( $parent );
			return $parent;
		}
		$changed   = false;
		$new_attrs = array();
		$key_map   = array(); // old axis key => new pa_* taxonomy.
		foreach ( $parent->get_attributes() as $key => $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) ) {
				continue;
			}
			if ( ! $attr->get_variation() ) {
				$new_attrs[ $key ] = $attr;
				continue;
			}
			$name = (string) $attr->get_name();
			if ( $attr->is_taxonomy() && self::attribute_key_is_sanitize_stable( $name ) ) {
				$axis_label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name, $parent ) : $name;
				self::register_global_attribute_taxonomy_if_needed( $name, is_string( $axis_label ) ? $axis_label : $name );
				$new_attrs[ $name ] = $attr;
				continue;
			}
			$label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name, $parent ) : $name;
			if ( ! is_string( $label ) || '' === $label ) {
				$label = $name;
			}
			$ctx = self::ensure_global_attribute_taxonomy_context( $label, $name );
			$tax = isset( $ctx['taxonomy'] ) ? (string) $ctx['taxonomy'] : '';
			$aid = isset( $ctx['attribute_id'] ) ? (int) $ctx['attribute_id'] : 0;
			if ( '' === $tax || $aid <= 0 || ! taxonomy_exists( $tax ) ) {
				$new_attrs[ $key ] = $attr;
				continue;
			}
			$term_ids = array();
			foreach ( self::parent_variation_axis_option_values( $parent, $attr, $key ) as $opt ) {
				$slug = self::ensure_term_slug( $tax, $opt );
				if ( '' === $slug ) {
					continue;
				}
				$term = get_term_by( 'slug', $slug, $tax );
				if ( $term && ! is_wp_error( $term ) ) {
					$term_ids[] = (int) $term->term_id;
				}
			}
			$term_ids = array_values( array_unique( $term_ids ) );
			if ( array() === $term_ids ) {
				$new_attrs[ $key ] = $attr;
				continue;
			}
			$migrated = new WC_Product_Attribute();
			$migrated->set_id( $aid );
			$migrated->set_name( $tax );
			$migrated->set_options( $term_ids );
			$migrated->set_position( (int) $attr->get_position() );
			$migrated->set_visible( $attr->get_visible() );
			$migrated->set_variation( true );
			$new_attrs[ $tax ] = $migrated;
			$key_map[ (string) $key ]  = $tax;
			$key_map[ (string) $name ] = $tax;
			$changed                   = true;
		}
		if ( $changed ) {
			$parent->set_attributes( $new_attrs );
			$parent->save();
			if ( function_exists( 'wc_delete_product_transients' ) ) {
				wc_delete_product_transients( $parent->get_id() );
			}
			self::remap_children_after_attribute_migrate( $parent, $key_map );
		}
		self::sync_parent_variation_taxonomy_terms( $parent );
		$refreshed = wc_get_product( $parent->get_id() );
		return ( $refreshed && $refreshed->is_type( 'variable' ) ) ? $refreshed : $parent;
	}

	/**
	 * Remap child variation attribute meta after parent axes migrate to pa_*.
	 *
	 * @param WC_Product           $parent  Variable parent (post-migrate).
	 * @param array<string,string> $key_map Old axis key => new taxonomy.
	 * @return void
	 */
	private static function remap_children_after_attribute_migrate( $parent, $key_map ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) || ! is_array( $key_map ) || array() === $key_map ) {
			return;
		}
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) || array() === $axes ) {
			return;
		}
		foreach ( $parent->get_children() as $vid ) {
			$variation = wc_get_product( (int) $vid );
			if ( ! $variation || ! $variation->is_type( 'variation' ) ) {
				continue;
			}
			// Prefer canonicalize (uses meta alias fallback). Leave untouched if incomplete.
			self::canonicalize_variation_attributes( $parent, $variation );
			$storage = $variation->get_attributes();
			if ( is_array( $storage ) && count( array_filter( $storage ) ) === count( $axes ) ) {
				self::persist_variation_storage_attributes( $variation, $storage );
				$variation->save();
				continue;
			}

			// Explicit remap from old keys / leftover attribute_* meta.
			$combo = array();
			$attrs = $variation->get_attributes();
			if ( ! is_array( $attrs ) ) {
				$attrs = array();
			}
			foreach ( array_keys( $axes ) as $axis_name ) {
				$axis_name = (string) $axis_name;
				$raw       = self::variation_axis_value( $attrs, $axis_name, $variation );
				if ( '' === $raw ) {
					foreach ( $key_map as $old_key => $new_tax ) {
						if ( (string) $new_tax !== $axis_name ) {
							continue;
						}
						$raw = self::variation_axis_value( $attrs, (string) $old_key, $variation );
						if ( '' !== $raw ) {
							break;
						}
					}
				}
				if ( '' === $raw ) {
					$combo = array();
					break;
				}
				$combo[ $axis_name ] = $raw;
			}
			if ( count( $combo ) !== count( $axes ) ) {
				continue;
			}
			$built = self::build_variation_storage_attributes( $parent, $combo );
			if ( count( $built ) !== count( $axes ) ) {
				continue;
			}
			self::persist_variation_storage_attributes( $variation, $built );
			$variation->save();
		}
	}

	/**
	 * Register a WooCommerce global attribute taxonomy for the current request.
	 *
	 * @param string $taxonomy pa_* taxonomy name.
	 * @param string $label    Human-readable label.
	 * @return void
	 */
	private static function register_global_attribute_taxonomy_if_needed( $taxonomy, $label = '' ) {
		$taxonomy = (string) $taxonomy;
		if ( '' === $taxonomy || taxonomy_exists( $taxonomy ) ) {
			return;
		}
		register_taxonomy(
			$taxonomy,
			apply_filters( 'woocommerce_taxonomy_objects_' . $taxonomy, array( 'product' ) ),
			apply_filters(
				'woocommerce_taxonomy_args_' . $taxonomy,
				array(
					'labels'       => array( 'name' => $label ? $label : $taxonomy ),
					'hierarchical' => true,
					'show_ui'      => false,
					'query_var'    => true,
					'rewrite'      => false,
				)
			)
		);
	}

	/**
	 * Make sure the parent's taxonomy attributes exist in this request WITHOUT writing anything.
	 *
	 * WooCommerce registers pa_* taxonomies on demand; a read-only call (variation list, storefront
	 * lookup) must not create attribute taxonomies, terms or rewrite variation meta. This only
	 * registers a taxonomy that WooCommerce already knows about but whose registration has not been
	 * triggered yet in the current request.
	 *
	 * @param WC_Product $parent Variable product.
	 * @return void
	 */
	private static function register_readonly_parent_attributes( $parent ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return;
		}
		$attributes = $parent->get_attributes();
		if ( ! is_array( $attributes ) || array() === $attributes ) {
			return;
		}
		foreach ( $attributes as $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) || ! $attr->is_taxonomy() ) {
				continue;
			}
			$name = (string) $attr->get_name();
			if ( '' === $name || taxonomy_exists( $name ) || ! self::attribute_key_is_sanitize_stable( $name ) ) {
				continue;
			}
			$label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name, $parent ) : $name;
			self::register_global_attribute_taxonomy_if_needed( $name, is_string( $label ) ? $label : $name );
		}
	}

	/**
	 * Flush WooCommerce attribute taxonomy cache.
	 *
	 * @return void
	 */
	private static function flush_attribute_taxonomy_cache() {
		delete_transient( 'wc_attribute_taxonomies' );
		if ( function_exists( 'wc_get_attribute_taxonomies' ) ) {
			wp_cache_delete( 'woocommerce_attribute_taxonomies', 'woocommerce' );
		}
	}

	/**
	 * Find or create a global WooCommerce attribute taxonomy with a non-empty Latin slug.
	 *
	 * @param string $label     Human-readable label.
	 * @param string $name_hint Raw axis name from parent product.
	 * @return string pa_* taxonomy name or empty string.
	 */
	private static function ensure_global_attribute_taxonomy( $label, $name_hint = '' ) {
		$ctx = self::ensure_global_attribute_taxonomy_context( $label, $name_hint );
		return isset( $ctx['taxonomy'] ) ? (string) $ctx['taxonomy'] : '';
	}

	/**
	 * @param string $label     Human-readable label.
	 * @param string $name_hint Raw axis name from parent product.
	 * @return array{taxonomy:string,attribute_id:int}
	 */
	private static function ensure_global_attribute_taxonomy_context( $label, $name_hint = '' ) {
		$empty = array(
			'taxonomy'      => '',
			'attribute_id'  => 0,
		);
		$label     = (string) $label;
		$name_hint = (string) $name_hint;
		$slug      = self::latin_attribute_slug( $name_hint, $label );

		if ( function_exists( 'wc_get_attribute_taxonomies' ) ) {
			foreach ( wc_get_attribute_taxonomies() as $tax ) {
				$label_match = ( $tax->attribute_label === $label );
				$slug_match  = ( sanitize_title( $tax->attribute_name ) === $slug || $tax->attribute_name === $slug );
				if ( ! $label_match && ! $slug_match ) {
					continue;
				}
				$resolved = self::resolve_attribute_taxonomy( (int) $tax->attribute_id, $tax->attribute_name );
				if ( '' === $resolved || ! self::attribute_key_is_sanitize_stable( $resolved ) ) {
					continue;
				}
				return self::finalize_global_attribute_context( $resolved, (int) $tax->attribute_id, $label );
			}
		}

		$aid = 0;
		if ( function_exists( 'wc_create_attribute' ) ) {
			$created = wc_create_attribute(
				array(
					'name'         => $label ? $label : $slug,
					'slug'         => $slug,
					'type'         => 'select',
					'order_by'     => 'menu_order',
					'has_archives' => false,
				)
			);
			if ( ! is_wp_error( $created ) && (int) $created > 0 ) {
				$aid = (int) $created;
			} elseif ( is_wp_error( $created ) ) {
				self::flush_attribute_taxonomy_cache();
				if ( function_exists( 'wc_get_attribute_taxonomies' ) ) {
					foreach ( wc_get_attribute_taxonomies() as $tax ) {
						if ( $tax->attribute_name === $slug ) {
							$aid = (int) $tax->attribute_id;
							break;
						}
					}
				}
			}
		}

		if ( $aid <= 0 ) {
			return $empty;
		}

		self::flush_attribute_taxonomy_cache();
		$tax = self::resolve_attribute_taxonomy( $aid, $slug );
		return self::finalize_global_attribute_context( $tax, $aid, $label );
	}

	/**
	 * Write variation attribute map to product object and post meta.
	 *
	 * @param WC_Product_Variation   $variation Variation.
	 * @param array<string,string>   $storage   pa_* => term slug.
	 * @return void
	 */
	private static function persist_variation_storage_attributes( $variation, $storage ) {
		if ( ! $variation || ! is_array( $storage ) || array() === $storage ) {
			return;
		}
		$variation->set_attributes( $storage );
		$vid = (int) $variation->get_id();
		if ( $vid <= 0 ) {
			return;
		}
		foreach ( $storage as $taxonomy => $slug ) {
			$meta_key = self::variation_storage_meta_key( $taxonomy );
			if ( '' === $meta_key ) {
				continue;
			}
			update_post_meta( $vid, $meta_key, $slug );
			// Drop a near-miss key an earlier version wrote (unsanitized `attribute_pa_نام`): the
			// value is now under the key WooCommerce actually reads, and a leftover duplicate makes
			// the variation ambiguous on future reads.
			$legacy_key = 'attribute_' . (string) $taxonomy;
			if ( $legacy_key !== $meta_key ) {
				delete_post_meta( $vid, $legacy_key );
			}
		}
	}

	/**
	 * Save variation with storage attributes; repair meta if WC read-back is empty.
	 *
	 * @param WC_Product_Variation   $variation Variation.
	 * @param array<string,string>   $storage   pa_* => term slug.
	 * @return WC_Product_Variation|null Saved variation or null on failure.
	 */
	private static function save_variation_with_storage_attributes( $variation, $storage ) {
		if ( ! $variation || ! is_array( $storage ) || array() === $storage ) {
			return null;
		}
		$variation->set_attributes( $storage );
		$variation->save();
		$vid = (int) $variation->get_id();
		if ( $vid <= 0 ) {
			return null;
		}
		foreach ( $storage as $taxonomy => $slug ) {
			$meta_key = self::variation_storage_meta_key( $taxonomy );
			if ( '' !== $meta_key ) {
				update_post_meta( $vid, $meta_key, $slug );
			}
		}
		clean_post_cache( $vid );
		$v = wc_get_product( $vid );
		if ( $v && $v->is_type( 'variation' ) && ! self::variation_attributes_are_empty( $v ) ) {
			return $v;
		}
		return null;
	}

	/**
	 * Normalize YITH / hex color meta to #RRGGBB (first swatch if bicolor).
	 *
	 * @param mixed $raw Raw meta.
	 * @return string
	 */
	private static function normalize_attribute_hex_color( $raw ) {
		if ( ! is_string( $raw ) || '' === trim( $raw ) ) {
			return '';
		}
		$part = trim( explode( ',', $raw )[0] );
		if ( '' === $part ) {
			return '';
		}
		if ( '#' !== substr( $part, 0, 1 ) ) {
			$part = '#' . $part;
		}
		$san = sanitize_hex_color( $part );
		if ( $san ) {
			return $san;
		}
		// 3-digit hex without expansion by sanitize_hex_color in some WP versions.
		if ( preg_match( '/^#([0-9a-fA-F]{3})$/', $part, $m ) ) {
			$h = $m[1];
			$expanded = '#' . $h[0] . $h[0] . $h[1] . $h[1] . $h[2] . $h[2];
			$san = sanitize_hex_color( $expanded );
			return $san ? $san : '';
		}
		return '';
	}

	/**
	 * @param int $attr_id Attribute ID.
	 * @return array{taxonomy:string,type:string}|WP_Error
	 */
	private static function global_attribute_context( $attr_id ) {
		if ( ! function_exists( 'wc_get_attribute' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$attr = wc_get_attribute( $attr_id );
		if ( ! $attr ) {
			return new WP_Error( 'not_found', __( 'Attribute not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$slug = isset( $attr->slug ) ? (string) $attr->slug : '';
		if ( '' === $slug ) {
			return new WP_Error( 'invalid', __( 'Attribute slug missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$taxonomy = self::resolve_attribute_taxonomy( (int) $attr_id, $slug );
		if ( '' === $taxonomy ) {
			return new WP_Error( 'invalid', __( 'Attribute taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( ! taxonomy_exists( $taxonomy ) && function_exists( 'wc_attribute_taxonomy_name' ) ) {
			// Ensure taxonomy is registered for this request (WC usually does this on init).
			$label = isset( $attr->name ) ? (string) $attr->name : $slug;
			register_taxonomy(
				$taxonomy,
				apply_filters( 'woocommerce_taxonomy_objects_' . $taxonomy, array( 'product' ) ),
				apply_filters(
					'woocommerce_taxonomy_args_' . $taxonomy,
					array(
						'labels'       => array( 'name' => $label ),
						'hierarchical' => true,
						'show_ui'      => false,
						'query_var'    => true,
						'rewrite'      => false,
					)
				)
			);
		}
		$type = isset( $attr->type ) ? (string) $attr->type : 'select';
		return array(
			'taxonomy' => $taxonomy,
			'type'     => self::sanitize_attribute_type( $type ),
		);
	}

	/**
	 * @param WP_Term   $term Term.
	 * @param string    $attr_type Attribute type.
	 * @return array<string,mixed>
	 */
	private static function map_global_attribute_term_item( $term, $attr_type ) {
		$item = array(
			'id'          => (int) $term->term_id,
			'name'        => $term->name,
			'slug'        => $term->slug,
			'description' => $term->description,
			'menu_order'  => (int) get_term_meta( $term->term_id, 'order', true ),
			'count'       => (int) $term->count,
		);
		$taxonomy = isset( $term->taxonomy ) ? (string) $term->taxonomy : null;
		if ( 'color' === $attr_type ) {
			if ( class_exists( 'Webino_Dashboard_Variation_Swatches', false ) ) {
				$item['color'] = Webino_Dashboard_Variation_Swatches::resolve_term_color( (int) $term->term_id, $taxonomy );
			} else {
				$color = get_term_meta( $term->term_id, 'product_attribute_color', true );
				$item['color'] = self::normalize_attribute_hex_color( is_string( $color ) ? $color : '' );
			}
		}
		if ( 'image' === $attr_type ) {
			if ( class_exists( 'Webino_Dashboard_Variation_Swatches', false ) ) {
				$img               = Webino_Dashboard_Variation_Swatches::resolve_term_image( (int) $term->term_id, $taxonomy );
				$item['image_id']  = $img['id'];
				$item['image_url'] = $img['url'] ? $img['url'] : ( $img['id'] > 0 ? (string) wp_get_attachment_image_url( $img['id'], 'thumbnail' ) : '' );
				if ( $item['image_id'] > 0 && '' === $item['image_url'] ) {
					$item['image_url'] = (string) wp_get_attachment_image_url( $item['image_id'], 'thumbnail' );
				}
			} else {
				$image_id          = (int) get_term_meta( $term->term_id, 'product_attribute_image', true );
				$item['image_id']  = $image_id;
				$item['image_url'] = $image_id > 0 ? (string) wp_get_attachment_image_url( $image_id, 'thumbnail' ) : '';
			}
		}
		return $item;
	}

	/**
	 * @param int                 $term_id Term ID.
	 * @param string              $attr_type Attribute type.
	 * @param array<string,mixed> $params Request params.
	 * @return void
	 */
	private static function save_global_attribute_term_meta( $term_id, $attr_type, $params ) {
		$term_id  = (int) $term_id;
		$taxonomy = null;
		$term     = get_term( $term_id );
		if ( $term instanceof WP_Term && ! is_wp_error( $term ) ) {
			$taxonomy = (string) $term->taxonomy;
		}

		if ( 'color' === $attr_type && null !== ( $params['color'] ?? null ) ) {
			$raw   = (string) $params['color'];
			$color = class_exists( 'Webino_Dashboard_Variation_Swatches', false )
				? Webino_Dashboard_Variation_Swatches::normalize_hex( $raw )
				: self::normalize_attribute_hex_color( $raw );
			if ( class_exists( 'Webino_Dashboard_Variation_Swatches', false ) ) {
				Webino_Dashboard_Variation_Swatches::sync_term_color( $term_id, $color, $taxonomy, false );
			} elseif ( $color ) {
				update_term_meta( $term_id, 'product_attribute_color', $color );
				update_term_meta( $term_id, 'yith_wccl_value', $color );
				update_term_meta( $term_id, 'ishop_attribute_color', $color );
			} elseif ( '' === trim( $raw ) ) {
				delete_term_meta( $term_id, 'product_attribute_color' );
				delete_term_meta( $term_id, 'yith_wccl_value' );
				delete_term_meta( $term_id, 'ishop_attribute_color' );
			}
		}
		if ( 'image' === $attr_type && null !== ( $params['image_id'] ?? null ) ) {
			$image_id = absint( $params['image_id'] );
			if ( class_exists( 'Webino_Dashboard_Variation_Swatches', false ) ) {
				Webino_Dashboard_Variation_Swatches::sync_term_image( $term_id, $image_id, $taxonomy, false );
			} elseif ( $image_id > 0 ) {
				update_term_meta( $term_id, 'product_attribute_image', $image_id );
				$url = (string) wp_get_attachment_url( $image_id );
				if ( $url ) {
					update_term_meta( $term_id, 'yith_wccl_value', $url );
				}
			} else {
				delete_term_meta( $term_id, 'product_attribute_image' );
				delete_term_meta( $term_id, 'yith_wccl_value' );
			}
		}
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_get( $request ) {
		$id = (int) $request['id'];
		if ( ! function_exists( 'wc_get_attribute' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$item = self::map_global_attribute_item( $id );
		if ( empty( $item['id'] ) ) {
			return new WP_Error( 'not_found', __( 'Attribute not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( $item );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_patch( $request ) {
		if ( ! function_exists( 'wc_update_attribute' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$id = (int) $request['id'];
		if ( ! wc_get_attribute( $id ) ) {
			return new WP_Error( 'not_found', __( 'Attribute not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$args = array( 'id' => $id );
		if ( null !== $request->get_param( 'name' ) ) {
			$args['name'] = sanitize_text_field( (string) $request->get_param( 'name' ) );
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$args['slug'] = sanitize_title( (string) $request->get_param( 'slug' ) );
		}
		if ( null !== $request->get_param( 'type' ) ) {
			$args['type'] = self::to_wc_attribute_type( (string) $request->get_param( 'type' ) );
		}
		if ( null !== $request->get_param( 'order_by' ) ) {
			$orderby = sanitize_key( (string) $request->get_param( 'order_by' ) );
			if ( in_array( $orderby, array( 'menu_order', 'name', 'name_num', 'id' ), true ) ) {
				$args['order_by'] = $orderby;
			}
		}
		if ( null !== $request->get_param( 'has_archives' ) ) {
			$args['has_archives'] = rest_sanitize_boolean( $request->get_param( 'has_archives' ) );
		}
		$r = wc_update_attribute( $id, $args );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		self::maybe_save_show_swatch_label( $id, $request );
		return new WP_REST_Response( self::map_global_attribute_item( $id ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_create( $request ) {
		if ( ! function_exists( 'wc_create_attribute' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$name = sanitize_text_field( (string) $request->get_param( 'name' ) );
		if ( '' === $name ) {
			return new WP_Error( 'invalid', __( 'Name required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$slug = sanitize_title( (string) ( $request->get_param( 'slug' ) ?: $name ) );
		$type = self::to_wc_attribute_type( (string) ( $request->get_param( 'type' ) ?: 'select' ) );
		$order_by = sanitize_key( (string) ( $request->get_param( 'order_by' ) ?: 'menu_order' ) );
		if ( ! in_array( $order_by, array( 'menu_order', 'name', 'name_num', 'id' ), true ) ) {
			$order_by = 'menu_order';
		}
		$attr_id = wc_create_attribute(
			array(
				'name'         => $name,
				'slug'         => $slug,
				'type'         => $type,
				'order_by'     => $order_by,
				'has_archives' => rest_sanitize_boolean( $request->get_param( 'has_archives' ) ),
			)
		);
		if ( is_wp_error( $attr_id ) ) {
			return $attr_id;
		}
		self::maybe_save_show_swatch_label( (int) $attr_id, $request );
		return new WP_REST_Response( self::map_global_attribute_item( (int) $attr_id ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_terms_list( $request ) {
		$id = (int) $request['id'];
		$ctx = self::global_attribute_context( $id );
		if ( is_wp_error( $ctx ) ) {
			return $ctx;
		}
		$terms = get_terms(
			array(
				'taxonomy'   => $ctx['taxonomy'],
				'hide_empty' => false,
				'orderby'    => 'menu_order',
				'order'      => 'ASC',
			)
		);
		if ( is_wp_error( $terms ) ) {
			return $terms;
		}
		$items = array();
		foreach ( $terms as $term ) {
			if ( $term instanceof WP_Term ) {
				$items[] = self::map_global_attribute_term_item( $term, $ctx['type'] );
			}
		}
		return new WP_REST_Response( array( 'items' => $items ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_term_create( $request ) {
		$id  = (int) $request['id'];
		$ctx = self::global_attribute_context( $id );
		if ( is_wp_error( $ctx ) ) {
			return $ctx;
		}
		$name = sanitize_text_field( (string) $request->get_param( 'name' ) );
		if ( '' === $name ) {
			return new WP_Error( 'invalid', __( 'Name required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$args = array(
			'slug'        => sanitize_title( (string) ( $request->get_param( 'slug' ) ?: $name ) ),
			'description' => (string) $request->get_param( 'description' ),
		);
		$r = wp_insert_term( $name, $ctx['taxonomy'], $args );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$term_id = (int) $r['term_id'];
		if ( null !== $request->get_param( 'menu_order' ) ) {
			update_term_meta( $term_id, 'order', (int) $request->get_param( 'menu_order' ) );
		}
		self::save_global_attribute_term_meta(
			$term_id,
			$ctx['type'],
			array(
				'color'    => $request->get_param( 'color' ),
				'image_id' => $request->get_param( 'image_id' ),
			)
		);
		$t = get_term( $term_id, $ctx['taxonomy'] );
		return new WP_REST_Response(
			array(
				'id'   => $term_id,
				'item' => ( $t && ! is_wp_error( $t ) ) ? self::map_global_attribute_term_item( $t, $ctx['type'] ) : null,
			),
			201
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_term_patch( $request ) {
		$id      = (int) $request['id'];
		$term_id = (int) $request['term_id'];
		$ctx     = self::global_attribute_context( $id );
		if ( is_wp_error( $ctx ) ) {
			return $ctx;
		}
		$t = get_term( $term_id, $ctx['taxonomy'] );
		if ( ! $t || is_wp_error( $t ) ) {
			return new WP_Error( 'not_found', __( 'Term not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$args = array();
		if ( null !== $request->get_param( 'name' ) ) {
			$args['name'] = sanitize_text_field( (string) $request->get_param( 'name' ) );
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$args['slug'] = sanitize_title( (string) $request->get_param( 'slug' ) );
		}
		if ( null !== $request->get_param( 'description' ) ) {
			$args['description'] = (string) $request->get_param( 'description' );
		}
		if ( array() !== $args ) {
			$r = wp_update_term( $term_id, $ctx['taxonomy'], $args );
			if ( is_wp_error( $r ) ) {
				return $r;
			}
		}
		if ( null !== $request->get_param( 'menu_order' ) ) {
			update_term_meta( $term_id, 'order', (int) $request->get_param( 'menu_order' ) );
		}
		self::save_global_attribute_term_meta(
			$term_id,
			$ctx['type'],
			array(
				'color'    => $request->get_param( 'color' ),
				'image_id' => $request->get_param( 'image_id' ),
			)
		);
		$t = get_term( $term_id, $ctx['taxonomy'] );
		return new WP_REST_Response(
			array(
				'ok'   => true,
				'item' => ( $t && ! is_wp_error( $t ) ) ? self::map_global_attribute_term_item( $t, $ctx['type'] ) : null,
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_term_delete( $request ) {
		$id      = (int) $request['id'];
		$term_id = (int) $request['term_id'];
		$ctx     = self::global_attribute_context( $id );
		if ( is_wp_error( $ctx ) ) {
			return $ctx;
		}
		$r = wp_delete_term( $term_id, $ctx['taxonomy'] );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		if ( ! $r ) {
			return new WP_Error( 'not_found', __( 'Term not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function global_attribute_delete( $request ) {
		if ( ! function_exists( 'wc_delete_attribute' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$id = (int) $request['id'];
		$r   = wc_delete_attribute( $id );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		if ( class_exists( 'Webino_Dashboard_Variation_Swatches', false ) ) {
			Webino_Dashboard_Variation_Swatches::delete_settings( $id );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_get( $request ) {
		$u = get_userdata( (int) $request['id'] );
		if ( ! $u ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( Webino_Dashboard_Users::map_detail( $u ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_get_me( $request ) {
		$request->set_param( 'id', get_current_user_id() );
		return self::user_get( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_patch_me( $request ) {
		$request->set_param( 'id', get_current_user_id() );
		return self::user_patch( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_notes_list( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( array( 'items' => Webino_Dashboard_Users::get_notes( $id ) ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_notes_create( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$note = Webino_Dashboard_Users::add_note( $id, (string) $request->get_param( 'content' ) );
		if ( is_wp_error( $note ) ) {
			return $note;
		}
		return new WP_REST_Response( $note, 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_notes_delete( $request ) {
		$id      = (int) $request['id'];
		$note_id = (string) $request['note_id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$r = Webino_Dashboard_Users::delete_note( $id, $note_id );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_patch( $request ) {
		$id = (int) $request['id'];
		$u  = get_userdata( $id );
		if ( ! $u ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$args = array( 'ID' => $id );
		if ( null !== $request->get_param( 'display_name' ) ) {
			$args['display_name'] = sanitize_text_field( (string) $request->get_param( 'display_name' ) );
		}
		if ( null !== $request->get_param( 'first_name' ) || null !== $request->get_param( 'last_name' ) ) {
			$names = Webino_Dashboard_Users::get_name_parts( $id );
			$first = null !== $request->get_param( 'first_name' )
				? sanitize_text_field( (string) $request->get_param( 'first_name' ) )
				: $names['first_name'];
			$last  = null !== $request->get_param( 'last_name' )
				? sanitize_text_field( (string) $request->get_param( 'last_name' ) )
				: $names['last_name'];
			Webino_Dashboard_Users::save_name( $id, $first, $last );
		}
		if ( null !== $request->get_param( 'user_email' ) ) {
			$args['user_email'] = sanitize_email( (string) $request->get_param( 'user_email' ) );
		}
		if ( null !== $request->get_param( 'role' ) && current_user_can( 'promote_users' ) ) {
			$role_check = Webino_Dashboard_Rest_Base::sanitize_assignable_role( (string) $request->get_param( 'role' ) );
			if ( is_wp_error( $role_check ) ) {
				return $role_check;
			}
			$args['role'] = $role_check;
		}
		if ( count( $args ) > 1 ) {
			$r = wp_update_user( $args );
			if ( is_wp_error( $r ) ) {
				return $r;
			}
		}
		if ( null !== $request->get_param( 'phone' ) ) {
			Webino_Dashboard_Users::save_phone( $id, (string) $request->get_param( 'phone' ) );
		}
		$profile = $request->get_param( 'profile' );
		if ( is_array( $profile ) ) {
			$san = Webino_Dashboard_Users::sanitize_profile( $profile );
			if ( is_wp_error( $san ) ) {
				return $san;
			}
			Webino_Dashboard_Users::save_profile( $id, $san );
		}
		$bank = $request->get_param( 'bank' );
		if ( is_array( $bank ) ) {
			$san = Webino_Dashboard_Users::sanitize_bank( $bank );
			if ( is_wp_error( $san ) ) {
				return $san;
			}
			Webino_Dashboard_Users::save_bank( $id, $san );
		}
		return self::user_get( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_reset_password( $request ) {
		$id = (int) $request['id'];
		$u  = get_userdata( $id );
		if ( ! $u ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$result = retrieve_password( $u->user_login );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( array( 'ok' => true, 'sent_email' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_change_role( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$role_check = Webino_Dashboard_Rest_Base::sanitize_assignable_role( (string) $request->get_param( 'role' ) );
		if ( is_wp_error( $role_check ) ) {
			return $role_check;
		}
		$u = new WP_User( $id );
		$u->set_role( $role_check );
		return self::user_get( $request );
	}

	/**
	 * Bulk assign a role (partner / customer).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function users_bulk_role( $request ) {
		$ids = $request->get_param( 'ids' );
		if ( ! is_array( $ids ) ) {
			return new WP_Error( 'invalid', __( 'Invalid user list.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$role_check = Webino_Dashboard_Rest_Base::sanitize_assignable_role( (string) $request->get_param( 'role' ) );
		if ( is_wp_error( $role_check ) ) {
			return $role_check;
		}
		$updated = 0;
		foreach ( $ids as $id ) {
			$id = (int) $id;
			if ( $id < 1 || ! get_userdata( $id ) ) {
				continue;
			}
			if ( ! current_user_can( 'promote_users' ) ) {
				continue;
			}
			$u = new WP_User( $id );
			$u->set_role( $role_check );
			++$updated;
		}
		return new WP_REST_Response(
			array(
				'ok'      => true,
				'updated' => $updated,
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_send_message( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$message  = (string) $request->get_param( 'message' );
		$channels = $request->get_param( 'channels' );
		if ( ! is_array( $channels ) || empty( $channels ) ) {
			$channel = sanitize_key( (string) $request->get_param( 'channel' ) );
			$channels = '' !== $channel ? array( $channel ) : array();
		}
		if ( empty( $channels ) ) {
			return new WP_Error( 'invalid', __( 'At least one channel is required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( '' === trim( $message ) ) {
			return new WP_Error( 'invalid', __( 'Message is required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( 1 === count( $channels ) && 'whatsapp' !== sanitize_key( (string) $channels[0] ) ) {
			$res = Webino_Dashboard_Users::send_message( $id, (string) $channels[0], $message );
			if ( is_wp_error( $res ) ) {
				return $res;
			}
			return new WP_REST_Response(
				array(
					'ok'      => true,
					'results' => array( sanitize_key( (string) $channels[0] ) => true ),
				)
			);
		}
		$res = Webino_Dashboard_Users::send_messages( $id, $channels, $message );
		if ( empty( $res['results'] ) ) {
			return new WP_Error( 'invalid', __( 'At least one channel is required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		return new WP_REST_Response( $res );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_disconnect_bot( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$res = Webino_Dashboard_Users::disconnect_bot( $id, (string) $request->get_param( 'provider' ) );
		if ( is_wp_error( $res ) ) {
			return $res;
		}
		return self::user_get( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_wishlist( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response(
			array(
				'items' => Webino_Dashboard_Users::get_wishlist_summary( $id ),
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_addresses_list( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response(
			array(
				'items'              => Webino_Dashboard_Users::get_addresses( $id ),
				'default_address_id' => Webino_Dashboard_Users::get_default_address_id( $id ),
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_address_create( $request ) {
		$id = (int) $request['id'];
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$body = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = array();
		}
		$address = Webino_Dashboard_Users::validate_address( $id, $body );
		if ( is_wp_error( $address ) ) {
			return $address;
		}
		Webino_Dashboard_Users::upsert_address( $id, $address );
		if ( ! empty( $body['is_default'] ) ) {
			Webino_Dashboard_Users::set_default_address( $id, $address['id'] );
		}
		return self::user_addresses_list( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_address_patch( $request ) {
		$id         = (int) $request['id'];
		$address_id = sanitize_text_field( (string) $request['address_id'] );
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$body = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = array();
		}
		$address = Webino_Dashboard_Users::validate_address( $id, $body, $address_id );
		if ( is_wp_error( $address ) ) {
			return $address;
		}
		Webino_Dashboard_Users::upsert_address( $id, $address );
		if ( ! empty( $body['is_default'] ) ) {
			Webino_Dashboard_Users::set_default_address( $id, $address['id'] );
		}
		return self::user_addresses_list( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_address_delete( $request ) {
		$id         = (int) $request['id'];
		$address_id = sanitize_text_field( (string) $request['address_id'] );
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		if ( ! Webino_Dashboard_Users::delete_address( $id, $address_id ) ) {
			return new WP_Error( 'not_found', __( 'Address not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return self::user_addresses_list( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_address_set_default( $request ) {
		$id         = (int) $request['id'];
		$address_id = sanitize_text_field( (string) $request['address_id'] );
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$owned = false;
		foreach ( Webino_Dashboard_Users::get_addresses( $id ) as $row ) {
			if ( isset( $row['id'] ) && (string) $row['id'] === $address_id ) {
				$owned = true;
				break;
			}
		}
		if ( ! $owned ) {
			return new WP_Error( 'not_found', __( 'Address not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		Webino_Dashboard_Users::set_default_address( $id, $address_id );
		return self::user_addresses_list( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function user_delete( $request ) {
		$id = (int) $request['id'];
		if ( get_current_user_id() === $id ) {
			return new WP_Error( 'self', __( 'Cannot delete yourself.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		require_once ABSPATH . 'wp-admin/includes/user.php';
		if ( ! get_userdata( $id ) ) {
			return new WP_Error( 'not_found', __( 'User not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		if ( ! wp_delete_user( $id ) ) {
			return new WP_Error( 'fail', __( 'Could not delete user.', 'webino-dashboard' ), array( 'status' => 500 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * Featured image, gallery, categories, brands, custom attributes, dimensions (WC).
	 *
	 * @param WC_Product      $p Product instance.
	 * @param WP_REST_Request $request Request.
	 * @return true|WP_Error
	 */
	private static function apply_product_catalog_fields( $p, $request ) {
		if ( null !== $request->get_param( 'image_id' ) ) {
			$img = (int) $request->get_param( 'image_id' );
			$p->set_image_id( $img > 0 ? $img : 0 );
		}
		if ( null !== $request->get_param( 'gallery_ids' ) && is_array( $request->get_param( 'gallery_ids' ) ) ) {
			$g = array_values( array_filter( array_map( 'intval', $request->get_param( 'gallery_ids' ) ) ) );
			$p->set_gallery_image_ids( $g );
		}
		if ( null !== $request->get_param( 'category_ids' ) && is_array( $request->get_param( 'category_ids' ) ) ) {
			$p->set_category_ids( array_values( array_filter( array_map( 'intval', $request->get_param( 'category_ids' ) ) ) ) );
		}
		if ( taxonomy_exists( 'product_brand' ) && null !== $request->get_param( 'brand_ids' ) && is_array( $request->get_param( 'brand_ids' ) ) ) {
			$b = array_values( array_filter( array_map( 'intval', $request->get_param( 'brand_ids' ) ) ) );
			wp_set_object_terms( $p->get_id(), $b, 'product_brand', false );
		}
		$raw_attrs = $request->get_param( 'product_attributes' );
		if ( is_array( $raw_attrs ) && class_exists( 'WC_Product_Attribute' ) ) {
			$existing_attrs = $p->get_attributes();
			$has_existing   = is_array( $existing_attrs ) && array() !== $existing_attrs;
			$child_count    = ( $p->is_type( 'variable' ) && method_exists( $p, 'get_children' ) ) ? count( $p->get_children() ) : 0;

			// Empty payload must not wipe axes on variable products that already have attributes/children.
			if ( array() === $raw_attrs && ( $has_existing || $child_count > 0 ) ) {
				return new WP_Error(
					'product_attributes_wipe_blocked',
					__( 'Cannot clear product attributes on a variable product that has variations.', 'webino-dashboard' ),
					array( 'status' => 400 )
				);
			}

			$attr_objects             = array();
			$order_configs            = array();
			$order_config_requested   = false;
			$input_rows               = 0;
			$dropped_variation_rows   = 0;
			foreach ( $raw_attrs as $i => $row ) {
				if ( ! is_array( $row ) ) {
					continue;
				}
				$aid  = isset( $row['attribute_id'] ) ? (int) $row['attribute_id'] : 0;
				$name = isset( $row['name'] ) ? trim( (string) $row['name'] ) : '';
				if ( $aid <= 0 && '' !== $name && 0 === strpos( $name, 'pa_' ) ) {
					$aid = self::attribute_id_from_taxonomy( $name );
				}
				// Keep rows that have a name and/or attribute_id even when options are empty (clear terms / attach empty global attr).
				if ( '' === $name && $aid <= 0 ) {
					continue;
				}
				++$input_rows;
				$is_order_config = ! empty( $row['order_config'] );
				if ( $is_order_config ) {
					$order_config_requested = true;
				}
				$raw_options = ( isset( $row['options'] ) && is_array( $row['options'] ) ) ? $row['options'] : array();
				$options     = array_values(
					array_filter(
						array_map( 'sanitize_text_field', array_map( 'strval', $raw_options ) ),
						static function ( $opt ) {
							return '' !== $opt;
						}
					)
				);

				$attr = new WC_Product_Attribute();

				// Always prefer / create a WooCommerce global attribute (never product-only).
				if ( $aid <= 0 && '' !== $name && function_exists( 'wc_create_attribute' ) ) {
					$slug  = self::latin_attribute_slug( $name, $name );
					$label = $name;
					if ( 0 === strpos( $name, 'pa_' ) && function_exists( 'wc_attribute_label' ) ) {
						$label = wc_attribute_label( $name );
					}
					if ( function_exists( 'wc_get_attribute_taxonomies' ) ) {
						foreach ( wc_get_attribute_taxonomies() as $tax ) {
							if ( sanitize_title( $tax->attribute_name ) === $slug || $tax->attribute_label === $label ) {
								$aid = (int) $tax->attribute_id;
								break;
							}
						}
					}
					if ( $aid <= 0 ) {
						$created = wc_create_attribute(
							array(
								'name'         => $label ? $label : $slug,
								'slug'         => $slug,
								'type'         => 'select',
								'order_by'     => 'menu_order',
								'has_archives' => false,
							)
						);
						if ( ! is_wp_error( $created ) && (int) $created > 0 ) {
							$aid = (int) $created;
						}
					}
				}

				$is_var_product = $p->is_type( 'variable' );
				$attr->set_position( (int) $i );
				$attr->set_visible( isset( $row['visible'] ) ? (bool) $row['visible'] : true );
				$attr->set_variation( $is_var_product && ! empty( $row['variation'] ) && ! $is_order_config );

				if ( $aid > 0 ) {
					// Use shared helper (wc_attribute_taxonomy_name_by_id) — not the non-existent id_to_name alias.
					$tax_name = self::resolve_attribute_taxonomy( $aid, $name );
					if ( is_string( $tax_name ) && '' !== $tax_name ) {
						if ( ! taxonomy_exists( $tax_name ) ) {
							register_taxonomy( $tax_name, array( 'product' ) );
						}
						$resolved_ids = array();
						foreach ( $options as $opt ) {
							$term_id = 0;
							if ( ctype_digit( (string) $opt ) ) {
								$by_id = get_term( (int) $opt, $tax_name );
								if ( $by_id && ! is_wp_error( $by_id ) ) {
									$term_id = (int) $by_id->term_id;
								}
							}
							if ( $term_id <= 0 ) {
								$term_slug = self::ensure_term_slug( $tax_name, $opt );
								if ( '' !== $term_slug ) {
									$by_slug = get_term_by( 'slug', $term_slug, $tax_name );
									if ( $by_slug && ! is_wp_error( $by_slug ) ) {
										$term_id = (int) $by_slug->term_id;
									}
								}
							}
							if ( $term_id > 0 ) {
								$resolved_ids[] = $term_id;
							}
						}
						$attr->set_id( $aid );
						$attr->set_name( $tax_name );
						$attr->set_options( array_values( array_unique( $resolved_ids ) ) );
						$attr_objects[ $tax_name ] = $attr;
						if ( $is_order_config ) {
							$default_raw = (string) ( $row['order_config_default'] ?? '' );
							if ( class_exists( 'Webino_Dashboard_Order_Configs', false ) ) {
								$default_raw = Webino_Dashboard_Order_Configs::resolve_default_slug( $default_raw, $aid, $tax_name );
							}
							$order_configs[] = array(
								'name'         => $tax_name,
								'default'      => $default_raw,
								'attribute_id' => $aid,
							);
						}
						continue;
					}
				}

				if ( $is_var_product && ! empty( $row['variation'] ) && ! $is_order_config ) {
					++$dropped_variation_rows;
				}
				// Last resort should still not happen; skip orphan custom attrs.
				continue;
			}

			// Non-empty input that resolved to nothing would wipe axes — refuse instead.
			if ( array() === $attr_objects && $input_rows > 0 && ( $has_existing || $child_count > 0 || $dropped_variation_rows > 0 ) ) {
				return new WP_Error(
					'product_attributes_resolve_failed',
					__( 'Could not resolve product attributes. Existing attributes were left unchanged.', 'webino-dashboard' ),
					array( 'status' => 400 )
				);
			}

			$p->set_attributes( $attr_objects );
			$preserve_order_configs = false;
			if ( class_exists( 'Webino_Dashboard_Order_Configs', false ) ) {
				$product_id             = (int) $p->get_id();
				$clean                  = Webino_Dashboard_Order_Configs::sanitize_configs( $order_configs, $product_id );
				$preserve_order_configs = $order_config_requested && array() === $order_configs;
				if ( array() === $clean ) {
					if ( ! $preserve_order_configs ) {
						$p->delete_meta_data( Webino_Dashboard_Order_Configs::META_KEY );
					}
				} else {
					$p->update_meta_data( Webino_Dashboard_Order_Configs::META_KEY, $clean );
				}
				// #region agent log
				if ( class_exists( 'Webino_Dashboard_Order_Configs', false ) ) {
					Webino_Dashboard_Order_Configs::agent_debug_log_public(
						'apply_product_catalog_fields',
						array(
							'product_id'             => $product_id,
							'order_config_requested' => $order_config_requested,
							'raw_count'              => count( $order_configs ),
							'clean_count'            => count( $clean ),
							'raw'                    => $order_configs,
							'clean'                  => $clean,
						),
						'H-save'
					);
				}
				// #endregion
			}
		}
		foreach ( array( 'weight', 'length', 'width', 'height' ) as $dim ) {
			if ( null === $request->get_param( $dim ) ) {
				continue;
			}
			$val = sanitize_text_field( (string) $request->get_param( $dim ) );
			if ( 'weight' === $dim ) {
				$p->set_weight( $val );
			} elseif ( 'length' === $dim ) {
				$p->set_length( $val );
			} elseif ( 'width' === $dim ) {
				$p->set_width( $val );
			} elseif ( 'height' === $dim ) {
				$p->set_height( $val );
			}
		}
		return true;
	}

	/**
	 * Virtual, tax, linked products, tags, etc.
	 *
	 * @param WC_Product      $p Product.
	 * @param WP_REST_Request $request Request.
	 * @return void
	 */
	private static function apply_product_extended_fields( $p, $request ) {
		if ( null !== $request->get_param( 'virtual' ) ) {
			$p->set_virtual( (bool) $request->get_param( 'virtual' ) );
		}
		if ( null !== $request->get_param( 'downloadable' ) ) {
			$p->set_downloadable( (bool) $request->get_param( 'downloadable' ) );
		}
		if ( null !== $request->get_param( 'featured' ) ) {
			$p->set_featured( (bool) $request->get_param( 'featured' ) );
		}
		if ( null !== $request->get_param( 'sold_individually' ) ) {
			$p->set_sold_individually( (bool) $request->get_param( 'sold_individually' ) );
		}
		if ( null !== $request->get_param( 'catalog_visibility' ) ) {
			$vis = sanitize_text_field( (string) $request->get_param( 'catalog_visibility' ) );
			if ( in_array( $vis, array( 'visible', 'catalog', 'search', 'hidden' ), true ) ) {
				$p->set_catalog_visibility( $vis );
			}
		}
		if ( null !== $request->get_param( 'tax_status' ) ) {
			$ts = sanitize_text_field( (string) $request->get_param( 'tax_status' ) );
			if ( in_array( $ts, array( 'taxable', 'shipping', 'none' ), true ) ) {
				$p->set_tax_status( $ts );
			}
		}
		if ( null !== $request->get_param( 'tax_class' ) ) {
			$p->set_tax_class( sanitize_text_field( (string) $request->get_param( 'tax_class' ) ) );
		}
		if ( null !== $request->get_param( 'shipping_class_id' ) ) {
			$p->set_shipping_class_id( (int) $request->get_param( 'shipping_class_id' ) );
		}
		if ( null !== $request->get_param( 'backorders' ) ) {
			$bo = sanitize_key( (string) $request->get_param( 'backorders' ) );
			if ( in_array( $bo, array( 'no', 'notify', 'yes' ), true ) ) {
				$p->set_backorders( $bo );
			}
		}
		if ( null !== $request->get_param( 'low_stock_amount' ) ) {
			$ls = $request->get_param( 'low_stock_amount' );
			$p->set_low_stock_amount( null === $ls || '' === $ls ? null : (int) $ls );
		}
		if ( null !== $request->get_param( 'purchase_note' ) ) {
			$p->set_purchase_note( sanitize_textarea_field( (string) $request->get_param( 'purchase_note' ) ) );
		}
		if ( null !== $request->get_param( 'menu_order' ) ) {
			$p->set_menu_order( (int) $request->get_param( 'menu_order' ) );
		}
		if ( null !== $request->get_param( 'upsell_ids' ) && is_array( $request->get_param( 'upsell_ids' ) ) ) {
			$p->set_upsell_ids( array_values( array_filter( array_map( 'intval', $request->get_param( 'upsell_ids' ) ) ) ) );
		}
		if ( null !== $request->get_param( 'cross_sell_ids' ) && is_array( $request->get_param( 'cross_sell_ids' ) ) ) {
			$p->set_cross_sell_ids( array_values( array_filter( array_map( 'intval', $request->get_param( 'cross_sell_ids' ) ) ) ) );
		}
		if ( null !== $request->get_param( 'tag_ids' ) && is_array( $request->get_param( 'tag_ids' ) ) && taxonomy_exists( 'product_tag' ) ) {
			$tag_ids = array_values( array_filter( array_map( 'intval', $request->get_param( 'tag_ids' ) ) ) );
			wp_set_object_terms( $p->get_id(), $tag_ids, 'product_tag', false );
		}
		if ( null !== $request->get_param( 'date_on_sale_from' ) ) {
			$raw = $request->get_param( 'date_on_sale_from' );
			if ( null === $raw || '' === $raw ) {
				$p->set_date_on_sale_from( null );
			} elseif ( class_exists( 'WC_DateTime' ) ) {
				$ts = strtotime( (string) $raw );
				if ( $ts ) {
					$p->set_date_on_sale_from( new WC_DateTime( '@' . $ts ) );
				}
			}
		}
		if ( null !== $request->get_param( 'date_on_sale_to' ) ) {
			$raw = $request->get_param( 'date_on_sale_to' );
			if ( null === $raw || '' === $raw ) {
				$p->set_date_on_sale_to( null );
			} elseif ( class_exists( 'WC_DateTime' ) ) {
				$ts = strtotime( (string) $raw );
				if ( $ts ) {
					$p->set_date_on_sale_to( new WC_DateTime( '@' . $ts ) );
				}
			}
		}
		if ( $p->is_type( 'grouped' ) && null !== $request->get_param( 'grouped_children_ids' ) && is_array( $request->get_param( 'grouped_children_ids' ) ) ) {
			$ids = array_values( array_filter( array_map( 'intval', $request->get_param( 'grouped_children_ids' ) ) ) );
			$p->set_children_ids( $ids );
		}
		if ( $p->is_type( 'external' ) ) {
			if ( null !== $request->get_param( 'product_url' ) ) {
				$p->set_product_url( esc_url_raw( (string) $request->get_param( 'product_url' ) ) );
			}
			if ( null !== $request->get_param( 'button_text' ) ) {
				$p->set_button_text( sanitize_text_field( (string) $request->get_param( 'button_text' ) ) );
			}
		}
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_get( $request ) {
		if ( ! function_exists( 'wc_get_product' ) ) {
			return new WP_Error( 'no_wc', 'WC inactive', array( 'status' => 400 ) );
		}
		$p = wc_get_product( (int) $request['id'] );
		if ( ! $p ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		return new WP_REST_Response( Webino_Dashboard_REST::map_product_row( $p ) );
	}

	/**
	 * Convert an existing product between simple and variable using WC factory classes.
	 * Calling $product->save() on the wrong class resets product_type — always return a fresh instance.
	 *
	 * @param int    $product_id Product ID.
	 * @param string $new_type   simple|variable.
	 * @return WC_Product|WP_Error
	 */
	private static function convert_product_type( $product_id, $new_type ) {
		$product_id = (int) $product_id;
		$new_type   = sanitize_key( (string) $new_type );
		if ( ! in_array( $new_type, array( 'simple', 'variable' ), true ) ) {
			return new WP_Error( 'invalid_type', __( 'Invalid product type.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$current = wc_get_product( $product_id );
		if ( ! $current ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		if ( $current->get_type() === $new_type ) {
			return $current;
		}
		$children = $current->get_children();
		if ( ! empty( $children ) ) {
			return new WP_Error(
				'type_has_variations',
				__( 'Cannot change product type while variations exist. Delete variations first.', 'webino-dashboard' ),
				array( 'status' => 400 )
			);
		}
		if ( ! class_exists( 'WC_Product_Factory', false ) ) {
			return new WP_Error( 'no_wc', 'WC inactive', array( 'status' => 400 ) );
		}
		$classname = WC_Product_Factory::get_product_classname( $product_id, $new_type );
		if ( ! is_string( $classname ) || ! class_exists( $classname ) ) {
			return new WP_Error( 'invalid_type', __( 'Invalid product type.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		/** @var WC_Product $converted */
		$converted = new $classname( $product_id );
		if ( 'variable' === $new_type ) {
			// Parent-level stock from a former simple product blocks storefront availability.
			$converted->set_manage_stock( false );
			$converted->set_stock_quantity( '' );
			$converted->set_stock_status( 'instock' );
		}
		$converted->save();
		if ( function_exists( 'wc_delete_product_transients' ) ) {
			wc_delete_product_transients( $product_id );
		}
		clean_post_cache( $product_id );
		if ( class_exists( 'WC_Cache_Helper', false ) && method_exists( 'WC_Cache_Helper', 'invalidate_cache_group' ) ) {
			WC_Cache_Helper::invalidate_cache_group( 'object_' . $product_id );
		}
		$fresh = wc_get_product( $product_id );
		if ( ! $fresh ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		if ( $fresh->get_type() !== $new_type ) {
			return new WP_Error(
				'type_convert_failed',
				__( 'Could not change product type.', 'webino-dashboard' ),
				array( 'status' => 500 )
			);
		}
		return $fresh;
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_patch( $request ) {
		if ( ! function_exists( 'wc_get_product' ) ) {
			return new WP_Error( 'no_wc', 'WC inactive', array( 'status' => 400 ) );
		}
		$id = (int) $request['id'];
		$p   = wc_get_product( $id );
		if ( ! $p ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}

		$type_param = $request->get_param( 'type' );
		if ( null !== $type_param ) {
			$new_type = sanitize_key( (string) $type_param );
			if ( in_array( $new_type, array( 'simple', 'variable' ), true ) && $p->get_type() !== $new_type ) {
				$converted = self::convert_product_type( $id, $new_type );
				if ( is_wp_error( $converted ) ) {
					return $converted;
				}
				$p = $converted;
			}
		}

		if ( null !== $request->get_param( 'name' ) ) {
			$p->set_name( sanitize_text_field( (string) $request->get_param( 'name' ) ) );
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$slug = sanitize_title( (string) $request->get_param( 'slug' ) );
			if ( '' !== $slug ) {
				$p->set_slug( $slug );
			}
		}
		$is_variable = $p->is_type( 'variable' );
		if ( $is_variable && $p->get_manage_stock() ) {
			// Repair leftovers from simple→variable (or legacy saves).
			$p->set_manage_stock( false );
			$p->set_stock_quantity( '' );
			$p->set_stock_status( 'instock' );
		}
		if ( ! $is_variable ) {
			if ( null !== $request->get_param( 'regular_price' ) || null !== $request->get_param( 'sale_price' ) ) {
				Webino_Dashboard_Pricing::apply(
					$p,
					null !== $request->get_param( 'regular_price' ) ? (string) $request->get_param( 'regular_price' ) : null,
					null !== $request->get_param( 'sale_price' ) ? (string) $request->get_param( 'sale_price' ) : null
				);
			}
			if ( null !== $request->get_param( 'stock_quantity' ) ) {
				$p->set_stock_quantity( (int) $request->get_param( 'stock_quantity' ) );
			}
		}
		if ( null !== $request->get_param( 'description' ) ) {
			$p->set_description( wp_kses_post( (string) $request->get_param( 'description' ) ) );
		}
		if ( null !== $request->get_param( 'short_description' ) ) {
			$p->set_short_description( wp_kses_post( (string) $request->get_param( 'short_description' ) ) );
		}
		if ( null !== $request->get_param( 'sku' ) ) {
			$p->set_sku( sanitize_text_field( (string) $request->get_param( 'sku' ) ) );
		}
		if ( null !== $request->get_param( 'status' ) ) {
			$st = sanitize_key( (string) $request->get_param( 'status' ) );
			if ( in_array( $st, array( 'draft', 'pending', 'publish', 'private' ), true ) ) {
				$p->set_status( $st );
			}
		}
		if ( ! $is_variable && null !== $request->get_param( 'manage_stock' ) ) {
			$p->set_manage_stock( (bool) $request->get_param( 'manage_stock' ) );
		}
		$catalog = self::apply_product_catalog_fields( $p, $request );
		if ( is_wp_error( $catalog ) ) {
			return $catalog;
		}
		self::apply_product_extended_fields( $p, $request );
		$seo = $request->get_param( 'seo' );
		if ( is_array( $seo ) ) {
			Webino_Dashboard_REST::apply_product_seo( $p, $seo );
		}
		$ishop = $request->get_param( 'ishop' );
		if ( is_array( $ishop ) ) {
			Webino_Dashboard_REST::apply_product_ishop( $p, $ishop );
		}
		$p->save();

		$pid = $p->get_id();
		// A variable save is the moment the merchant expects the matrix to be real. If the children
		// are still WooCommerce's "Any" wildcard — or were written under an attribute key WooCommerce
		// will never read back — no shopper selection can match them, so repair it here instead of
		// leaving a parent that only *looks* variable in the dashboard.
		if ( $pid && $is_variable && function_exists( 'wc_get_product' ) ) {
			$saved_parent = wc_get_product( (int) $pid );
			if ( $saved_parent && $saved_parent->is_type( 'variable' ) ) {
				self::repair_wildcard_children_on_save( $saved_parent );
			}
		}
		if ( $pid && class_exists( 'Webino_Dashboard_Order_Configs', false ) ) {
			$meta = $p->get_meta( Webino_Dashboard_Order_Configs::META_KEY, true );
			if ( is_array( $meta ) && array() !== $meta ) {
				Webino_Dashboard_Order_Configs::save_configs( $pid, $meta, true );
			}
			Webino_Dashboard_Order_Configs::agent_debug_log_public(
				'after_product_save',
				array(
					'product_id' => $pid,
					'meta'       => Webino_Dashboard_Order_Configs::get_configs( $pid ),
				),
				'H-save'
			);
		}
		if ( $pid && null !== $request->get_param( 'moadian_sstid' ) ) {
			update_post_meta( $pid, '_webino_moadian_sstid', sanitize_text_field( (string) $request->get_param( 'moadian_sstid' ) ) );
		}
		if ( $pid && null !== $request->get_param( 'moadian_vat_rate' ) ) {
			update_post_meta( $pid, '_webino_moadian_vat_rate', (float) $request->get_param( 'moadian_vat_rate' ) );
		}
		if ( $pid && null !== $request->get_param( 'moadian_tax_exempt' ) ) {
			update_post_meta( $pid, '_webino_moadian_tax_exempt', empty( $request->get_param( 'moadian_tax_exempt' ) ) ? '0' : '1' );
		}

		if ( $p->is_type( 'variable' ) ) {
			self::repair_variable_children_stock_status( $id );
			// Saving the parent is the moment a merchant expects the storefront to match what they
			// just saw in the editor, so make unselectable children selectable here as well:
			// publish them, rewrite a stale `_price`, and give price-less children the parent price.
			if ( class_exists( 'WC_Product_Variation' ) ) {
				self::repair_variable_variation_visibility( $id, false, true );
			}
			self::sync_variable_parent( $id );
		}

		$wfcp = $request->get_param( 'wfcp' );
		if ( is_array( $wfcp ) && array() !== $wfcp && Webino_Dashboard_Pricing::wfcp_on() ) {
			$sub = new WP_REST_Request( 'PATCH' );
			$sub->set_route( '/' . Webino_Dashboard_REST::NS . '/shop/products/' . $id . '/wfcp' );
			$sub->set_url_params( array( 'id' => $id ) );
			$sub->set_param( 'wfcp', $wfcp );
			$result = Webino_Dashboard_REST::shop_product_wfcp_patch( $sub );
			if ( is_wp_error( $result ) ) {
				return $result;
			}
		}

		return self::product_get( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_create( $request ) {
		if ( ! class_exists( 'WooCommerce' ) || ! class_exists( 'WC_Product_Simple' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$ptype = sanitize_key( (string) $request->get_param( 'type' ) );
		if ( 'variable' === $ptype && class_exists( 'WC_Product_Variable' ) ) {
			$p = new WC_Product_Variable();
		} elseif ( 'grouped' === $ptype && class_exists( 'WC_Product_Grouped' ) ) {
			$p = new WC_Product_Grouped();
		} elseif ( 'external' === $ptype && class_exists( 'WC_Product_External' ) ) {
			$p = new WC_Product_External();
		} else {
			$p = new WC_Product_Simple();
		}
		$p->set_name( sanitize_text_field( (string) $request->get_param( 'name' ) ) ?: 'Product' );
		$status = sanitize_key( (string) $request->get_param( 'status' ) );
		if ( in_array( $status, array( 'draft', 'pending', 'publish', 'private' ), true ) ) {
			$p->set_status( $status );
		} else {
			$p->set_status( 'draft' );
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$slug = sanitize_title( (string) $request->get_param( 'slug' ) );
			if ( '' !== $slug ) {
				$p->set_slug( $slug );
			}
		}
		$p->save();
		$pid = $p->get_id();
		$p2  = wc_get_product( $pid );
		if ( $p2 ) {
			$catalog = self::apply_product_catalog_fields( $p2, $request );
			if ( is_wp_error( $catalog ) ) {
				return $catalog;
			}
			self::apply_product_extended_fields( $p2, $request );
			if ( ! $p2->is_type( 'variable' ) ) {
				if ( null !== $request->get_param( 'regular_price' ) || null !== $request->get_param( 'sale_price' ) ) {
					Webino_Dashboard_Pricing::apply(
						$p2,
						null !== $request->get_param( 'regular_price' ) ? (string) $request->get_param( 'regular_price' ) : null,
						null !== $request->get_param( 'sale_price' ) ? (string) $request->get_param( 'sale_price' ) : null
					);
				}
				if ( null !== $request->get_param( 'stock_quantity' ) ) {
					$p2->set_stock_quantity( (int) $request->get_param( 'stock_quantity' ) );
				}
				if ( null !== $request->get_param( 'manage_stock' ) ) {
					$p2->set_manage_stock( (bool) $request->get_param( 'manage_stock' ) );
				}
			}
			if ( null !== $request->get_param( 'sku' ) ) {
				$p2->set_sku( sanitize_text_field( (string) $request->get_param( 'sku' ) ) );
			}
			if ( null !== $request->get_param( 'description' ) ) {
				$p2->set_description( wp_kses_post( (string) $request->get_param( 'description' ) ) );
			}
			if ( null !== $request->get_param( 'short_description' ) ) {
				$p2->set_short_description( wp_kses_post( (string) $request->get_param( 'short_description' ) ) );
			}
			$seo = $request->get_param( 'seo' );
			if ( is_array( $seo ) ) {
				Webino_Dashboard_REST::apply_product_seo( $p2, $seo );
			}
			$ishop = $request->get_param( 'ishop' );
			if ( is_array( $ishop ) ) {
				Webino_Dashboard_REST::apply_product_ishop( $p2, $ishop );
			}
			$p2->save();
		}
		$wfcp = $request->get_param( 'wfcp' );
		if ( is_array( $wfcp ) && array() !== $wfcp && Webino_Dashboard_Pricing::wfcp_on() ) {
			$sub = new WP_REST_Request( 'PATCH' );
			$sub->set_route( '/' . Webino_Dashboard_REST::NS . '/shop/products/' . $pid . '/wfcp' );
			$sub->set_url_params( array( 'id' => $pid ) );
			$sub->set_param( 'wfcp', $wfcp );
			$wfcp_res = Webino_Dashboard_REST::shop_product_wfcp_patch( $sub );
			if ( is_wp_error( $wfcp_res ) ) {
				return $wfcp_res;
			}
		}
		return new WP_REST_Response( Webino_Dashboard_REST::map_product_row( wc_get_product( $pid ) ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_duplicate( $request ) {
		if ( ! function_exists( 'wc_get_product' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$id      = (int) $request['id'];
		$product = wc_get_product( $id );
		if ( ! $product ) {
			return new WP_Error( 'not_found', __( 'Product not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}

		$new_id = 0;
		if ( class_exists( 'WC_Admin_Duplicate_Product' ) ) {
			$duplicator = new WC_Admin_Duplicate_Product();
			$new_id     = (int) $duplicator->product_duplicate( $product );
		} else {
			$new_post = array(
				'post_title'  => $product->get_name() . ' (Copy)',
				'post_status' => 'draft',
				'post_type'   => 'product',
				'post_author' => get_current_user_id(),
			);
			$new_id = wp_insert_post( $new_post, true );
			if ( is_wp_error( $new_id ) ) {
				return $new_id;
			}
			$new_id = (int) $new_id;
			if ( $new_id > 0 ) {
				foreach ( $product->get_meta_data() as $meta ) {
					$key = $meta->key;
					if ( '_edit_lock' === $key || '_edit_last' === $key ) {
						continue;
					}
					add_post_meta( $new_id, $key, $meta->value );
				}
				foreach ( get_object_taxonomies( 'product' ) as $tax ) {
					$term_ids = wp_get_object_terms( $id, $tax, array( 'fields' => 'ids' ) );
					if ( ! is_wp_error( $term_ids ) && $term_ids ) {
						wp_set_object_terms( $new_id, $term_ids, $tax, false );
					}
				}
			}
		}

		if ( $new_id < 1 ) {
			return new WP_Error( 'duplicate_failed', __( 'Could not duplicate product.', 'webino-dashboard' ), array( 'status' => 500 ) );
		}

		$copy = wc_get_product( $new_id );
		if ( $copy ) {
			$copy->set_status( 'draft' );
			$copy->save();
		}

		return new WP_REST_Response(
			array(
				'id'   => $new_id,
				'item' => Webino_Dashboard_REST::map_product_list_item( wc_get_product( $new_id ) ),
			),
			201
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_delete( $request ) {
		$id = (int) $request['id'];
		if ( ! function_exists( 'wc_get_product' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( ! wc_get_product( $id ) ) {
			return new WP_Error( 'not_found', __( 'Product not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$force = ! empty( $request->get_param( 'force' ) );
		if ( $force ) {
			wp_delete_post( $id, true );
		} else {
			wp_trash_post( $id );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_sync_channel( $request ) {
		$id       = (int) $request['id'];
		$provider = sanitize_key( (string) $request->get_param( 'provider' ) );
		if ( ! wc_get_product( $id ) ) {
			return new WP_Error( 'not_found', __( 'Product not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		if ( 'bale' === $provider && class_exists( '\Webino_Dashboard_Bots_Bale\Woo\ProductChannelSync' ) ) {
			$res = \Webino_Dashboard_Bots_Bale\Woo\ProductChannelSync::instance()->sync_product_to_channel( $id );
			return is_wp_error( $res ) ? $res : new WP_REST_Response( array( 'ok' => true, 'provider' => 'bale' ) );
		}
		if ( 'telegram' === $provider && class_exists( '\Webino_Dashboard_Bots_Telegram\Woo\ProductChannelSync' ) ) {
			$res = \Webino_Dashboard_Bots_Telegram\Woo\ProductChannelSync::instance()->sync_product_to_channel( $id );
			return is_wp_error( $res ) ? $res : new WP_REST_Response( array( 'ok' => true, 'provider' => 'telegram' ) );
		}
		return new WP_Error( 'invalid_provider', __( 'Invalid channel provider.', 'webino-dashboard' ), array( 'status' => 400 ) );
	}

	/**
	 * @param WP_Term              $t            Term.
	 * @param array<int,string>|null $parent_names Optional id => name map.
	 * @return array<string,mixed>
	 */
	private static function map_brand_item( $t, $parent_names = null ) {
		$id       = (int) $t->term_id;
		$thumb_id = (int) get_term_meta( $id, 'thumbnail_id', true );

		$views_raw = get_term_meta( $id, 'post_views_count', true );
		if ( '' === $views_raw || false === $views_raw ) {
			$views_raw = get_term_meta( $id, 'views', true );
		}
		$views = ( '' !== $views_raw && false !== $views_raw ) ? (int) $views_raw : null;

		$parent = (int) $t->parent;
		$parent_name = '';
		if ( $parent > 0 ) {
			if ( is_array( $parent_names ) && isset( $parent_names[ $parent ] ) ) {
				$parent_name = $parent_names[ $parent ];
			} else {
				$pterm = get_term( $parent, 'product_brand' );
				$parent_name = ( $pterm && ! is_wp_error( $pterm ) ) ? $pterm->name : '';
			}
		}

		$link = get_term_link( $t );

		return array(
			'id'            => $id,
			'name'          => $t->name,
			'slug'          => $t->slug,
			'description'   => $t->description,
			'parent'        => $parent,
			'parent_name'   => $parent_name,
			'count'         => (int) $t->count,
			'thumbnail_id'  => $thumb_id > 0 ? $thumb_id : null,
			'thumbnail_url' => $thumb_id > 0 ? (string) wp_get_attachment_image_url( $thumb_id, 'thumbnail' ) : '',
			'views'         => $views,
			'url'           => is_wp_error( $link ) ? '' : (string) $link,
			'seo'           => self::map_term_seo_fields( $id ),
		);
	}

	/**
	 * @param array<string,mixed> $a Item A.
	 * @param array<string,mixed> $b Item B.
	 * @param string              $sort Sort key.
	 * @return int
	 */
	private static function compare_brand_items( $a, $b, $sort ) {
		switch ( $sort ) {
			case 'name_desc':
				return strcasecmp( (string) $b['name'], (string) $a['name'] );
			case 'count_desc':
				return ( (int) $b['count'] ) <=> ( (int) $a['count'] );
			case 'count_asc':
				return ( (int) $a['count'] ) <=> ( (int) $b['count'] );
			case 'name_asc':
			default:
				return strcasecmp( (string) $a['name'], (string) $b['name'] );
		}
	}

	/**
	 * @param int                  $term_id Term ID.
	 * @param WP_REST_Request|null $request Request for thumbnail_id.
	 * @return void
	 */
	private static function brands_save_thumbnail_meta( $term_id, $request ) {
		if ( ! $request || null === $request->get_param( 'thumbnail_id' ) ) {
			return;
		}
		$thumb_id = max( 0, (int) $request->get_param( 'thumbnail_id' ) );
		if ( $thumb_id > 0 ) {
			update_term_meta( $term_id, 'thumbnail_id', $thumb_id );
		} else {
			delete_term_meta( $term_id, 'thumbnail_id' );
		}
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function brands_list( $request ) {
		if ( ! taxonomy_exists( 'product_brand' ) ) {
			return new WP_REST_Response( array( 'items' => array(), 'found' => 0 ) );
		}
		$terms = get_terms(
			array(
				'taxonomy'   => 'product_brand',
				'hide_empty' => false,
			)
		);
		if ( is_wp_error( $terms ) ) {
			return new WP_REST_Response( array( 'items' => array(), 'found' => 0 ) );
		}

		$search = sanitize_text_field( (string) $request->get_param( 'search' ) );
		$sort   = sanitize_key( (string) ( $request->get_param( 'sort' ) ?: 'name_asc' ) );
		$parent_param = $request->get_param( 'parent' );
		$has_parent_filter = null !== $parent_param && '' !== (string) $parent_param;
		$parent_filter = $has_parent_filter ? (int) $parent_param : null;

		$parent_names = array();
		foreach ( $terms as $t ) {
			$parent_names[ (int) $t->term_id ] = $t->name;
		}

		$items = array();
		foreach ( $terms as $t ) {
			if ( '' !== $search ) {
				$hay = strtolower( $t->name . ' ' . $t->slug );
				if ( false === strpos( $hay, strtolower( $search ) ) ) {
					continue;
				}
			}
			if ( $has_parent_filter && (int) $t->parent !== $parent_filter ) {
				continue;
			}
			$items[] = self::map_brand_item( $t, $parent_names );
		}

		usort(
			$items,
			function ( $a, $b ) use ( $sort ) {
				return self::compare_brand_items( $a, $b, $sort );
			}
		);

		return new WP_REST_Response(
			array(
				'items' => $items,
				'found' => count( $items ),
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function brands_get( $request ) {
		if ( ! taxonomy_exists( 'product_brand' ) ) {
			return new WP_Error( 'no_tax', __( 'Brand taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$t = get_term( (int) $request['id'], 'product_brand' );
		if ( ! $t || is_wp_error( $t ) ) {
			return new WP_Error( 'not_found', __( 'Brand not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( self::map_brand_item( $t ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function brands_create( $request ) {
		if ( ! taxonomy_exists( 'product_brand' ) ) {
			return new WP_Error( 'no_tax', __( 'Brand taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$name = sanitize_text_field( (string) $request->get_param( 'name' ) );
		if ( '' === $name ) {
			return new WP_Error( 'invalid', __( 'Name required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$slug   = sanitize_title( (string) ( $request->get_param( 'slug' ) ?: $name ) );
		$parent = max( 0, (int) $request->get_param( 'parent' ) );
		$args   = array(
			'slug'        => $slug,
			'description' => (string) $request->get_param( 'description' ),
		);
		if ( $parent > 0 ) {
			$args['parent'] = $parent;
		}
		$r = wp_insert_term( $name, 'product_brand', $args );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		$term_id = (int) $r['term_id'];
		self::brands_save_thumbnail_meta( $term_id, $request );
		self::save_term_seo_from_request( $term_id, $request );
		$t = get_term( $term_id, 'product_brand' );
		return new WP_REST_Response(
			array(
				'id'   => $term_id,
				'item' => ( $t && ! is_wp_error( $t ) ) ? self::map_brand_item( $t ) : null,
			),
			201
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function brands_patch( $request ) {
		if ( ! taxonomy_exists( 'product_brand' ) ) {
			return new WP_Error( 'no_tax', __( 'Brand taxonomy missing.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$id = (int) $request['id'];
		if ( ! get_term( $id, 'product_brand' ) ) {
			return new WP_Error( 'not_found', __( 'Brand not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$args = array();
		if ( null !== $request->get_param( 'name' ) ) {
			$args['name'] = sanitize_text_field( (string) $request->get_param( 'name' ) );
		}
		if ( null !== $request->get_param( 'slug' ) ) {
			$args['slug'] = sanitize_title( (string) $request->get_param( 'slug' ) );
		}
		if ( null !== $request->get_param( 'description' ) ) {
			$args['description'] = (string) $request->get_param( 'description' );
		}
		if ( null !== $request->get_param( 'parent' ) ) {
			$args['parent'] = max( 0, (int) $request->get_param( 'parent' ) );
		}
		if ( array() !== $args ) {
			$r = wp_update_term( $id, 'product_brand', $args );
			if ( is_wp_error( $r ) ) {
				return $r;
			}
		}
		self::brands_save_thumbnail_meta( $id, $request );
		self::save_term_seo_from_request( $id, $request );
		$t = get_term( $id, 'product_brand' );
		return new WP_REST_Response(
			array(
				'ok'   => true,
				'item' => ( $t && ! is_wp_error( $t ) ) ? self::map_brand_item( $t ) : null,
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function brands_delete( $request ) {
		$r = wp_delete_term( (int) $request['id'], 'product_brand' );
		if ( is_wp_error( $r ) ) {
			return $r;
		}
		if ( ! $r ) {
			return new WP_Error( 'fail', __( 'Could not delete term.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WC_Product_Variation $v Variation.
	 * @return array<string,mixed>
	 */
	private static function map_variation_row( $v ) {
		if ( ! is_a( $v, 'WC_Product_Variation' ) ) {
			return array();
		}
		$wfcp = array();
		if ( method_exists( 'Webino_Dashboard_REST', 'map_product_list_wfcp' ) ) {
			$wfcp = Webino_Dashboard_REST::map_product_list_wfcp( $v );
		} else {
			$pp = get_post_meta( $v->get_id(), '_wfcp_purchase_price', true );
			$wfcp = array(
				'purchase_price' => '' !== $pp && false !== $pp ? (float) $pp : null,
				'lock_price'     => (bool) get_post_meta( $v->get_id(), '_wfcp_lock_price', true ),
			);
		}
		$attrs  = $v->get_attributes();
		$parent = wc_get_product( $v->get_parent_id() );
		if ( $parent && $parent->is_type( 'variable' ) ) {
			$repaired = self::maybe_repair_orphan_variation_attributes( $parent, $v );
			if ( is_array( $repaired ) ) {
				$attrs = $repaired;
			}
		}
		$attr_labels = self::variation_attribute_labels( is_array( $attrs ) ? $attrs : array(), $parent ? $parent : null );
		return array(
			'id'             => $v->get_id(),
			'sku'            => $v->get_sku(),
			'regular_price'  => $v->get_regular_price(),
			'sale_price'     => $v->get_sale_price(),
			'date_on_sale_from' => self::variation_sale_date_iso( $v, 'from' ),
			'date_on_sale_to'   => self::variation_sale_date_iso( $v, 'to' ),
			'price'          => $v->get_price(),
			'manage_stock'   => $v->get_manage_stock(),
			'stock_quantity' => $v->get_stock_quantity(),
			'stock_status'   => $v->get_stock_status(),
			'image_id'       => (int) $v->get_image_id(),
			'image_url'      => (int) $v->get_image_id() > 0
				? (string) wp_get_attachment_image_url( (int) $v->get_image_id(), 'thumbnail' )
				: '',
			'gallery_ids'    => array_map( 'intval', (array) $v->get_gallery_image_ids() ),
			// Ship id+thumbnail so the editor renders the strip without one request per image.
			'gallery'        => array_values(
				array_filter(
					array_map(
						static function ( $gid ) {
							$gid = (int) $gid;
							if ( $gid <= 0 ) {
								return null;
							}
							return array(
								'id'  => $gid,
								'url' => (string) wp_get_attachment_image_url( $gid, 'thumbnail' ),
							);
						},
						(array) $v->get_gallery_image_ids()
					)
				)
			),
			'weight'         => $v->get_weight(),
			'length'         => $v->get_length(),
			'width'          => $v->get_width(),
			'height'         => $v->get_height(),
			'attributes'     => is_array( $attrs ) ? $attrs : array(),
			'attribute_labels' => $attr_labels,
			'status'         => $v->get_status(),
			'wfcp'           => array(
				'purchase_price' => $wfcp['purchase_price'] ?? null,
				'lock_price'     => ! empty( $wfcp['lock_price'] ),
				'reference_url'  => (string) get_post_meta( $v->get_id(), '_wfcp_reference_url', true ),
				'reference_source' => (string) get_post_meta( $v->get_id(), '_wfcp_reference_source', true ),
				'reference_last_sync' => get_post_meta( $v->get_id(), '_wfcp_reference_last_sync', true ),
				'wholesale_rule' => isset( $wfcp['wholesale_rule'] ) && is_array( $wfcp['wholesale_rule'] ) ? $wfcp['wholesale_rule'] : get_post_meta( $v->get_id(), '_wfcp_wholesale_custom_rule', true ),
			),
			'wfcp_prices'    => $wfcp,
		);
	}

	/**
	 * ISO8601 sale date for a product/variation, or null.
	 *
	 * @param WC_Product $product Product or variation.
	 * @param string     $which   'from' or 'to'.
	 * @return string|null
	 */
	private static function variation_sale_date_iso( $product, $which ) {
		if ( ! is_object( $product ) ) {
			return null;
		}
		$getter = 'to' === $which ? 'get_date_on_sale_to' : 'get_date_on_sale_from';
		if ( ! method_exists( $product, $getter ) ) {
			return null;
		}
		$date = $product->$getter();
		if ( ! is_object( $date ) || ! method_exists( $date, 'format' ) ) {
			return null;
		}
		return $date->format( 'c' );
	}

	/**
	 * Read-only fallback when WC reports empty attributes but attribute_* meta still exists.
	 *
	 * Never writes; see readable_variation_attributes().
	 *
	 * @param WC_Product           $parent Variable parent.
	 * @param WC_Product_Variation $v      Variation.
	 * @return array<string,string>|null Readable attribute map, or null if unchanged/failed.
	 */
	private static function maybe_repair_orphan_variation_attributes( $parent, $v ) {
		if ( ! $parent || ! $v || ! $parent->is_type( 'variable' ) || ! $v->is_type( 'variation' ) ) {
			return null;
		}
		return self::readable_variation_attributes( $parent, $v );
	}

	/**
	 * Read-only view of a variation's attributes for the editor.
	 *
	 * When WooCommerce has blank attribute meta, the editor still needs to show which combination the
	 * variation stands for. This NEVER writes: list/read requests must not change variation data (an
	 * earlier version re-saved every variation on every list call).
	 *
	 * @param WC_Product           $parent Variable parent.
	 * @param WC_Product_Variation $v      Variation.
	 * @return array<string,string>|null Attribute map, or null when nothing needs repair.
	 */
	private static function readable_variation_attributes( $parent, $v ) {
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) || array() === $axes ) {
			return null;
		}
		$attrs = $v->get_attributes();
		if ( ! is_array( $attrs ) ) {
			$attrs = array();
		}
		// "Complete" is judged on the variation's OWN attribute map (not on meta fallbacks): when an
		// axis is stored blank, the editor must still see the real combination — resolved here,
		// read-only, without touching the stored row.
		$complete = 0;
		foreach ( array_keys( $axes ) as $axis_name ) {
			if ( '' !== self::variation_axis_value( $attrs, (string) $axis_name ) ) {
				++$complete;
			}
		}
		if ( $complete === count( $axes ) ) {
			return null;
		}

		$combo = array();
		foreach ( array_keys( $axes ) as $axis_name ) {
			$raw = self::variation_axis_value( $attrs, (string) $axis_name, $v );
			if ( '' === $raw ) {
				return null;
			}
			$combo[ (string) $axis_name ] = $raw;
		}
		$storage = self::build_variation_storage_attributes( $parent, $combo );
		if ( array() === $storage ) {
			return $combo;
		}
		return array_merge( $combo, $storage );
	}

	/**
	 * Human-readable attribute labels/values for a variation (Persian-safe).
	 *
	 * @param array<string,mixed> $attrs Variation attributes (taxonomy => slug).
	 * @param WC_Product|null     $product Parent product (helps custom attribute labels).
	 * @return array<string,array{label:string,value:string}>
	 */
	private static function variation_attribute_labels( $attrs, $product = null ) {
		$out = array();
		if ( ! is_array( $attrs ) ) {
			return $out;
		}
		foreach ( $attrs as $key => $val ) {
			$tax     = (string) $key;
			$decoded = rawurldecode( $tax );
			$label   = $tax;
			if ( function_exists( 'wc_attribute_label' ) ) {
				$label = (string) wc_attribute_label( $tax, $product );
				if ( $label === $tax || $label === $decoded ) {
					$alt = (string) wc_attribute_label( $decoded, $product );
					if ( '' !== $alt ) {
						$label = $alt;
					}
				}
			}
			if ( ( $label === $tax || $label === $decoded || 0 === strpos( $label, 'pa_' ) ) && function_exists( 'wc_get_attribute_taxonomy_labels' ) ) {
				$all_labels = wc_get_attribute_taxonomy_labels();
				if ( is_array( $all_labels ) ) {
					if ( ! empty( $all_labels[ $tax ] ) ) {
						$label = (string) $all_labels[ $tax ];
					} elseif ( ! empty( $all_labels[ $decoded ] ) ) {
						$label = (string) $all_labels[ $decoded ];
					}
				}
			}
			if ( $label === $tax || 0 === strpos( $label, 'pa_' ) ) {
				$bare  = preg_replace( '/^pa_/', '', $decoded );
				$label = str_replace( '-', ' ', (string) $bare );
			}
			$value    = (string) $val;
			$term_tax = taxonomy_exists( $tax ) ? $tax : '';
			if ( '' === $term_tax && taxonomy_exists( $decoded ) ) {
				$term_tax = $decoded;
			}
			if ( '' !== $term_tax ) {
				$term = get_term_by( 'slug', $value, $term_tax );
				if ( ( ! $term || is_wp_error( $term ) ) && $value !== rawurldecode( $value ) ) {
					$term = get_term_by( 'slug', rawurldecode( $value ), $term_tax );
				}
				if ( $term && ! is_wp_error( $term ) ) {
					$value = $term->name;
				} else {
					$value = rawurldecode( $value );
				}
			} else {
				$value = rawurldecode( $value );
			}
			$out[ $tax ] = array(
				'label' => $label,
				'value' => $value,
			);
		}
		return $out;
	}

	/**
	 * Variation ID matching the parent default attributes, or 0.
	 *
	 * @param WC_Product $parent Variable product.
	 * @return int
	 */
	private static function default_variation_id_for_parent( $parent ) {
		if ( ! $parent || ! is_a( $parent, 'WC_Product' ) || ! $parent->is_type( 'variable' ) ) {
			return 0;
		}
		$defaults = $parent->get_default_attributes();
		if ( ! is_array( $defaults ) || array() === $defaults ) {
			return 0;
		}
		$match = array();
		foreach ( $parent->get_attributes() as $attribute ) {
			if ( ! is_object( $attribute ) || ! $attribute->get_variation() ) {
				continue;
			}
			$name = (string) $attribute->get_name();
			$san  = sanitize_title( $name );
			$val  = '';
			if ( isset( $defaults[ $san ] ) ) {
				$val = (string) $defaults[ $san ];
			} elseif ( isset( $defaults[ $name ] ) ) {
				$val = (string) $defaults[ $name ];
			}
			$match[ 'attribute_' . $san ] = $val;
		}
		if ( ! $match ) {
			return 0;
		}
		$data_store = WC_Data_Store::load( 'product' );
		$found      = $data_store->find_matching_product_variation( $parent, $match );
		return $found ? (int) $found : 0;
	}

	/**
	 * @param WC_Product_Variation $v Variation.
	 * @param WP_REST_Request      $request Request.
	 * @return true|WP_Error
	 */
	private static function apply_variation_request( $v, $request ) {
		if ( null !== $request->get_param( 'sku' ) ) {
			$v->set_sku( sanitize_text_field( (string) $request->get_param( 'sku' ) ) );
		}
		if ( null !== $request->get_param( 'regular_price' ) || null !== $request->get_param( 'sale_price' ) ) {
			Webino_Dashboard_Pricing::apply(
				$v,
				null !== $request->get_param( 'regular_price' ) ? (string) $request->get_param( 'regular_price' ) : null,
				null !== $request->get_param( 'sale_price' ) ? (string) $request->get_param( 'sale_price' ) : null
			);
		}
		// Sale schedule: '' or null clears, any strtotime-parsable value sets it (same contract as
		// the parent product endpoint), so the editor's Jalali range works for variations too.
		foreach ( array( 'date_on_sale_from' => 'set_date_on_sale_from', 'date_on_sale_to' => 'set_date_on_sale_to' ) as $param => $setter ) {
			if ( null === $request->get_param( $param ) || ! method_exists( $v, $setter ) ) {
				continue;
			}
			$raw = $request->get_param( $param );
			if ( '' === $raw ) {
				$v->$setter( null );
				continue;
			}
			if ( class_exists( 'WC_DateTime' ) ) {
				$ts = strtotime( (string) $raw );
				if ( $ts ) {
					$v->$setter( new WC_DateTime( '@' . $ts ) );
				}
			}
		}
		if ( null !== $request->get_param( 'manage_stock' ) ) {
			$v->set_manage_stock( (bool) $request->get_param( 'manage_stock' ) );
		}
		if ( null !== $request->get_param( 'stock_quantity' ) ) {
			$sq = $request->get_param( 'stock_quantity' );
			$v->set_stock_quantity( null === $sq || '' === $sq ? null : (int) $sq );
		}
		$status_explicit = null !== $request->get_param( 'stock_status' );
		if ( $status_explicit ) {
			$st = sanitize_key( (string) $request->get_param( 'stock_status' ) );
			if ( in_array( $st, array( 'instock', 'outofstock', 'onbackorder' ), true ) ) {
				$v->set_stock_status( $st );
			}
		} elseif ( $v->get_manage_stock() ) {
			// UI often sends qty without status; WC is_in_stock() keys off stock_status.
			// Only derive when a quantity is actually known — an uncounted variation (qty null)
			// must keep whatever status the merchant set instead of being forced to ناموجود.
			self::align_variation_stock_status_with_qty( $v );
		} elseif ( null !== $request->get_param( 'manage_stock' ) ) {
			// Stock management turned off without explicit status → treat as available.
			$v->set_stock_status( 'instock' );
		} elseif ( null !== $request->get_param( 'stock_quantity' ) ) {
			// Quantity written while "ردیابی موجودی" stays off (the editor autosaves the qty field
			// and the toggle as separate requests). Nothing above derives the status in that case,
			// so a variation left with `_stock_status=outofstock` from an earlier zero-qty save stays
			// ناموجود on the storefront even though it now holds stock. Scoped to quantity writes so
			// an unrelated save (sku, weight…) never overrides a status the merchant set on purpose.
			self::align_variation_stock_status_with_qty( $v );
		}
		if ( null !== $request->get_param( 'image_id' ) ) {
			$img = (int) $request->get_param( 'image_id' );
			$v->set_image_id( $img > 0 ? $img : 0 );
		}
		// Per-variation gallery: WooCommerce keeps it in the same `_product_image_gallery` meta as
		// the parent, so the native gallery swaps to it when this variation is selected. Accepting
		// an explicit empty array is what lets the merchant clear the gallery.
		if ( null !== $request->get_param( 'gallery_ids' ) && is_array( $request->get_param( 'gallery_ids' ) ) ) {
			$gal = array_values( array_filter( array_map( 'intval', (array) $request->get_param( 'gallery_ids' ) ) ) );
			$v->set_gallery_image_ids( $gal );
		}
		// Per-variation gallery: WooCommerce stores it in the same `_product_image_gallery` meta it
		// uses on the parent, so the native product gallery picks it up once this variation is
		// selected. Accepting an explicit empty array lets the merchant clear the gallery.
		if ( null !== $request->get_param( 'gallery_ids' ) && is_array( $request->get_param( 'gallery_ids' ) ) ) {
			$gal = array_values( array_filter( array_map( 'intval', (array) $request->get_param( 'gallery_ids' ) ) ) );
			$v->set_gallery_image_ids( $gal );
		}
		foreach ( array( 'weight', 'length', 'width', 'height' ) as $dim ) {
			if ( null === $request->get_param( $dim ) ) {
				continue;
			}
			$val = sanitize_text_field( (string) $request->get_param( $dim ) );
			if ( 'weight' === $dim ) {
				$v->set_weight( $val );
			} elseif ( 'length' === $dim ) {
				$v->set_length( $val );
			} elseif ( 'width' === $dim ) {
				$v->set_width( $val );
			} elseif ( 'height' === $dim ) {
				$v->set_height( $val );
			}
		}
		$attrs = $request->get_param( 'attributes' );
		if ( is_array( $attrs ) ) {
			$parent = wc_get_product( (int) $v->get_parent_id() );
			// The parent storage migration may create taxonomies/terms and remap children, so it only
			// runs when this request actually sets attribute values — never on price/stock-only saves.
			if ( $parent && $parent->is_type( 'variable' ) ) {
				$parent = self::migrate_parent_variation_attributes_to_global( $parent, true );
			}
			$axes  = ( $parent && $parent->is_type( 'variable' ) ) ? $parent->get_variation_attributes() : array();
			$combo = array();
			foreach ( $attrs as $k => $val ) {
				$key = sanitize_text_field( (string) $k );
				if ( '' === $key ) {
					continue;
				}
				$raw = sanitize_text_field( (string) $val );
				if ( is_array( $axes ) && array() !== $axes ) {
					$axis_key = self::resolve_variation_axis_key( $axes, $key );
					if ( '' !== $axis_key ) {
						$key = $axis_key;
					}
				}
				$combo[ $key ] = $raw;
			}
			if ( is_array( $axes ) && array() !== $axes ) {
				$complete = true;
				foreach ( array_keys( $axes ) as $axis_name ) {
					if ( ! isset( $combo[ $axis_name ] ) || '' === trim( (string) $combo[ $axis_name ] ) ) {
						$complete = false;
						break;
					}
				}
				if ( $complete && $parent && $parent->is_type( 'variable' ) ) {
					$storage = self::build_variation_storage_attributes( $parent, $combo, true );
					// A partial result must never be written: it silently unlinks the variation from
					// the parent ("this variation no longer exists"), so the merchant loses it.
					if ( count( $storage ) === count( $axes ) ) {
						self::persist_variation_storage_attributes( $v, $storage );
					} else {
						return new WP_Error(
							'variation_attrs_persist_failed',
							__( 'Could not bind variation attributes. Check that each selected value exists on the product attribute.', 'webino-dashboard' ),
							array( 'status' => 400 )
						);
					}
				}
			} elseif ( array() !== $combo && $parent && $parent->is_type( 'variable' ) ) {
				// No axes on the parent: store exactly what was sent, sanitized, and never a pa_* key
				// the parent does not declare.
				$storage = array();
				foreach ( $combo as $axis_key => $axis_value ) {
					$combo_storage = self::variation_write_storage_key( $parent, (string) $axis_key, (string) $axis_value );
					if ( '' !== $combo_storage ) {
						$storage[ $combo_storage ] = (string) $axis_value;
					}
				}
				if ( array() !== $storage ) {
					self::persist_variation_storage_attributes( $v, $storage );
				} else {
					return new WP_Error(
						'variation_attrs_persist_failed',
						__( 'Could not bind variation attributes. Check that each selected value exists on the product attribute.', 'webino-dashboard' ),
						array( 'status' => 400 )
					);
				}
			}
		}

		$wfcp = $request->get_param( 'wfcp' );
		if ( is_array( $wfcp ) ) {
			if ( array_key_exists( 'purchase_price', $wfcp ) ) {
				$raw = $wfcp['purchase_price'];
				if ( null === $raw || '' === $raw ) {
					$v->delete_meta_data( '_wfcp_purchase_price' );
				} else {
					$pp = class_exists( 'WFCP_Helper' ) ? WFCP_Helper::sanitize_price( $raw ) : (float) $raw;
					$v->update_meta_data( '_wfcp_purchase_price', $pp );
				}
			}
			if ( array_key_exists( 'lock_price', $wfcp ) ) {
				$v->update_meta_data( '_wfcp_lock_price', ! empty( $wfcp['lock_price'] ) ? '1' : '0' );
			}
			if ( array_key_exists( 'reference_url', $wfcp ) ) {
				$url = esc_url_raw( (string) $wfcp['reference_url'] );
				if ( '' === $url ) {
					$v->delete_meta_data( '_wfcp_reference_url' );
				} else {
					$v->update_meta_data( '_wfcp_reference_url', $url );
				}
			}
			if ( array_key_exists( 'wholesale_rule', $wfcp ) && class_exists( 'WFCP_Wholesale_Rules', false ) && Webino_Dashboard_Pricing::wfcp_on() ) {
				WFCP_Wholesale_Rules::apply_to_wc_product( $v, $wfcp['wholesale_rule'] );
			}
		}

		// Keep _price consistent with regular/sale (sale only when valid and below regular).
		Webino_Dashboard_Pricing::apply( $v );
		return true;
	}

	/**
	 * After variation save, sync retail from purchase when WFCP is available.
	 *
	 * @param int $variation_id Variation ID.
	 * @return void
	 */
	/**
	 * Sync retail from purchase only when this request updated purchase_price.
	 * Avoids overwriting manual regular/sale on unrelated variation saves (stock, attrs, etc.).
	 *
	 * @param int                  $variation_id Variation ID.
	 * @param WP_REST_Request|null $request      Request (optional).
	 * @return void
	 */
	private static function maybe_sync_variation_wfcp( $variation_id, $request = null ) {
		$variation_id = (int) $variation_id;
		if ( $variation_id < 1 || ! Webino_Dashboard_Pricing::wfcp_on() ) {
			return;
		}
		if ( $request instanceof WP_REST_Request ) {
			$wfcp = $request->get_param( 'wfcp' );
			if ( ! is_array( $wfcp ) || ! array_key_exists( 'purchase_price', $wfcp ) ) {
				return;
			}
			// Empty purchase clears COGS; do not force retail sync.
			if ( null === $wfcp['purchase_price'] || '' === $wfcp['purchase_price'] ) {
				return;
			}
		}
		$pp = get_post_meta( $variation_id, '_wfcp_purchase_price', true );
		if ( '' === $pp || false === $pp ) {
			return;
		}
		WFCP_Helper::sync_retail_price_from_purchase( $variation_id, (float) $pp );
	}

	/**
	 * Sync parent variable stock/price summary after variation mutations.
	 *
	 * @param int $parent_id Parent product ID.
	 * @return void
	 */
	private static function sync_variable_parent( $parent_id ) {
		$parent_id = (int) $parent_id;
		if ( $parent_id < 1 ) {
			return;
		}
		if ( class_exists( 'WC_Product_Variable' ) ) {
			WC_Product_Variable::sync( $parent_id );
		}
		if ( function_exists( 'wc_delete_product_transients' ) ) {
			wc_delete_product_transients( $parent_id );
		}
	}

	/**
	 * Re-link variations whose attribute storage no longer matches the parent's axes.
	 *
	 * Symptom this repairs: every variation of a product "disappeared" from the storefront and the
	 * editor, because children were saved with `pa_*` keys while the parent still declared a custom
	 * axis (or with term slugs that no longer exist). The stored combination is recovered from the
	 * variation meta (read-only lookup), re-expressed with the parent's own storage model, and only
	 * re-saved when the result is complete.
	 *
	 * @param int  $parent_id Parent product ID.
	 * @param bool $dry_run   When true nothing is written; the report is returned either way.
	 * @return array{parent:int,checked:int,fixed:int,skipped:int,items:array<int,array<string,mixed>>}
	 */
	public static function repair_variable_variation_links( $parent_id, $dry_run = false ) {
		$report = array(
			'parent'  => (int) $parent_id,
			'checked' => 0,
			'fixed'   => 0,
			'skipped' => 0,
			'items'   => array(),
		);
		$parent = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			return $report;
		}
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) || array() === $axes ) {
			return $report;
		}
		$axes = array_values(
			array_filter(
				$axes,
				static function ( $options ) {
					// WC lists a "any value" axis as an empty array; nothing to match against.
					return is_array( $options ) ? array() !== $options : '' !== (string) $options;
				}
			)
		);
		$axis_names = array();
		foreach ( $axes as $key => $options ) {
			$axis_names[] = (string) $key;
		}
		if ( array() === $axis_names ) {
			return $report;
		}

		foreach ( (array) $parent->get_children() as $vid ) {
			$v = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $vid ) : null;
			if ( ! $v || ! is_object( $v ) || ! method_exists( $v, 'is_type' ) || ! $v->is_type( 'variation' ) ) {
				continue;
			}
			++$report['checked'];
			$attrs = (array) $v->get_attributes();
			$combo = array();
			foreach ( $axis_names as $axis_name ) {
				$raw = self::variation_axis_value( $attrs, $axis_name, $v );
				if ( '' === $raw ) {
					break;
				}
				$combo[ $axis_name ] = self::snap_value_to_parent_option( $parent, $axis_name, $raw, true );
			}
			if ( count( $combo ) !== count( $axis_names ) ) {
				++$report['skipped'];
				$report['items'][] = array(
					'id'     => (int) $vid,
					'status' => 'skipped',
					'reason' => 'incomplete_attributes',
					'before' => $attrs,
				);
				continue;
			}
			$storage = self::build_variation_storage_attributes( $parent, $combo, true );
			if ( count( $storage ) !== count( $axis_names ) ) {
				++$report['skipped'];
				$report['items'][] = array(
					'id'     => (int) $vid,
					'status' => 'skipped',
					'reason' => 'unresolvable_axis',
					'before' => $attrs,
				);
				continue;
			}
			$changed = $storage !== $attrs;
			if ( $changed && ! $dry_run ) {
				self::persist_variation_storage_attributes( $v, $storage );
				$v->save();
				if ( function_exists( 'wc_delete_product_transients' ) ) {
					wc_delete_product_transients( (int) $vid );
				}
			}
			if ( $changed ) {
				++$report['fixed'];
			} else {
				++$report['skipped'];
			}
			$report['items'][] = array(
				'id'      => (int) $vid,
				'status'  => $changed ? 'fixed' : 'ok',
				'before'  => $attrs,
				'after'   => $storage,
			);
		}

		if ( $report['fixed'] > 0 && ! $dry_run ) {
			self::sync_variable_parent( (int) $parent_id );
		}
		return $report;
	}

	/**
	 * Derive one variation's stock_status from its own quantity.
	 *
	 * Used when a save writes `stock_quantity` but neither `stock_status` nor `manage_stock`
	 * (the editor autosaves the qty field and the «ردیابی موجودی» toggle as separate requests).
	 * Without this, a variation flagged `outofstock` from an earlier zero-qty save keeps that flag
	 * forever and every colour on the storefront reads ناموجود even though stock was added back.
	 *
	 * Respects backorders and never touches the stored status when the quantity is unknown.
	 *
	 * @param WC_Product_Variation $v Variation.
	 * @return void
	 */
	private static function align_variation_stock_status_with_qty( $v ) {
		if ( ! is_object( $v ) || ! is_a( $v, 'WC_Product_Variation' ) ) {
			return;
		}
		$qty = $v->get_stock_quantity( 'edit' );
		if ( null === $qty || '' === $qty ) {
			// Quantity unknown (never counted): the merchant's status is authoritative.
			return;
		}
		if ( (int) $qty > 0 ) {
			$want = 'instock';
		} elseif ( 'yes' === $v->get_backorders() || 'notify' === $v->get_backorders() ) {
			$want = 'onbackorder';
		} else {
			$want = 'outofstock';
		}
		if ( (string) $v->get_stock_status( 'edit' ) !== $want ) {
			$v->set_stock_status( $want );
		}
	}

	/**
	 * Align variation stock_status with qty when manage_stock is on (repair legacy saves).
	 *
	 * @param int $parent_id Parent product ID.
	 * @return void
	 */
	public static function repair_variable_children_stock_status( $parent_id, $dry_run = false ) {
		$report = array(
			'parent'  => (int) $parent_id,
			'checked' => 0,
			'fixed'   => 0,
			'skipped' => 0,
			'items'   => array(),
		);
		$parent = wc_get_product( (int) $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return $report;
		}
		foreach ( $parent->get_children() as $vid ) {
			$v = wc_get_product( (int) $vid );
			if ( ! $v || ! $v->is_type( 'variation' ) || ! $v->get_manage_stock() ) {
				continue;
			}
			++$report['checked'];
			$qty = $v->get_stock_quantity();
			if ( null === $qty ) {
				// Quantity unknown (stock never counted): the merchant's status is authoritative.
				++$report['skipped'];
				continue;
			}
			$qty = (int) $qty;
			if ( $qty > 0 ) {
				$want = 'instock';
			} elseif ( 'yes' === $v->get_backorders() || 'notify' === $v->get_backorders() ) {
				// Backorders allowed → sellable, never silently force "out of stock".
				$want = 'onbackorder';
			} else {
				$want = 'outofstock';
			}
			$current = (string) $v->get_stock_status();
			if ( $current === $want ) {
				continue;
			}
			if ( ! $dry_run ) {
				$v->set_stock_status( $want );
				$v->save();
			}
			++$report['fixed'];
			$report['items'][] = array(
				'id'     => (int) $vid,
				'from'   => $current,
				'to'     => $want,
				'qty'    => $qty,
				'status' => $dry_run ? 'would_fix' : 'fixed',
			);
		}
		return $report;
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variations_list( $request ) {
		if ( ! class_exists( 'WooCommerce' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$parent_id = (int) $request['id'];
		$parent    = wc_get_product( $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$page     = max( 1, (int) $request->get_param( 'page' ) ?: 1 );
		$per_page = min( 100, max( 1, (int) $request->get_param( 'per_page' ) ?: 50 ) );
		$children = $parent->get_children();
		$total    = count( $children );
		$offset   = ( $page - 1 ) * $per_page;
		$slice    = array_slice( $children, $offset, $per_page );
		$items    = array();
		foreach ( $slice as $vid ) {
			$v = wc_get_product( (int) $vid );
			if ( $v && $v->is_type( 'variation' ) ) {
				$items[] = self::map_variation_row( $v );
			}
		}
		return new WP_REST_Response(
			array(
				'items'                => $items,
				'page'                 => $page,
				'total'                => $total,
				'default_variation_id' => self::default_variation_id_for_parent( $parent ),
			)
		);
	}

	public static function product_variations_repair_links( $request ) {
		$parent_id = (int) $request['id'];
		$parent    = function_exists( 'wc_get_product' ) ? wc_get_product( $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$dry_param = $request->get_param( 'dry_run' );
		$dry_run   = null !== $dry_param && (bool) rest_sanitize_boolean( $dry_param );
		$report    = self::repair_variable_variation_links( $parent_id, $dry_run );
		if ( function_exists( 'wc_delete_product_transients' ) ) {
			wc_delete_product_transients( $parent_id );
		}
		return new WP_REST_Response( array_merge( $report, array( 'dry_run' => $dry_run ) ) );
	}

	/**
	 * Repair variations of a variable product whose stored attributes no longer match the parent.
	 *
	 * Body: { dry_run?: bool }. The merchant runs this when a product suddenly shows no variations.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	/**
	 * Re-derive every variation's stock status from its own quantity.
	 *
	 * Body: { dry_run?: bool }. The merchant runs this when a whole colour range shows ناموجود
	 * although the variations hold stock — the old save path left `_stock_status=outofstock`
	 * behind on quantity-only saves.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variations_repair_stock( $request ) {
		$parent_id = (int) $request['id'];
		$parent    = function_exists( 'wc_get_product' ) ? wc_get_product( $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$dry_param = $request->get_param( 'dry_run' );
		$dry_run   = null !== $dry_param && (bool) rest_sanitize_boolean( $dry_param );
		$report    = self::repair_variable_children_stock_status( $parent_id, $dry_run );
		if ( ! $dry_run ) {
			self::sync_variable_parent( $parent_id );
		}
		return new WP_REST_Response( array_merge( $report, array( 'dry_run' => $dry_run ) ) );
	}

	/**
	 * Diagnose (and repair) why a variable product's variations cannot be bought.
	 *
	 * The storefront greys out an attribute choice when WooCommerce's variation JSON has
	 * `variation_is_active === false` — and that flag is true only when the child is *published*
	 * AND `get_price()` is not `''` (see WC_Product_Variation::variation_is_visible() and
	 * ::variation_is_active()). Every colour then renders «ناموجود» even though the editor shows
	 * them fine, because the editor reads WP post status and raw prices directly.
	 *
	 * Two write paths in this plugin produced exactly that state:
	 *   - `create_variations_from_slug_map()` / WC's `create_all_product_variations()` create
	 *     children with no price at all, so a freshly generated matrix is fully invisible until
	 *     every single variation is priced by hand;
	 *   - variations that inherit their price from the parent were never filled in either.
	 *
	 * This pass reports each child's problem and, when applying, fixes the three safe-to-fix
	 * causes: a non-published status, a missing/inconsistent `_price` meta, and — only when the
	 * request explicitly allows it — an empty price filled from the parent's regular price.
	 *
	 * @param int  $parent_id      Parent product ID.
	 * @param bool $dry_run        When true nothing is written.
	 * @param bool $fill_from_parent Fill an empty child price from the parent's regular price.
	 * @return array<string,mixed>
	 */
	public static function repair_variable_variation_visibility( $parent_id, $dry_run = false, $fill_from_parent = false ) {
		$report = array(
			'parent'   => (int) $parent_id,
			'checked'  => 0,
			'fixed'    => 0,
			'skipped'  => 0,
			'blocking' => 0,
			'items'    => array(),
		);
		$parent = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			return $report;
		}
		$parent_regular = function_exists( 'wc_format_decimal' )
			? (string) wc_format_decimal( (string) $parent->get_regular_price( 'edit' ) )
			: (string) $parent->get_regular_price( 'edit' );

		foreach ( (array) $parent->get_children() as $vid ) {
			$v = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $vid ) : null;
			if ( ! $v || ! is_object( $v ) || ! method_exists( $v, 'is_type' ) || ! $v->is_type( 'variation' ) ) {
				continue;
			}
			++$report['checked'];

			$problems = array();
			$status   = (string) get_post_status( (int) $vid );
			if ( 'publish' !== $status ) {
				$problems[] = 'not_published';
			}
			// A child with no value for one of the parent's axes is WooCommerce's "Any <attr>"
			// wildcard. It matches nothing the shopper can pick, and the admin list renders it as
			// «هر <label>» — which is exactly how a matrix of blank children looks.
			$axes = method_exists( $parent, 'get_variation_attributes' ) ? $parent->get_variation_attributes() : array();
			$attrs_raw   = $v->get_attributes();
			$child_attrs = is_array( $attrs_raw ) ? $attrs_raw : array();
			$missing_axes = array();
			if ( is_array( $axes ) ) {
				foreach ( array_keys( $axes ) as $axis_name ) {
					$has = false;
					foreach ( $child_attrs as $ckey => $cval ) {
						$ckey = (string) $ckey;
						if ( $ckey === 'attribute_' . $axis_name || $ckey === (string) $axis_name || 0 === strpos( $ckey, 'attribute_' ) ) {
							if ( '' !== trim( (string) $cval ) ) {
								$has = true;
								break;
							}
						}
					}
					if ( ! $has ) {
						$missing_axes[] = (string) $axis_name;
					}
				}
			}
			if ( array() !== $missing_axes ) {
				$problems[] = 'filter_any_attributes';
				// Distinguish "never wrote a value" from "wrote it under a key WooCommerce refuses to
				// read" (`attribute_pa_نام` vs `attribute_pa_nam`): the second one looks healthy to
				// any reader that only inspects postmeta, which is why the editor disagreed with
				// wp-admin for so long.
				if ( self::variation_has_mismatched_attribute_key( $parent, (int) $vid ) ) {
					$problems[] = 'attribute_key_mismatch';
				}
			}
			// WooCommerce reads `_price` for `variation_is_visible()`, and only save() writes it.
			// Compare it against the price this child *should* have, derived from its own
			// regular/sale meta — `get_price()` is not a usable oracle here because it can answer
			// from a cached/derived prop while the stored meta is still wrong.
			$regular      = (string) $v->get_regular_price( 'edit' );
			$sale         = (string) $v->get_sale_price( 'edit' );
			$expected     = '';
			if ( '' !== $sale && ( '' === $regular || (float) $sale < (float) $regular ) ) {
				$expected = $sale;
			} elseif ( '' !== $regular ) {
				$expected = $regular;
			}
			$stored_price = trim( (string) get_post_meta( (int) $vid, '_price', true ) );
			if ( '' === $expected ) {
				// No regular and no sale: the child is genuinely unpriced.
				$problems[] = 'empty_price';
			} elseif ( '' === $stored_price ) {
				$problems[] = 'missing_price_meta';
			} elseif ( ! is_numeric( $stored_price ) || (float) $stored_price !== (float) $expected ) {
				$problems[] = 'stale_price_meta';
			}

			$fixed = array();
			if ( ! $dry_run ) {
				if ( in_array( 'not_published', $problems, true ) ) {
					$v->set_status( 'publish' );
					$fixed[] = 'published';
				}
				if ( in_array( 'empty_price', $problems, true ) && $fill_from_parent && '' !== trim( $parent_regular ) ) {
					$v->set_regular_price( $parent_regular );
					$fixed[] = 'price_from_parent';
				}
				// A plain save() is what makes WC write `_price` from regular/sale, so run it
				// whenever the stored meta disagrees with the child's own price fields.
				$needs_price_write = (bool) array_intersect(
					$problems,
					array( 'missing_price_meta', 'stale_price_meta', 'empty_price' )
				);
				if ( $fixed || $needs_price_write ) {
					$v->save();
					if ( function_exists( 'wc_delete_product_transients' ) ) {
						wc_delete_product_transients( (int) $vid );
					}
					if ( $needs_price_write ) {
						$fixed[] = 'price_meta_rewritten';
					}
				}
			}

			if ( $fixed ) {
				++$report['fixed'];
			} else {
				++$report['skipped'];
			}
			if ( in_array( 'empty_price', $problems, true ) && ! in_array( 'price_from_parent', $fixed, true ) ) {
				// Unfixable here: the merchant must set a price, or ask for the parent fill.
				++$report['blocking'];
			}
			if ( $problems ) {
				$report['items'][] = array(
					'id'       => (int) $vid,
					'status'   => $status,
					'price'    => $expected,
					'problems' => $problems,
					'missing_axes' => $missing_axes,
					'attrs'    => $child_attrs,
					'fixed'    => $fixed,
					'visible'  => method_exists( $v, 'variation_is_visible' ) ? (bool) $v->variation_is_visible() : null,
				);
			}
		}

		if ( $report['fixed'] > 0 && ! $dry_run ) {
			self::sync_variable_parent( (int) $parent_id );
			if ( function_exists( 'wc_delete_product_transients' ) ) {
				wc_delete_product_transients( (int) $parent_id );
			}
			$report['remaining'] = self::repair_variable_variation_visibility( $parent_id, true, false );
		}

		return $report;
	}

	/**
	 * Report (and optionally repair) variations the storefront refuses to sell.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variations_repair_visibility( $request ) {
		$parent_id = (int) $request['id'];
		$parent    = function_exists( 'wc_get_product' ) ? wc_get_product( $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$dry_param = $request->get_param( 'dry_run' );
		$dry_run   = null !== $dry_param && (bool) rest_sanitize_boolean( $dry_param );
		$fill      = null !== $request->get_param( 'fill_from_parent' )
			&& (bool) rest_sanitize_boolean( $request->get_param( 'fill_from_parent' ) );
		$report    = self::repair_variable_variation_visibility( $parent_id, $dry_run, $fill );
		return new WP_REST_Response( array_merge( $report, array( 'dry_run' => $dry_run ) ) );
	}

	/**
	 * Rebuild the variation matrix of a variable product.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variations_rebuild_matrix( $request ) {
		$parent_id = (int) $request['id'];
		$parent    = function_exists( 'wc_get_product' ) ? wc_get_product( $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$dry_param = $request->get_param( 'dry_run' );
		$dry_run   = null !== $dry_param && (bool) rest_sanitize_boolean( $dry_param );
		return new WP_REST_Response( self::rebuild_variable_variation_matrix( $parent_id, $dry_run ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variation_create( $request ) {
		if ( ! class_exists( 'WC_Product_Variation' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$parent_id = (int) $request['id'];
		$parent    = wc_get_product( $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$parent = self::migrate_parent_variation_attributes_to_global( $parent, true );
		$axes   = $parent->get_variation_attributes();
		if ( is_array( $axes ) && array() !== $axes ) {
			$req_attrs = $request->get_param( 'attributes' );
			if ( ! is_array( $req_attrs ) ) {
				$req_attrs = array();
			}
			foreach ( $axes as $tax => $_opts ) {
				$tax = (string) $tax;
				if ( ! isset( $req_attrs[ $tax ] ) || '' === trim( (string) $req_attrs[ $tax ] ) ) {
					return new WP_Error(
						'missing_attributes',
						__( 'Select a value for every variation attribute before creating a variation.', 'webino-dashboard' ),
						array( 'status' => 400 )
					);
				}
			}
		}
		$v = new WC_Product_Variation();
		$v->set_parent_id( $parent_id );
		$v->set_status( 'publish' );
		$applied = self::apply_variation_request( $v, $request );
		if ( is_wp_error( $applied ) ) {
			return $applied;
		}
		$v->save();
		self::maybe_sync_variation_wfcp( $v->get_id(), $request );
		self::sync_variable_parent( $parent_id );
		$v2 = wc_get_product( $v->get_id() );
		return new WP_REST_Response( $v2 && $v2->is_type( 'variation' ) ? self::map_variation_row( $v2 ) : self::map_variation_row( $v ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variation_patch( $request ) {
		$parent_id = (int) $request['id'];
		$vid       = (int) $request['vid'];
		$v         = wc_get_product( $vid );
		if ( ! $v || ! $v->is_type( 'variation' ) || (int) $v->get_parent_id() !== $parent_id ) {
			return new WP_Error( 'not_found', __( 'Variation not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$applied = self::apply_variation_request( $v, $request );
		if ( is_wp_error( $applied ) ) {
			return $applied;
		}
		$v->save();
		self::maybe_sync_variation_wfcp( $vid, $request );
		self::sync_variable_parent( $parent_id );
		$v2 = wc_get_product( $vid );
		return new WP_REST_Response( $v2 && $v2->is_type( 'variation' ) ? self::map_variation_row( $v2 ) : self::map_variation_row( $v ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variation_delete( $request ) {
		$parent_id = (int) $request['id'];
		$vid       = (int) $request['vid'];
		$v         = wc_get_product( $vid );
		if ( ! $v || ! $v->is_type( 'variation' ) || (int) $v->get_parent_id() !== $parent_id ) {
			return new WP_Error( 'not_found', __( 'Variation not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$v->delete( true );
		self::sync_variable_parent( $parent_id );
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * Delete all variations for a variable product.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variations_delete_all( $request ) {
		if ( ! class_exists( 'WooCommerce' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$parent_id = (int) $request['id'];
		$parent    = wc_get_product( $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$deleted = 0;
		foreach ( $parent->get_children() as $vid ) {
			$v = wc_get_product( (int) $vid );
			if ( ! $v || ! $v->is_type( 'variation' ) ) {
				continue;
			}
			if ( $v->delete( true ) ) {
				++$deleted;
			}
		}
		self::sync_variable_parent( $parent_id );
		return new WP_REST_Response(
			array(
				'deleted' => $deleted,
			)
		);
	}

	/**
	 * Set WooCommerce default attributes from a variation (storefront pre-select).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variation_set_default( $request ) {
		if ( ! class_exists( 'WooCommerce' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$parent_id = (int) $request['id'];
		$parent    = wc_get_product( $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$vid = (int) $request->get_param( 'variation_id' );
		if ( $vid <= 0 ) {
			$parent->set_default_attributes( array() );
			$parent->save();
			return new WP_REST_Response(
				array(
					'ok'                   => true,
					'default_variation_id' => 0,
				)
			);
		}
		$v = wc_get_product( $vid );
		if ( ! $v || ! $v->is_type( 'variation' ) || (int) $v->get_parent_id() !== $parent_id ) {
			return new WP_Error( 'not_found', __( 'Variation not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$attrs     = $v->get_attributes();
		$defaults  = array();
		if ( is_array( $attrs ) ) {
			foreach ( $attrs as $key => $val ) {
				if ( '' === $val || null === $val ) {
					continue;
				}
				$defaults[ (string) $key ] = (string) $val;
			}
		}
		$parent->set_default_attributes( $defaults );
		$parent->save();
		$fresh = wc_get_product( $parent_id );
		return new WP_REST_Response(
			array(
				'ok'                   => true,
				'default_variation_id' => self::default_variation_id_for_parent( $fresh ? $fresh : $parent ),
			)
		);
	}

	/**
	 * Apply selected price/stock fields to every existing variation of a product.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variations_bulk( $request ) {
		if ( ! class_exists( 'WooCommerce' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$parent_id = (int) $request['id'];
		$parent    = wc_get_product( $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}

		$sub = new WP_REST_Request( 'POST' );
		$has = false;
		foreach ( array( 'regular_price', 'sale_price', 'date_on_sale_from', 'date_on_sale_to', 'manage_stock', 'stock_quantity', 'stock_status', 'wfcp' ) as $key ) {
			if ( null !== $request->get_param( $key ) ) {
				$sub->set_param( $key, $request->get_param( $key ) );
				$has = true;
			}
		}
		if ( ! $has ) {
			return new WP_Error( 'invalid', __( 'No fields to apply.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( null !== $request->get_param( 'stock_quantity' ) && null === $request->get_param( 'manage_stock' ) ) {
			$sub->set_param( 'manage_stock', true );
		}
		// "Set stock for all variations" must also publish the status: WooCommerce reads
		// `_stock_status`, so a variation left flagged outofstock stays ناموجود on the storefront
		// even after its quantity is filled in. `apply_variation_request()` derives the status
		// from the quantity it just wrote, so no extra param is needed here.
		$updated  = 0;
		$children = $parent->get_children();
		foreach ( $children as $vid ) {
			$v = wc_get_product( (int) $vid );
			if ( ! $v || ! $v->is_type( 'variation' ) ) {
				continue;
			}
			$applied = self::apply_variation_request( $v, $sub );
			if ( is_wp_error( $applied ) ) {
				continue;
			}
			$v->save();
			self::maybe_sync_variation_wfcp( (int) $vid, $sub );
			++$updated;
		}
		self::sync_variable_parent( $parent_id );
		return new WP_REST_Response( array( 'updated' => $updated ) );
	}

	/**
	 * Create missing variation combinations (bypasses WooCommerce's ~50 link_all cap).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function product_variations_generate( $request ) {
		if ( ! class_exists( 'WC_Product_Variation' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$parent_id = (int) $request['id'];
		$parent    = wc_get_product( $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}

		$parent = self::migrate_parent_variation_attributes_to_global( $parent, true );
		$slug_map = self::prime_variation_attribute_slug_map( $parent );
		if ( function_exists( 'wc_delete_product_transients' ) ) {
			wc_delete_product_transients( $parent_id );
		}
		$parent = wc_get_product( $parent_id );
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return new WP_Error( 'invalid_parent', __( 'Not a variable product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( method_exists( $parent, 'set_variation_attributes' ) ) {
			$parent->set_variation_attributes( null );
		}
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) || empty( $axes ) ) {
			return new WP_Error( 'no_attrs', __( 'No variation attributes found.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}

		if ( function_exists( 'wc_array_cartesian' ) && ! empty( $slug_map ) ) {
			$possible = wc_array_cartesian( $slug_map );
		} else {
			$possible = self::cartesian_variation_combos( ! empty( $slug_map ) ? $slug_map : $axes );
		}
		if ( ! is_array( $possible ) || empty( $possible ) ) {
			return new WP_Error(
				'no_combos',
				__( 'No variation combinations to create. Assign attribute options on the parent product.', 'webino-dashboard' ),
				array( 'status' => 400 )
			);
		}

		$combos = self::cartesian_variation_combos( $axes );
		$total  = count( $combos );
		if ( $total < 1 ) {
			$total = count( $possible );
		}
		if ( $total < 1 ) {
			return new WP_Error( 'no_combos', __( 'No variation combinations to create.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( $total > 2500 ) {
			return new WP_Error(
				'too_many',
				sprintf(
					/* translators: %d: combination count */
					__( 'Too many combinations (%d). Maximum is 2500.', 'webino-dashboard' ),
					$total
				),
				array( 'status' => 400 )
			);
		}

		$data_store = WC_Data_Store::load( 'product' );
		$dry_run    = (bool) $request->get_param( 'dry_run' );

		$existing = count( $parent->get_children() );
		$missing  = max( 0, $total - $existing );

		if ( $dry_run ) {
			return new WP_REST_Response(
				array(
					'created'   => 0,
					'skipped'   => $existing,
					'total'     => $total,
					'existing'  => $existing,
					'missing'   => $missing,
					'remaining' => $missing,
				)
			);
		}

		$batch   = 40;
		$created = 0;
		if ( method_exists( $data_store, 'create_all_product_variations' ) ) {
			$created = (int) $data_store->create_all_product_variations( $parent, $batch );
		}
		if ( 0 === $created && ! empty( $slug_map ) ) {
			$created = self::create_variations_from_slug_map( $parent, $slug_map, $batch );
		}
		if ( $created > 0 ) {
			// WC's own create_all_product_variations() inserts children with no price, which leaves
			// them invisible (and therefore unselectable) on the storefront. Fill them from the
			// parent right away so a fresh matrix is sellable instead of looking fully ناموجود.
			self::seed_child_prices_from_parent( $parent_id );
		}

		$refreshed = wc_get_product( $parent_id );
		if ( $refreshed && $refreshed->is_type( 'variable' ) ) {
			$parent = $refreshed;
		}
		$existing_after = count( $parent->get_children() );

		if ( 0 === $created && $existing_after < $total ) {
			return new WP_Error(
				'create_failed',
				__( 'Could not create any variations. Check product attributes and term assignments.', 'webino-dashboard' ),
				array(
					'status' => 400,
					'total'  => $total,
				)
			);
		}

		if ( $created >= $batch ) {
			$remaining = max( 1, $total - $existing_after );
		} else {
			$remaining = 0;
		}

		if ( 0 === $remaining ) {
			self::sync_variable_parent( $parent_id );
			if ( function_exists( 'wc_delete_product_transients' ) ) {
				wc_delete_product_transients( $parent_id );
			}
		}

		return new WP_REST_Response(
			array(
				'created'     => $created,
				'skipped'     => max( 0, $batch - $created ),
				'total'       => $total,
				'remaining'   => $remaining,
				'next_offset' => $remaining > 0 ? 1 : $total,
			)
		);
	}

	/**
	 * Rebuild a variable product's variation matrix from its attributes.
	 *
	 * The failure this repairs: every existing child carries an empty value for the parent's axis
	 * — WooCommerce's "Any <attribute>" wildcard, rendered as «هر رنگ‌بندی» in the admin list. Such
	 * a child matches no combination the shopper can select, so the storefront shows nothing
	 * selectable no matter how many children exist.
	 *
	 * Blank children are filled in place rather than deleted, because they often already carry the
	 * merchant's image, gallery, stock or purchase price; only leftovers that are still entirely
	 * wildcard and still unpriced are removed. Anything with a real attribute value, a price or
	 * stock is left alone and reported, so a rebuild can never wipe work by hand.
	 *
	 * @param int  $parent_id Parent product ID.
	 * @param bool $dry_run   Report only.
	 * @return array<string,mixed>
	 */
	public static function rebuild_variable_variation_matrix( $parent_id, $dry_run = false ) {
		$report = array(
			'parent'   => (int) $parent_id,
			'deleted'  => 0,
			'created'  => 0,
			'filled'   => 0,
			'removed'  => 0,
			'total'    => 0,
			'kept'     => array(),
			'blank'    => array(),
			'mismatched' => array(),
			'reason'   => '',
		);
		$parent = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			$report['reason'] = 'invalid_parent';
			return $report;
		}
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) || array() === $axes ) {
			$report['reason'] = 'no_attributes';
			return $report;
		}
		// How many combinations the parent's attributes should produce.
		$slug_map = self::prime_variation_attribute_slug_map( $parent );
		if ( array() === $slug_map ) {
			$report['reason'] = 'no_options';
			return $report;
		}
		$total = 1;
		foreach ( $slug_map as $opts ) {
			$total *= max( 1, count( (array) $opts ) );
		}
		$report['total'] = $total;
		$axis_names      = array_keys( $axes );
		$axis_count      = count( $axis_names );

		if ( function_exists( 'wc_array_cartesian' ) ) {
			$possible = array_values( wc_array_cartesian( $slug_map ) );
		} else {
			$possible = self::cartesian_variation_combos( $slug_map );
		}
		$remaining = $possible;
		// A price that only exists as a WFCP runtime filter is invisible to WooCommerce: it needs a
		// stored `_regular_price` on the child. Resolve the effective parent price up front.
		$effective_parent_price = (string) $parent->get_regular_price( 'edit' );
		if ( '' === trim( $effective_parent_price ) ) {
			$effective_parent_price = self::computed_parent_regular_price( $parent );
		}
		// Children with no stored price at all. WooCommerce needs a real `_regular_price`/`_price`
		// to show a variation, so this is a repair target even when every attribute is perfect —
		// the matrix can be structurally healthy and still 100% invisible on the storefront.
		$unpriced_children = array();
		foreach ( (array) $parent->get_children() as $uvid ) {
			$uv = wc_get_product( (int) $uvid );
			if ( ! $uv || ! is_object( $uv ) || ! method_exists( $uv, 'is_type' ) || ! $uv->is_type( 'variation' ) ) {
				continue;
			}
			if ( '' !== trim( (string) $uv->get_regular_price( 'edit' ) ) || '' !== trim( (string) $uv->get_sale_price( 'edit' ) ) ) {
				continue;
			}
			$unpriced_children[] = (int) $uvid;
		}
		$report['unpriced'] = $unpriced_children;

		$wildcard = array();
		$healthy  = array();
		$mismatch = array();
		foreach ( (array) $parent->get_children() as $vid ) {
			$v = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $vid ) : null;
			if ( ! $v || ! is_object( $v ) || ! method_exists( $v, 'is_type' ) || ! $v->is_type( 'variation' ) ) {
				continue;
			}
			// Compare in WooCommerce's own key space, so a child stored as `pa_x` (the in-memory
			// shape) and one stored as `attribute_pa_x` (postmeta) are judged identically.
			$attrs = self::canonical_variation_attributes( $v->get_attributes() );
			$blank = array() === $attrs;
			// A child that has a value under a key WooCommerce will not read back (an unsanitized
			// `attribute_pa_نام` instead of `attribute_pa_nam`) looks healthy in the dashboard and
			// blank in wp-admin. Report it as such instead of calling the matrix fine.
			if ( $blank && self::variation_has_mismatched_attribute_key( $parent, (int) $vid ) ) {
				$mismatch[] = (int) $vid;
			}
			if ( $blank ) {
				$wildcard[] = (int) $vid;
				continue;
			}
			$healthy[] = (int) $vid;
			// Reserve the combo this child already occupies so it is never duplicated.
			foreach ( $remaining as $i => $combo ) {
				if ( self::canonical_variation_attributes( $combo ) === $attrs ) {
					unset( $remaining[ $i ] );
					break;
				}
			}
		}
		$report['blank']      = $wildcard;
		$report['mismatched'] = $mismatch;
		$report['kept']       = $healthy;
		$missing_combos       = array_values( $remaining );

		$can_price = '' !== trim( $effective_parent_price ) && array() !== $unpriced_children;
		if ( array() === $wildcard && array() === $missing_combos && ! $can_price ) {
			$report['reason'] = 'nothing_to_rebuild';
			return $report;
		}
		if ( $dry_run ) {
			$report['deleted'] = count( $wildcard );
			return $report;
		}

		// Fill the blank children in place instead of deleting them: they often already carry the
		// merchant's image, gallery, stock or purchase price, and recreating the row would throw
		// all of that away. A blank child matches *every* combination, so it is free to become any
		// combination that is not taken yet.
		$filled = 0;
		$used   = array();
		foreach ( $wildcard as $vid ) {
			if ( array() === $missing_combos ) {
				break;
			}
			$victim = wc_get_product( $vid );
			if ( ! $victim || ! $victim->is_type( 'variation' ) ) {
				continue;
			}
			$combo   = array_shift( $missing_combos );
			$storage = self::build_wc_variation_attributes( $parent, $combo, true );
			if ( ! is_array( $storage ) || array() === $storage || count( $storage ) !== $axis_count ) {
				array_unshift( $missing_combos, $combo );
				continue;
			}
			self::persist_variation_storage_attributes( $victim, $storage );
			++$filled;
			$used[] = $vid;
		}
		$report['filled'] = $filled;

		// Whatever is still missing is created normally (this also skips combos now taken).
		$created           = (int) self::create_variations_from_slug_map( $parent, $slug_map, 0 );
		$report['created'] = $created;

		// Children that are still blank on every axis and still unpriced carry no merchant data, so
		// dropping them cannot lose anything. Anything with data is reported, never deleted.
		$removed = 0;
		foreach ( $wildcard as $vid ) {
			if ( in_array( $vid, $used, true ) ) {
				continue;
			}
			$victim = wc_get_product( $vid );
			if ( ! $victim || ! $victim->is_type( 'variation' ) ) {
				continue;
			}
			$still_blank = true;
			foreach ( (array) $victim->get_attributes() as $val ) {
				if ( '' !== trim( (string) $val ) ) {
					$still_blank = false;
					break;
				}
			}
			$has_no_price = '' === trim( (string) $victim->get_regular_price( 'edit' ) )
				&& '' === trim( (string) $victim->get_sale_price( 'edit' ) );
			if ( ! $still_blank || ! $has_no_price ) {
				continue;
			}
			if ( method_exists( $victim, 'delete' ) ) {
				$victim->delete( true );
				++$removed;
			}
		}
		$report['removed'] = $removed;
		$report['deleted'] = $removed;

		// Materialize a price on every child that has none. `variation_is_visible()` needs a stored
		// price, so a matrix whose prices only came from a storefront filter is still invisible to
		// WooCommerce (and listed in wp-admin as "variations without a price").
		$priced = 0;
		if ( $can_price ) {
			foreach ( $unpriced_children as $cvid ) {
				$cv = wc_get_product( (int) $cvid );
				if ( ! $cv || ! is_object( $cv ) || ! method_exists( $cv, 'is_type' ) || ! $cv->is_type( 'variation' ) ) {
					continue;
				}
				if ( '' !== trim( (string) $cv->get_regular_price( 'edit' ) ) || '' !== trim( (string) $cv->get_sale_price( 'edit' ) ) ) {
					continue;
				}
				$cv->set_regular_price( $effective_parent_price );
				$cv->save();
				++$priced;
			}
		}
		$report['priced'] = $priced;

		if ( $filled + $created + $removed + $priced > 0 ) {
			if ( function_exists( 'wc_delete_product_transients' ) ) {
				wc_delete_product_transients( (int) $parent_id );
			}
		} elseif ( array() !== $wildcard ) {
			// Nothing could be filled or created, so nothing was removed: report what was found
			// instead of silently destroying the merchant's children.
			$report['reason'] = 'create_failed';
			return $report;
		}
		self::seed_child_prices_from_parent( (int) $parent_id );
		self::sync_variable_parent( (int) $parent_id );
		return $report;
	}

	/**
	 * True when a variation stores attribute values under keys WooCommerce will not read back.
	 *
	 * WooCommerce builds its allowed key list from the parent as
	 * `attribute_ . sanitize_title( $parent_attribute_name )` and drops every other `attribute_*`
	 * meta. A child written as `attribute_pa_نام` (raw Persian taxonomy name) therefore reads back
	 * with an EMPTY value — «هر رنگ‌بندی» in wp-admin — while postmeta clearly holds the colour.
	 *
	 * @param WC_Product $parent  Variable parent.
	 * @param int        $variant Variation id.
	 * @return bool
	 */
	private static function variation_has_mismatched_attribute_key( $parent, $variant ) {

		if ( ! $parent || ! is_object( $parent ) || ! method_exists( $parent, 'get_attributes' ) ) {
			return false;
		}
		$variant = (int) $variant;
		if ( $variant <= 0 || ! function_exists( 'get_post_meta' ) ) {
			return false;
		}
		// WooCommerce's own allowed list: `attribute_` . sanitize_title( parent attribute name ).
		$expected = array();
		foreach ( $parent->get_attributes() as $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) || ! $attr->get_variation() ) {
				continue;
			}
			$key = self::variation_storage_meta_key( (string) $attr->get_name() );
			if ( '' !== $key ) {
				$expected[ $key ] = true;
			}
		}
		if ( array() === $expected ) {
			return false;
		}
		$meta = get_post_meta( $variant );
		if ( ! is_array( $meta ) ) {
			return false;
		}
		foreach ( array_keys( $meta ) as $meta_key ) {
			$meta_key = (string) $meta_key;
			if ( 0 !== strpos( $meta_key, 'attribute_' ) ) {
				continue;
			}
				if ( isset( $expected[ $meta_key ] ) ) {
				// The canonical key is present; a *blank* value there is a plain wildcard, not a
				// key mismatch.
				$vals = (array) $meta[ $meta_key ];
				if ( '' === trim( (string) ( $vals[0] ?? '' ) ) ) {
					continue;
				}
				continue;
			}
			$vals = (array) $meta[ $meta_key ];
			if ( '' !== trim( (string) ( $vals[0] ?? '' ) ) ) {
				return true;
			}
		}
		return false;
	}

	/**
	 * The retail price WooCommerce *would* show for a parent that has no stored price.
	 *
	 * The WFCP module filters `woocommerce_product_get_regular_price` from the purchase price, so a
	 * dashboard that reads the filtered value shows a price while `_regular_price` meta is empty.
	 * Nothing was ever persisted, which is why WooCommerce's own admin listed the whole matrix as
	 * "7 variations without a price — not shown in your store".
	 *
	 * @param WC_Product $product Variable parent.
	 * @return string Decimal price, or '' when nothing can be derived.
	 */
	private static function computed_parent_regular_price( $product ) {
		if ( ! $product || ! is_object( $product ) ) {
			return '';
		}
		$value = 0.0;
		if ( method_exists( $product, 'get_regular_price' ) ) {
			$value = (float) $product->get_regular_price( 'view' );
		}
		if ( $value <= 0 && method_exists( $product, 'get_price' ) ) {
			$value = (float) $product->get_price( 'view' );
		}
		if ( $value <= 0 ) {
			return '';
		}
		return function_exists( 'wc_format_decimal' ) ? (string) wc_format_decimal( $value ) : (string) $value;
	}

	/**
	 * Give price-less variations the parent's price.
	 *
	 * `WC_Product_Variation::variation_is_visible()` is `publish && '' !== get_price()`, and
	 * WooCommerce's own matrix generator does not price what it creates. Without this, every
	 * colour of a just-generated product reads ناموجود and cannot be selected — the editor hides
	 * that because it reads post status and raw props directly.
	 *
	 * Only touches children with no regular *and* no sale price, so prices the merchant already
	 * set (including deliberately free variations) are never overwritten.
	 *
	 * @param int $parent_id Parent product ID.
	 * @return int Number of children seeded.
	 */
	public static function seed_child_prices_from_parent( $parent_id ) {
		$parent = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $parent_id ) : null;
		if ( ! $parent || ! is_object( $parent ) || ! $parent->is_type( 'variable' ) ) {
			return 0;
		}
		$regular = (string) $parent->get_regular_price( 'edit' );
		$sale    = (string) $parent->get_sale_price( 'edit' );
		if ( '' === trim( $regular ) && '' === trim( $sale ) ) {
			// When the WFCP module computes the retail price from a purchase price (the dashboard
			// then shows «خرده: ۲۰٬۹۰۰٬۰۰۰»), the variable parent has NO stored price of its own —
			// the number is derived at runtime by a filter. WooCommerce, however, only prices what
			// is actually in `_regular_price`, so every variation stays "no price" in wp-admin and
			// unselectable on the storefront. Materialize the computed retail here so WooCommerce
			// has a real price to store; the stored value is never higher than the computed one.
			$regular = self::computed_parent_regular_price( $parent );
			$sale    = '';
			if ( '' === trim( $regular ) ) {
				return 0;
			}
		}
		$seeded = 0;
		foreach ( (array) $parent->get_children() as $vid ) {
			$v = function_exists( 'wc_get_product' ) ? wc_get_product( (int) $vid ) : null;
			if ( ! $v || ! is_object( $v ) || ! method_exists( $v, 'is_type' ) || ! $v->is_type( 'variation' ) ) {
				continue;
			}
			if ( '' !== trim( (string) $v->get_regular_price( 'edit' ) ) || '' !== trim( (string) $v->get_sale_price( 'edit' ) ) ) {
				continue;
			}
			if ( '' !== trim( $regular ) ) {
				$v->set_regular_price( $regular );
			}
			if ( '' !== trim( $sale ) ) {
				$v->set_sale_price( $sale );
			}
			$v->save();
			++$seeded;
		}
		if ( $seeded > 0 ) {
			self::sync_variable_parent( (int) $parent_id );
		}
		return $seeded;
	}

	/**
	 * Cartesian product of variation attribute options.
	 *
	 * @param array<string,array<int,string>> $axes Attribute name => option values.
	 * @return array<int,array<string,string>>
	 */
	private static function cartesian_variation_combos( $axes ) {
		$result = array( array() );
		foreach ( $axes as $key => $values ) {
			$clean = array();
			foreach ( (array) $values as $value ) {
				$value = (string) $value;
				if ( '' !== $value ) {
					$clean[] = $value;
				}
			}
			if ( empty( $clean ) ) {
				return array();
			}
			$append = array();
			foreach ( $result as $combo ) {
				foreach ( $clean as $value ) {
					$next           = $combo;
					$next[ $key ]   = $value;
					$append[]       = $next;
				}
			}
			$result = $append;
		}
		return $result;
	}

	/**
	 * Resolve pa_* storage taxonomy for a parent variation axis key.
	 *
	 * @param WC_Product $parent   Variable parent.
	 * @param string     $axis_key Axis from get_variation_attributes().
	 * @return string
	 */
	private static function resolve_variation_storage_taxonomy( $parent, $axis_key, $allow_write = false ) {
		$axis_key = (string) $axis_key;
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return '';
		}
		foreach ( $parent->get_attributes() as $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) || ! $attr->get_variation() ) {
				continue;
			}
			$name  = (string) $attr->get_name();
			$label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name ) : $name;
			$label = is_string( $label ) ? $label : $name;
			$match = ( $name === $axis_key || rawurldecode( $name ) === $axis_key
				|| $label === $axis_key || rawurldecode( $label ) === $axis_key );
			if ( ! $match ) {
				continue;
			}
			if ( $attr->is_taxonomy() && self::attribute_key_is_sanitize_stable( $name ) ) {
				self::register_global_attribute_taxonomy_if_needed( $name, $label );
				if ( taxonomy_exists( $name ) ) {
					return $name;
				}
			}
			if ( ! $allow_write ) {
				return '';
			}
			return self::ensure_global_attribute_taxonomy( $label ? $label : $axis_key, $name );
		}
		if ( taxonomy_exists( $axis_key ) ) {
			return $axis_key;
		}
		return $allow_write ? self::ensure_global_attribute_taxonomy( $axis_key, $axis_key ) : '';
	}

	/**
	 * Ensure a taxonomy term exists and return its slug.
	 *
	 * @param string $taxonomy Global attribute taxonomy (pa_*).
	 * @param string $raw_value Option label or slug.
	 * @return string
	 */
	private static function ensure_term_slug( $taxonomy, $raw_value, $allow_create = true ) {
		$raw_value = (string) $raw_value;
		if ( '' === $raw_value || ! taxonomy_exists( (string) $taxonomy ) ) {
			return '';
		}
		$taxonomy = (string) $taxonomy;
		$slug     = self::canonicalize_variation_term_value( $taxonomy, $raw_value );
		if ( '' !== $slug && get_term_by( 'slug', $slug, $taxonomy ) ) {
			return $slug;
		}
		foreach ( array( $raw_value, rawurldecode( $raw_value ) ) as $probe ) {
			$probe = (string) $probe;
			if ( '' === $probe ) {
				continue;
			}
			$term = get_term_by( 'name', $probe, $taxonomy );
			if ( $term && ! is_wp_error( $term ) ) {
				return (string) $term->slug;
			}
			$by_slug = sanitize_title( $probe );
			if ( '' !== $by_slug ) {
				$term = get_term_by( 'slug', $by_slug, $taxonomy );
				if ( $term && ! is_wp_error( $term ) ) {
					return (string) $term->slug;
				}
			}
		}
		if ( ! $allow_create ) {
			// Read-only resolution: return the slug the option WOULD get, never write a new term.
			$slug_only = sanitize_title( $raw_value );
			return '' === $slug_only ? '' : $slug_only;
		}
		$new_slug = sanitize_title( $raw_value );
		if ( '' === $new_slug ) {
			$new_slug = 't' . substr( md5( $raw_value ), 0, 8 );
		}
		$inserted = wp_insert_term( $raw_value, $taxonomy, array( 'slug' => $new_slug ) );
		if ( is_wp_error( $inserted ) ) {
			if ( 'term_exists' === $inserted->get_error_code() ) {
				$term_id = (int) $inserted->get_error_data();
				$term    = get_term( $term_id, $taxonomy );
				if ( $term && ! is_wp_error( $term ) ) {
					return (string) $term->slug;
				}
			}
			return '';
		}
		return isset( $inserted['slug'] ) ? (string) $inserted['slug'] : $new_slug;
	}

	/**
	 * Storage key a WRITE may use for one axis, mirroring how the parent stores that axis.
	 *
	 * - taxonomy axis (pa_*)  -> pa_* key + term slug (creates the term when missing).
	 * - custom axis           -> the axis key itself + the raw option value, exactly like the
	 *                            WooCommerce admin and the parent's own attribute entry.
	 *
	 * Never returns a pa_* key for a custom axis; that mismatch silently unlinked variations.
	 *
	 * @param WC_Product $parent   Variable parent.
	 * @param string     $axis_key Resolved parent axis key.
	 * @param string     $value    Selected option value or slug.
	 * @return string Storage key ('' when the axis cannot be stored without rewriting the parent).
	 */
	/**
	 * Build the attribute map EXACTLY as WooCommerce stores and reads it.
	 *
	 * Two facts from WooCommerce's source drive this:
	 *
	 *   1. `read_variation_attributes()` writes postmeta under
	 *      `'attribute_' . sanitize_title( $parent_attribute_name )`, so a child written under
	 *      `attribute_pa_رنگ‌بندی` is DISCARDED on read — wp-admin then shows «هر رنگ‌بندی»
	 *      (wildcard) although postmeta clearly holds the colour;
	 *   2. `WC_Product_Variation::set_attributes()` strips the `attribute_` prefix before storing the
	 *      prop, so the in-memory map is unprefixed (`pa_x => slug`) while postmeta is prefixed.
	 *
	 * The result is `{ attribute_pa_x: slug }` — the same shape the product's own REST payload uses —
	 * which `persist_variation_storage_attributes()` writes verbatim.
	 *
	 * @param WC_Product          $parent Variable parent.
	 * @param array<string,mixed> $combo  Axis name => label/slug.
	 * @param bool                $allow_write Create missing terms while resolving.
	 * @return array<string,string>
	 */
	private static function build_wc_variation_attributes( $parent, $combo, $allow_write = false ) {
		$out = array();
		if ( ! $parent || ! is_object( $parent ) || ! method_exists( $parent, 'get_attributes' ) || ! is_array( $combo ) ) {
			return $out;
		}
		foreach ( $combo as $name => $value ) {
			$value = (string) $value;
			if ( '' === $value ) {
				continue;
			}
			$attr = self::find_parent_attribute_for_axis( $parent, (string) $name );
			if ( ! $attr ) {
				continue;
			}
			$attr_name = (string) $attr->get_name();
			$meta_key  = self::variation_storage_meta_key( $attr_name );
			if ( '' === $meta_key ) {
				continue;
			}
			if ( $attr->is_taxonomy() && taxonomy_exists( $attr_name ) ) {
				self::register_global_attribute_taxonomy_if_needed( $attr_name, $attr_name );
				$slug = self::ensure_term_slug( $attr_name, $value, $allow_write );
				if ( '' === $slug ) {
					continue;
				}
				$out[ $meta_key ] = $slug;
				continue;
			}
			$out[ $meta_key ] = $value;
		}
		return $out;
	}

	/**
	 * Resolve a parent attribute object from any axis spelling (name, label, term slug, urldecoded).
	 *
	 * @param WC_Product $parent Variable parent.
	 * @param string     $axis   Axis spelling.
	 * @return WC_Product_Attribute|null
	 */
	private static function find_parent_attribute_for_axis( $parent, $axis ) {
		if ( ! $parent || ! is_object( $parent ) || ! method_exists( $parent, 'get_attributes' ) ) {
			return null;
		}
		$axis = (string) $axis;
		if ( '' === $axis ) {
			return null;
		}
		$want_san = sanitize_title( $axis );
		foreach ( $parent->get_attributes() as $candidate ) {
			if ( ! is_a( $candidate, 'WC_Product_Attribute' ) || ! $candidate->get_variation() ) {
				continue;
			}
			$name = (string) $candidate->get_name();
			if ( $name === $axis ) {
				return $candidate;
			}
			$label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name, $parent ) : $name;
			$label = is_string( $label ) ? $label : $name;
			if ( $label === $axis || rawurldecode( $label ) === $axis ) {
				return $candidate;
			}
			$san_name = sanitize_title( $name );
			if ( '' !== $want_san && ( $san_name === $want_san || sanitize_title( rawurldecode( $name ) ) === $want_san ) ) {
				return $candidate;
			}
		}
		return null;
	}

	/**
	 * Normalize a stored/in-memory variation attribute map to `{ attribute_key: value }`.
	 *
	 * WC's in-memory prop is unprefixed (`pa_x`), postmeta is prefixed (`attribute_pa_x`). Both
	 * resolve to the same canonical key so comparisons are apples to apples.
	 *
	 * @param array<string,mixed> $attrs Variation attributes, either shape.
	 * @return array<string,string>
	 */
	private static function canonical_variation_attributes( $attrs ) {
		$out = array();
		if ( ! is_array( $attrs ) ) {
			return $out;
		}
		foreach ( $attrs as $key => $value ) {
			$key   = (string) $key;
			$value = (string) $value;
			if ( '' === trim( $value ) ) {
				continue;
			}
			$key = self::variation_storage_meta_key( $key );
			if ( '' === $key ) {
				continue;
			}
			$out[ $key ] = $value;
		}
		return $out;
	}

	private static function variation_write_storage_key( $parent, $axis_key, $value ) {
		$axis_key = (string) $axis_key;
		$value    = (string) $value;
		if ( '' === $axis_key || '' === $value ) {
			return '';
		}
		$attribute = null;
		foreach ( $parent->get_attributes() as $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) || ! $attr->get_variation() ) {
				continue;
			}
			$name  = (string) $attr->get_name();
			$label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name, $parent ) : $name;
			$label = is_string( $label ) ? $label : $name;
			if ( $name === $axis_key || rawurldecode( $name ) === $axis_key || $label === $axis_key || rawurldecode( $label ) === $axis_key ) {
				$attribute = $attr;
				break;
			}
		}
		if ( ! $attribute ) {
			// Unknown axis: keep the value only if it already looks like a taxonomy the parent uses.
			return taxonomy_exists( $axis_key ) ? $axis_key : '';
		}
		$name = (string) $attribute->get_name();
		if ( $attribute->is_taxonomy() && self::attribute_key_is_sanitize_stable( $name ) ) {
			self::register_global_attribute_taxonomy_if_needed( $name, is_string( $label ) ? $label : $name );
			if ( ! taxonomy_exists( $name ) || ! self::is_sanitize_stable_taxonomy_name( $name ) ) {
				return '';
			}
			$term_slug = self::ensure_term_slug( $name, $value, true );
			return '' === $term_slug ? '' : $name;
		}
		// Custom axis: the parent stores it as `attribute_<sanitized name>` with a raw value.
		return self::variation_storage_meta_key( $name ) !== '' ? $name : '';
	}

	/**
	 * Snap a value to one of the options the parent declares for that axis.
	 *
	 * A child saved by the old write path holds a *term slug* (`blue`) while a custom axis holds the
	 * declared *option* (`آبی`); storing the slug back on a custom axis leaves the variation
	 * unmatchable, so the repair pass resolves it through the term when possible.
	 *
	 * @param WC_Product $parent   Variable parent.
	 * @param string     $axis_key Resolved parent axis key.
	 * @param string     $value    Stored value.
	 * @param bool       $allow_write May create/lookup taxonomy terms.
	 * @return string Declared option, or the input when nothing matches.
	 */
	private static function snap_value_to_parent_option( $parent, $axis_key, $value, $allow_write = false ) {
		$value = (string) $value;
		if ( '' === $value || ! is_object( $parent ) || ! method_exists( $parent, 'get_attributes' ) ) {
			return $value;
		}
		$options  = array();
		$taxonomy = '';
		foreach ( $parent->get_attributes() as $attr ) {
			if ( ! is_a( $attr, 'WC_Product_Attribute' ) || ! $attr->get_variation() ) {
				continue;
			}
			$name  = (string) $attr->get_name();
			$label = function_exists( 'wc_attribute_label' ) ? wc_attribute_label( $name, $parent ) : $name;
			$label = is_string( $label ) ? $label : $name;
			if ( $name !== $axis_key && $label !== $axis_key && rawurldecode( $name ) !== $axis_key && rawurldecode( $label ) !== $axis_key ) {
				continue;
			}
			$options = $attr->get_options();
			if ( $attr->is_taxonomy() ) {
				$taxonomy = $name;
			}
			break;
		}
		if ( array() === $options ) {
			return $value;
		}

		foreach ( $options as $option ) {
			$option = (string) $option;
			if ( 0 === strcasecmp( $option, $value ) ) {
				return $option;
			}
		}
		// The stored value may be a slug/term id rather than the option name. For a custom axis the
		// slug can come from the phantom `pa_*` taxonomy the old write path created for it.
		if ( '' === $taxonomy ) {
			$phantom = 'pa_' . sanitize_title( $axis_key );
			if ( taxonomy_exists( $phantom ) ) {
				$taxonomy = $phantom;
			}
		}
		if ( '' !== $taxonomy && taxonomy_exists( $taxonomy ) ) {
			$term = get_term_by( 'slug', sanitize_title( $value ), $taxonomy );
			if ( ! $term && ctype_digit( $value ) ) {
				$term = get_term_by( 'id', (int) $value, $taxonomy );
			}
			if ( $term && ! is_wp_error( $term ) ) {
				foreach ( $options as $option ) {
					$option = (string) $option;
					if ( $option === $term->slug || $option === $term->name || 0 === strcasecmp( $option, $term->name ) ) {
						return $option;
					}
				}
			}
		}
		return $value;
	}

	/**
	 * Build WooCommerce-safe variation attribute map (pa_* keys + term slugs).
	 *
	 * @param WC_Product           $parent Variable parent.
	 * @param array<string,string> $combo  Axis label => option value.
	 * @return array<string,string>
	 */
	public static function build_variation_storage_attributes( $parent, $combo, $allow_write = false ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) || ! is_array( $combo ) ) {
			return array();
		}
		if ( $allow_write ) {
			// One write path only: the canonical builder stores `attribute_<sanitized name>` => term
			// SLUG. The old code returned the axis key and then wrote the raw Persian label as the
			// value, which WooCommerce can never match against a term slug.
			return self::build_wc_variation_attributes( $parent, $combo, true );
		}
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) || array() === $axes ) {
			return array();
		}
		$out = array();
		foreach ( $combo as $name => $value ) {
			$axis_key = self::resolve_variation_axis_key( $axes, (string) $name );
			if ( '' === $axis_key || '' === (string) $value ) {
				continue;
			}
			if ( ! $allow_write ) {
				// READ PATH: mirror the parent's own storage model (pa_* only when the parent axis is
				// a taxonomy). Never invent a pa_* key for a custom axis.
				$taxonomy = self::resolve_variation_storage_taxonomy( $parent, $axis_key, false );
				if ( '' === $taxonomy || ! taxonomy_exists( $taxonomy ) || ! self::is_sanitize_stable_taxonomy_name( $taxonomy ) ) {
					continue;
				}
				$term_slug = self::ensure_term_slug( $taxonomy, (string) $value, false );
				if ( '' === $term_slug ) {
					continue;
				}
				$out[ $taxonomy ] = $term_slug;
				continue;
			}

			// WRITE PATH: a variation may only be stored under a pa_* key when the parent actually
			// declares that attribute as a taxonomy. Storing pa_* for a parent that still lists a
			// custom axis made every variation unmatchable ("all variations disappeared"), because
			// WC_Product_Variation::get_attributes() returned keys the parent does not know.
			$storage = self::variation_write_storage_key( $parent, $axis_key, $value );
			if ( '' === $storage ) {
				continue;
			}
			$out[ $storage ] = (string) $value;
		}
		// Partial maps are returned as-is: a variation whose other axis still resolves must keep the
		// attributes it has (the old all-or-nothing `array()` emptied them and broke the storefront).
		return $out;
	}

	/**
	 * Post meta key WooCommerce uses when matching variation attributes.
	 *
	 * WooCommerce is stricter than it looks: `wc_get_product_variation_attributes()` builds the
	 * allowed key list from the PARENT's attributes as
	 * `'attribute_' . sanitize_title( $attribute_name )`, and it *discards* any child meta whose
	 * key is not in that list — the variation then reads as «هر رنگ‌بندی» (wildcard) even though the
	 * child DOES store a value under a near-miss key like `attribute_pa_نام`. Mirroring the
	 * sanitize_title() step here is what keeps the stored key and WooCommerce's expectation equal.
	 *
	 * @param string $attribute_name Attribute name as declared on the parent (pa_* or custom).
	 * @return string
	 */
	private static function variation_storage_meta_key( $attribute_name ) {
		$attribute_name = (string) $attribute_name;
		if ( '' === $attribute_name ) {
			return '';
		}
		// Idempotent: accept both the parent's attribute name (`pa_x`) and an already-built meta
		// key (`attribute_pa_x`). Without this, normalizing a stored map produced
		// `attribute_attribute_pa_x` and every comparison silently failed.
		if ( 0 === strpos( $attribute_name, 'attribute_' ) ) {
			$attribute_name = substr( $attribute_name, 10 );
		}
		$san = sanitize_title( $attribute_name );
		if ( '' === $san ) {
			return '';
		}
		if ( '' === $san ) {
			return '';
		}
		return 'attribute_' . $san;
	}

	/**
	 * The key a variation attribute map is stored under, computed the way WooCommerce reads it.
	 *
	 * @param string $attribute_name Attribute name as declared on the parent.
	 * @return string
	 */
	private static function wc_variation_attribute_key( $attribute_name ) {
		return self::variation_storage_meta_key( $attribute_name );
	}

	/**
	 * Normalize variation attribute map to WooCommerce keys + term slugs (storefront-safe).
	 *
	 * @param WC_Product              $parent Variable parent.
	 * @param WC_Product_Variation    $variation Variation.
	 * @return void
	 */
	public static function canonicalize_variation_attributes( $parent, $variation ) {
		if ( ! $parent || ! $variation || ! $parent->is_type( 'variable' ) || ! $variation->is_type( 'variation' ) ) {
			return;
		}
		$axes = $parent->get_variation_attributes();
		if ( ! is_array( $axes ) || array() === $axes ) {
			return;
		}
		$attrs = $variation->get_attributes();
		$combo = array();
		foreach ( array_keys( $axes ) as $attr_name ) {
			$raw = self::variation_axis_value( is_array( $attrs ) ? $attrs : array(), (string) $attr_name, $variation );
			if ( '' === $raw ) {
				return;
			}
			$combo[ (string) $attr_name ] = $raw;
		}
		$storage = self::build_variation_storage_attributes( $parent, $combo );
		if ( count( $storage ) === count( $axes ) ) {
			$variation->set_attributes( $storage );
		}
	}

	/**
	 * @param WC_Product                    $parent Variable parent.
	 * @param array<string,string>          $combo Attribute map.
	 * @return array<string,string>
	 */
	public static function canonicalize_variation_attribute_combo( $parent, $combo ) {
		return self::build_variation_storage_attributes( $parent, $combo );
	}

	/**
	 * @param array<string,string>       $axes Parent variation axes.
	 * @param string                     $name Attribute name from combo.
	 * @return string
	 */
	private static function resolve_variation_axis_key( $axes, $name ) {
		if ( isset( $axes[ $name ] ) ) {
			return $name;
		}
		$decoded = rawurldecode( $name );
		if ( isset( $axes[ $decoded ] ) ) {
			return $decoded;
		}
		$want = sanitize_title( $name );
		foreach ( array_keys( $axes ) as $key ) {
			$key = (string) $key;
			if ( sanitize_title( $key ) === $want || rawurldecode( $key ) === $name || $key === $decoded ) {
				return $key;
			}
		}
		return '';
	}

	/**
	 * @param string $attr_name Taxonomy or custom attribute name.
	 * @param string $raw         Stored/raw value.
	 * @return string
	 */
	private static function canonicalize_variation_term_value( $attr_name, $raw ) {
		$raw = (string) $raw;
		if ( '' === $raw ) {
			return '';
		}
		if ( taxonomy_exists( $attr_name ) ) {
			foreach ( array( $raw, rawurldecode( $raw ), sanitize_title( $raw ) ) as $probe ) {
				$probe = (string) $probe;
				if ( '' === $probe ) {
					continue;
				}
				$term = get_term_by( 'slug', $probe, $attr_name );
				if ( ! $term || is_wp_error( $term ) ) {
					$term = get_term_by( 'name', $probe, $attr_name );
				}
				if ( ( ! $term || is_wp_error( $term ) ) && ctype_digit( $probe ) ) {
					$term = get_term( (int) $probe, $attr_name );
				}
				if ( $term && ! is_wp_error( $term ) ) {
					return (string) $term->slug;
				}
			}
		}
		return $raw;
	}

	/**
	 * @param array<string,string>          $attrs Variation attributes.
	 * @param string                      $attr_name Axis name.
	 * @param WC_Product_Variation|null   $variation Optional variation for meta fallback.
	 * @return string
	 */
	private static function variation_axis_value( $attrs, $attr_name, $variation = null ) {
		$want_aliases = self::variation_axis_key_aliases( $attr_name );
		if ( is_array( $attrs ) ) {
			foreach ( $attrs as $key => $val ) {
				if ( '' === (string) $val && '0' !== (string) $val ) {
					continue;
				}
				$key_aliases = self::variation_axis_key_aliases( (string) $key );
				foreach ( $want_aliases as $want ) {
					if ( in_array( $want, $key_aliases, true ) ) {
						return (string) $val;
					}
				}
			}
		}
		if ( $variation && is_a( $variation, 'WC_Product_Variation' ) ) {
			$vid = (int) $variation->get_id();
			if ( $vid > 0 ) {
				$all_meta = get_post_meta( $vid );
				if ( is_array( $all_meta ) ) {
					foreach ( $all_meta as $meta_key => $meta_vals ) {
						if ( 0 !== strpos( (string) $meta_key, 'attribute_' ) ) {
							continue;
						}
						$key_aliases = self::variation_axis_key_aliases( (string) $meta_key );
						$matched     = false;
						foreach ( $want_aliases as $want ) {
							if ( in_array( $want, $key_aliases, true ) ) {
								$matched = true;
								break;
							}
						}
						if ( ! $matched ) {
							continue;
						}
						$val = is_array( $meta_vals ) ? (string) ( $meta_vals[0] ?? '' ) : (string) $meta_vals;
						if ( '' !== $val ) {
							return $val;
						}
					}
				}
			}
		}
		return '';
	}

	/**
	 * @param string $name Attribute name or meta key.
	 * @return array<int,string>
	 */
	private static function variation_axis_key_aliases( $name ) {
		$name     = (string) $name;
		$seed     = array( $name );
		$stripped = preg_replace( '/^attribute_/', '', $name );
		if ( is_string( $stripped ) && $stripped !== $name ) {
			$seed[] = $stripped;
			$seed[] = 'attribute_' . sanitize_title( $stripped );
		} else {
			$seed[] = 'attribute_' . sanitize_title( $name );
		}
		$aliases = array();
		foreach ( $seed as $candidate ) {
			$candidate = (string) $candidate;
			if ( '' === $candidate ) {
				continue;
			}
			$decoded     = rawurldecode( $candidate );
			$aliases[] = $candidate;
			$aliases[] = $decoded;
			$aliases[] = sanitize_title( $candidate );
			$aliases[] = sanitize_title( $decoded );
			if ( 0 === strpos( $candidate, 'pa_' ) ) {
				$bare = substr( $candidate, 3 );
				if ( '' !== $bare ) {
					$aliases[] = $bare;
					$san = sanitize_title( $bare );
					if ( '' !== $san ) {
						$aliases[] = $san;
					}
				}
			} else {
				$san = sanitize_title( $candidate );
				if ( '' !== $san ) {
					$aliases[] = 'pa_' . $san;
				}
			}
		}
		return array_values(
			array_unique(
				array_filter(
					$aliases,
					static function ( $value ) {
						$value = (string) $value;
						if ( '' === $value ) {
							return false;
						}
						if ( in_array( $value, array( 'pa_', 'attribute_', 'attribute_pa_' ), true ) ) {
							return false;
						}
						return true;
					}
				)
			)
		);
	}

	/**
	 * True when the variation has no filled variation attributes.
	 *
	 * @param WC_Product_Variation $variation Variation.
	 * @return bool
	 */
	private static function variation_attributes_are_empty( $variation ) {
		if ( ! $variation || ! $variation->is_type( 'variation' ) ) {
			return true;
		}
		$attrs = $variation->get_attributes();
		if ( ! is_array( $attrs ) || array() === $attrs ) {
			return true;
		}
		foreach ( $attrs as $val ) {
			if ( '' !== (string) $val || '0' === (string) $val ) {
				return false;
			}
		}
		$vid = (int) $variation->get_id();
		if ( $vid > 0 ) {
			$all_meta = get_post_meta( $vid );
			if ( is_array( $all_meta ) ) {
				foreach ( $all_meta as $meta_key => $meta_vals ) {
					if ( 0 !== strpos( (string) $meta_key, 'attribute_' ) ) {
						continue;
					}
					$val = is_array( $meta_vals ) ? (string) ( $meta_vals[0] ?? '' ) : (string) $meta_vals;
					if ( '' !== $val ) {
						return false;
					}
				}
			}
		}
		return true;
	}

	/**
	 * First child variation with no attribute values (repair slot).
	 *
	 * @param WC_Product $parent Variable parent.
	 * @return int Variation ID or 0.
	 */
	private static function find_empty_variation_slot( $parent ) {
		if ( ! $parent || ! $parent->is_type( 'variable' ) ) {
			return 0;
		}
		foreach ( $parent->get_children() as $vid ) {
			$v = wc_get_product( (int) $vid );
			if ( $v && $v->is_type( 'variation' ) && self::variation_attributes_are_empty( $v ) ) {
				return (int) $vid;
			}
		}
		return 0;
	}

	/**
	 * @param WC_Product $parent Parent variable product.
	 * @param object     $data_store WC product data store.
	 * @param array      $combo Attribute map.
	 * @return int Matching variation ID or 0.
	 */
	private static function find_variation_for_combo( $parent, $data_store, $combo ) {
		$storage = self::build_variation_storage_attributes( $parent, $combo );
		if ( array() === $storage ) {
			return 0;
		}
		$match = array();
		foreach ( $storage as $taxonomy => $slug ) {
			$meta_key = self::variation_storage_meta_key( $taxonomy );
			if ( '' === $meta_key ) {
				return 0;
			}
			$match[ $meta_key ] = $slug;
		}
		if ( ! is_object( $data_store ) || ! method_exists( $data_store, 'find_matching_product_variation' ) ) {
			return 0;
		}
		$found = $data_store->find_matching_product_variation( $parent, $match );
		return $found ? (int) $found : 0;
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_put( $request ) {
		if ( ! Webino_Dashboard_Orders::wc_active() ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$data = $request->get_json_params();
		if ( ! is_array( $data ) ) {
			$data = $request->get_params();
		}
		$result = Webino_Dashboard_Order_Writer::update( (int) $request['id'], is_array( $data ) ? $data : array() );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_returns_list( $request ) {
		if ( ! class_exists( 'Webino_Dashboard_Order_Returns', false ) ) {
			return new WP_Error( 'unavailable', __( 'Returns module is not available.', 'webino-dashboard' ), array( 'status' => 503 ) );
		}
		$order_id = (int) $request['id'];
		return new WP_REST_Response(
			array(
				'items'           => Webino_Dashboard_Order_Returns::list_for_order( $order_id ),
				'return_address'  => Webino_Dashboard_Order_Returns::return_address_text(),
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_returns_create( $request ) {
		if ( ! class_exists( 'Webino_Dashboard_Order_Returns', false ) ) {
			return new WP_Error( 'unavailable', __( 'Returns module is not available.', 'webino-dashboard' ), array( 'status' => 503 ) );
		}
		$order_id = (int) $request['id'];
		$body     = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = $request->get_params();
		}
		if ( ! is_array( $body ) ) {
			$body = array();
		}
		if ( ! Webino_Dashboard_Rest_Base::can( 'edit_shop_orders' ) ) {
			$body['source'] = 'portal';
		} elseif ( empty( $body['source'] ) ) {
			$body['source'] = 'staff';
		}
		$result = Webino_Dashboard_Order_Returns::create( $order_id, $body );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_returns_action( $request ) {
		if ( ! class_exists( 'Webino_Dashboard_Order_Returns', false ) ) {
			return new WP_Error( 'unavailable', __( 'Returns module is not available.', 'webino-dashboard' ), array( 'status' => 503 ) );
		}
		$return_id = (int) $request['return_id'];
		$action    = sanitize_key( (string) $request['action'] );
		$row       = Webino_Dashboard_Order_Returns::get( $return_id );
		if ( ! $row || (int) $row['order_id'] !== (int) $request['id'] ) {
			return new WP_Error( 'not_found', __( 'Return not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$result = Webino_Dashboard_Order_Returns::transition( $return_id, $action );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_get( $request ) {
		if ( ! Webino_Dashboard_Orders::wc_active() ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$o = wc_get_order( (int) $request['id'] );
		if ( ! $o ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		return new WP_REST_Response( Webino_Dashboard_Orders::map_detail( $o ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_patch( $request ) {
		if ( ! Webino_Dashboard_Orders::wc_active() ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$o = wc_get_order( (int) $request['id'] );
		if ( ! $o ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		$st = sanitize_key( (string) $request->get_param( 'status' ) );
		if ( $st ) {
			$result = $o->update_status( $st );
			if ( is_wp_error( $result ) ) {
				return $result;
			}
		}
		if ( null !== $request->get_param( 'tracking_code' ) ) {
			$o->update_meta_data( 'woobale_tracking_code', sanitize_text_field( (string) $request->get_param( 'tracking_code' ) ) );
			$o->save();
		}
		if ( null !== $request->get_param( 'tracking_provider' ) ) {
			$provider = sanitize_key( (string) $request->get_param( 'tracking_provider' ) );
			if ( class_exists( 'Webino_Dashboard_Orders', false )
				&& in_array( $provider, Webino_Dashboard_Orders::tracking_provider_kinds(), true ) ) {
				$o->update_meta_data( '_tracking_provider', $provider );
			} else {
				$o->update_meta_data( '_tracking_provider', sanitize_text_field( (string) $request->get_param( 'tracking_provider' ) ) );
			}
			$o->save();
		}
		if ( null !== $request->get_param( 'shipping_method_id' ) ) {
			$method_id = sanitize_text_field( (string) $request->get_param( 'shipping_method_id' ) );
			$title     = $method_id;
			if ( class_exists( 'Webino_Dashboard_Orders', false ) ) {
				foreach ( Webino_Dashboard_Orders::get_shipping_method_options() as $opt ) {
					if ( isset( $opt['id'] ) && (string) $opt['id'] === $method_id ) {
						$title = (string) ( $opt['title'] ?? $method_id );
						break;
					}
				}
			}
			$updated = false;
			foreach ( $o->get_items( 'shipping' ) as $item ) {
				if ( ! $item instanceof WC_Order_Item_Shipping ) {
					continue;
				}
				$item->set_method_id( $method_id );
				$item->set_method_title( $title );
				$item->set_name( $title );
				$item->save();
				$updated = true;
				break;
			}
			if ( ! $updated && '' !== $method_id && 'other' !== $method_id ) {
				$item = new WC_Order_Item_Shipping();
				$item->set_method_id( $method_id );
				$item->set_method_title( $title );
				$item->set_name( $title );
				$item->set_total( 0 );
				$o->add_item( $item );
			}
			$o->save();
		}
		return self::order_get( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_note_create( $request ) {
		if ( ! Webino_Dashboard_Orders::wc_active() ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$o = wc_get_order( (int) $request['id'] );
		if ( ! $o ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		$content = sanitize_textarea_field( (string) $request->get_param( 'content' ) );
		if ( '' === $content ) {
			return new WP_Error( 'invalid', __( 'Note content required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$customer_note = (bool) $request->get_param( 'customer_note' );
		$note_id       = $o->add_order_note( $content, (int) $customer_note, true );
		return new WP_REST_Response( array( 'id' => (int) $note_id ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function order_note_delete( $request ) {
		if ( ! Webino_Dashboard_Orders::wc_active() ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$o = wc_get_order( (int) $request['id'] );
		if ( ! $o ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		$deleted = $o->delete_note( (int) $request['note_id'] );
		if ( ! $deleted ) {
			return new WP_Error( 'fail', __( 'Could not delete note.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return void|WP_Error
	 */
	public static function order_print( $request ) {
		if ( ! Webino_Dashboard_Orders::wc_active() ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$o = wc_get_order( (int) $request['id'] );
		if ( ! $o ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		$type = sanitize_key( (string) $request->get_param( 'type' ) );
		if ( ! in_array( $type, array( 'invoice', 'label', 'receipt', 'packing', 'customer_label', 'store_label' ), true ) ) {
			return new WP_Error( 'invalid', __( 'Invalid document type.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( class_exists( 'Webino_Dashboard_Order_Document_Settings', false ) && ! Webino_Dashboard_Order_Document_Settings::is_enabled( $type ) ) {
			return new WP_Error( 'disabled', __( 'This document type is disabled.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}

		$user_id = get_current_user_id();
		$locale  = Webino_Dashboard_I18n::get_user_locale( $user_id );

		Webino_Dashboard_I18n::with_user_locale(
			function () use ( $o, $type, $locale ) {
				$html = Webino_Dashboard_Order_Documents::render( $o, $type, $locale );
				header( 'Content-Type: text/html; charset=utf-8' );
				// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				echo $html;
				exit;
			},
			$user_id
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return void|WP_Error
	 */
	public static function orders_print_labels( $request ) {
		if ( ! Webino_Dashboard_Orders::wc_active() ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( class_exists( 'Webino_Dashboard_Order_Document_Settings', false ) && ! Webino_Dashboard_Order_Document_Settings::is_enabled( 'label' ) ) {
			return new WP_Error( 'disabled', __( 'This document type is disabled.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( ! function_exists( 'wc_get_orders' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$meta_key = Webino_Dashboard_Order_Document_Settings::LABEL_PRINTED_META;
		$candidates = wc_get_orders(
			array(
				'status'     => array( 'processing', 'on-hold' ),
				'limit'      => 80,
				'orderby'    => 'date',
				'order'      => 'ASC',
				'meta_query' => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
					array(
						'key'     => $meta_key,
						'compare' => 'NOT EXISTS',
					),
				),
			)
		);
		$orders = array();
		foreach ( (array) $candidates as $order ) {
			if ( ! ( $order instanceof WC_Order ) ) {
				continue;
			}
			if ( $order->get_meta( $meta_key ) ) {
				continue;
			}
			$orders[] = $order;
			if ( count( $orders ) >= 50 ) {
				break;
			}
		}
		if ( ! $orders ) {
			return new WP_Error( 'empty', __( 'No new orders to print.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$user_id = get_current_user_id();
		$locale  = Webino_Dashboard_I18n::get_user_locale( $user_id );
		$html    = Webino_Dashboard_I18n::with_user_locale(
			function () use ( $orders, $locale ) {
				return Webino_Dashboard_Order_Documents::render_labels_batch( $orders, $locale );
			},
			$user_id
		);
		foreach ( $orders as $order ) {
			if ( $order instanceof WC_Order ) {
				$order->update_meta_data( $meta_key, (string) time() );
				$order->save();
			}
		}
		header( 'Content-Type: text/html; charset=utf-8' );
		// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		echo $html;
		exit;
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return void|WP_Error
	 */
	public static function products_print_labels( $request ) {
		if ( class_exists( 'Webino_Dashboard_Order_Document_Settings', false ) && ! Webino_Dashboard_Order_Document_Settings::is_enabled( 'product_label' ) ) {
			return new WP_Error( 'disabled', __( 'This document type is disabled.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$raw   = (string) $request->get_param( 'ids' );
		$parts = preg_split( '/[,\s]+/', $raw );
		$ids   = array_values( array_unique( array_filter( array_map( 'intval', is_array( $parts ) ? $parts : array() ) ) ) );
		if ( ! $ids ) {
			return new WP_Error( 'empty', __( 'No products selected.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$ids     = array_slice( $ids, 0, 80 );
		$user_id = get_current_user_id();
		$locale  = Webino_Dashboard_I18n::get_user_locale( $user_id );
		Webino_Dashboard_I18n::with_user_locale(
			function () use ( $ids, $locale ) {
				$html = Webino_Dashboard_Order_Documents::render_product_labels( $ids, $locale );
				header( 'Content-Type: text/html; charset=utf-8' );
				// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
				echo $html;
				exit;
			},
			$user_id
		);
	}

	/**
	 * Apply English slugs (+ Rank Math redirects) to products.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function products_apply_english_slugs( $request ) {
		if ( ! class_exists( 'Webino_Dashboard_Product_Slugs', false ) ) {
			return new WP_Error( 'missing', __( 'Slug helper unavailable.', 'webino-dashboard' ), array( 'status' => 500 ) );
		}
		$body    = $request->get_json_params();
		$body    = is_array( $body ) ? $body : array();
		$ids     = isset( $body['ids'] ) && is_array( $body['ids'] ) ? $body['ids'] : array();
		$with_ai = array_key_exists( 'with_ai', $body ) ? (bool) $body['with_ai'] : true;
		$res     = Webino_Dashboard_Product_Slugs::apply_bulk(
			array(
				'ids'      => $ids,
				'with_ai'  => $with_ai,
				'limit'    => isset( $body['limit'] ) ? (int) $body['limit'] : 100,
				'ai_limit' => isset( $body['ai_limit'] ) ? (int) $body['ai_limit'] : 50,
			)
		);
		return new WP_REST_Response( $res );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function reports_sales( $request ) {
		$from_ts = Webino_Dashboard_Order_Reports::parse_timestamp( $request->get_param( 'from' ) ?: strtotime( '-30 days' ) );
		$to_ts   = Webino_Dashboard_Order_Reports::parse_timestamp( $request->get_param( 'to' ) ?: time() );
		$sum     = 0.0;
		$n       = 0;
		$truncated = false;
		if ( function_exists( 'wc_get_orders' ) ) {
			// Keep aggregate path for legacy callers + smoke tests.
			$agg       = Webino_Dashboard_Order_Aggregates::sum_orders_in_range(
				array(
					'status'       => Webino_Dashboard_Order_Reports::default_statuses(),
					'date_created' => (int) $from_ts . '...' . (int) $to_ts,
				)
			);
			$sum       = (float) $agg['revenue'];
			$n         = (int) $agg['order_count'];
			$truncated = ! empty( $agg['truncated'] );
		}

		$pnl = null;
		if ( class_exists( 'Webino_Dashboard_Order_Reports', false ) ) {
			$pnl_response = Webino_Dashboard_Order_Reports::rest_sales_pnl( $request );
			if ( ! is_wp_error( $pnl_response ) ) {
				$pnl = $pnl_response->get_data();
			}
		}

		$payload = array(
			'revenue'     => $sum,
			'order_count' => $n,
			'from'        => $from_ts,
			'to'          => $to_ts,
			'from_date'   => gmdate( 'c', $from_ts ),
			'to_date'     => gmdate( 'c', $to_ts ),
			'truncated'   => $truncated,
		);
		if ( is_array( $pnl ) ) {
			$payload = array_merge( $pnl, $payload );
			if ( isset( $pnl['summary']['revenue'] ) ) {
				$payload['revenue'] = (float) $pnl['summary']['revenue'];
			}
			if ( isset( $pnl['summary']['order_count'] ) ) {
				$payload['order_count'] = (int) $pnl['summary']['order_count'];
			}
			if ( ! empty( $pnl['truncated'] ) ) {
				$payload['truncated'] = true;
			}
		}
		return new WP_REST_Response( $payload );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function coupon_get( $request ) {
		if ( ! class_exists( 'WC_Coupon' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$c = new WC_Coupon( (int) $request['id'] );
		if ( ! $c->get_id() ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		return new WP_REST_Response( Webino_Dashboard_Coupons::map_detail( $c ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function coupon_create( $request ) {
		if ( ! class_exists( 'WC_Coupon' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$valid = Webino_Dashboard_Coupons::validate_request( $request, null );
		if ( is_wp_error( $valid ) ) {
			return $valid;
		}
		$c = new WC_Coupon();
		try {
			$c->set_code( sanitize_text_field( (string) $request->get_param( 'code' ) ) );
			$c->set_discount_type( sanitize_key( (string) $request->get_param( 'type' ) ) ?: 'fixed_cart' );
			$amount = Webino_Dashboard_Coupons::decimal_or_empty( $request->get_param( 'amount' ) );
			$c->set_amount( '' === $amount ? '0' : $amount );
			Webino_Dashboard_Coupons::apply_rest_fields( $c, $request );
			$c->save();
		} catch ( WC_Data_Exception $e ) {
			return new WP_Error( 'coupon_invalid', $e->getMessage(), array( 'status' => 400 ) );
		}
		$post_ok = Webino_Dashboard_Coupons::apply_post_fields( $c->get_id(), $request );
		if ( is_wp_error( $post_ok ) ) {
			return $post_ok;
		}
		if ( class_exists( 'Webino_Dashboard_Offer_Engine', false ) ) {
			Webino_Dashboard_Offer_Engine::maybe_autofill_description( $c->get_id() );
		}
		return new WP_REST_Response( Webino_Dashboard_Coupons::map_detail( new WC_Coupon( $c->get_id() ) ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function coupon_patch( $request ) {
		if ( ! class_exists( 'WC_Coupon' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$c = new WC_Coupon( (int) $request['id'] );
		if ( ! $c->get_id() ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		$valid = Webino_Dashboard_Coupons::validate_request( $request, $c );
		if ( is_wp_error( $valid ) ) {
			return $valid;
		}
		try {
			// Type before amount: WooCommerce rejects amount > 100 while the *old* type is still "percent".
			if ( null !== $request->get_param( 'type' ) ) {
				$c->set_discount_type( sanitize_key( (string) $request->get_param( 'type' ) ) ?: 'fixed_cart' );
			}
			if ( $request->get_param( 'amount' ) !== null ) {
				$amount = Webino_Dashboard_Coupons::decimal_or_empty( $request->get_param( 'amount' ) );
				$c->set_amount( '' === $amount ? '0' : $amount );
			}
			if ( $request->get_param( 'code' ) ) {
				$c->set_code( sanitize_text_field( (string) $request->get_param( 'code' ) ) );
			}
			Webino_Dashboard_Coupons::apply_rest_fields( $c, $request );
			$c->save();
		} catch ( WC_Data_Exception $e ) {
			return new WP_Error( 'coupon_invalid', $e->getMessage(), array( 'status' => 400 ) );
		}
		$post_ok = Webino_Dashboard_Coupons::apply_post_fields( $c->get_id(), $request );
		if ( is_wp_error( $post_ok ) ) {
			return $post_ok;
		}
		return self::coupon_get( $request );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function coupon_delete( $request ) {
		if ( ! class_exists( 'WC_Coupon' ) ) {
			return new WP_Error( 'no_wc', __( 'Store module is not available.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$c = new WC_Coupon( (int) $request['id'] );
		if ( ! $c->get_id() ) {
			return new WP_Error( 'not_found', 'Not found', array( 'status' => 404 ) );
		}
		wp_trash_post( $c->get_id() );
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * Map REST comment status filter to get_comments() args.
	 *
	 * @param string $status REST status: all|hold|approve|spam|trash.
	 * @return array<string, mixed>
	 */
	public static function comment_query_args_for_status( $status ) {
		$status = sanitize_key( (string) $status );
		if ( 'all' === $status ) {
			return array();
		}
		return array( 'status' => $status );
	}

	/**
	 * @return array{all:int,hold:int,approve:int,spam:int,trash:int}
	 */
	public static function comment_counts() {
		return array(
			'all'     => (int) get_comments( array( 'count' => true ) ),
			'hold'    => (int) get_comments( array( 'count' => true, 'status' => 'hold' ) ),
			'approve' => (int) get_comments( array( 'count' => true, 'status' => 'approve' ) ),
			'spam'    => (int) get_comments( array( 'count' => true, 'status' => 'spam' ) ),
			'trash'   => (int) get_comments( array( 'count' => true, 'status' => 'trash' ) ),
		);
	}

	/**
	 * @param WP_Comment|int|null $comment Comment object or ID.
	 * @return array<string, mixed>|null
	 */
	public static function serialize_comment( $comment ) {
		if ( is_numeric( $comment ) ) {
			$comment = get_comment( (int) $comment );
		}
		if ( ! $comment instanceof WP_Comment ) {
			return null;
		}

		$content = wp_strip_all_tags( $comment->comment_content );
		$excerpt = $content;
		if ( function_exists( 'mb_strlen' ) && function_exists( 'mb_substr' ) ) {
			if ( mb_strlen( $excerpt ) > 150 ) {
				$excerpt = mb_substr( $excerpt, 0, 150 ) . '…';
			}
		} elseif ( strlen( $excerpt ) > 150 ) {
			$excerpt = substr( $excerpt, 0, 150 ) . '…';
		}

		$post           = get_post( (int) $comment->comment_post_ID );
		$parent_excerpt = '';
		if ( (int) $comment->comment_parent > 0 ) {
			$parent = get_comment( (int) $comment->comment_parent );
			if ( $parent ) {
				$parent_text = wp_strip_all_tags( $parent->comment_content );
				if ( function_exists( 'mb_strlen' ) && function_exists( 'mb_substr' ) ) {
					if ( mb_strlen( $parent_text ) > 120 ) {
						$parent_excerpt = mb_substr( $parent_text, 0, 120 ) . '…';
					} else {
						$parent_excerpt = $parent_text;
					}
				} elseif ( strlen( $parent_text ) > 120 ) {
					$parent_excerpt = substr( $parent_text, 0, 120 ) . '…';
				} else {
					$parent_excerpt = $parent_text;
				}
			}
		}

		return array(
			'id'             => (int) $comment->comment_ID,
			'parent_id'      => (int) $comment->comment_parent,
			'author'         => $comment->comment_author,
			'author_email'   => $comment->comment_author_email,
			'content'        => $content,
			'excerpt'        => $excerpt,
			'status'         => wp_get_comment_status( $comment->comment_ID ),
			'date'           => mysql2date( 'c', $comment->comment_date_gmt, false ),
			'post_id'        => (int) $comment->comment_post_ID,
			'post_title'     => $post ? get_the_title( $post ) : '',
			'post_url'       => $post ? get_permalink( $post ) : '',
			'post_type'      => $post ? $post->post_type : '',
			'parent_excerpt' => $parent_excerpt,
			'user_id'        => (int) $comment->user_id,
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function comment_get( $request ) {
		$id = (int) $request['id'];
		$c  = get_comment( $id );
		if ( ! $c ) {
			return new WP_Error( 'not_found', __( 'Comment not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		$row = self::serialize_comment( $c );
		if ( ! $row ) {
			return new WP_Error( 'not_found', __( 'Comment not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( $row );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function comment_create( $request ) {
		$post_id   = (int) $request->get_param( 'post_id' );
		$parent_id = (int) $request->get_param( 'parent_id' );
		$content   = trim( (string) $request->get_param( 'content' ) );

		if ( $post_id < 1 || ! get_post( $post_id ) ) {
			return new WP_Error( 'invalid_post', __( 'Post not found.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( '' === $content ) {
			return new WP_Error( 'invalid', __( 'Comment content is required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( $parent_id > 0 && ! get_comment( $parent_id ) ) {
			return new WP_Error( 'invalid_parent', __( 'Parent comment not found.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}

		$user = wp_get_current_user();
		$id   = wp_new_comment(
			array(
				'comment_post_ID'      => $post_id,
				'comment_parent'       => $parent_id,
				'comment_content'      => wp_kses_post( $content ),
				'user_id'              => $user->ID,
				'comment_author'       => $user->display_name,
				'comment_author_email' => $user->user_email,
				'comment_approved'     => 1,
			),
			true
		);
		if ( is_wp_error( $id ) ) {
			return $id;
		}

		$row = self::serialize_comment( (int) $id );
		return new WP_REST_Response( $row, 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function comment_patch( $request ) {
		$id = (int) $request['id'];
		$c  = get_comment( $id );
		if ( ! $c ) {
			return new WP_Error( 'not_found', __( 'Comment not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}

		$st = sanitize_key( (string) $request->get_param( 'status' ) );
		if ( '' !== $st ) {
			$allowed_st = array( 'approved', 'spam', 'hold', 'trash' );
			if ( ! in_array( $st, $allowed_st, true ) ) {
				return new WP_Error( 'invalid', __( 'Invalid comment status.', 'webino-dashboard' ), array( 'status' => 400 ) );
			}
			$ok = true;
			if ( 'approved' === $st ) {
				if ( 'trash' === wp_get_comment_status( $id ) ) {
					$ok = (bool) wp_untrash_comment( $id );
				}
				if ( $ok ) {
					$ok = (bool) wp_set_comment_status( $id, 'approve' );
				}
			} elseif ( 'spam' === $st ) {
				$ok = (bool) wp_spam_comment( $id );
			} elseif ( 'hold' === $st ) {
				if ( 'trash' === wp_get_comment_status( $id ) ) {
					$ok = (bool) wp_untrash_comment( $id );
				}
				if ( $ok ) {
					$ok = (bool) wp_set_comment_status( $id, 'hold' );
				}
			} elseif ( 'trash' === $st ) {
				$ok = (bool) wp_trash_comment( $id );
			}
			if ( ! $ok ) {
				return new WP_Error( 'fail', __( 'Could not update comment status.', 'webino-dashboard' ), array( 'status' => 500 ) );
			}
		}

		$update = array( 'comment_ID' => $id );
		$dirty  = false;
		if ( null !== $request->get_param( 'content' ) ) {
			$update['comment_content'] = wp_kses_post( (string) $request->get_param( 'content' ) );
			$dirty                     = true;
		}
		if ( null !== $request->get_param( 'author' ) ) {
			$update['comment_author'] = sanitize_text_field( (string) $request->get_param( 'author' ) );
			$dirty                    = true;
		}
		if ( null !== $request->get_param( 'author_email' ) ) {
			$update['comment_author_email'] = sanitize_email( (string) $request->get_param( 'author_email' ) );
			$dirty                          = true;
		}
		if ( $dirty ) {
			$updated = wp_update_comment( $update );
			if ( false === $updated ) {
				return new WP_Error( 'fail', __( 'Could not update comment.', 'webino-dashboard' ), array( 'status' => 500 ) );
			}
		}

		$row = self::serialize_comment( $id );
		if ( ! $row ) {
			return new WP_Error( 'not_found', __( 'Comment not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		return new WP_REST_Response( $row );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function comment_delete( $request ) {
		$id = (int) $request['id'];
		if ( ! get_comment( $id ) ) {
			return new WP_Error( 'not_found', __( 'Comment not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
		}
		if ( ! wp_delete_comment( $id, true ) ) {
			return new WP_Error( 'fail', __( 'Could not delete comment.', 'webino-dashboard' ), array( 'status' => 500 ) );
		}
		return new WP_REST_Response( array( 'deleted' => true ) );
	}

	/**
	 * Public storefront picker HTML (order-config attributes on PDP).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function order_config_picker( $request ) {
		if ( ! class_exists( 'Webino_Dashboard_Order_Configs', false ) ) {
			return new WP_REST_Response( array( 'html' => '' ), 200 );
		}
		return Webino_Dashboard_Order_Configs::rest_storefront_picker( $request );
	}
}
