# HIMALOOM storefront + commerce scaffold

This workspace contains the supplied HIMALOOM logo, a responsive customer storefront, an admin workspace, and a same-origin Python/SQLite API. The logo at `assets/himaloom-logo.png` is used directly; its image is not redrawn or recolored.

## Recommended production platform

**Shopify is the recommended hosted commerce platform** for the intended international, broad-catalog store. It provides managed checkout, supported customer accounts, payments/tax/shipping extensions, and a product/order admin; it reduces the security and operations burden of building commerce infrastructure. Tradeoffs include recurring platform/app costs, provider availability by market, and less control over some platform workflows.

No Shopify store or credentials were supplied, so this project does **not** pretend to be connected to Shopify. Instead it includes a first-party account/API scaffold so the main catalog and authentication workflows can be exercised locally. That scaffold is not a replacement for a hosted production commerce service.

## Run locally

Requires Python 3.11+; there are no Python package dependencies.

```powershell
python --version
python server.py
```

Open <http://localhost:8000>. Use a web server rather than opening `index.html` directly for account/API functionality. Static browsing still works from a file preview, but server-backed accounts, admin, product persistence and guest-cart sync require the Python server.

Create an administrator in a separate terminal (or before starting the server):

```powershell
python server.py --create-admin
```

The CLI prompts for an email and a password of at least 16 characters. Alternatively, set `HIMALOOM_ADMIN_EMAIL` and `HIMALOOM_ADMIN_PASSWORD` in the server environment; the password remains server-side. Sign in at <http://localhost:8000/admin.html>. Do not publish the preview admin URL as a substitute for staff access controls.

### Docker option

```powershell
Copy-Item .env.example .env
# Set a unique HIMALOOM_ADMIN_EMAIL and HIMALOOM_ADMIN_PASSWORD in .env.
docker compose up --build
```

Compose persists SQLite in the named Docker volume `himaloom_data`. Keep that volume when updating the container and back it up securely; it is not a project `./data` folder. The example file has no usable credentials; replace every example value before deployment.

## Configuration

Environment variables are read by the Python process; `.env.example` is a template, not an auto-loaded file.

| Variable | Purpose |
| --- | --- |
| `HIMALOOM_ENV` | `development` enables a development-only password-reset link in the API/log. Set `production` to suppress it. |
| `HIMALOOM_HOST`, `HIMALOOM_PORT` | Bind address and port. Default is local-only `127.0.0.1:8000`; containers set `0.0.0.0`. |
| `HIMALOOM_DATA_DIR` / `HIMALOOM_DB_PATH` | Persistent database location. |
| `HIMALOOM_ADMIN_EMAIL`, `HIMALOOM_ADMIN_PASSWORD` | Optional server-only administrator bootstrap. |
| `HIMALOOM_PUBLIC_URL` | Public HTTPS URL used in password-reset emails, e.g. `https://shop.example.com`. Configure this in production. |
| `HIMALOOM_SECURE_COOKIES` | Set to `1` behind HTTPS to add the `Secure` cookie attribute. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Optional SMTP password-reset and order-status email hook. No email is sent without SMTP configuration. |

Never put payment secrets, SMTP credentials, session tokens or admin passwords in browser JavaScript, HTML, product content or store settings. Use the hosting provider's secret manager/environment.

## What works in this scaffold

- Responsive storefront, supplied HIMALOOM logo, broad editable department/subcategory navigation, search suggestions, collection/category filtering, sorting, product details, sample galleries, and useful empty states.
- Product/category/collection content is served from SQLite and editable from `/admin.html`. Product status, images/alt text, variants, sample pricing, ordering, inventory, supplier fields and fulfillment status are persisted. Supplier/SKU/stock/fulfillment fields are admin-only and omitted from public catalog responses. Admin category and collection records can be reordered, edited and archived.
- Product detail URLs use `/products/{slug}`. The Python server supplies a canonical URL and Product JSON-LD without inventing availability, stock or an offer. The preview's `noindex,nofollow` metadata must be deliberately revisited before launch.
- Guest browsing and cart, quantity/removal controls, illustrative subtotal and explicit unconfigured shipping/tax/duty totals. The browser cart is preserved through sign-in; customer carts are merged by product/variant and quantity is capped server-side. A guest may reach the checkout **preview** without an account.
- Working first-party customer registration, sign-in/out, profile updates, saved-address add/edit/delete, and account order-history API. Passwords are PBKDF2-SHA256 hashes, not plaintext. Opaque random sessions are stored hashed in SQLite and delivered in `HttpOnly; SameSite=Lax` cookies. Customer API queries are scoped to the authenticated customer.
- Password reset tokens are random, hashed at rest, one-use, and expire after one hour. With SMTP configured, the reset link is emailed. In development, a test link is returned to the requester and logged; production mode suppresses that development link.
- Staff/admin authorization is enforced server-side. Product/category/collection CRUD, archive, order-list/status update endpoints and editable non-secret store settings are provided.
- Database seed content is clearly illustrative. Sample products and prices are **not for sale**; inventory starts at zero. The project does not seed fake orders, ratings, reviews or customer testimonials.
- English/Arabic UI preparation and RTL document direction; region choices for UK, USA, Australia, UAE and other international destinations; GBP, USD, AUD and AED display options.

