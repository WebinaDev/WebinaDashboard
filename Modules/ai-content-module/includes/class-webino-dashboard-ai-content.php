<?php
/**
 * AI Content module core.
 *
 * @package WebinoDashboard
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Bootstrap tables, queue, and helpers.
 */
final class Webino_Dashboard_AI_Content {

	/**
	 * @return void
	 */
	public static function init() {
		Webino_Dashboard_AI_Content_Db::ensure_tables();
		Webino_Dashboard_AI_Providers::init();
		Webino_Dashboard_AI_Queue::init();
	}

	/**
	 * @return bool
	 */
	public static function is_enabled() {
		if ( class_exists( 'Webino_Dashboard_Modules', false )
			&& ! Webino_Dashboard_Modules::is_module_enabled( 'ai-content-module' ) ) {
			return false;
		}
		$s = Webino_Dashboard_AI_Content_Settings::get();
		return ! empty( $s['enabled'] );
	}

	/**
	 * Incomplete products for UI.
	 *
	 * @param int $limit Limit.
	 * @return array{items:array,total:int}
	 */
	public static function incomplete_products( $limit = 50, $filters = array() ) {
		if ( ! function_exists( 'wc_get_products' ) ) {
			return new WP_Error( 'no_wc', __( 'WooCommerce is required.', 'webino-dashboard' ) );
		}
		$limit = min( 200, max( 1, (int) $limit ) );
		$filters = is_array( $filters ) ? $filters : array();
		$cursor = max( 0, (int) ( $filters['cursor'] ?? 0 ) );
		$tax_query = array();
		foreach ( array( 'category' => 'product_cat', 'brand' => 'product_brand' ) as $key => $taxonomy ) {
			$term_id = (int) ( $filters[ $key ] ?? 0 );
			if ( $term_id > 0 ) {
				if ( ! taxonomy_exists( $taxonomy ) || ! term_exists( $term_id, $taxonomy ) ) {
					return new WP_Error( 'invalid_filter', __( 'The selected product filter does not exist.', 'webino-dashboard' ), array( 'status' => 400 ) );
				}
				$tax_query[] = array( 'taxonomy' => $taxonomy, 'field' => 'term_id', 'terms' => array( $term_id ), 'include_children' => true );
			}
		}
		$criteria = array();
		foreach ( array( 'english_name', 'description', 'short_description', 'tags', 'categories', 'brands', 'seo', 'faqs', 'attributes' ) as $field ) {
			if ( 'brands' === $field && ! taxonomy_exists( 'product_brand' ) ) { continue; }
			if ( Webino_Dashboard_AI_Content_Settings::field_enabled( 'product', $field ) ) { $criteria[] = $field; }
		}
		if ( ! $criteria ) { return array( 'items' => array(), 'total' => 0, 'has_more' => false, 'next_cursor' => $cursor, 'criteria' => array(), 'scanned' => 0 ); }
		$items = array();
		$scanned = 0;
		$has_more = false;
		$search = sanitize_text_field( (string) ( $filters['search'] ?? '' ) );
		$stock = (string) ( $filters['stock'] ?? '' );
		if ( ! in_array( $stock, array( '', 'instock', 'outofstock', 'onbackorder' ), true ) ) {
			return new WP_Error( 'invalid_filter', __( 'Invalid stock filter.', 'webino-dashboard' ), array( 'status' => 400 ) );
		}
		while ( $scanned < 2000 && count( $items ) < $limit ) {
			$args = array( 'post_type' => 'product', 'post_status' => array( 'publish', 'draft', 'pending', 'private', 'future' ), 'posts_per_page' => 100, 'offset' => $cursor, 'orderby' => 'ID', 'order' => 'ASC', 'fields' => 'ids', 'no_found_rows' => true, 's' => $search );
			if ( $tax_query ) { $args['tax_query'] = $tax_query; }
			$query = new WP_Query( $args );
			$ids = $query->posts;
			if ( ! $ids ) { $has_more = false; break; }
			$has_more = count( $ids ) === 100;
			foreach ( $ids as $index => $id ) {
			++$cursor;
			++$scanned;
			if ( ! current_user_can( 'edit_post', (int) $id ) ) { continue; }
			$p = wc_get_product( (int) $id );
			if ( ! $p || ( '' !== $stock && $p->get_stock_status() !== $stock ) ) {
				continue;
			}
			$desc  = trim( wp_strip_all_tags( $p->get_description( 'edit' ) ) );
			$short = trim( wp_strip_all_tags( $p->get_short_description( 'edit' ) ) );
			$seo   = (string) get_post_meta( (int) $id, 'rank_math_focus_keyword', true ) ?: (string) get_post_meta( (int) $id, '_yoast_wpseo_focuskw', true );
			$faqs  = get_post_meta( (int) $id, '_product_faqs', true );
			$attrs = $p->get_attributes();
			$missing = array();
			if ( in_array( 'english_name', $criteria, true ) && '' === trim( (string) get_post_meta( (int) $id, '_ishop_english_name', true ) ) ) { $missing[] = 'english_name'; }
			if ( in_array( 'tags', $criteria, true ) && ! $p->get_tag_ids() ) { $missing[] = 'tags'; }
			if ( in_array( 'categories', $criteria, true ) && ! $p->get_category_ids() ) { $missing[] = 'categories'; }
			if ( in_array( 'brands', $criteria, true ) && ! has_term( '', 'product_brand', (int) $id ) ) { $missing[] = 'brands'; }
			if ( in_array( 'description', $criteria, true ) && preg_match_all( '/./us', $desc ) < 120 ) {
				$missing[] = 'description';
			}
			if ( in_array( 'short_description', $criteria, true ) && preg_match_all( '/./us', $short ) < 20 ) {
				$missing[] = 'short_description';
			}
			if ( in_array( 'seo', $criteria, true ) && '' === $seo ) {
				$missing[] = 'seo';
			}
			if ( in_array( 'faqs', $criteria, true ) && ( ! is_array( $faqs ) || ! $faqs ) ) {
				$missing[] = 'faqs';
			}
			if ( in_array( 'attributes', $criteria, true ) && ! $attrs ) {
				$missing[] = 'attributes';
			}
			if ( ! $missing ) {
				continue;
			}
			$items[] = array(
				'id'      => (int) $id,
				'name'    => $p->get_name(),
				'status'  => $p->get_status(),
				'missing' => $missing,
			);
			if ( count( $items ) >= $limit ) {
				$has_more = $index < count( $ids ) - 1 || $has_more;
				break;
			}
			}
		}
		return array(
			'items' => $items,
			'total' => count( $items ),
			'has_more' => $has_more,
			'next_cursor' => $cursor,
			'criteria' => $criteria,
			'scanned' => $scanned,
		);
	}

