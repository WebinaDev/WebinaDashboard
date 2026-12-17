<?php
/**
 * Apply AI-generated content to WordPress entities.
 *
 * @package WebinoDashboard
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Writers for product, post, and taxonomy terms.
 */
final class Webino_Dashboard_AI_Writer {
	public static function product_image_ids( $product ) {
		$ids = array_merge( array( (int) $product->get_image_id() ), (array) $product->get_gallery_image_ids() );
		$content = (string) $product->get_description( 'edit' ) . ' ' . (string) $product->get_short_description( 'edit' );
		if ( preg_match_all( '/\bwp-image-(\d+)\b/i', $content, $matches ) ) {
			$ids = array_merge( $ids, $matches[1] );
		}
		if ( function_exists( 'attachment_url_to_postid' ) && preg_match_all( '/<img\b[^>]*\bsrc\s*=\s*["\x27]([^"\x27]+)["\x27]/i', $content, $matches ) ) {
			foreach ( $matches[1] as $url ) {
				$ids[] = attachment_url_to_postid( html_entity_decode( $url, ENT_QUOTES, 'UTF-8' ) );
			}
		}
		return array_values( array_unique( array_filter( array_map( 'absint', $ids ) ) ) );
	}

	private static function update_content_image_alts( $html, $alts ) {
		if ( ! class_exists( 'WP_HTML_Tag_Processor' ) || ! $alts ) {
			return $html;
		}
		$processor = new WP_HTML_Tag_Processor( $html );
		while ( $processor->next_tag( 'img' ) ) {
			$attachment_id = 0;
			$classes = (string) $processor->get_attribute( 'class' );
			if ( preg_match( '/\bwp-image-(\d+)\b/i', $classes, $match ) ) {
				$attachment_id = (int) $match[1];
			} elseif ( function_exists( 'attachment_url_to_postid' ) ) {
				$attachment_id = (int) attachment_url_to_postid( (string) $processor->get_attribute( 'src' ) );
			}
			if ( isset( $alts[ $attachment_id ] ) ) {
				$processor->set_attribute( 'alt', $alts[ $attachment_id ] );
			}
		}
		return $processor->get_updated_html();
	}

