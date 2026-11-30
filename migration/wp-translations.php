<?php
/**
 * Plugin Name: kardio.az translations (Polylang bridge)
 * Description: Lets the Next.js site read and create EN/RU translations of posts that live in
 *   WordPress (Polylang). The doctor edits and publishes translations in the normal WordPress
 *   editor; the site reads published ones from /wp-json/kardio/v1/translations.
 *
 * REQUIRES: the Polylang plugin, with languages az (default), en and ru, and the existing posts
 *   assigned to az (Polylang's setup wizard offers this).
 *
 * INSTALL: drop this file in wp-content/mu-plugins/wp-translations.php (next to the other
 *   kardio.az mu-plugins). No activation needed.
 *
 *   GET  /wp-json/kardio/v1/translations?lang=en   public: published translations of that language.
 *                                                  With ?status=any and a logged-in editor (application
 *                                                  password): drafts too, plus edit links.
 *   POST /wp-json/kardio/v1/translations           editor only: creates a DRAFT translation of an
 *                                                  Azerbaijani post (never overwrites a published one).
 */

if (!defined('ABSPATH')) {
    exit;
}

const KT_LANGS = ['en', 'ru'];

function kt_ready() {
    return function_exists('pll_get_post_translations')
        && function_exists('pll_set_post_language')
        && function_exists('pll_save_post_translations')
        && function_exists('pll_default_language');
}

function kt_not_ready() {
    return new WP_Error('kt_polylang', 'Polylang is not active on this site.', ['status' => 501]);
}

add_action('rest_api_init', function () {
    register_rest_route('kardio/v1', '/translations', [
        [
            'methods'             => 'GET',
            'permission_callback' => '__return_true',
            'callback'            => 'kt_list',
        ],
        [
            'methods'             => 'POST',
            'permission_callback' => function () {
                return current_user_can('edit_posts');
            },
            'callback'            => 'kt_save',
        ],
    ]);
});

function kt_payload($post) {
    $translations = pll_get_post_translations($post->ID);
    $sourceId     = (int) ($translations[pll_default_language()] ?? 0);
    $source       = $sourceId ? get_post($sourceId) : null;
    $recorded     = (string) get_post_meta($post->ID, '_kt_source_modified', true);
    return [
        'id'              => $post->ID,
        'slug'            => $post->post_name,
        'status'          => $post->post_status,
        'title'           => html_entity_decode(get_the_title($post), ENT_QUOTES, 'UTF-8'),
        'excerpt'         => (string) $post->post_excerpt,
        'content'         => apply_filters('the_content', $post->post_content),
        'seo_title'       => (string) get_post_meta($post->ID, '_yoast_wpseo_title', true),
        'seo_description' => (string) get_post_meta($post->ID, '_yoast_wpseo_metadesc', true),
        'source_id'       => $sourceId,
        // The Azerbaijani original changed after this translation was made: it needs a fresh look.
        'stale'           => $source && $recorded !== '' && $recorded !== $source->post_modified_gmt,
        'modified'        => get_post_modified_time('c', true, $post),
        'edit_url'        => current_user_can('edit_post', $post->ID) ? get_edit_post_link($post->ID, 'raw') : '',
    ];
}

function kt_list(WP_REST_Request $request) {
    if (!kt_ready()) {
        return kt_not_ready();
    }
    $lang = (string) $request->get_param('lang');
    if (!in_array($lang, KT_LANGS, true)) {
        return new WP_Error('kt_lang', 'lang must be en or ru.', ['status' => 400]);
    }
    $all = current_user_can('edit_posts') && $request->get_param('status') === 'any';
    $query = new WP_Query([
        'post_type'      => 'post',
        'post_status'    => $all ? ['publish', 'draft', 'pending', 'future', 'private'] : 'publish',
        'lang'           => $lang,
        'posts_per_page' => 200,
        'orderby'        => 'date',
        'order'          => 'DESC',
        'no_found_rows'  => true,
    ]);
    return array_map('kt_payload', $query->posts);
}

function kt_save(WP_REST_Request $request) {
    if (!kt_ready()) {
        return kt_not_ready();
    }
    $sourceId = (int) $request->get_param('source_id');
    $lang     = (string) $request->get_param('lang');
    $source   = $sourceId ? get_post($sourceId) : null;
    if (!$source || $source->post_type !== 'post') {
        return new WP_Error('kt_source', 'source_id is not a post.', ['status' => 400]);
    }
    if (!in_array($lang, KT_LANGS, true) || !in_array($lang, pll_languages_list(), true)) {
        return new WP_Error('kt_lang', 'lang must be en or ru and be configured in Polylang.', ['status' => 400]);
    }
    if (pll_get_post_language($sourceId) !== pll_default_language()) {
        return new WP_Error('kt_source_lang', 'The source post must be in the default language.', ['status' => 400]);
    }
    $title = trim((string) $request->get_param('title'));
    $content = (string) $request->get_param('content');
    if ($title === '' || trim($content) === '') {
        return new WP_Error('kt_fields', 'title and content are required.', ['status' => 400]);
    }

    $map      = pll_get_post_translations($sourceId);
    $existing = (int) ($map[$lang] ?? 0);
    if ($existing) {
        $current = get_post($existing);
        // A translation that is published, or being edited by a person, is never overwritten by a machine draft.
        if (!$current || $current->post_status !== 'draft' || !$request->get_param('overwrite')) {
            return new WP_Error('kt_exists', 'A translation already exists.', ['status' => 409, 'id' => $existing]);
        }
    }

    $data = [
        'post_type'    => 'post',
        'post_status'  => 'draft',
        'post_title'   => sanitize_text_field($title),
        'post_excerpt' => sanitize_textarea_field((string) $request->get_param('excerpt')),
        // Machine output is stripped of scripts, iframes and event handlers before it is stored.
        'post_content' => wp_kses_post($content),
    ];
    if ($existing) {
        $data['ID'] = $existing;
        $id = wp_update_post($data, true);
    } else {
        $data['post_author'] = get_current_user_id();
        $id = wp_insert_post($data, true);
    }
    if (is_wp_error($id) || !$id) {
        return is_wp_error($id) ? $id : new WP_Error('kt_insert', 'The translation could not be saved.', ['status' => 500]);
    }

    pll_set_post_language($id, $lang);
    $map[$lang] = $id;
    pll_save_post_translations($map);

    // Same categories (their translated terms where Polylang has them) and featured image as the original.
    $terms = [];
    foreach (wp_get_post_categories($sourceId) as $termId) {
        $translated = function_exists('pll_get_term') ? pll_get_term($termId, $lang) : 0;
        $terms[] = $translated ? $translated : $termId;
    }
    if ($terms) {
        wp_set_post_categories($id, $terms);
    }
    $thumbnail = get_post_thumbnail_id($sourceId);
    if ($thumbnail) {
        set_post_thumbnail($id, $thumbnail);
    }
    update_post_meta($id, '_yoast_wpseo_title', sanitize_text_field((string) $request->get_param('seo_title')));
    update_post_meta($id, '_yoast_wpseo_metadesc', sanitize_text_field((string) $request->get_param('seo_description')));
    update_post_meta($id, '_kt_source_modified', $source->post_modified_gmt);
    update_post_meta($id, '_kt_machine_translated', 1);

    return kt_payload(get_post($id));
}
