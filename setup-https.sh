#!/bin/bash
# ប្រើ: sudo ./setup-https.sh yourdomain.com you@email.com
set -e
DOMAIN=$1; EMAIL=$2
[ -z "$DOMAIN" ] || [ -z "$EMAIL" ] && { echo "Usage: $0 domain email"; exit 1; }

sudo apt-get update && sudo apt-get install -y certbot
docker compose down
sudo certbot certonly --standalone -d "$DOMAIN" -m "$EMAIL" --agree-tos --no-eff-email -n
sed -i "s/YOUR_DOMAIN/$DOMAIN/g" frontend/nginx-ssl.conf
docker compose -f docker-compose.yml -f docker-compose.https.yml up -d --build
echo "Done: https://$DOMAIN"
