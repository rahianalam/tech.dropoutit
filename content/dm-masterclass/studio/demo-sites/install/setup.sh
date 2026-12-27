#!/bin/sh
# The test environment of lesson 2.8: Apache, PHP, MariaDB, phpMyAdmin and an unpacked WordPress that is not installed yet.
# Usage (as root): sh setup.sh <unpacked WordPress> <unpacked phpMyAdmin> <certificate folder from ../certs.sh>
# Packages: apache2 libapache2-mod-php mariadb-server php-mysql php-gd php-zip. WordPress and phpMyAdmin come from their official Docker images
# (wordpress:7.2, /usr/src/wordpress; phpmyadmin:5.2.3, /var/www/html).
set -e; WP=$1; PMA=$2; C=$(cd "$3" && pwd); R=/srv/demo
rm -rf /srv/demo; mkdir -p $R/run; cp -r "$WP" $R/northlight; cp -r "$PMA" $R/phpmyadmin
cat > $R/phpmyadmin/config.inc.php <<'P'
<?php $cfg['blowfish_secret']=str_repeat('demo-secret-',3).'demo'; $cfg['Servers'][1]=['auth_type'=>'config','host'=>'localhost','user'=>'demo','password'=>'demo','hide_db'=>'^(information_schema|performance_schema|mysql|sys)$'];
$cfg['VersionCheck']=false; $cfg['SendErrorReports']='never'; $cfg['PmaNoRelation_DisableWarning']=true; $cfg['TempDir']='/srv/demo/run'; $cfg['NavigationWidth']=230;
P
# no page may ask for files from the internet
cat > $R/prepend.php <<'P'
<?php define('WP_HTTP_BLOCK_EXTERNAL',true); define('AUTOMATIC_UPDATER_DISABLED',true);
P
sed -i "s,'/etc/phpmyadmin/config,ROOT_PATH.'config," $R/phpmyadmin/libraries/vendor_config.php
chown -R www-data:www-data $R
cat > /etc/apache2/sites-available/demo.conf <<A
ServerName localhost
<Directory $R>
  AllowOverride All
  Require all granted
</Directory>
<VirtualHost 127.0.0.1:443>
  ServerName northlight.example
  DocumentRoot $R/northlight
  SSLEngine on
  SSLCertificateFile $C/s.crt
  SSLCertificateKeyFile $C/s.key
  php_admin_value auto_prepend_file $R/prepend.php
  # emails of the forms are only written to a file
  php_admin_value sendmail_path "tee -a $R/run/mail.txt"
  php_admin_value upload_max_filesize 64M
  php_admin_value post_max_size 64M
</VirtualHost>
<VirtualHost 127.0.0.1:443>
  ServerName panel.demohost.example
  DocumentRoot $R
  php_admin_value upload_max_filesize 64M
  php_admin_value post_max_size 64M
  SSLEngine on
  SSLCertificateFile $C/s.crt
  SSLCertificateKeyFile $C/s.key
</VirtualHost>
<VirtualHost 127.0.0.1:80>
  ServerName northlight.example
  Redirect permanent / https://northlight.example/
</VirtualHost>
A
a2dissite -q 000-default >/dev/null; a2enmod -q ssl rewrite >/dev/null; a2ensite -q demo >/dev/null
mkdir -p /run/mysqld; chown mysql /run/mysqld
pgrep mariadbd >/dev/null || (setsid nohup mariadbd --user=mysql >/tmp/mariadb.log 2>&1 &); for i in 1 2 3 4 5 6 7 8 9 10; do mariadb -e 'select 1' >/dev/null 2>&1 && break; sleep 1; done
mariadb -e "drop database if exists northlight_wp; drop user if exists 'northlight'@'localhost'; create user if not exists demo@localhost identified by 'demo'; grant all on *.* to demo@localhost with grant option"
grep -q northlight.example /etc/hosts || echo '127.0.0.1 northlight.example panel.demohost.example' >> /etc/hosts
apache2ctl stop 2>/dev/null || true; sleep 1; env -i PATH="$PATH" apache2ctl start
