# A private certificate authority that only the recording browser's own profile trusts.
set -e; mkdir -p certs "$1/.pki/nssdb"; cd certs
openssl req -x509 -newkey rsa:2048 -nodes -days 60 -keyout ca.key -out ca.crt -subj "/CN=Demo sites CA" 2>/dev/null
N="northlight leafandpot thehomecook samcarter learninghub mariaskitchen harbourrepairs demoregistrar demohost pocketgadgets pagebuilder diagrams brightpath"
printf "subjectAltName=" >san; for n in $N; do printf "DNS:%s.example,DNS:*.%s.example," $n $n; done | sed 's/,$//' >>san
openssl req -newkey rsa:2048 -nodes -keyout s.key -out s.csr -subj "/CN=northlight.example" 2>/dev/null
openssl x509 -req -in s.csr -CA ca.crt -CAkey ca.key -CAcreateserial -days 60 -extfile san -out s.crt 2>/dev/null
certutil -N -d "sql:$1/.pki/nssdb" --empty-password; certutil -A -d "sql:$1/.pki/nssdb" -t C,, -n demo -i ca.crt
