# snap2.sh save|load <name>: test website (own files + database + user)
S=/tmp/w8/s2/$2; mkdir -p "$S"; PW=$(cat /tmp/w8/pw)
if [ "$1" = save ]; then rsync -a --delete --exclude=/wp-admin --exclude=/wp-includes /srv/demo/northlight/ "$S/files/"
 mariadb -N -e "select count(*) from information_schema.schemata where schema_name='northlight_wp'" > "$S/hasdb"; mariadb -N -e "select count(*) from mysql.user where user='northlight'" > "$S/hasuser"
 [ "$(cat $S/hasdb)" = 1 ] && mysqldump --databases northlight_wp --add-drop-database > "$S/db.sql"
else rsync -a --delete --exclude=/wp-admin --exclude=/wp-includes "$S/files/" /srv/demo/northlight/
 mariadb -e "drop database if exists northlight_wp; drop user if exists northlight@localhost"
 [ "$(cat $S/hasdb)" = 1 ] && mariadb < "$S/db.sql"
 [ "$(cat $S/hasuser)" = 1 ] && mariadb -e "create user northlight@localhost identified by '$PW'; grant all on northlight_wp.* to northlight@localhost"
fi; exit 0