	/**
	 * @param int                 $product_id Product ID.
	 * @param array<string,mixed> $data Generated data.
	 * @param array<string,mixed> $opts Options.
	 * @return true|WP_Error
	 */
	public static function apply_product( $product_id, $data, $opts = array() ) {
		if ( ! function_exists( 'wc_get_product' ) ) {
			return new WP_Error( 'no_wc', __( 'WooCommerce required.', 'webino-dashboard' ) );
		}
		$p = wc_get_product( (int) $product_id );
		if ( ! $p ) {
			return new WP_Error( 'not_found', __( 'Product not found.', 'webino-dashboard' ) );
		}

		$selected = isset( $opts['fields'] ) && is_array( $opts['fields'] ) ? $opts['fields'] : null;
		$on     = static function ( $field ) use ( $selected ) {
			return ( null === $selected || in_array( $field, $selected, true ) ) && Webino_Dashboard_AI_Content_Settings::field_enabled( 'product', $field );
		};
		$allowed_images = $on( 'image_seo' ) && ! empty( $data['image_seo'] ) ? self::product_image_ids( $p ) : array();
		if ( isset( $opts['image_ids'] ) && is_array( $opts['image_ids'] ) ) {
			$allowed_images = array_values( array_intersect( $allowed_images, array_map( 'intval', $opts['image_ids'] ) ) );
		}
		$name   = $on( 'name' ) ? sanitize_text_field( (string) ( $data['name'] ?? $p->get_name() ) ) : $p->get_name();
		$original_name = (string) $p->get_name();
		$digits = array_combine( array( '۰','۱','۲','۳','۴','۵','۶','۷','۸','۹','٠','١','٢','٣','٤','٥','٦','٧','٨','٩' ), array_merge( range( 0, 9 ), range( 0, 9 ) ) );
		$seo = $on( 'seo' ) ? self::normalize_seo( $data, 'product', $name ) : array();
		if ( $seo ) {
			$product_title = strtr( $original_name, $digits );
			$seo_title = strtr( str_replace( array( '%%title%%', '%title%' ), $product_title, (string) $seo['title'] ), $digits );
			if ( '' !== $product_title && false === strpos( $seo_title, $product_title ) ) {
				$seo_title = $product_title;
			}
			if ( ! preg_match( '/[0-9]/', $product_title ) ) {
				$sku = strtr( (string) $p->get_sku(), $digits );
				if ( preg_match( '/[0-9]/', $sku ) && ! preg_match( '/[0-9]/', $seo_title ) ) {
					$seo_title .= ' - ' . $sku;
				}
			}
			$seo['title'] = $seo_title;
			$yoast_social = array( 'facebook_title' => '_yoast_wpseo_opengraph-title', 'facebook_description' => '_yoast_wpseo_opengraph-description', 'facebook_image' => '_yoast_wpseo_opengraph-image', 'twitter_title' => '_yoast_wpseo_twitter-title', 'twitter_description' => '_yoast_wpseo_twitter-description', 'twitter_image' => '_yoast_wpseo_twitter-image' );
			foreach ( array( 'facebook_title' => 'title', 'twitter_title' => 'title', 'facebook_description' => 'description', 'twitter_description' => 'description' ) as $social_key => $fallback_key ) {
				if ( empty( $seo[ $social_key ] ) ) {
					$existing = (string) $p->get_meta( 'rank_math_' . $social_key, true ) ?: (string) $p->get_meta( $yoast_social[ $social_key ], true );
					if ( '' !== $existing ) {
						unset( $seo[ $social_key ] );
					} elseif ( ! empty( $seo[ $fallback_key ] ) ) {
						$seo[ $social_key ] = $seo[ $fallback_key ];
					}
				}
			}
			$image = $p->get_image_id() ? wp_get_attachment_image_url( $p->get_image_id(), 'full' ) : false;
			foreach ( array( 'facebook_image', 'twitter_image' ) as $social_key ) {
				if ( empty( $seo[ $social_key ] ) ) {
					$existing = (string) $p->get_meta( 'rank_math_' . $social_key, true ) ?: (string) $p->get_meta( $yoast_social[ $social_key ], true );
					if ( '' !== $existing ) {
						unset( $seo[ $social_key ] );
					} elseif ( $image ) {
						$seo[ $social_key ] = $image;
					}
				}
			}
		}
		$short  = $on( 'short_description' ) ? (string) ( $data['short_description'] ?? '' ) : '';
		$desc   = $on( 'description' ) ? (string) ( $data['description'] ?? '' ) : '';
		$english = '';
		if ( $on( 'english_name' ) && ! empty( $data['english_name'] ) ) {
			$english = sanitize_text_field( (string) $data['english_name'] );
		} else {
			$english = trim( (string) $p->get_meta( '_ishop_english_name', true ) );
		}

		$old_path = '';
		$new_slug = '';
		if ( $on( 'slug' ) && class_exists( 'Webino_Dashboard_Product_Slugs', false ) ) {
			$new_slug = Webino_Dashboard_Product_Slugs::slug_from_english_name( $english );
			if ( '' === $new_slug && ! empty( $data['slug'] ) ) {
				// Last resort: only if payload slug is already ASCII english.
				$candidate = Webino_Dashboard_Product_Slugs::slug_from_english_name( (string) $data['slug'] );
				$new_slug  = $candidate;
			}
			if ( '' !== $new_slug && $new_slug !== (string) $p->get_slug() ) {
				$old_path = Webino_Dashboard_Product_Slugs::permalink_path( (int) $product_id );
			}
		}

		if ( $on( 'name' ) && $name ) {
			$p->set_name( $name );
		}
		if ( $on( 'slug' ) && $new_slug ) {
			$p->set_slug( $new_slug );
		}
		if ( $short ) {
			$p->set_short_description( wp_kses_post( $short ) );
		}
		if ( $desc ) {
			$desc = wp_kses_post( $desc );
			if ( ! empty( $opts['source_url'] ) ) {
				$desc .= '<p><a href="' . esc_url( (string) $opts['source_url'] ) . '">' . esc_html( $original_name ) . '</a></p>';
			}
			$related_links = isset( $opts['related_links'] ) && is_array( $opts['related_links'] ) ? $opts['related_links'] : array();
			$has_related_link = false;
			foreach ( $related_links as $related ) {
				if ( ! empty( $related['url'] ) && false !== strpos( $desc, (string) $related['url'] ) ) {
					$has_related_link = true;
					break;
				}
			}
			if ( ! $has_related_link && ! empty( $related_links[0]['url'] ) && ! empty( $related_links[0]['name'] ) ) {
				$desc .= '<p><a href="' . esc_url( (string) $related_links[0]['url'] ) . '">' . esc_html( (string) $related_links[0]['name'] ) . '</a></p>';
			}
			$gallery_ids = isset( $opts['gallery_ids'] ) && is_array( $opts['gallery_ids'] ) ? $opts['gallery_ids'] : array();
			$offset = 0;
			foreach ( $gallery_ids as $gallery_id ) {
				$image_url = wp_get_attachment_image_url( (int) $gallery_id, 'large' );
				if ( ! $image_url || false !== strpos( $desc, $image_url ) ) {
					continue;
				}
			$image_alt = sanitize_text_field( (string) ( $data['seo']['focus_keyword'] ?? $data['focus_keyword'] ?? $name ) );
			$image = wp_get_attachment_image( (int) $gallery_id, 'large', false, array( 'loading' => 'lazy', 'alt' => $image_alt ) );
				if ( ! $image ) {
					continue;
				}
				$figure = '<figure class="wp-block-image">' . $image . '</figure>';
				$position = strpos( $desc, '</p>', $offset );
				if ( false === $position ) {
					$desc .= $figure;
				} else {
					$position += 4;
					$desc = substr_replace( $desc, $figure, $position, 0 );
					$offset = $position + strlen( $figure );
				}
			}
			$p->set_description( $desc );
		}

		$status = ! empty( $opts['publish'] ) ? (string) ( $opts['status'] ?? 'draft' ) : 'draft';
		if ( null === $selected && in_array( $status, array( 'draft', 'publish', 'pending' ), true ) && ! empty( $opts['set_status'] ) ) {
			$p->set_status( $status );
		}

		// Prefer auto canonical from new English permalink — clear custom canonical if present in payload empty.
		if ( $seo && array_key_exists( 'canonical_url', $seo ) && '' === trim( (string) $seo['canonical_url'] ) ) {
			unset( $seo['canonical_url'] );
		}
		if ( class_exists( 'Webino_Dashboard_REST', false ) ) {
			if ( $seo ) {
				Webino_Dashboard_REST::apply_product_seo( $p, $seo );
			}
			$ishop = array();
			if ( $on( 'english_name' ) && $english ) {
				$ishop['english_name'] = $english;
			}
			if ( $on( 'ai_review_summary' ) && ! empty( $data['ai_review_summary'] ) ) {
				$ishop['ai_review_summary'] = sanitize_textarea_field( (string) $data['ai_review_summary'] );
			}
			if ( $on( 'faqs' ) && ! empty( $data['faqs'] ) && is_array( $data['faqs'] ) ) {
				$ishop['faqs'] = $data['faqs'];
			}
			if ( $on( 'custom_labels' ) && ! empty( $data['custom_labels'] ) && is_array( $data['custom_labels'] ) ) {
				$ishop['custom_labels'] = $data['custom_labels'];
			}
			if ( $ishop ) {
				Webino_Dashboard_REST::apply_product_ishop( $p, $ishop );
			}
		}

		if ( $on( 'attributes' ) && ! empty( $data['attributes'] ) && is_array( $data['attributes'] ) ) {
			self::apply_product_attributes( $p, $data['attributes'], $opts );
		}

		if ( $on( 'tags' ) && ! empty( $data['tags'] ) && is_array( $data['tags'] ) ) {
			$tag_ids = array();
			foreach ( $data['tags'] as $tag_name ) {
				if ( ! is_string( $tag_name ) || '' === trim( $tag_name ) ) {
					continue;
				}
				$term = term_exists( (string) $tag_name, 'product_tag' );
				if ( ! $term ) {
					$term = wp_insert_term( sanitize_text_field( (string) $tag_name ), 'product_tag' );
				}
				if ( ! is_wp_error( $term ) ) {
					$tag_ids[] = (int) ( is_array( $term ) ? $term['term_id'] : $term );
				}
			}
			if ( $tag_ids ) {
				$p->set_tag_ids( array_values( array_unique( array_merge( $p->get_tag_ids(), $tag_ids ) ) ) );
			}
		}

		if ( $on( 'categories' ) && ! empty( $data['categories'] ) && is_array( $data['categories'] ) ) {
			$category_ids = $p->get_category_ids();
			foreach ( $data['categories'] as $category ) {
				if ( ! is_string( $category ) || '' === trim( $category ) ) {
					continue;
				}
				$term = get_term_by( 'name', sanitize_text_field( (string) $category ), 'product_cat' );
				if ( $term && ! is_wp_error( $term ) ) {
					$category_ids[] = (int) $term->term_id;
				}
			}
			$p->set_category_ids( array_values( array_unique( $category_ids ) ) );
		}

		$related_ids = isset( $opts['related_ids'] ) && is_array( $opts['related_ids'] ) ? array_values( array_filter( array_map( 'intval', $opts['related_ids'] ) ) ) : array();
		if ( $related_ids && null === $selected && $on( 'description' ) ) {
			$picked = array();
			if ( ! empty( $data['related_product_ids'] ) && is_array( $data['related_product_ids'] ) ) {
				$wanted = array_map( 'intval', $data['related_product_ids'] );
				foreach ( $related_ids as $rid ) {
					if ( in_array( $rid, $wanted, true ) ) {
						$picked[] = $rid;
					}
				}
			}
			$p->set_upsell_ids( $picked ? $picked : $related_ids );
		}

		if ( null === $selected || array_diff( $selected, array( 'image_seo' ) ) ) {
			$p->save();
		}

		if ( null !== $selected && $on( 'image_seo' ) && ! empty( $data['image_seo'] ) && is_array( $data['image_seo'] ) ) {
			$image_alts = array();
			foreach ( $data['image_seo'] as $image ) {
				if ( ! is_array( $image ) || empty( $image['id'] ) || ! in_array( (int) $image['id'], $allowed_images, true ) ) {
					continue;
				}
				$image_id = (int) $image['id'];
				if ( ! empty( $image['alt'] ) && is_string( $image['alt'] ) ) {
					$image_alts[ $image_id ] = sanitize_text_field( $image['alt'] );
					update_post_meta( $image_id, '_wp_attachment_image_alt', $image_alts[ $image_id ] );
				}
				$update = array( 'ID' => $image_id );
				foreach ( array( 'title' => 'post_title', 'caption' => 'post_excerpt', 'description' => 'post_content' ) as $key => $column ) {
					if ( ! empty( $image[ $key ] ) && is_string( $image[ $key ] ) ) {
						$update[ $column ] = sanitize_text_field( $image[ $key ] );
					}
				}
				if ( count( $update ) > 1 ) {
					$result = wp_update_post( $update, true );
					if ( is_wp_error( $result ) ) {
						return $result;
					}
				}
			}
			$description = (string) $p->get_description( 'edit' );
			$short_description = (string) $p->get_short_description( 'edit' );
			$new_description = self::update_content_image_alts( $description, $image_alts );
			$new_short = self::update_content_image_alts( $short_description, $image_alts );
			if ( $new_description !== $description || $new_short !== $short_description ) {
				$p->set_description( $new_description );
				$p->set_short_description( $new_short );
				$p->save();
			}
		}

		if ( $on( 'brands' ) && taxonomy_exists( 'product_brand' ) && ! empty( $data['brands'] ) && is_array( $data['brands'] ) ) {
			$brand_ids = array();
			foreach ( $data['brands'] as $brand ) {
				if ( ! is_string( $brand ) || '' === trim( $brand ) ) {
					continue;
				}
				$term = get_term_by( 'name', sanitize_text_field( (string) $brand ), 'product_brand' );
				if ( $term && ! is_wp_error( $term ) ) {
					$brand_ids[] = (int) $term->term_id;
				}
			}
			if ( $brand_ids ) {
				wp_set_object_terms( (int) $product_id, $brand_ids, 'product_brand', true );
			}
		}

		if ( $old_path && class_exists( 'Webino_Dashboard_Product_Slugs', false ) ) {
			$new_url = get_permalink( (int) $product_id );
			if ( is_string( $new_url ) && $new_url ) {
				Webino_Dashboard_Product_Slugs::add_rank_math_redirect( $old_path, $new_url );
			}
		}

		$coffee = null === $selected ? self::apply_coffee_profile( (int) $product_id, $data ) : true;
		if ( is_wp_error( $coffee ) ) {
			return $coffee;
		}

		$focus = (string) ( $seo['focus_keyword'] ?? '' );
		if ( $on( 'seo' ) || $on( 'description' ) ) {
			Webino_Dashboard_AI_Seo_Gate::record_run( 'product', (int) $product_id, $focus, $name, $desc );
		}

		return true;
	}

