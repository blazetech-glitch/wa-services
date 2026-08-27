# Blaze Tech Appeal Assistant

Blaze Tech is a **local-first drafting interface** that helps an authorized WhatsApp account holder structure a factual support request and follow legitimate recovery steps. It does **not** bypass bans, impersonate users, automate requests, access accounts, or guarantee any decision. The complete appeal builder runs in the browser and does not store case details in the database or send them to a Blaze Tech service.

## Product and privacy boundaries

The user experience intentionally asks only for an affected phone number, the observed account status, a timeframe, concise factual context, and explicit account-holder authorization. It rejects references to passwords, one-time passcodes, verification codes, recovery codes, and similar account secrets before a draft can be generated. The app also removes built-in analytics and has no upload route, which limits the collection and exposure of case information.

| Blaze Tech does | Blaze Tech never does |
| --- | --- |
| Creates a local draft for the account holder to review. | Bypasses or alters WhatsApp enforcement. |
| Links to official WhatsApp support resources. | Sends an appeal or contacts WhatsApp automatically. |
| Reminds users to keep requests factual and policy-aligned. | Requests passwords, verification codes, backup files, or device access. |
| Clears in-memory case information when the user resets or closes the page. | Retains user-submitted appeal details in application storage. |

## Ban categories and practical behavior

The case builder now asks the user to select the **exact type of in-app status** before it requests case details. This prevents the tool from presenting a generic appeal message for statuses that WhatsApp says are handled automatically, such as temporary bans and restrictions. When an in-app review may be available, Blaze Tech creates only a local draft; the user must still submit it through the official route shown in WhatsApp.

| Selected status | What Blaze Tech does | Official route |
| --- | --- | --- |
| Account banned with **Request review** shown | Collects concise case facts and creates a local review draft. | WhatsApp says to use the in-app Request review option; no option means the ban is final and cannot be appealed.[3] |
| Temporarily banned | Provides a no-draft recovery checklist. | Move to the official app, stop scraping or automation, and wait for the temporary status to end.[4] |
| Account restricted | Provides a no-draft recovery checklist. | WhatsApp says restrictions end automatically after the allocated time.[5] |
| Unofficial app warning or ban | Provides a no-draft cleanup checklist. | Uninstall the unofficial app and install the official WhatsApp or WhatsApp Business app.[6] |
| Newly acquired number | Creates a local review draft tailored to the current holder. | Use the in-app Request review option if shown.[7] |
| WhatsApp Business app or Business Platform enforcement | Creates a local business-context draft and links to the matching official policy route. | Use the review path in the Business app if offered, or the official Business Platform policy-enforcement guidance.[8] |
| No Request review option / final ban | Provides a no-draft final-status checklist. | Do not attempt to bypass the decision or use third-party “unban” services.[3] |

## Final support handoff

When the selected status may have a review route, the final step offers two **user-controlled** actions. **Open official guidance** first shows a confirmation dialog and then opens the matched WhatsApp or Meta guidance in a new tab; it never sends the draft or submits an appeal. **Open email draft** opens the user’s local email client with an unaddressed draft only. The user must independently confirm that a recipient is published by an official WhatsApp source before adding it. The app never assumes an email address, sends mail, claims that email expedites a review, or implies a specific outcome. WhatsApp’s account-ban guidance states that contacting WhatsApp outside the review process does not expedite a decision.[3]

## Local development

Use Node.js 22 and pnpm 10 to match the project’s declared runtime. Install dependencies and start the development server with the following commands:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

The standard production check runs type validation, tests, and the optimized build separately:

```bash
pnpm test
pnpm check
pnpm build
pnpm start
```

## Deployment contract

The server binds to `0.0.0.0` and reads its listener from `PORT`, allowing compatible Node.js hosts to assign the public port. Render documents that web services must bind on `0.0.0.0` and recommends the `PORT` environment variable; its native web-service flow accepts a build command and a start command.[1] Heroku recognizes a Node application from a root `package.json`, supports a `Procfile` or `start` script for the web process, and requires that process to bind to the platform-provided `PORT`.[2]

