<?php
/**
 * REST API for AI Content module.
 *
 * @package WebinoDashboard
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Routes under webino-dashboard/v1/ai-content/*.
 */
final class Webino_Dashboard_REST_AI_Content {

	const NS = 'webino-dashboard/v1';

	/**
	 * @return void
	 */
	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'register_routes' ) );
	}

	/**
	 * @return void
	 */
	public static function register_routes() {
		$edit = array( 'permission_callback' => array( __CLASS__, 'perm_edit' ) );
		$manage = array( 'permission_callback' => array( __CLASS__, 'perm_manage' ) );
		$products = array( 'permission_callback' => array( __CLASS__, 'perm_products' ) );
		$terms = array( 'permission_callback' => array( __CLASS__, 'perm_terms' ) );

		register_rest_route(
			self::NS,
			'/ai-content/overview',
			array_merge( $edit, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'overview' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/site-analysis',
			array(
				array_merge( $manage, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'site_analysis_history' ) ) ),
				array_merge( $manage, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'site_analysis' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/site-analysis/fix-image-alt',
			array_merge( $manage, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'site_analysis_fix_image_alt' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/settings',
			array(
				array_merge( $manage, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'settings_get' ) ) ),
				array_merge( $manage, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'settings_post' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/design-memory',
			array(
				array_merge( $manage, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'design_memory_get' ) ) ),
				array_merge( $manage, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'design_memory_post' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/design-memory/extract',
			array_merge( $manage, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'design_memory_extract' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/design-memory/reset',
			array_merge( $manage, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'design_memory_reset' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/site-profile',
			array_merge(
				array( 'permission_callback' => array( __CLASS__, 'perm_pages' ) ),
				array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'site_profile_get' ) )
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/pages',
			array_merge(
				array( 'permission_callback' => array( __CLASS__, 'perm_pages' ) ),
				array(
					'methods'  => 'GET',
					'callback' => array( __CLASS__, 'pages_list' ),
					'args'     => array(
						'page'     => array( 'type' => 'integer', 'default' => 1 ),
						'per_page' => array( 'type' => 'integer', 'default' => 50 ),
						'search'   => array( 'type' => 'string', 'default' => '' ),
					),
				)
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/gapgpt/models',
			array_merge(
				$manage,
				array(
					'methods'  => 'GET',
					'callback' => array( __CLASS__, 'gapgpt_models' ),
					'args'     => array(
						'refresh' => array(
							'type'    => 'boolean',
							'default' => false,
						),
					),
				)
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/cost-estimate',
			array(
				array_merge( $edit, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'cost_estimate' ) ) ),
				array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'cost_estimate' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/jobs',
			array(
				array_merge( $edit, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'jobs_list' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/jobs/run-due',
			array_merge(
				$edit,
				array(
					'methods'  => 'POST',
					'callback' => array( __CLASS__, 'jobs_run_due' ),
					'args'     => array(
						'limit' => array(
							'type'    => 'integer',
							'default' => 1,
						),
					),
				)
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/jobs/(?P<id>\d+)',
			array_merge( $edit, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'jobs_get' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/jobs/(?P<id>\d+)/run',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'jobs_run_one' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/jobs/cancel-pending',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'jobs_cancel_pending' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/queue',
			array(
				array_merge( $edit, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'queue_get' ) ) ),
				array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'queue_post' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/jobs/(?P<id>\d+)/retry',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'jobs_retry' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/jobs/(?P<id>\d+)/cancel',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'jobs_cancel' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/generate',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'generate' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/products/incomplete',
			array_merge( $products, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'products_incomplete' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/products/fill-batch',
			array_merge( $products, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'products_fill_batch' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/calendar',
			array(
				array_merge( $edit, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'calendar_list' ) ) ),
				array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'calendar_create' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/calendar/bulk',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'calendar_bulk' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/calendar/(?P<id>\d+)',
			array(
				array_merge( $edit, array( 'methods' => 'PATCH', 'callback' => array( __CLASS__, 'calendar_patch' ) ) ),
				array_merge( $edit, array( 'methods' => 'DELETE', 'callback' => array( __CLASS__, 'calendar_delete' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/calendar/run-due',
			array_merge( $manage, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'calendar_run_due' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/attribute-templates',
			array(
				array_merge( $terms, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'attr_list' ) ) ),
				array_merge( $terms, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'attr_confirm' ) ) ),
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/attribute-templates/draft-status',
			array_merge( $terms, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'attr_draft_status' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/attribute-templates/(?P<cat_id>\d+)/suggest',
			array_merge( $terms, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'attr_suggest' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/attribute-templates/(?P<cat_id>\d+)/draft',
			array_merge( $terms, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'attr_draft' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/attribute-templates/(?P<cat_id>\d+)',
			array_merge( $terms, array( 'methods' => 'DELETE', 'callback' => array( __CLASS__, 'attr_delete' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/suggest-categories',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'suggest_categories' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/suggest-categories/(?P<kind>blog|product)',
			array_merge( $edit, array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'suggest_categories_get' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/suggest-categories/(?P<kind>blog|product)/apply',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'suggest_categories_apply' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/blog-topics',
			array_merge(
				$edit,
				array(
					'methods'  => 'GET',
					'callback' => array( __CLASS__, 'blog_topics_list' ),
					'args'     => array(
						'status' => array(
							'type'    => 'string',
							'default' => 'all',
						),
					),
				)
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/blog-topics/suggest',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'blog_topics_suggest' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/blog-topics/approve',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'blog_topics_approve_many' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/blog-topics/(?P<id>[a-zA-Z0-9_-]+)/approve',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'blog_topics_approve' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/blog-topics/(?P<id>[a-zA-Z0-9_-]+)/skip',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'blog_topics_skip' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/blog-image/(?P<post_id>\d+)',
			array_merge( $edit, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'blog_image_generate' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/terms/fill-batch',
			array_merge( $terms, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'terms_fill_batch' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/proposals/(?P<kind>title|catalog)',
			array_merge(
				$products,
				array(
					'methods'  => 'GET',
					'callback' => array( __CLASS__, 'proposals_list' ),
					'args'     => array(
						'status' => array(
							'type'    => 'string',
							'default' => 'pending',
						),
						'limit'  => array(
							'type'    => 'integer',
							'default' => 100,
						),
					),
				)
			)
		);

		register_rest_route(
			self::NS,
			'/ai-content/proposals/(?P<kind>title|catalog)/enqueue',
			array_merge( $products, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'proposals_enqueue' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/proposals/catalog/apply-all',
			array_merge( $products, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'proposals_catalog_apply_all' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/proposals/(?P<id>\d+)/apply',
			array_merge( $products, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'proposals_apply' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/proposals/(?P<id>\d+)/skip',
			array_merge( $products, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'proposals_skip' ) ) )
		);

		register_rest_route(
			self::NS,
			'/ai-content/proposals/(?P<kind>title|catalog)/product/(?P<product_id>\d+)/requeue',
			array_merge( $products, array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'proposals_requeue_one' ) ) )
		);
	}

	/** @return bool */
	public static function perm_edit() {
		return Webino_Dashboard_Rest_Base::can( 'edit_posts' ) || Webino_Dashboard_Rest_Base::can( 'edit_pages' );
	}

	/** @return bool */
	public static function perm_manage() {
		return Webino_Dashboard_Rest_Base::can( 'manage_options' );
	}

	/** @return bool */
	public static function perm_products() {
		return Webino_Dashboard_Rest_Base::can( 'edit_products' );
	}

	/** @return bool */
	public static function perm_terms() {
		return Webino_Dashboard_Rest_Base::can( 'manage_product_terms' );
	}

	/** @return bool */
	public static function perm_pages() {
		return Webino_Dashboard_Rest_Base::can( 'edit_pages' );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function design_memory_get() {
		return new WP_REST_Response( Webino_Dashboard_AI_Design_Memory::get() );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function design_memory_post( $request ) {
		$body  = $request->get_json_params();
		$force = is_array( $body ) && ! empty( $body['force'] );
		$saved = Webino_Dashboard_AI_Design_Memory::save( is_array( $body ) ? $body : array(), $force );
		if ( is_wp_error( $saved ) ) {
			return $saved;
		}
		return new WP_REST_Response( $saved );
	}

	/**
	 * @return WP_REST_Response|WP_Error
	 */
	public static function design_memory_extract() {
		$saved = Webino_Dashboard_AI_Design_Memory::extract_from_elementor_kit();
		if ( is_wp_error( $saved ) ) {
			return $saved;
		}
		return new WP_REST_Response( $saved );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function design_memory_reset() {
		return new WP_REST_Response( Webino_Dashboard_AI_Design_Memory::reset() );
	}

	/**
	 * Lightweight site description for page editors.
	 *
	 * @return WP_REST_Response
	 */
	public static function site_profile_get() {
		$s = Webino_Dashboard_AI_Content_Settings::get();
		return new WP_REST_Response(
			array(
				'site_name'        => Webino_Dashboard_AI_Content_Settings::resolved_site_name( $s ),
				'site_topic'       => (string) ( $s['site_topic'] ?? '' ),
				'site_description' => (string) ( $s['site_description'] ?? '' ),
				'do_page'          => ! empty( $s['do_page'] ),
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function pages_list( $request ) {
		$page     = max( 1, (int) $request->get_param( 'page' ) );
		$per_page = min( 100, max( 1, (int) $request->get_param( 'per_page' ) ) );
		$search   = sanitize_text_field( (string) $request->get_param( 'search' ) );

		$q = new WP_Query(
			array(
				'post_type'      => 'page',
				'post_status'    => array( 'publish', 'draft', 'pending', 'private', 'future' ),
				'posts_per_page' => $per_page,
				'paged'          => $page,
				's'              => $search,
				'orderby'        => 'modified',
				'order'          => 'DESC',
			)
		);

		$items = array();
		foreach ( $q->posts as $p ) {
			$items[] = array(
				'id'           => (int) $p->ID,
				'title'        => get_the_title( $p ),
				'status'       => $p->post_status,
				'modified'     => $p->post_modified,
				'url'          => get_permalink( $p ),
				'page_prompt'  => (string) get_post_meta( $p->ID, '_webino_ai_page_prompt', true ),
				'has_elementor'=> 'builder' === (string) get_post_meta( $p->ID, '_elementor_edit_mode', true ),
				'elementor_url'=> defined( 'ELEMENTOR_VERSION' )
					? admin_url( 'post.php?post=' . (int) $p->ID . '&action=elementor' )
					: '',
			);
		}

		return new WP_REST_Response(
			array(
				'items'       => $items,
				'page'        => $page,
				'found'       => (int) $q->found_posts,
				'elementor'   => defined( 'ELEMENTOR_VERSION' ),
			)
		);
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function overview() {
		return new WP_REST_Response( Webino_Dashboard_AI_Content::overview() );
	}

	public static function site_analysis_history() {
		if ( ! self::perm_manage() ) {
			return new WP_Error( 'forbidden', __( 'You cannot analyze this site.', 'webino-dashboard' ), array( 'status' => 403 ) );
		}
		$history = get_option( 'webino_ai_site_analysis_history', array() );
		return new WP_REST_Response( array( 'items' => is_array( $history ) ? $history : array() ) );
	}

	public static function site_analysis_fix_image_alt( $request ) {
		if ( ! self::perm_manage() || ! current_user_can( 'upload_files' ) ) {
			return new WP_Error( 'forbidden', __( 'You cannot edit media.', 'webino-dashboard' ), array( 'status' => 403 ) );
		}
		$body = $request->get_json_params();
		$product_id = is_array( $body ) ? (int) ( $body['product_id'] ?? 0 ) : 0;
		$image_id = is_array( $body ) ? (int) ( $body['image_id'] ?? 0 ) : 0;
		if ( $product_id < 1 || $image_id < 1 || ! current_user_can( 'edit_post', $product_id ) || ! current_user_can( 'edit_post', $image_id ) ) {
			return new WP_Error( 'forbidden', __( 'You cannot edit this product or image.', 'webino-dashboard' ), array( 'status' => 403 ) );
		}
		if ( 'product' !== get_post_type( $product_id ) || 'publish' !== get_post_status( $product_id ) || 'attachment' !== get_post_type( $image_id ) || (int) get_post_thumbnail_id( $product_id ) !== $image_id ) {
			return new WP_Error( 'stale_action', __( 'The product image has changed. Analyze again.', 'webino-dashboard' ), array( 'status' => 409 ) );
		}
		if ( '' !== trim( (string) get_post_meta( $image_id, '_wp_attachment_image_alt', true ) ) ) {
			return new WP_Error( 'stale_action', __( 'The image already has alternative text.', 'webino-dashboard' ), array( 'status' => 409 ) );
		}
		$alt = sanitize_text_field( get_the_title( $product_id ) );
		if ( '' === $alt ) {
			return new WP_Error( 'empty_title', __( 'The product has no title.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( false === update_post_meta( $image_id, '_wp_attachment_image_alt', $alt ) ) {
			return new WP_Error( 'save_failed', __( 'Could not save image alternative text.', 'webino-dashboard' ), array( 'status' => 500 ) );
		}
		return new WP_REST_Response( array( 'ok' => true, 'product_id' => $product_id, 'image_id' => $image_id, 'alt' => $alt ) );
	}

	public static function site_analysis() {
		if ( ! self::perm_manage() ) {
			return new WP_Error( 'forbidden', __( 'You cannot analyze this site.', 'webino-dashboard' ), array( 'status' => 403 ) );
		}
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$data = array( 'published' => array(), 'seo_sample' => array(), 'order_counts_all_time' => array() );
		$actions = array();
		foreach ( array( 'page', 'post', 'product' ) as $type ) {
			if ( ! post_type_exists( $type ) ) {
				continue;
			}
			$count = wp_count_posts( $type );
			$data['published'][ $type ] = (int) ( $count->publish ?? 0 );
			$ids = get_posts( array( 'post_type' => $type, 'post_status' => 'publish', 'posts_per_page' => 50, 'orderby' => 'modified', 'order' => 'DESC', 'fields' => 'ids', 'no_found_rows' => true ) );
			$sample = array( 'sample_size' => count( $ids ), 'missing_seo_title' => 0, 'missing_meta_description' => 0, 'missing_focus_keyword' => 0, 'missing_featured_image' => 0, 'featured_image_missing_alt' => 0 );
			foreach ( $ids as $id ) {
				if ( ! get_post_meta( $id, 'rank_math_title', true ) && ! get_post_meta( $id, '_yoast_wpseo_title', true ) ) {
					++$sample['missing_seo_title'];
				}
				if ( ! get_post_meta( $id, 'rank_math_description', true ) && ! get_post_meta( $id, '_yoast_wpseo_metadesc', true ) ) {
					++$sample['missing_meta_description'];
				}
				if ( ! get_post_meta( $id, 'rank_math_focus_keyword', true ) && ! get_post_meta( $id, '_yoast_wpseo_focuskw', true ) ) {
					++$sample['missing_focus_keyword'];
				}
				if ( function_exists( 'get_post_thumbnail_id' ) ) {
					$image_id = (int) get_post_thumbnail_id( $id );
					if ( ! $image_id ) {
						++$sample['missing_featured_image'];
					} elseif ( ! trim( (string) get_post_meta( $image_id, '_wp_attachment_image_alt', true ) ) ) {
						++$sample['featured_image_missing_alt'];
						if ( 'product' === $type && current_user_can( 'upload_files' ) && current_user_can( 'edit_post', $id ) && current_user_can( 'edit_post', $image_id ) ) {
							$actions[] = array( 'type' => 'missing_product_image_alt', 'product_id' => (int) $id, 'image_id' => $image_id, 'product_title' => get_the_title( $id ) );
						}
					}
				}
			}
			$data['seo_sample'][ $type ] = $sample;
		}
		if ( function_exists( 'wc_orders_count' ) && current_user_can( 'manage_woocommerce' ) ) {
			foreach ( array( 'completed', 'processing', 'pending', 'cancelled', 'refunded' ) as $status ) {
				$data['order_counts_all_time'][ $status ] = (int) wc_orders_count( $status );
			}
		}
		if ( current_user_can( 'manage_woocommerce' ) && class_exists( 'Webino_Dashboard_Analytics_Kpis', false ) && class_exists( 'Webino_Dashboard_Order_Reports', false ) && function_exists( 'wc_get_orders' ) ) {
			$from = wp_date( 'Y-m-d', strtotime( '-29 days' ) );
			$to = wp_date( 'Y-m-d' );
			$commerce = Webino_Dashboard_Analytics_Kpis::commerce( $from, $to );
			$data['commerce_last_30_days'] = array_intersect_key( $commerce, array_flip( array( 'from', 'to', 'source', 'order_count', 'revenue', 'avg_order_value', 'currency', 'visitors', 'conversion_rate_pct', 'new_customers', 'returning_customers', 'sales_site', 'sales_instagram', 'sales_other', 'compare' ) ) );
		}
		if ( current_user_can( 'manage_woocommerce' ) && function_exists( 'wc_get_products' ) ) {
			$stock = array();
			foreach ( array( 'instock', 'outofstock', 'onbackorder' ) as $status ) {
				$products = wc_get_products( array( 'status' => 'publish', 'stock_status' => $status, 'limit' => 1, 'paginate' => true, 'return' => 'ids' ) );
				if ( is_object( $products ) && isset( $products->total ) ) {
					$stock[ $status ] = (int) $products->total;
				}
			}
			$data['published_product_stock'] = $stock;
		}
		if ( function_exists( 'wp_safe_remote_get' ) && function_exists( 'home_url' ) ) {
			$started = microtime( true );
			$probe = wp_safe_remote_get( home_url( '/' ), array( 'timeout' => 8, 'redirection' => 2, 'limit_response_size' => 1024, 'headers' => array( 'Cache-Control' => 'no-cache' ) ) );
			if ( is_wp_error( $probe ) ) {
				$data['homepage_probe'] = array( 'available' => false );
			} else {
				$data['homepage_probe'] = array( 'available' => true, 'http_status' => (int) wp_remote_retrieve_response_code( $probe ), 'server_request_ms' => (int) round( ( microtime( true ) - $started ) * 1000 ) );
			}
		}
		$history = get_option( 'webino_ai_site_analysis_history', array() );
		$history = is_array( $history ) ? $history : array();
		$previous = isset( $history[0] ) && is_array( $history[0] ) ? $history[0] : null;
		$comparison = $previous ? array( 'date' => $previous['date'] ?? '', 'measurements' => $previous['measurements'] ?? array() ) : null;
		$schema = array( 'findings' => array( array( 'issue' => 'string', 'evidence' => 'string', 'confidence' => 'low|medium|high', 'priority' => 'low|medium|high', 'recommendation' => 'string' ) ), 'limitations' => array( 'string' ) );
		$result = Webino_Dashboard_AI_Providers::complete(
			Webino_Dashboard_AI_Prompts::system_rules(),
			'Analyze only these aggregate site measurements and compare the previous snapshot when available. Give practical prioritized recommendations with evidence and confidence, including business, content, SEO, stock and technical opportunities where supported. SEO counts are a sample of recently modified content and samples can differ; absent metadata can use plugin defaults and is not proof of an error. Order status counts are all-time; commerce_last_30_days, when present, uses the analytics module and its stated currency and date range. Customer and sales channel counts depend on the analytics data. Conversion is an estimate based on measured visitors. Homepage probe is one server-side request, may use a cache, and is not a browser speed test or Core Web Vitals. Do not invent missing metrics, browsing results or facts. Explicitly state unavailable evidence and limitations. Do not request or perform changes. Respond in the site language. Measurements: ' . wp_json_encode( $data, JSON_UNESCAPED_UNICODE ) . "\nPrevious snapshot: " . wp_json_encode( $comparison, JSON_UNESCAPED_UNICODE ),
			$schema
		);
		if ( empty( $result['ok'] ) || ! isset( $result['data'] ) || ! is_array( $result['data'] ) ) {
			return new WP_Error( 'ai_provider', (string) ( $result['error'] ?? __( 'Analysis failed.', 'webino-dashboard' ) ), array( 'status' => 500 ) );
		}
		$report = array( 'date' => current_time( 'mysql', true ), 'measurements' => $data, 'analysis' => $result['data'], 'actions' => $actions );
		array_unshift( $history, $report );
		update_option( 'webino_ai_site_analysis_history', array_slice( $history, 0, 10 ), false );
		return new WP_REST_Response( $report );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function settings_get() {
		return new WP_REST_Response( Webino_Dashboard_AI_Content_Settings::get_public() );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function settings_post( $request ) {
		$body = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = $request->get_params();
		}
		return new WP_REST_Response( Webino_Dashboard_AI_Content_Settings::save( is_array( $body ) ? $body : array() ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function gapgpt_models( $request ) {
		$refresh = rest_sanitize_boolean( $request->get_param( 'refresh' ) );
		$models  = Webino_Dashboard_AI_Providers::list_gapgpt_models( (bool) $refresh );
		if ( is_wp_error( $models ) ) {
			return $models;
		}
		return new WP_REST_Response( array( 'models' => $models ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function cost_estimate( $request ) {
		$draft = $request->get_json_params();
		if ( ! is_array( $draft ) ) {
			$draft = array();
		}
		foreach ( array( 'gapgpt_model', 'default_provider', 'usd_to_toman' ) as $key ) {
			$q = $request->get_param( $key );
			if ( null !== $q && '' !== $q && ! array_key_exists( $key, $draft ) ) {
				$draft[ $key ] = $q;
			}
		}
		return new WP_REST_Response( Webino_Dashboard_AI_Pricing::estimate( $draft ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function jobs_list( $request ) {
		return new WP_REST_Response(
			Webino_Dashboard_AI_Queue::list_jobs(
				array(
					'status' => (string) $request->get_param( 'status' ),
					'limit'  => (int) $request->get_param( 'limit' ),
					'offset' => (int) $request->get_param( 'offset' ),
				)
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function jobs_retry( $request ) {
		global $wpdb;
		$id  = (int) $request['id'];
		$job = Webino_Dashboard_AI_Queue::get_job( $id );
		if ( is_wp_error( $job ) ) {
			return $job;
		}
		$status = (string) ( $job['status'] ?? '' );
		if ( ! in_array( $status, array( 'failed', 'cancelled' ), true ) ) {
			return new WP_Error( 'ai_job', __( 'Only failed or cancelled jobs can be retried.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$table = Webino_Dashboard_AI_Content_Db::table( 'jobs' );
		$wpdb->update(
			$table,
			array(
				'status'        => 'pending',
				'error_message' => '',
				'updated_at'    => current_time( 'mysql', true ),
			),
			array( 'id' => $id ),
			array( '%s', '%s', '%s' ),
			array( '%d' )
		);
		if ( Webino_Dashboard_AI_Queue::is_paused() ) {
			return new WP_REST_Response( array( 'ok' => true, 'id' => $id, 'queued' => true, 'paused' => true ) );
		}
		$claimed = Webino_Dashboard_AI_Queue::claim_job( $id );
		if ( ! is_wp_error( $claimed ) ) {
			Webino_Dashboard_AI_Queue::defer_execute( $id );
			return new WP_REST_Response( array( 'ok' => true, 'id' => $id, 'job' => $claimed ) );
		}
		Webino_Dashboard_AI_Queue::schedule( $id );
		return new WP_REST_Response( array( 'ok' => true, 'id' => $id ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function jobs_get( $request ) {
		$job = Webino_Dashboard_AI_Queue::get_job( (int) $request['id'] );
		if ( is_wp_error( $job ) ) {
			return $job;
		}
		return new WP_REST_Response( $job );
	}

	/**
	 * Process pending jobs in this request (WP-Cron fallback).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function jobs_run_due( $request ) {
		if ( Webino_Dashboard_AI_Queue::is_paused() ) {
			return new WP_REST_Response(
				array(
					'processed' => array(),
					'count'     => 0,
					'paused'    => true,
				)
			);
		}
		$limit = (int) $request->get_param( 'limit' );
		if ( $limit < 1 ) {
			$body = $request->get_json_params();
			if ( is_array( $body ) && isset( $body['limit'] ) ) {
				$limit = (int) $body['limit'];
			}
		}
		return new WP_REST_Response( Webino_Dashboard_AI_Queue::run_due( $limit > 0 ? $limit : 1 ) );
	}

	/**
	 * Claim a job and finish work after JSON is sent.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function jobs_run_one( $request ) {
		$id  = (int) $request['id'];
		$job = Webino_Dashboard_AI_Queue::get_job( $id );
		if ( is_wp_error( $job ) ) {
			return $job;
		}
		if ( 'pending' !== ( $job['status'] ?? '' ) ) {
			return new WP_REST_Response( array( 'ok' => true, 'job' => $job, 'accepted' => false ) );
		}
		$claimed = Webino_Dashboard_AI_Queue::claim_job( $id );
		if ( is_wp_error( $claimed ) ) {
			$current = Webino_Dashboard_AI_Queue::get_job( $id );
			if ( ! is_wp_error( $current ) ) {
				return new WP_REST_Response( array( 'ok' => true, 'job' => $current, 'accepted' => false ) );
			}
			return $claimed;
		}
		Webino_Dashboard_AI_Queue::defer_execute( $id );
		return new WP_REST_Response( array( 'ok' => true, 'job' => $claimed, 'accepted' => true ), 202 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function jobs_cancel( $request ) {
		$job = Webino_Dashboard_AI_Queue::cancel_job( (int) $request['id'] );
		if ( is_wp_error( $job ) ) {
			return $job;
		}
		return new WP_REST_Response( array( 'ok' => true, 'job' => $job ) );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function jobs_cancel_pending() {
		return new WP_REST_Response( array_merge( array( 'ok' => true ), Webino_Dashboard_AI_Queue::cancel_pending() ) );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function queue_get() {
		return new WP_REST_Response( array( 'paused' => Webino_Dashboard_AI_Queue::is_paused() ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function queue_post( $request ) {
		$body = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = $request->get_params();
		}
		$paused = ! empty( $body['paused'] );
		Webino_Dashboard_AI_Queue::set_paused( $paused );
		return new WP_REST_Response( array( 'ok' => true, 'paused' => Webino_Dashboard_AI_Queue::is_paused() ) );
	}

	/**
	 * Immediate or queued generate for a single entity.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function generate( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}

		$body = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = array();
		}
		$type   = sanitize_key( (string) ( $body['type'] ?? '' ) );
		$id     = (int) ( $body['id'] ?? 0 );
		$sync   = ! empty( $body['sync'] );
		$payload = isset( $body['payload'] ) && is_array( $body['payload'] ) ? $body['payload'] : array();

		$map = array(
			'product'       => array( 'product_fill', 'product' ),
			'post'          => array( 'blog_write', 'post' ),
			'product_cat'   => array( 'term_fill', 'product_cat' ),
			'product_brand' => array( 'term_fill', 'product_brand' ),
			'category'      => array( 'term_fill', 'category' ),
			'blog'          => array( 'blog_write', 'calendar' ),
			'page'          => array( 'page_design', 'page' ),
		);

		if ( ! isset( $map[ $type ] ) ) {
			return new WP_Error( 'invalid_type', __( 'Invalid generate type.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( 'product' === $type ) {
			if ( ! self::perm_products() || $id <= 0 || ! current_user_can( 'edit_post', $id ) ) {
				return new WP_Error( 'forbidden', __( 'You cannot edit this product.', 'webino-dashboard' ), array( 'status' => 403 ) );
			}
			if ( array_key_exists( 'fields', $payload ) ) {
				$allowed = array( 'name', 'english_name', 'slug', 'short_description', 'description', 'tags', 'categories', 'brands', 'attributes', 'seo', 'faqs', 'ai_review_summary', 'custom_labels', 'image_seo' );
				$fields = is_array( $payload['fields'] ) && ! array_filter( $payload['fields'], static function ( $field ) { return ! is_string( $field ); } ) ? array_values( array_unique( array_map( 'sanitize_key', $payload['fields'] ) ) ) : array();
				if ( ! $fields || array_diff( $fields, $allowed ) ) {
					return new WP_Error( 'invalid_fields', __( 'Select valid product fields.', 'webino-dashboard' ), array( 'status' => 400 ) );
				}
				if ( in_array( 'image_seo', $fields, true ) && ! current_user_can( 'upload_files' ) ) {
					return new WP_Error( 'forbidden', __( 'You cannot edit media.', 'webino-dashboard' ), array( 'status' => 403 ) );
				}
				if ( in_array( 'image_seo', $fields, true ) ) {
					$payload['image_editor_id'] = get_current_user_id();
					$product = function_exists( 'wc_get_product' ) ? wc_get_product( $id ) : null;
					if ( ! $product ) {
						return new WP_Error( 'not_found', __( 'Product not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
					}
					$payload['image_authorized_ids'] = array_values( array_filter( Webino_Dashboard_AI_Writer::product_image_ids( $product ), static function ( $attachment_id ) {
						return 'attachment' === get_post_type( $attachment_id ) && current_user_can( 'edit_post', $attachment_id );
					} ) );
				}
				$payload['fields'] = $fields;
			}
		}

		$entity = Webino_Dashboard_AI_Content_Settings::entity_for_type( $type );
		$ok_ent = Webino_Dashboard_AI_Content_Settings::assert_entity( $entity );
		if ( is_wp_error( $ok_ent ) ) {
			return $ok_ent;
		}

		if ( 'post' === $type ) {
			if ( $id <= 0 || ! current_user_can( 'edit_post', $id ) || 'post' !== get_post_type( $id ) ) {
				return new WP_Error( 'forbidden', __( 'You cannot edit this post.', 'webino-dashboard' ), array( 'status' => 403 ) );
			}
			if ( array_key_exists( 'fields', $payload ) ) {
				$fields = $payload['fields'];
				if ( ! is_array( $fields ) || ! $fields || array_filter( $fields, static function ( $field ) { return ! is_string( $field ); } ) || array_diff( $fields, array( 'title', 'slug', 'excerpt', 'content', 'tags', 'category_names', 'seo' ) ) ) {
					return new WP_Error( 'invalid_fields', __( 'Select valid content fields.', 'webino-dashboard' ), array( 'status' => 400 ) );
				}
				$payload['fields'] = array_values( array_unique( $fields ) );
				$payload['editor_id'] = get_current_user_id();
			}
			$payload['post_id'] = $id;
		}
		if ( in_array( $type, array( 'product_cat', 'product_brand', 'category' ), true ) && ( $id <= 0 || ! current_user_can( 'edit_term', $id ) || ! get_term( $id, $type ) || is_wp_error( get_term( $id, $type ) ) ) ) {
			return new WP_Error( 'forbidden', __( 'You cannot edit this term.', 'webino-dashboard' ), array( 'status' => 403 ) );
		}
		if ( in_array( $type, array( 'product_cat', 'product_brand', 'category' ), true ) && array_key_exists( 'fields', $payload ) ) {
			$fields = $payload['fields'];
			if ( ! is_array( $fields ) || ! $fields || array_filter( $fields, static function ( $field ) { return ! is_string( $field ); } ) || array_diff( $fields, array( 'description', 'seo' ) ) ) {
				return new WP_Error( 'invalid_fields', __( 'Select valid content fields.', 'webino-dashboard' ), array( 'status' => 400 ) );
			}
			$payload['fields'] = array_values( array_unique( $fields ) );
		}
		if ( 'blog' === $type ) {
			$payload = array_merge( $payload, array(
				'topic'         => (string) ( $body['topic'] ?? '' ),
				'focus_keyword' => (string) ( $body['focus_keyword'] ?? '' ),
			) );
		}
		if ( 'page' === $type ) {
			if ( $id <= 0 ) {
				return new WP_Error( 'invalid_id', __( 'Page id required.', 'webino-dashboard' ), array( 'status' => 400 ) );
			}
			if ( ! self::perm_pages() || ! current_user_can( 'edit_post', $id ) || 'page' !== get_post_type( $id ) ) {
				return new WP_Error( 'forbidden', __( 'You cannot edit this page.', 'webino-dashboard' ), array( 'status' => 403 ) );
			}
			if ( ! empty( $payload['seo_only'] ) ) {
				$allowed = array( 'title', 'description', 'focus_keyword' );
				$fields = $payload['fields'] ?? array();
				if ( ! is_array( $fields ) || ! $fields || array_filter( $fields, static function ( $field ) { return ! is_string( $field ); } ) || array_diff( $fields, $allowed ) ) {
					return new WP_Error( 'invalid_fields', __( 'Select valid SEO fields.', 'webino-dashboard' ), array( 'status' => 400 ) );
				}
				$payload['fields'] = array_values( array_unique( $fields ) );
				$payload['seo_editor_id'] = get_current_user_id();
			}
			if ( ! empty( $body['page_prompt'] ) ) {
				$payload['page_prompt'] = sanitize_textarea_field( (string) $body['page_prompt'] );
			}
			if ( ! empty( $body['prompt'] ) && empty( $payload['page_prompt'] ) ) {
				$payload['page_prompt'] = sanitize_textarea_field( (string) $body['prompt'] );
			}
			if ( ! empty( $body['focus_keyword'] ) ) {
				$payload['focus_keyword'] = sanitize_text_field( (string) $body['focus_keyword'] );
			}
		}

		$job_type    = $map[ $type ][0];
		$target_type = $map[ $type ][1];
		$job_id      = Webino_Dashboard_AI_Queue::enqueue( $job_type, $target_type, $id, $payload );
		if ( is_wp_error( $job_id ) ) {
			return $job_id;
		}

		$run_now = $sync || ! empty( $body['run_now'] );
		if ( $run_now ) {
			Webino_Dashboard_AI_Queue::process_job( $job_id, true );
			$job = Webino_Dashboard_AI_Queue::get_job( $job_id );
			if ( is_wp_error( $job ) ) {
				return $job;
			}
			if ( 'failed' === ( $job['status'] ?? '' ) ) {
				return new WP_Error(
					'ai_job_failed',
					(string) ( $job['error_message'] ?? __( 'Generation failed.', 'webino-dashboard' ) ),
					array( 'status' => 500, 'job_id' => $job_id )
				);
			}
			return new WP_REST_Response( array( 'ok' => true, 'job_id' => $job_id, 'job' => $job, 'queued' => false ) );
		}

		return new WP_REST_Response( array( 'ok' => true, 'job_id' => $job_id, 'queued' => true ), 202 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function products_incomplete( $request ) {
		$limit = (int) $request->get_param( 'limit' );
		$filters = array(
			'category' => (int) $request->get_param( 'category' ),
			'brand' => (int) $request->get_param( 'brand' ),
			'stock' => sanitize_key( (string) $request->get_param( 'stock' ) ),
			'search' => sanitize_text_field( (string) $request->get_param( 'search' ) ),
			'cursor' => max( 0, (int) $request->get_param( 'cursor' ) ),
		);
		$result = Webino_Dashboard_AI_Content::incomplete_products( $limit > 0 ? $limit : 50, $filters );
		return is_wp_error( $result ) ? $result : new WP_REST_Response( $result );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function products_fill_batch( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$ent = Webino_Dashboard_AI_Content_Settings::assert_entity( 'product' );
		if ( is_wp_error( $ent ) ) {
			return $ent;
		}
		$body = $request->get_json_params();
		$body = is_array( $body ) ? $body : array();
		$fields = null;
		if ( array_key_exists( 'fields', $body ) ) {
			$allowed = array( 'name', 'english_name', 'slug', 'short_description', 'description', 'tags', 'categories', 'brands', 'attributes', 'seo', 'faqs', 'ai_review_summary', 'custom_labels', 'image_seo' );
			if ( ! is_array( $body['fields'] ) || ! $body['fields'] || array_filter( $body['fields'], static function ( $field ) { return ! is_string( $field ); } ) ) {
				return new WP_Error( 'invalid_fields', __( 'Select valid product fields.', 'webino-dashboard' ), array( 'status' => 400 ) );
			}
			$fields = array_values( array_unique( array_map( 'sanitize_key', $body['fields'] ) ) );
			if ( array_diff( $fields, $allowed ) ) {
				return new WP_Error( 'invalid_fields', __( 'Select valid product fields.', 'webino-dashboard' ), array( 'status' => 400 ) );
			}
			if ( in_array( 'image_seo', $fields, true ) && ! current_user_can( 'upload_files' ) ) {
				return new WP_Error( 'forbidden', __( 'You cannot edit media.', 'webino-dashboard' ), array( 'status' => 403 ) );
			}
		}
		$ids  = isset( $body['ids'] ) && is_array( $body['ids'] ) ? array_map( 'intval', $body['ids'] ) : array();
		if ( array_key_exists( 'ids', $body ) && ! $ids ) {
			return new WP_Error( 'invalid_products', __( 'Select products to process.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( ! $ids ) {
			$incomplete = Webino_Dashboard_AI_Content::incomplete_products( (int) ( $body['limit'] ?? 10 ) );
			if ( is_wp_error( $incomplete ) ) { return $incomplete; }
			$ids        = array_map(
				static function ( $row ) {
					return (int) $row['id'];
				},
				$incomplete['items']
			);
		}
		$jobs = array();
		foreach ( array_unique( $ids ) as $pid ) {
			if ( $pid <= 0 || ! current_user_can( 'edit_post', $pid ) ) {
				return new WP_Error( 'forbidden', __( 'You cannot edit this product.', 'webino-dashboard' ), array( 'status' => 403 ) );
			}
			$product = function_exists( 'wc_get_product' ) ? wc_get_product( $pid ) : null;
			if ( ! $product ) {
				return new WP_Error( 'not_found', __( 'Product not found.', 'webino-dashboard' ), array( 'status' => 404 ) );
			}
			$payload = null === $fields ? array() : array( 'fields' => $fields );
			if ( null !== $fields && in_array( 'image_seo', $fields, true ) ) {
				$payload['image_editor_id'] = get_current_user_id();
				$payload['image_authorized_ids'] = array_values( array_filter( Webino_Dashboard_AI_Writer::product_image_ids( $product ), static function ( $attachment_id ) {
					return 'attachment' === get_post_type( $attachment_id ) && current_user_can( 'edit_post', $attachment_id );
				} ) );
			}
			$jobs[ $pid ] = $payload;
		}
		$job_ids = array();
		foreach ( $jobs as $pid => $payload ) {
			$jid = Webino_Dashboard_AI_Queue::enqueue( 'product_fill', 'product', $pid, $payload );
			if ( is_wp_error( $jid ) ) {
				return $jid;
			}
			$job_ids[] = $jid;
		}
		return new WP_REST_Response( array( 'ok' => true, 'job_ids' => $job_ids, 'count' => count( $job_ids ) ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function calendar_list( $request ) {
		return new WP_REST_Response(
			Webino_Dashboard_AI_Calendar::list_slots(
				array(
					'from' => (string) $request->get_param( 'from' ),
					'to'   => (string) $request->get_param( 'to' ),
				)
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function calendar_create( $request ) {
		$body = $request->get_json_params();
		$slot = Webino_Dashboard_AI_Calendar::create_slot( is_array( $body ) ? $body : array() );
		if ( is_wp_error( $slot ) ) {
			return $slot;
		}
		return new WP_REST_Response( $slot, 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function calendar_bulk( $request ) {
		$body = $request->get_json_params();
		return new WP_REST_Response( Webino_Dashboard_AI_Calendar::bulk_from_topics( is_array( $body ) ? $body : array() ), 201 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function calendar_patch( $request ) {
		$body = $request->get_json_params();
		$slot = Webino_Dashboard_AI_Calendar::update_slot( (int) $request['id'], is_array( $body ) ? $body : array() );
		if ( is_wp_error( $slot ) ) {
			return $slot;
		}
		return new WP_REST_Response( $slot );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function calendar_delete( $request ) {
		Webino_Dashboard_AI_Calendar::delete_slot( (int) $request['id'] );
		return new WP_REST_Response( array( 'ok' => true ) );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function calendar_run_due() {
		Webino_Dashboard_AI_Calendar::run_daily();
		return new WP_REST_Response( array( 'ok' => true ) );
	}

	/**
	 * @return WP_REST_Response
	 */
	public static function attr_list() {
		return new WP_REST_Response( Webino_Dashboard_AI_Attributes::list_templates() );
	}

	public static function attr_draft_status( $request ) {
		$body = $request->get_json_params();
		$ids = is_array( $body ) && isset( $body['category_ids'] ) && is_array( $body['category_ids'] ) ? $body['category_ids'] : array();
		if ( count( $ids ) > 100 ) {
			return new WP_Error( 'too_many_categories', __( 'Invalid request body.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$ready = array();
		foreach ( array_unique( array_map( 'intval', $ids ) ) as $id ) {
			if ( $id < 1 ) {
				continue;
			}
			$draft = get_transient( 'webino_ai_attr_draft_' . $id );
			if ( is_array( $draft ) && ! empty( $draft['attributes'] ) && is_array( $draft['attributes'] ) ) {
				$ready[] = $id;
			}
		}
		return new WP_REST_Response( array( 'ready_ids' => $ready ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function attr_suggest( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$cat_id = (int) $request['cat_id'];
		$job_id = Webino_Dashboard_AI_Queue::enqueue( 'attr_template', 'product_cat', $cat_id, array() );
		if ( is_wp_error( $job_id ) ) {
			return $job_id;
		}
		return new WP_REST_Response( array( 'ok' => true, 'job_id' => $job_id ), 202 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function attr_draft( $request ) {
		$cat_id     = (int) $request['cat_id'];
		$draft      = get_transient( 'webino_ai_attr_draft_' . $cat_id );
		$discovered = Webino_Dashboard_AI_Attributes::discover_in_categories( array( $cat_id ) );
		return new WP_REST_Response(
			array(
				'product_cat_id' => $cat_id,
				'draft'          => is_array( $draft ) ? $draft : null,
				'template'       => Webino_Dashboard_AI_Attributes::get_template( $cat_id ),
				'discovered'     => $discovered['labels'],
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function attr_confirm( $request ) {
		$body   = $request->get_json_params();
		$cat_id = (int) ( $body['product_cat_id'] ?? 0 );
		if ( isset( $body['attribute_ids'] ) && is_array( $body['attribute_ids'] ) ) {
			$saved = Webino_Dashboard_AI_Attributes::save_mapping( $cat_id, $body['attribute_ids'] );
			if ( is_wp_error( $saved ) ) {
				return $saved;
			}
			return new WP_REST_Response( $saved );
		}
		$draft = isset( $body['draft'] ) && is_array( $body['draft'] ) ? $body['draft'] : get_transient( 'webino_ai_attr_draft_' . $cat_id );
		if ( ! is_array( $draft ) ) {
			return new WP_Error( 'no_draft', __( 'No attribute draft to confirm.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$saved = Webino_Dashboard_AI_Attributes::confirm_template( $cat_id, $draft );
		if ( is_wp_error( $saved ) ) {
			return $saved;
		}
		return new WP_REST_Response( $saved );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function attr_delete( $request ) {
		Webino_Dashboard_AI_Attributes::delete_template( (int) $request['cat_id'] );
		return new WP_REST_Response( array( 'ok' => true ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function suggest_categories( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$body = $request->get_json_params();
		$kind = sanitize_key( (string) ( $body['kind'] ?? 'blog' ) );
		if ( ! in_array( $kind, array( 'blog', 'product' ), true ) ) {
			$kind = 'blog';
		}
		$job_type = 'blog' === $kind ? 'suggest_blog_categories' : 'suggest_product_categories';
		$payload  = array();
		if ( 'product' === $kind && function_exists( 'wc_get_products' ) ) {
			$ids = wc_get_products( array( 'limit' => 15, 'status' => 'publish', 'return' => 'ids' ) );
			$samples = array();
			foreach ( (array) $ids as $id ) {
				$p = wc_get_product( (int) $id );
				if ( $p ) {
					$samples[] = $p->get_name();
				}
			}
			$payload['product_samples'] = $samples;
		}
		$job_id = Webino_Dashboard_AI_Queue::enqueue( $job_type, 'suggest', 0, $payload );
		if ( is_wp_error( $job_id ) ) {
			return $job_id;
		}
		return new WP_REST_Response( array( 'ok' => true, 'job_id' => $job_id ), 202 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function suggest_categories_get( $request ) {
		$kind = sanitize_key( (string) $request['kind'] );
		$data = get_transient( 'webino_ai_suggest_cats_' . $kind );
		return new WP_REST_Response(
			array(
				'kind'        => $kind,
				'suggestions' => is_array( $data ) ? $data : null,
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function suggest_categories_apply( $request ) {
		$kind = sanitize_key( (string) $request['kind'] );
		$body = $request->get_json_params();
		$data = isset( $body['categories'] ) && is_array( $body['categories'] ) ? $body['categories'] : null;
		if ( ! $data ) {
			$stored = get_transient( 'webino_ai_suggest_cats_' . $kind );
			$data   = is_array( $stored ) && isset( $stored['categories'] ) ? $stored['categories'] : array();
		}
		$tax     = 'blog' === $kind ? 'category' : 'product_cat';
		$created = array();
		foreach ( (array) $data as $row ) {
			if ( ! is_array( $row ) ) {
				continue;
			}
			$name = sanitize_text_field( (string) ( $row['name'] ?? '' ) );
			if ( '' === $name ) {
				continue;
			}
			$parent = 0;
			if ( ! empty( $row['parent'] ) ) {
				$pterm = term_exists( sanitize_text_field( (string) $row['parent'] ), $tax );
				if ( $pterm && ! is_wp_error( $pterm ) ) {
					$parent = (int) ( is_array( $pterm ) ? $pterm['term_id'] : $pterm );
				}
			}
			$exists = term_exists( $name, $tax );
			if ( $exists && ! is_wp_error( $exists ) ) {
				$tid = (int) ( is_array( $exists ) ? $exists['term_id'] : $exists );
			} else {
				$ins = wp_insert_term(
					$name,
					$tax,
					array(
						'slug'        => sanitize_title( (string) ( $row['slug'] ?? $name ) ),
						'description' => sanitize_textarea_field( (string) ( $row['description'] ?? '' ) ),
						'parent'      => $parent,
					)
				);
				if ( is_wp_error( $ins ) ) {
					continue;
				}
				$tid = (int) $ins['term_id'];
			}
			$created[] = $tid;
			if ( ! empty( $row['children'] ) && is_array( $row['children'] ) ) {
				foreach ( $row['children'] as $child ) {
					$cname = is_string( $child ) ? $child : (string) ( $child['name'] ?? '' );
					$cname = sanitize_text_field( $cname );
					if ( '' === $cname || term_exists( $cname, $tax ) ) {
						continue;
					}
					$cins = wp_insert_term( $cname, $tax, array( 'parent' => $tid ) );
					if ( ! is_wp_error( $cins ) ) {
						$created[] = (int) $cins['term_id'];
					}
				}
			}
		}
		return new WP_REST_Response( array( 'ok' => true, 'created_ids' => $created, 'count' => count( $created ) ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function blog_topics_list( $request ) {
		$status = (string) $request->get_param( 'status' );
		if ( '' === $status ) {
			$status = 'all';
		}
		return new WP_REST_Response( Webino_Dashboard_AI_Blog_Topics::list_topics( $status ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function blog_topics_suggest( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$ent = Webino_Dashboard_AI_Content_Settings::assert_entity( 'blog' );
		if ( is_wp_error( $ent ) ) {
			return $ent;
		}
		$body  = $request->get_json_params();
		$count = min( 20, max( 1, (int) ( is_array( $body ) ? ( $body['count'] ?? 8 ) : 8 ) ) );
		$job_id = Webino_Dashboard_AI_Queue::enqueue(
			'suggest_blog_topics',
			'blog_topics',
			0,
			array( 'count' => $count )
		);
		if ( is_wp_error( $job_id ) ) {
			return $job_id;
		}
		return new WP_REST_Response( array( 'ok' => true, 'job_id' => $job_id, 'count' => $count ), 202 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function blog_topics_approve( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$body = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = array();
		}
		$row = Webino_Dashboard_AI_Blog_Topics::approve( (string) $request['id'], $body );
		if ( is_wp_error( $row ) ) {
			return $row;
		}
		return new WP_REST_Response( array( 'ok' => true, 'item' => $row ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function blog_topics_approve_many( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$body  = $request->get_json_params();
		$ids   = isset( $body['ids'] ) && is_array( $body['ids'] ) ? array_map( 'strval', $body['ids'] ) : array();
		$edits = isset( $body['edits'] ) && is_array( $body['edits'] ) ? $body['edits'] : array();
		if ( ! $ids ) {
			return new WP_Error( 'ai_blog_topic', __( 'No topics selected.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		return new WP_REST_Response( Webino_Dashboard_AI_Blog_Topics::approve_many( $ids, $edits ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function blog_topics_skip( $request ) {
		$row = Webino_Dashboard_AI_Blog_Topics::skip( (string) $request['id'] );
		if ( is_wp_error( $row ) ) {
			return $row;
		}
		return new WP_REST_Response( array( 'ok' => true, 'item' => $row ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function blog_image_generate( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$post_id = (int) $request['post_id'];
		if ( $post_id < 1 ) {
			return new WP_Error( 'ai_blog_image', __( 'Post id required.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$body = $request->get_json_params();
		if ( ! is_array( $body ) ) {
			$body = array();
		}
		$job_id = Webino_Dashboard_AI_Queue::enqueue(
			'blog_image',
			'post',
			$post_id,
			array(
				'post_id'       => $post_id,
				'force'         => true,
				'topic'         => sanitize_text_field( (string) ( $body['topic'] ?? '' ) ),
				'focus_keyword' => sanitize_text_field( (string) ( $body['focus_keyword'] ?? '' ) ),
			)
		);
		if ( is_wp_error( $job_id ) ) {
			return $job_id;
		}
		return new WP_REST_Response( array( 'ok' => true, 'job_id' => $job_id ), 202 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function terms_fill_batch( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$body     = $request->get_json_params();
		$body = is_array( $body ) ? $body : array();
		$fields = $body['fields'] ?? null;
		if ( null !== $fields && ( ! is_array( $fields ) || ! $fields || array_filter( $fields, static function ( $field ) { return ! is_string( $field ); } ) || array_diff( $fields, array( 'description', 'seo' ) ) ) ) {
			return new WP_Error( 'invalid_fields', __( 'Select valid content fields.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$taxonomy = sanitize_key( (string) ( $body['taxonomy'] ?? 'product_cat' ) );
		if ( ! in_array( $taxonomy, array( 'product_cat', 'product_brand', 'category' ), true ) ) {
			$taxonomy = 'product_cat';
		}
		$ent = Webino_Dashboard_AI_Content_Settings::assert_entity( Webino_Dashboard_AI_Content_Settings::entity_for_type( $taxonomy ) );
		if ( is_wp_error( $ent ) ) {
			return $ent;
		}
		$ids = isset( $body['ids'] ) && is_array( $body['ids'] ) ? array_map( 'intval', $body['ids'] ) : array();
		if ( ! $ids ) {
			$terms = get_terms( array( 'taxonomy' => $taxonomy, 'hide_empty' => false, 'number' => 30 ) );
			if ( ! is_wp_error( $terms ) ) {
				foreach ( $terms as $t ) {
					$desc = trim( wp_strip_all_tags( $t->description ) );
					$seo  = (string) get_term_meta( (int) $t->term_id, 'rank_math_focus_keyword', true );
					if ( mb_strlen( $desc ) < 80 || '' === $seo ) {
						$ids[] = (int) $t->term_id;
					}
				}
			}
		}
		$job_ids = array();
		foreach ( $ids as $tid ) {
			if ( $tid <= 0 ) {
				continue;
			}
			if ( ! current_user_can( 'edit_term', $tid ) ) {
				return new WP_Error( 'forbidden', __( 'You cannot edit this term.', 'webino-dashboard' ), array( 'status' => 403 ) );
			}
			$jid = Webino_Dashboard_AI_Queue::enqueue( 'term_fill', $taxonomy, $tid, null === $fields ? array() : array( 'fields' => array_values( array_unique( $fields ) ) ) );
			if ( is_wp_error( $jid ) ) {
				return $jid;
			}
			$job_ids[] = $jid;
		}
		return new WP_REST_Response( array( 'ok' => true, 'job_ids' => $job_ids, 'count' => count( $job_ids ) ) );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function proposals_list( $request ) {
		$kind   = sanitize_key( (string) $request['kind'] );
		$status = sanitize_key( (string) $request->get_param( 'status' ) );
		$limit  = (int) $request->get_param( 'limit' );
		return new WP_REST_Response(
			Webino_Dashboard_AI_Proposals::list_proposals(
				$kind,
				array(
					'status' => $status ? $status : 'pending',
					'limit'  => $limit > 0 ? $limit : 100,
				)
			)
		);
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function proposals_enqueue( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$kind = sanitize_key( (string) $request['kind'] );
		$body = $request->get_json_params();
		$ids  = isset( $body['ids'] ) && is_array( $body['ids'] ) ? array_map( 'intval', $body['ids'] ) : null;
		$res  = Webino_Dashboard_AI_Proposals::enqueue_batch( $kind, $ids );
		if ( is_wp_error( $res ) ) {
			return $res;
		}
		return new WP_REST_Response( $res, 202 );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function proposals_apply( $request ) {
		$body     = $request->get_json_params();
		$override = is_array( $body ) && isset( $body['proposed'] ) && is_array( $body['proposed'] ) ? $body['proposed'] : null;
		if ( is_array( $body ) && isset( $body['name'] ) ) {
			$override = is_array( $override ) ? $override : array();
			$override['name'] = (string) $body['name'];
		}
		$res = Webino_Dashboard_AI_Proposals::apply( (int) $request['id'], $override );
		if ( is_wp_error( $res ) ) {
			return $res;
		}
		return new WP_REST_Response( $res );
	}

	/**
	 * Apply all pending catalog proposals.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public static function proposals_catalog_apply_all( $request ) {
		$body  = $request->get_json_params();
		$limit = is_array( $body ) && isset( $body['limit'] ) ? (int) $body['limit'] : 500;
		$res   = Webino_Dashboard_AI_Proposals::apply_all_pending( 'catalog', $limit );
		return new WP_REST_Response( $res );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function proposals_skip( $request ) {
		$res = Webino_Dashboard_AI_Proposals::skip( (int) $request['id'] );
		if ( is_wp_error( $res ) ) {
			return $res;
		}
		return new WP_REST_Response( $res );
	}

	/**
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public static function proposals_requeue_one( $request ) {
		$ready = self::assert_ready();
		if ( is_wp_error( $ready ) ) {
			return $ready;
		}
		$kind = sanitize_key( (string) $request['kind'] );
		$pid  = (int) $request['product_id'];
		if ( $pid < 1 ) {
			return new WP_Error( 'ai_proposal', __( 'Invalid product.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		$res = Webino_Dashboard_AI_Proposals::enqueue_batch( $kind, array( $pid ) );
		if ( is_wp_error( $res ) ) {
			return $res;
		}
		return new WP_REST_Response( $res, 202 );
	}

	/**
	 * Module enabled and at least one provider key.
	 *
	 * @return true|WP_Error
	 */
	private static function assert_ready() {
		if ( ! Webino_Dashboard_AI_Content::is_enabled() ) {
			return new WP_Error( 'ai_disabled', __( 'AI Content is disabled.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		if ( ! Webino_Dashboard_AI_Content_Settings::has_any_provider_key() ) {
			return new WP_Error( 'ai_no_key', __( 'No AI API key is configured.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		return true;
	}
}
