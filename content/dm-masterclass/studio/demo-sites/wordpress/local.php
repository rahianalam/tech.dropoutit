<?php // local demo only: addresses are rewritten by the router, and no page may ask for files from the internet
add_filter('got_url_rewrite','__return_true');
add_filter('show_recent_comments_widget_style','__return_false');