	/**
	 * @param array<string,mixed> $data Data.
	 * @param array<string,mixed> $opts Options.
	 * @return int|WP_Error Post ID.
	 */
	public static function create_or_update_post( $data, $opts = array() ) {
		if ( isset( $opts['fields'] ) && is_array( $opts['fields'] ) && ! empty( $opts['post_id'] ) ) {
			return self::apply_selected_post( (int) $opts['post_id'], $data, $opts['fields'] );
		}
		$on      = static function ( $field ) {
			return Webino_Dashboard_AI_Content_Settings::field_enabled( 'blog', $field );
		};
		$title   = $on( 'title' ) ? sanitize_text_field( (string) ( $data['title'] ?? '' ) ) : '';
		$content = $on( 'content' ) ? wp_kses_post( (string) ( $data['content'] ?? '' ) ) : '';
		$excerpt = $on( 'excerpt' ) ? sanitize_textarea_field( (string) ( $data['excerpt'] ?? '' ) ) : '';
		$slug    = $on( 'slug' ) ? self::normalize_slug( (string) ( $data['slug'] ?? $title ) ) : '';
		$focus   = sanitize_text_field( (string) ( $data['focus_keyword'] ?? ( $data['seo']['focus_keyword'] ?? '' ) ) );

		$post_id = (int) ( $opts['post_id'] ?? 0 );
		if ( $post_id > 0 ) {
			$existing = get_post( $post_id );
			if ( $existing ) {
				if ( '' === $title ) {
					$title = $existing->post_title;
				}
				if ( '' === $content ) {
					$content = $existing->post_content;
				}
				if ( '' === $excerpt ) {
					$excerpt = $existing->post_excerpt;
				}
				if ( '' === $slug ) {
					$slug = $existing->post_name;
				}
			}
		}

		if ( '' === $title || '' === $content ) {
			return new WP_Error( 'ai_empty', __( 'Empty blog content.', 'webino-dashboard' ) );
		}

		$settings = Webino_Dashboard_AI_Content_Settings::get();
		$status   = 'draft';
		if ( ! empty( $opts['publish'] ) || ! empty( $settings['auto_publish'] ) ) {
			$status = sanitize_key( (string) ( $opts['status'] ?? $settings['publish_status'] ) );
			if ( ! in_array( $status, array( 'draft', 'publish', 'pending' ), true ) ) {
				$status = 'draft';
			}
		}

		$post_id = (int) ( $opts['post_id'] ?? 0 );
		$args    = array(
			'post_title'   => $title,
			'post_content' => $content,
			'post_excerpt' => $excerpt,
			'post_name'    => $slug,
			'post_status'  => $status,
			'post_type'    => 'post',
		);

		if ( $post_id > 0 ) {
			$args['ID'] = $post_id;
			$result     = wp_update_post( $args, true );
		} else {
			$result = wp_insert_post( $args, true );
		}

		if ( is_wp_error( $result ) ) {
			return $result;
		}
		$post_id = (int) $result;

		if ( $on( 'tags' ) && ! empty( $data['tags'] ) && is_array( $data['tags'] ) ) {
			wp_set_post_tags( $post_id, array_map( 'sanitize_text_field', $data['tags'] ), false );
		}

		if ( ! empty( $opts['category_id'] ) ) {
			wp_set_post_categories( $post_id, array( (int) $opts['category_id'] ) );
		} elseif ( ! empty( $data['category_names'] ) && is_array( $data['category_names'] ) ) {
			$ids = array();
			foreach ( $data['category_names'] as $cname ) {
				$term = term_exists( (string) $cname, 'category' );
				if ( ! $term ) {
					$term = wp_insert_term( sanitize_text_field( (string) $cname ), 'category' );
				}
				if ( ! is_wp_error( $term ) ) {
					$ids[] = (int) ( is_array( $term ) ? $term['term_id'] : $term );
				}
			}
			if ( $ids ) {
				wp_set_post_categories( $post_id, $ids );
			}
		}

		if ( $on( 'seo' ) ) {
			$seo = self::normalize_seo( $data, 'article', $title );
			self::apply_post_seo( $post_id, $seo );
		}

		Webino_Dashboard_AI_Seo_Gate::record_run( 'post', $post_id, $focus, $title, $content );

		return $post_id;
	}

