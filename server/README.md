# The live server

The website runs on the CloudPanel server, as its own user (`gbtg`), next to the other websites.

```
visitor → nginx (CloudPanel, https) → website :3055 → backend :5055 (reachable only inside the server)
```

## Put changes live

```bash
git push
ssh gbtg@5.189.171.64 "bash ~/deploy.sh"
```

The website stays open meanwhile. When a step fails, the old version keeps running.

## Change a setting (.env)

```bash
ssh gbtg@5.189.171.64
nano ~/app/backend/.env
bash ~/deploy.sh
```

## First installation

1. CloudPanel, Add Site, Create a Node.js Site: domain `www.givebacktogurugram.com`, Node 22, app port
   `3055`, site user `gbtg`.
2. On your computer, in the main folder: `bash server/first-time.sh`. It asks once for the password of
   the site user and installs everything.
3. Point the A records of `www` and the bare domain to `5.189.171.64`. Leave the MX and TXT records
   alone: they are the email of the domain.
4. When the domain has moved: CloudPanel, the site, SSL/TLS, Actions, New Let's Encrypt Certificate.

## Look inside

`pm2 status`, `pm2 logs gbtg-backend`, `pm2 logs gbtg-frontend`
