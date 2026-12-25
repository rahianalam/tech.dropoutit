<?php
/**
 * Plugin Name: Northlight Enquiry Form
 * Description: Adds an enquiry form to the Contact page. A small plugin, written for this lesson.
 * Version: 1.0
 * Author: Masterclass demo
 */
if (!defined('ABSPATH')) exit;
add_filter('the_content', function ($c) {
	if (!is_page('contact-us') || !in_the_loop()) return $c;
	return $c . '<form class="nl-form" onsubmit="return false"><label>Your name<input type="text"></label><label>Your email<input type="email"></label><label>How can we help?<textarea rows="3"></textarea></label><button class="wp-element-button">Send enquiry</button></form>'
		. '<style>.nl-form{display:grid;gap:18px}.nl-form label{display:grid;gap:6px;font-weight:600}.nl-form input,.nl-form textarea{font:inherit;padding:12px 14px;border:2px solid #b9c7e0;border-radius:8px}.nl-form button{justify-self:start;cursor:pointer}</style>';
});
