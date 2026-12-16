# Daniel Olafisoye's portfolio

The Next.js app lives in [`portfolio-website/`](portfolio-website/). It exports static files for the portfolio home page, links, giveaway, and 404 page. Chat and giveaway requests run in the browser and use existing Supabase Edge Functions.

## Develop and preview

Use Node.js 22 and run the following from the repository root.

```sh
cd portfolio-website
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To preview the production export, run `npm run build`, then serve the `out/` directory with a static file server.

## GitHub Pages deployment

The [deployment workflow](.github/workflows/deploy.yaml) builds and publishes `portfolio-website/out/` on pushes to `main`. It can also be run manually from the Actions tab on `main`. Set the repository’s Pages source to **GitHub Actions**. This public repository is eligible for GitHub Pages on GitHub Free.

The workflow reads the website's base path from Pages at build time. Before the custom domain is attached, the project site uses `/portfolio-website` on `danielolafisoye.github.io`. With the custom domain, it uses the site root. Run the workflow again after adding or changing the custom domain.

## Custom domain and HTTPS

1. In your GitHub account settings under **Pages**, add `danielolafisoye.com` and use the TXT record GitHub provides to verify ownership.
2. In the repository under **Settings → Pages**, save `danielolafisoye.com` as the custom domain. With Actions as the publishing source, GitHub stores this setting in the repository's Pages configuration.
3. At the registrar, activate its DNS hosting and select the nameservers it supplies. Copy over any email and other service records needed before switching. Add these web records in the active zone and replace any conflicting website records for `@` or `www`.

| Host | Type | Value | TTL |
| --- | --- | --- | --- |
| `@` | A | `185.199.108.153` | 3600 |
| `@` | A | `185.199.109.153` | 3600 |
| `@` | A | `185.199.110.153` | 3600 |
| `@` | A | `185.199.111.153` | 3600 |
| `www` | CNAME | `danielolafisoye.github.io` | 3600 |

For optional IPv6, add four `AAAA` records at `@` with values `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, and `2606:50c0:8003::153`. Retain the verification TXT record.

4. Once GitHub's DNS check passes and the certificate is ready, enable **Enforce HTTPS** in repository Pages settings. Verify both the apex domain and the `www` redirect. [GitHub Pages custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

The Pages deployment hosts the frontend. The existing Supabase services and any upstream AI usage retain their own availability and quotas. Supabase allows the custom-domain origin today. Chat and giveaway requests from the temporary `github.io` origin require that origin to be allowed by the Edge Functions.
