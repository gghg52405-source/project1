# Homework 8 - project1

## រចនាសម្ព័ន្ធ
```
project1/
├── frontend/   (Dockerfile, nginx.conf, nginx-ssl.conf, index.html)
├── backend/    (Dockerfile, server.js, package.json)
├── DB/         (Dockerfile, init.sql)
├── docker-compose.yml
├── docker-compose.https.yml
├── setup-https.sh
└── .env.example
```
ជំនួស source code គំរូ ដោយ source code project របស់អ្នក ក្នុងតែ folder នីមួយៗ។

## 1-3. Run ក្នុង local
```
docker compose up -d --build     # start
docker compose down              # stop
```
បើក http://localhost

## 4. Public domain
- ទិញ/យក domain ឥតគិតថ្លៃ (Namecheap, GoDaddy, Freenom/DuckDNS ...)
- ក្នុង DNS បង្កើត **A record** → Public IP (Elastic IP) របស់ EC2

## 5. AWS EC2 + HTTPS (Let's Encrypt)
1. Launch EC2 (Ubuntu 22.04, t2.micro), Security Group បើក port **22, 80, 443**
2. Allocate **Elastic IP** ហើយភ្ជាប់ជាមួយ EC2 → ដាក់ក្នុង A record
3. SSH ចូល EC2 ហើយ install Docker:
```
sudo apt update && sudo apt install -y docker.io docker-compose-v2 unzip
sudo usermod -aG docker $USER && newgrp docker
```
4. Upload project1.zip (scp) រួច:
```
unzip project1.zip && cd project1
cp .env.example .env && nano .env      # ប្តូរ password
docker compose up -d --build
```
5. បើក HTTPS:
```
sudo ./setup-https.sh yourdomain.com you@email.com
```
6. បើក https://yourdomain.com
7. Auto-renew: `sudo certbot renew --dry-run`
   (ត្រូវ stop container ជាមួយ standalone; ឬបន្ថែម cron: `certbot renew --pre-hook "docker compose stop frontend" --post-hook "docker compose start frontend"`)
