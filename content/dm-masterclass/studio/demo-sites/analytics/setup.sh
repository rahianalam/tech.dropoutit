#!/bin/sh
# Test environment of lesson 2.9: the website of site.cjs and a real Matomo (official Docker image matomo:6.0.1, /usr/src/matomo).
# Usage (as root): sh setup.sh <unpacked matomo> <certificate folder of ../certs.sh>. Then install Matomo in the browser (install.cjs) and add visits (visits.py).
set -e; M=$1; C=$(cd "$2" && pwd); R=/srv/demo; H=$(cd "$(dirname "$0")" && pwd); mkdir -p $R
node "$H/site.cjs" $R/hub; rm -rf $R/matomo; cp -r "$M" $R/matomo; chown -R www-data:www-data $R/hub $R/matomo
cat > /etc/apache2/sites-available/hub.conf <<A
<VirtualHost 127.0.0.1:443>
  ServerName learninghub.example
  DocumentRoot $R/hub
  SSLEngine on
  SSLCertificateFile $C/s.crt
  SSLCertificateKeyFile $C/s.key
</VirtualHost>
<VirtualHost 127.0.0.1:443>
  ServerName stats.learninghub.example
  DocumentRoot $R/matomo
  SSLEngine on
  SSLCertificateFile $C/s.crt
  SSLCertificateKeyFile $C/s.key
  Header always set Access-Control-Allow-Origin https://learninghub.example
</VirtualHost>
<VirtualHost 127.0.0.1:80>
  ServerName learninghub.example
  RedirectMatch permanent ^(.*)$ https://learninghub.example\$1
</VirtualHost>
A
a2enmod -q headers ssl rewrite >/dev/null; a2ensite -q hub >/dev/null
grep -q stats.learninghub /etc/hosts || echo '127.0.0.1 learninghub.example stats.learninghub.example northlight.example panel.demohost.example' >> /etc/hosts
mkdir -p /run/mysqld; chown mysql /run/mysqld
pgrep mariadbd >/dev/null || (setsid nohup mariadbd --user=mysql >/tmp/mariadb.log 2>&1 &); for i in 1 2 3 4 5 6 7 8 9 10; do mariadb -e 'select 1' >/dev/null 2>&1 && break; sleep 1; done
mariadb -e "drop database if exists matomo; create database matomo; create user if not exists matomo@localhost identified by 'demo'; grant all on matomo.* to matomo@localhost"
apache2ctl stop 2>/dev/null || true; sleep 1; env -i PATH="$PATH" apache2ctl start
