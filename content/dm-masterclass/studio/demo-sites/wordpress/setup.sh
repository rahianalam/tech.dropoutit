#!/bin/sh
# A real WordPress on this computer, for the screen recordings of lesson 2.6.
# Usage: sh setup.sh <folder with the unpacked WordPress> <folder of the SQLite integration plugin>
# WordPress comes from the official Docker image (wordpress:7.2, /usr/src/wordpress), the SQLite files from the npm package @wp-playground/cli.
set -e; H=$(cd "$(dirname "$0")" && pwd); W=$1; P=$2
rm -rf "$W/wp-content/database" "$W/wp-content/uploads"
sed "s#{SQLITE_IMPLEMENTATION_FOLDER_PATH}#$P#; s#{SQLITE_PLUGIN}#none#" "$P/db.copy" > "$W/wp-content/db.php"
cat > "$W/wp-config.php" <<'C'
<?php
define('DB_NAME','demo');define('DB_USER','');define('DB_PASSWORD','');define('DB_HOST','');define('DB_CHARSET','utf8mb4');define('DB_COLLATE','');
foreach(['AUTH_KEY','SECURE_AUTH_KEY','LOGGED_IN_KEY','NONCE_KEY','AUTH_SALT','SECURE_AUTH_SALT','LOGGED_IN_SALT','NONCE_SALT'] as $k)define($k,'demo-'.$k);
$table_prefix='wp_';
define('WP_HOME','https://northlight.example');define('WP_SITEURL','https://northlight.example');
define('WP_HTTP_BLOCK_EXTERNAL',true);define('AUTOMATIC_UPDATER_DISABLED',true);define('DISABLE_WP_CRON',true);
define('WP_DEBUG',true);define('WP_DEBUG_DISPLAY',false);define('WP_DEBUG_LOG','/tmp/wp/debug.log');
$_SERVER['HTTPS']='on';$_SERVER['SERVER_PORT']=443;
if(!defined('ABSPATH'))define('ABSPATH',__DIR__.'/');
require_once ABSPATH.'wp-settings.php';
C
mkdir -p "$W/wp-content/plugins/northlight-enquiry-form"; cp "$H/enquiry-form.php" "$W/wp-content/plugins/northlight-enquiry-form/"
mkdir -p "$W/wp-content/mu-plugins"; cp "$H/local.php" "$W/wp-content/mu-plugins/"
ln -sfn "$H/../assets" /tmp/wp/assets
cd "$W" && php "$H/content.php"