	/**
	 * Overview stats.
	 *
	 * @return array<string,mixed>
	 */
	public static function overview() {
		global $wpdb;
		Webino_Dashboard_AI_Content_Db::ensure_tables();
		Webino_Dashboard_AI_Queue::reap_stuck_jobs();
		$jobs = Webino_Dashboard_AI_Content_Db::table( 'jobs' );
		$cal  = Webino_Dashboard_AI_Content_Db::table( 'calendar' );

		$pending = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$jobs} WHERE status IN ('pending','running')" ); // phpcs:ignore
		$failed  = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$jobs} WHERE status = 'failed'" ); // phpcs:ignore
		$done    = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$jobs} WHERE status = 'done'" ); // phpcs:ignore
		$spend   = 0.0;
		// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
		$has_cost = $wpdb->get_var( $wpdb->prepare( "SHOW COLUMNS FROM {$jobs} LIKE %s", 'cost_toman' ) );
		if ( $has_cost ) {
			$spend = (float) $wpdb->get_var( "SELECT COALESCE(SUM(cost_toman),0) FROM {$jobs} WHERE cost_toman > 0" ); // phpcs:ignore
		}
		$planned = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$cal} WHERE status = 'planned' AND slot_date >= %s", current_time( 'Y-m-d' ) ) ); // phpcs:ignore

		$settings = Webino_Dashboard_AI_Content_Settings::get_public();
		$incomplete = self::incomplete_products( 5 );
		if ( is_wp_error( $incomplete ) ) { $incomplete = array( 'items' => array(), 'total' => 0, 'has_more' => false ); }

		return array(
			'jobs_pending'        => $pending,
			'jobs_failed'         => $failed,
			'jobs_done'           => $done,
			'jobs_cost_toman'     => $spend,
			'calendar_upcoming'   => $planned,
			'incomplete_products' => $incomplete['total'],
			'incomplete_has_more' => $incomplete['has_more'],
			'sample_incomplete'   => $incomplete['items'],
			'settings'            => $settings,
			'module_enabled'      => self::is_enabled(),
		);
	}
}