	private static function apply_selected_post( $post_id, $data, $fields ) {
		$args = array( 'ID' => $post_id );
		foreach ( array( 'title' => 'post_title', 'excerpt' => 'post_excerpt', 'content' => 'post_content', 'slug' => 'post_name' ) as $key => $column ) {
			if ( ! in_array( $key, $fields, true ) || empty( $data[ $key ] ) || ! is_string( $data[ $key ] ) || ! Webino_Dashboard_AI_Content_Settings::field_enabled( 'blog', $key ) ) {
				continue;
			}
			$args[ $column ] = 'content' === $key ? wp_kses_post( $data[ $key ] ) : ( 'slug' === $key ? self::normalize_slug( $data[ $key ] ) : sanitize_text_field( $data[ $key ] ) );
		}
		if ( count( $args ) > 1 ) {
			$result = wp_update_post( $args, true );
			if ( is_wp_error( $result ) ) { return $result; }
		}
		if ( in_array( 'tags', $fields, true ) && ! empty( $data['tags'] ) && is_array( $data['tags'] ) && Webino_Dashboard_AI_Content_Settings::field_enabled( 'blog', 'tags' ) ) {
			wp_set_post_tags( $post_id, array_map( 'sanitize_text_field', $data['tags'] ), true );
		}
		if ( in_array( 'category_names', $fields, true ) && ! empty( $data['category_names'] ) && is_array( $data['category_names'] ) ) {
			$ids = array();
			foreach ( $data['category_names'] as $name ) {
				$term = is_string( $name ) ? term_exists( sanitize_text_field( $name ), 'category' ) : null;
				if ( $term && ! is_wp_error( $term ) ) { $ids[] = (int) ( is_array( $term ) ? $term['term_id'] : $term ); }
			}
			if ( $ids ) { wp_set_post_categories( $post_id, $ids, true ); }
		}
		if ( in_array( 'seo', $fields, true ) && ! empty( $data['seo'] ) && is_array( $data['seo'] ) && Webino_Dashboard_AI_Content_Settings::field_enabled( 'blog', 'seo' ) ) {
			self::apply_post_seo( $post_id, array_intersect_key( $data['seo'], array_flip( array( 'title', 'description', 'focus_keyword' ) ) ) );
		}
		return $post_id;
	}

