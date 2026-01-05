<?php
/**
 * Plugin Name: Complementary Area Toggle Demo
 * Description: Demo plugin showing how to use ComplementaryAreaToggle from @wordpress/interface
 * Version: 1.0.0
 * Author: Demo
 * Text Domain: complementary-area-toggle-demo
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Enqueue the editor scripts and styles
 */
function catd_enqueue_editor_assets() {
    $asset_file = include plugin_dir_path( __FILE__ ) . 'build/index.asset.php';

    wp_enqueue_script(
        'complementary-area-toggle-demo',
        plugins_url( 'build/index.js', __FILE__ ),
        $asset_file['dependencies'],
        $asset_file['version']
    );
}
add_action( 'enqueue_block_editor_assets', 'catd_enqueue_editor_assets' );
