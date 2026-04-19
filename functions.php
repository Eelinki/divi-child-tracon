<?php

function divi_tracon_enqueue_scripts()
{
    wp_enqueue_style(
        'divi-style',
        get_template_directory_uri() . '/style.css',
        wp_get_theme()->parent()->get('Version')
    );

    wp_enqueue_style('divi-tracon-style',
        get_stylesheet_uri(),
        ['divi-style'],
        wp_get_theme()->get('Version')
    );

    wp_enqueue_script('divi-tracon-js',
        get_stylesheet_directory_uri() . '/static/js/main.js',
        [],
        null,
        true
    );

    wp_localize_script('divi-tracon-js', 'traconThemeData', [
        'themePath' => get_stylesheet_directory_uri(),
    ]);
}

add_action('wp_enqueue_scripts', 'divi_tracon_enqueue_scripts');