	/**
	 * @param int                 $term_id Term ID.
	 * @param string              $taxonomy Taxonomy.
	 * @param array<string,mixed> $data Data.
	 * @return true|WP_Error
	 */
	public static function apply_term( $term_id, $taxonomy, $data, $fields = null ) {
		$term_id  = (int) $term_id;
		$taxonomy = sanitize_key( $taxonomy );
		$term     = get_term( $term_id, $taxonomy );
		if ( ! $term || is_wp_error( $term ) ) {
			return new WP_Error( 'not_found', __( 'Term not found.', 'webino-dashboard' ) );
		}

		$entity = Webino_Dashboard_AI_Content_Settings::entity_for_type( $taxonomy );
		$desc   = '';
		if ( ( null === $fields || in_array( 'description', $fields, true ) ) && Webino_Dashboard_AI_Content_Settings::field_enabled( $entity, 'description' ) ) {
			$desc = wp_kses_post( (string) ( $data['description'] ?? '' ) );
			if ( $desc ) {
				wp_update_term( $term_id, $taxonomy, array( 'description' => $desc ) );
			}
		}

		if ( ( null === $fields || in_array( 'seo', $fields, true ) ) && Webino_Dashboard_AI_Content_Settings::field_enabled( $entity, 'seo' ) ) {
			$seo = self::normalize_seo( $data, 'collectionpage', $term->name );
			self::apply_term_seo( $term_id, $seo );
		} else {
			$seo = array();
		}

		$focus = (string) ( $seo['focus_keyword'] ?? $term->name );
		Webino_Dashboard_AI_Seo_Gate::record_run( $taxonomy, $term_id, $focus, $term->name, $desc );

		return true;
	}