## Deliberately not live

- **No checkout/order placement or payment capture.** `POST /api/orders` returns `503` until a verified commerce/payment implementation is chosen and connected. The checkout form is a preview only and does not collect or save address/payment data.
- **No payment, tax, shipping-rate, duty, live exchange-rate, supplier, carrier or fulfillment integration.** Totals are subtotal-only. Currency multipliers are explicitly illustrative; they do not represent exchange rates or localized checkout.
- **No real newsletter subscription or contact inbox.** Marketing consent is optional and unchecked; the existing newsletter/contact forms are preview-only.
- SMTP is only an optional email hook and must be configured/tested. It is not enabled in a fresh setup.
- The included API uses the Python standard-library HTTP server and SQLite for a simple single-instance scaffold. It has no TLS termination, managed database, durable distributed rate limiter, payment compliance layer, backups service, account email verification or production monitoring. Put it behind a maintained HTTPS reverse proxy for private testing; for live commerce, migrate checkout/customer/order authority to Shopify or another reviewed commerce provider.

## Database and schema

On first start the server creates `data/himaloom.sqlite3`, applies the initial version-1 schema, and seeds editable sample content from `seed-data.json`. Tables cover categories/subcategories, collections and membership, products, variants, product images, inventory movements, customers, addresses, sessions, password resets, guest/customer carts, orders and line items, discounts, and store settings.

`schema_migrations` and SQLite `user_version` identify the schema version. The initial schema is declared in `SCHEMA` in `server.py`; future schema changes should be added as numbered, forward-only migrations before increasing the version. Back up the DB before applying schema or hosting changes. For multiple application instances, use a managed relational database and shared session/rate-limit infrastructure.

## API overview

- Public: `GET /api/health`, `/api/storefront`, `/api/products?q=&category=&subcategory=&sort=&page=`, `/api/products/{slug}`, `/api/cart`
- Customer: `POST /api/auth/register`, `/login`, `/logout`, `/forgot-password`, `/reset-password`; `GET /api/auth/me`; `GET|POST /api/account/profile`; `GET|POST|DELETE /api/account/addresses`; `GET /api/account/orders`
- Admin (admin role required): `/api/admin/products`, `/categories`, `/collections`, `/orders`, `/settings`
- `POST /api/orders` is intentionally unavailable until a real commerce/checkout provider is integrated.

Mutation routes validate JSON, reject cross-origin browser requests, require a session for customer/admin data, and return generic internal errors. Login, registration and reset requests have in-process rate limits; those limits are not shared across multiple workers.

## Admin guide

1. Start the server and create an administrator account.
2. Open `/admin.html` and sign in with that admin account (customer accounts have no staff role).
3. Use **Products** to create/edit catalog entries, variants, images, sample price, category, display order and internal supplier/fulfillment fields. Set status to **Sample placeholder** for editable preview items. Only publish confirmed listing details.
4. Use **Categories** to create and organize parent/child categories. Archive is blocked while products still reference that category.
5. Use **Collections** to organize products. Best Sellers is an empty editable example; do not populate it without verified sales evidence.
6. Use **Orders** after a commerce provider has been integrated. The scaffold will not create paid orders.
7. Use **Store settings** for configurable market/display/policy placeholders. Credentials are rejected here and must remain in server environment variables.

## Before accepting real orders

Confirm the niche and catalog; rights to every product photo; supplier authorization and fulfillment responsibilities; product identity/claims/specifications, variants, compliance and prices; inventory behavior; legal seller and support contact; destinations and shipping/dispatch/delivery terms; taxes, duties, consumer returns and refund rules for each market; payment methods, settlement currencies and fraud/chargeback handling; customer/privacy notices, retention and consent; live currency/localization rules; approved Arabic translations; email delivery and support workflow. Connect and test the selected platform, checkout, payment, tax, shipping, email, analytics/consent and fulfillment integrations in their own environments before enabling publication or removing the preview notice.

## Verification note

Run the included API tests with:

```powershell
python -m unittest discover -s tests -v
```

This workspace does not have an installed Python, Node.js or .NET runtime. The storefront, account and admin shells render in the browser preview, but backend requests cannot run from that file preview. The HTTP server, SQLite initialization, API tests, authentication/reset emails, admin CRUD and checkout restriction endpoint remain unexecuted here. Install Python 3.11+ and run the setup and tests before relying on any flow. No payment, tax, shipping or email integration is claimed as verified or live.
