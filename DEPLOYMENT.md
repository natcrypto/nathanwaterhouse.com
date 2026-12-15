# nathanwaterhouse.com - Deployment & Infrastructure

## Overview
- **Domain**: nathanwaterhouse.com
- **Registrar**: GoDaddy
- **DNS Provider**: DigitalOcean
- **Hosting**: DigitalOcean Droplet (shared with adaptiveedge.uk)
- **Server IP**: 178.62.68.64
- **Web Server**: Apache 2.4.52 (Ubuntu)

## DNS Configuration

### Nameservers (configured at GoDaddy)
```
ns1.digitalocean.com
ns2.digitalocean.com
ns3.digitalocean.com
```

### DNS Records (DigitalOcean)
| Type | Name | Value |
|------|------|-------|
| A | @ | 178.62.68.64 |
| A | www | 178.62.68.64 |

## SSL Certificate

### Provider
- **CA**: Let's Encrypt
- **Certificate**: /etc/letsencrypt/live/nathanwaterhouse.com/fullchain.pem
- **Private Key**: /etc/letsencrypt/live/nathanwaterhouse.com/privkey.pem
- **Auto-renewal**: Enabled via certbot systemd timer

### Renewal
Certbot automatically renews certificates. To manually check/renew:
```bash
certbot renew --dry-run  # Test renewal
certbot renew            # Actually renew
```

## Apache Configuration

### Virtual Hosts
- HTTP config: `/etc/apache2/sites-available/nathanwaterhouse.conf`
- HTTPS config: `/etc/apache2/sites-available/nathanwaterhouse-ssl.conf`

### HTTP → HTTPS Redirect
All HTTP traffic is redirected to HTTPS via 301 redirect.

### www redirect (PROPOSED 15 Dec 2026, NOT APPLIED)
`www` serves a second copy of the site. To send it to the main address, add this inside the
`*:443` virtual host in `nathanwaterhouse-ssl.conf`, after `ServerAlias`:
```apache
RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^ https://nathanwaterhouse.com%{REQUEST_URI} [R=301,L]
```
Back up the file first. Then run `apache2ctl configtest` and `systemctl reload apache2`.

### Document Root
`/var/www/html/nathanwaterhouse`

## Deployment Process

### 1. Build locally
```bash
cd /Users/nathan/nathanwaterhouse-new
npm run build
```

### 2. Deploy to server
```bash
scp -i ~/.ssh/nathan_droplet_key -r dist/* root@adaptiveedge.uk:/var/www/html/nathanwaterhouse/
```

### 3. Verify
```bash
curl -I https://nathanwaterhouse.com
```

## Server Access
```bash
ssh root@adaptiveedge.uk -i ~/.ssh/nathan_droplet_key
```

## Troubleshooting

### Check Apache status
```bash
systemctl status apache2
apache2ctl configtest
```

### Check SSL certificate
```bash
echo | openssl s_client -connect nathanwaterhouse.com:443 -servername nathanwaterhouse.com 2>/dev/null | openssl x509 -noout -subject -issuer -dates
```

### Check DNS
```bash
dig A nathanwaterhouse.com +short
dig NS nathanwaterhouse.com +short
```

## History

### 2025-12-07: Initial SSL Setup
- Migrated DNS from 1&1/IONOS to DigitalOcean
- Changed nameservers at GoDaddy from 1&1 to DigitalOcean
- Obtained Let's Encrypt SSL certificate
- Configured HTTP → HTTPS redirect
- Root cause of SSL issues: Old AAAA (IPv6) record cached at Let's Encrypt validators pointing to old 1&1 hosting