	/**
	 * @param int                 $post_id Post ID.
	 * @param array<string,mixed> $seo SEO fields.
	 * @return void
	 */
	public static function apply_post_seo( $post_id, $seo ) {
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
		foreach ( array( 'title' => '_yoast_wpseo_title', 'description' => '_yoast_wpseo_metadesc', 'focus_keyword' => '_yoast_wpseo_focuskw' ) as $key => $meta ) {
			if ( array_key_exists( $key, $seo ) ) {
				update_post_meta( (int) $post_id, $meta, sanitize_text_field( (string) $seo[ $key ] ) );
			}
		}
		if ( ! empty( $seo['pillar_content'] ) ) {
			update_post_meta( (int) $post_id, 'rank_math_pillar_content', 'on' );
		}
	}

	/**
	 * @param int                 $term_id Term ID.
	 * @param array<string,mixed> $seo SEO.
	 * @return void
	 */
	public static function apply_term_seo( $term_id, $seo ) {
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
	 * Apply AI page blueprint + Elementor tree.
	 *
	 * @param int                 $page_id Page ID.
	 * @param array<string,mixed> $data Blueprint.
	 * @param array<string,mixed> $opts Options.
	 * @return true|WP_Error
	 */
	public static function apply_page( $page_id, $data, $opts = array() ) {
		$page_id = (int) $page_id;
		$post    = get_post( $page_id );
		if ( ! $post || 'page' !== $post->post_type ) {
			return new WP_Error( 'not_page', __( 'Page not found.', 'webino-dashboard' ) );
		}

		$on = static function ( $field ) {
			return Webino_Dashboard_AI_Content_Settings::field_enabled( 'page', $field );
		};

		$title   = $on( 'title' ) ? sanitize_text_field( (string) ( $data['title'] ?? $post->post_title ) ) : $post->post_title;
		$slug    = $on( 'slug' ) ? self::normalize_slug( (string) ( $data['slug'] ?? $title ) ) : $post->post_name;
		$excerpt = $on( 'excerpt' ) ? sanitize_textarea_field( (string) ( $data['excerpt'] ?? '' ) ) : $post->post_excerpt;
		$h1      = sanitize_text_field( (string) ( $data['h1'] ?? $title ) );

		$settings = Webino_Dashboard_AI_Content_Settings::get();
		$status   = $post->post_status;
		if ( ! empty( $opts['set_status'] ) || ! empty( $settings['auto_publish'] ) ) {
			$status = sanitize_key( (string) ( $opts['status'] ?? $settings['publish_status'] ?? 'draft' ) );
			if ( ! in_array( $status, array( 'draft', 'publish', 'pending' ), true ) ) {
				$status = 'draft';
			}
		}

		$fallback_html = '';
		if ( $on( 'content' ) ) {
			$fallback_html = '<h1>' . esc_html( $h1 ) . '</h1>';
			if ( $excerpt ) {
				$fallback_html .= '<p>' . esc_html( $excerpt ) . '</p>';
			}
		}

		$args = array(
			'ID'           => $page_id,
			'post_title'   => $title,
			'post_name'    => $slug,
			'post_excerpt' => $excerpt,
			'post_status'  => $status,
		);
		if ( $fallback_html ) {
			$args['post_content'] = $fallback_html;
		}
		$result = wp_update_post( $args, true );
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		if ( ! empty( $opts['page_prompt'] ) ) {
			update_post_meta( $page_id, '_webino_ai_page_prompt', sanitize_textarea_field( (string) $opts['page_prompt'] ) );
		}

		if ( $on( 'seo' ) ) {
			$seo = self::normalize_seo( $data, 'webpage', $title );
			self::apply_post_seo( $page_id, $seo );
		}

		// Palette suggestion when mode=suggest and unlocked / empty source.
		if ( ! empty( $data['palette_suggestion'] ) && is_array( $data['palette_suggestion'] ) ) {
			$mode = (string) ( $settings['palette_mode'] ?? 'site' );
			$mem  = Webino_Dashboard_AI_Design_Memory::get();
			if ( 'suggest' === $mode && ( empty( $mem['source'] ) || empty( $mem['locked'] ) ) ) {
				Webino_Dashboard_AI_Design_Memory::apply_suggested_palette( $data['palette_suggestion'] );
			}
		}

		$tree  = Webino_Dashboard_AI_Elementor_Compiler::compile( $data, $page_id );
		if ( is_wp_error( $tree ) ) {
			return $tree;
		}
		$saved = Webino_Dashboard_AI_Elementor::save_document( $page_id, $tree );
		if ( is_wp_error( $saved ) ) {
			return $saved;
		}

		Webino_Dashboard_AI_Design_Memory::lock_after_success();

		$focus   = (string) ( $data['focus_keyword'] ?? ( $data['seo']['focus_keyword'] ?? '' ) );
		$content = Webino_Dashboard_AI_Seo_Gate::flatten_page_blueprint( $data );
		Webino_Dashboard_AI_Seo_Gate::record_run( 'page', $page_id, $focus, $title, $content );

		return true;
	}

	/**
	 * @param int $post_id Post ID.
	 * @return array<string,mixed>
	 */
	public static function map_post_seo( $post_id ) {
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
	 * @param int $term_id Term ID.
	 * @return array<string,mixed>
	 */
	public static function map_term_seo( $term_id ) {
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
	 * @param array<string,mixed> $data Raw.
	 * @param string              $schema_default Default schema.
	 * @param string              $fallback_title Title.
	 * @return array<string,mixed>
	 */
	private static function normalize_seo( $data, $schema_default, $fallback_title ) {
		$seo = isset( $data['seo'] ) && is_array( $data['seo'] ) ? $data['seo'] : array();
		if ( empty( $seo['focus_keyword'] ) && ! empty( $data['focus_keyword'] ) ) {
			$seo['focus_keyword'] = $data['focus_keyword'];
		}
		if ( empty( $seo['title'] ) && ! empty( $data['seo_title'] ) ) {
			$seo['title'] = $data['seo_title'];
		}
		if ( empty( $seo['description'] ) && ! empty( $data['seo_description'] ) ) {
			$seo['description'] = $data['seo_description'];
		}
		if ( empty( $seo['title'] ) ) {
			$settings     = Webino_Dashboard_AI_Content_Settings::get();
			$seo['title'] = $fallback_title . (string) $settings['seo_sep'] . Webino_Dashboard_AI_Content_Settings::resolved_site_name( $settings );
		}
		if ( empty( $seo['schema_type'] ) ) {
			$seo['schema_type'] = $schema_default;
		}
		return $seo;
	}

	/**
	 * Apply AI coffee tasting profile when the module is on.
	 *
	 * @param int                 $product_id Product.
	 * @param array<string,mixed> $data Generated data.
	 * @return true|WP_Error
	 */
	private static function apply_coffee_profile( $product_id, $data ) {
		if ( ! Webino_Dashboard_AI_Content_Settings::coffee_enabled() ) {
			return true;
		}
		if ( empty( $data['coffee'] ) || ! is_array( $data['coffee'] ) ) {
			return true;
		}
		$on  = static function ( $field ) {
			return Webino_Dashboard_AI_Content_Settings::field_enabled( 'coffee', $field );
		};
		$c   = $data['coffee'];
		$in  = Webino_Dashboard_Coffee_Profile::get_profile( (int) $product_id );
		if ( $on( 'blend_arabica' ) && array_key_exists( 'blend_arabica', $c ) ) {
			$in['blend_arabica'] = $c['blend_arabica'];
		}
		if ( $on( 'blend_robusta' ) && array_key_exists( 'blend_robusta', $c ) ) {
			$in['blend_robusta'] = $c['blend_robusta'];
		}
		if ( $on( 'acidity' ) && isset( $c['acidity'] ) && is_array( $c['acidity'] ) ) {
			$in['acidity'] = $c['acidity'];
		}
		if ( $on( 'caffeine_mg' ) && array_key_exists( 'caffeine_mg', $c ) ) {
			$in['caffeine_mg'] = $c['caffeine_mg'];
		}
		if ( $on( 'bitterness' ) && array_key_exists( 'bitterness', $c ) ) {
			$in['bitterness'] = $c['bitterness'];
		}
		if ( $on( 'sweetness' ) && array_key_exists( 'sweetness', $c ) ) {
			$in['sweetness'] = $c['sweetness'];
		}
		if ( $on( 'body' ) && array_key_exists( 'body', $c ) ) {
			$in['body'] = $c['body'];
		}
		if ( $on( 'origin_ids' ) && isset( $c['origin_ids'] ) && is_array( $c['origin_ids'] ) ) {
			$in['origin_ids'] = $c['origin_ids'];
		}
		if ( $on( 'visible' ) && isset( $c['visible'] ) && is_array( $c['visible'] ) ) {
			$in['visible'] = $c['visible'];
		}
		$saved = Webino_Dashboard_Coffee_Profile::save_profile( (int) $product_id, $in );
		return is_wp_error( $saved ) ? $saved : true;
	}

	/**
	 * @param WC_Product          $p Product.
	 * @param array<int,mixed>    $attrs Attributes from AI.
	 * @param array<string,mixed> $opts Options including template attribute ids.
	 * @return void
	 */
	private static function apply_product_attributes( $p, $attrs, $opts ) {
		$objects   = $p->get_attributes();
		$template  = isset( $opts['attribute_ids'] ) && is_array( $opts['attribute_ids'] ) ? array_map( 'intval', $opts['attribute_ids'] ) : array();
		$by_label  = array();

		foreach ( $attrs as $row ) {
			if ( ! is_array( $row ) ) {
				continue;
			}
			$label   = sanitize_text_field( (string) ( $row['name'] ?? $row['label'] ?? '' ) );
			$options = isset( $row['options'] ) && is_array( $row['options'] ) ? array_values( array_filter( array_map( 'sanitize_text_field', $row['options'] ) ) ) : array();
			if ( '' === $label || ! $options ) {
				continue;
			}
			$by_label[ mb_strtolower( $label ) ] = array( 'label' => $label, 'options' => $options );
		}

		if ( $template ) {
			foreach ( $template as $attr_id ) {
				$attr_id = (int) $attr_id;
				if ( $attr_id <= 0 || ! function_exists( 'wc_get_attribute' ) ) {
					continue;
				}
				$attr = wc_get_attribute( $attr_id );
				if ( ! $attr ) {
					continue;
				}
				$label = (string) $attr->name;
				$key   = mb_strtolower( $label );
				$optsv = $by_label[ $key ]['options'] ?? array();
				if ( ! $optsv ) {
					continue;
				}
				$taxonomy = wc_attribute_taxonomy_name_by_id( $attr_id );
				$existing = null;
				foreach ( $objects as $candidate ) {
					if ( $candidate instanceof WC_Product_Attribute && $candidate->get_name() === $taxonomy ) {
						$existing = $candidate;
						break;
					}
				}
				if ( $existing ) {
					if ( ! $existing->get_variation() ) {
						$existing->set_options( array_values( array_unique( array_merge( $existing->get_options(), $optsv ), SORT_REGULAR ) ) );
					}
					continue;
				}
				foreach ( $optsv as $opt_name ) {
					if ( ! term_exists( $opt_name, $taxonomy ) ) {
						wp_insert_term( $opt_name, $taxonomy );
					}
				}
				$attribute = new WC_Product_Attribute();
				$attribute->set_id( $attr_id );
				$attribute->set_name( $taxonomy );
				$attribute->set_options( $optsv );
				$attribute->set_visible( true );
				$attribute->set_variation( false );
				$objects[] = $attribute;
			}
		} else {
			foreach ( $by_label as $key => $row ) {
				$label = $row['label'];
				$optsv = $row['options'];
				$existing = null;
				foreach ( $objects as $candidate ) {
					if ( ! $candidate instanceof WC_Product_Attribute ) {
						continue;
					}
					$name = $candidate->is_taxonomy() ? wc_attribute_label( $candidate->get_name() ) : $candidate->get_name();
					if ( mb_strtolower( $name ) === $key ) {
						$existing = $candidate;
						break;
					}
				}
				if ( $existing ) {
					if ( ! $existing->get_variation() ) {
						$existing->set_options( array_values( array_unique( array_merge( $existing->get_options(), $optsv ), SORT_REGULAR ) ) );
					}
					continue;
				}
				$attribute = new WC_Product_Attribute();
				$attribute->set_id( 0 );
				$attribute->set_name( $label );
				$attribute->set_options( $optsv );
				$attribute->set_visible( true );
				$attribute->set_variation( false );
				$objects[] = $attribute;
			}
		}

		if ( $objects ) {
			$p->set_attributes( $objects );
		}
	}

	/**
	 * Sanitize slug and insert hyphens at Persian/Arabic ↔ Latin script boundaries.
	 * Prevents Rank Math self-redirect loops on glued mixed-script slugs (e.g. شیگلمcamera).
	 *
	 * @param string $raw Raw slug or title.
	 * @return string
	 */
	public static function normalize_slug( $raw ) {
		$slug = sanitize_title( (string) $raw );
		if ( '' === $slug ) {
			return '';
		}
		// Arabic / Persian letter ranges ↔ Latin alnum.
		$fa = '\x{0600}-\x{06FF}\x{0750}-\x{077F}\x{08A0}-\x{08FF}\x{FB50}-\x{FDFF}\x{FE70}-\x{FEFF}';
		$slug = (string) preg_replace( '/([' . $fa . '])([A-Za-z0-9])/u', '$1-$2', $slug );
		$slug = (string) preg_replace( '/([A-Za-z0-9])([' . $fa . '])/u', '$1-$2', $slug );
		$slug = (string) preg_replace( '/-+/', '-', $slug );
		return trim( $slug, '-' );
	}
}
