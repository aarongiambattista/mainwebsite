# www.giambattista.io — Domain Directory

Static directory website serving as the primary homepage at **https://www.giambattista.io**, indexing active subdomain web applications, cloud/container mirrors, and DNS-registered endpoints across `giambattista.io`.

## Stack & Hosting

- **Frontend:** Semantic HTML5 (`public/index.html`), responsive CSS (`public/styles.css`), vanilla JavaScript (`public/app.js`) with instant search, category filtering, and dark/light theme support.
- **Hosting:** Azure Static Web Apps (`giambattista-main-swa` in `rg-giambattista-main`, region `centralus`) configured via `public/staticwebapp.config.json`.
- **DNS:** Cloudflare `CNAME` record for `www.giambattista.io` pointing to `jolly-grass-0246ea310.5.azurestaticapps.net`.

## Deploy Manually

```powershell
swa deploy ./public --app-name giambattista-main-swa --resource-group rg-giambattista-main --env production
```
