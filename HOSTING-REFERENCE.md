# Timamu Hosting & VPS Reference Guide

This document contains everything you need to know about how the Timamu application is hosted, managed, and updated.

## 1. Server Architecture
- **Provider:** DigitalOcean
- **OS:** Ubuntu (Linux)
- **IP Address:** `167.99.82.106`
- **Domain:** `timamu.co.ke` (and `www.timamu.co.ke`)
- **DNS Manager:** DigitalOcean (Nameservers: ns1.digitalocean.com, ns2, ns3)

### Technology Stack
- **Frontend:** React + Vite (Static files served by Nginx)
- **Backend:** Node.js + Express (Running on port 3003)
- **Process Manager:** PM2 (Keeps the backend running 24/7)
- **Web Server / Reverse Proxy:** Nginx (Handles port 80 and 443, routes traffic)
- **SSL/HTTPS:** Let's Encrypt (managed by Certbot)

## 2. Important File Locations on the VPS
- **Project Directory:** `~/Timamu` (or `/root/Timamu`)
- **Nginx Configuration:** `/etc/nginx/sites-available/timamu`
- **PM2 Configuration:** `~/Timamu/ecosystem.config.cjs`

## 3. Useful Server Commands

Whenever you SSH into your server (`ssh root@167.99.82.106`), here are the commands you might need:

### App Management (PM2)
If the backend crashes or you need to restart it:
- **Restart the backend:** `pm2 restart timamu-backend` (or `pm2 restart all`)
- **View live backend logs:** `pm2 logs`
- **Check backend status:** `pm2 status`

### Web Server Management (Nginx)
If you change the domain name or Nginx configs:
- **Check config for errors:** `sudo nginx -t`
- **Restart Nginx:** `sudo systemctl restart nginx`

### SSL / HTTPS (Certbot)
Your SSL certificates auto-renew. But if you ever need to manually force a renewal or add a new domain:
- **Test renewal:** `sudo certbot renew --dry-run`
- **Add new domain:** `sudo certbot --nginx -d newdomain.com`

## 4. Manual Deployment Process
If GitHub Actions is not working or you want to update the site manually, SSH into your server and run:

```bash
cd ~/Timamu
git pull origin main
npm install           # Only if you added new packages
npm run build         # Rebuilds the React frontend
pm2 restart all       # Restarts the backend server
```

## 5. Automated Deployment (GitHub Actions)
*(Note: Requires GitHub Secrets to be configured)*

When configured, pushing to the `main` branch on GitHub will trigger a workflow that securely logs into your VPS and automatically runs the manual deployment commands above.

**Required GitHub Secrets:**
- `HOST_IP`: 167.99.82.106
- `USERNAME`: root
- `SSH_PASSWORD`: (Your Droplet's root password)

## 6. Email Setup (.env)
Your backend uses Gmail to send form submissions. This is configured in the `.env` (or `.env.local`) file.
- **Sender:** The `GMAIL_USER` and `GMAIL_APP_PASSWORD` in the `.env` file dictate the account that *sends* the emails.
- **Receiver:** The email addresses coded into the API endpoints (e.g., `lawrianmseri.m@gmail.com`) dictate who *receives* the emails.