| Host | Project file included | Build command | Start command | Notes |
| --- | --- | --- | --- | --- |
| Render | `render.yaml` | `pnpm install --frozen-lockfile && pnpm build` | `pnpm start` | Connect the repository as a Web Service. The manifest sets `NODE_ENV=production` and a `/` health check. |
| Heroku and compatible buildpack hosts | `Procfile`, `app.json` | Handled by the Node buildpack through `heroku-postbuild` | `pnpm start` | Create an app, set config vars in the host dashboard, and push the main branch. |
| Fly.io, Railway, DigitalOcean App Platform, or generic Node hosts | No host-specific file is needed | `pnpm install --frozen-lockfile && pnpm build` | `pnpm start` | Configure Node 22, set `NODE_ENV=production`, and let the host supply `PORT`. |

### Render

Create a new **Web Service** from the connected repository. Render automatically reads `render.yaml`; alternatively, set the build command to `pnpm install --frozen-lockfile && pnpm build` and the start command to `pnpm start`. Do not manually set `PORT` unless the platform requires an override. The generated service must be publicly reachable only if a public customer-facing site is intended.[1]

### Heroku-compatible platforms

The repository includes a `Procfile` declaring the web process and an `app.json` manifest. On Heroku, create an application and push the branch to its Git remote:

```bash
heroku create blaze-tech-appeal-assistant
heroku config:set NODE_ENV=production
git push heroku main
```

Use the host’s configuration dashboard or CLI for configuration values. Never commit `.env` files, access tokens, or secret values to the repository.

## Environment variables

The deployed public interface does not need credentials, database access, or an external AI provider. `NODE_ENV=production` is the only application value set by the manifests, while `PORT` is runtime-provided by most Node platforms.

| Variable | Required to run this public build | Purpose | Security guidance |
| --- | --- | --- | --- |
| `NODE_ENV` | Yes | Enables production asset serving and production security headers. | Set to `production` in the deployment dashboard. |
| `PORT` | Host-provided | Selects the HTTP listener. | Do not hard-code it; let the platform inject it. |
| `DATABASE_URL` | No | Reserved for a future persistence feature; unused by the appeal builder. | Do not add case details to a database without a separate privacy assessment. |
| `JWT_SECRET`, `VITE_APP_ID`, `OAUTH_SERVER_URL` | No | Reserved template values for an opt-in login flow; unused in the current public interface. | If authentication is added later, generate secrets in the host manager and rotate them if exposed. |
| `BUILT_IN_FORGE_API_KEY`, `BUILT_IN_FORGE_API_URL` | No | Manus platform integration values; unused by the current public interface. | Never expose server-only values through `VITE_` variables or client bundles. |

## Operational safeguards

The production server disables the `X-Powered-By` header, applies content-type, framing, referrer, permissions, transport, and content-security headers, binds to the supplied port on all interfaces, and limits JSON and URL-encoded requests to 64 KB. The local form data is held in React state only, and the interface has no application endpoint that accepts or saves appeal cases. The project also supports `prefers-reduced-motion`, so decorative glow movement and other nonessential animation are suppressed for users who request less motion.

Before any future change that introduces sign-in, databases, uploads, analytics, third-party support APIs, or scheduled jobs, conduct a privacy/security review and update this document. Treat account ownership, verification codes, and message content as sensitive information.

## References

[1]: https://render.com/docs/web-services "Render — Web Services"
[2]: https://devcenter.heroku.com/articles/deploying-nodejs "Heroku — Deploying Node.js Apps"
[3]: https://faq.whatsapp.com/465883178708358 "WhatsApp Help Center — About account bans"
[4]: https://faq.whatsapp.com/1848531392146538 "WhatsApp Help Center — About temporarily banned accounts"
[5]: https://faq.whatsapp.com/717472490411581 "WhatsApp Help Center — About restricted accounts"
[6]: https://faq.whatsapp.com/1064395290901991 "WhatsApp Help Center — About account bans for unofficial apps"
[7]: https://faq.whatsapp.com/857670441897710 "WhatsApp Help Center — About account bans for previously owned phone numbers"
[8]: https://faq.whatsapp.com/723378546580115 "WhatsApp Help Center — About account bans on the WhatsApp Business app"
