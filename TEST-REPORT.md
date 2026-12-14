# HIMALOOM Website Test Report

**Test date:** 14 December 2026  
**Result:** Passed for the local preview scaffold, with one cart issue fixed during testing.

## Test environment

- Python 3.12.10 on Windows; local Python/SQLite server with a fresh, isolated test database.
- Storefront and admin pages tested in the in-app Chromium browser.
- No production store, customer data, payment provider or live commerce account was used.

## Automated API tests

Command: `python -B -m unittest discover -s tests -v`

**5 tests passed.** They cover:

- Customer registration, profiles, address ownership and default-address handling.
- Guest-cart merging and cart validation.
- Password-reset token use and the disabled order endpoint (`POST /api/orders` returns `503`).
- Customer/admin authorization and admin product, inventory, collection, category and settings behavior.
- Filtering private catalog fields and blocking dotfiles/source files from static serving.

Python syntax checks for `server.py` and `tests/test_server.py` also passed.

## Browser smoke tests

- Storefront loaded with 15 category records, 2 collections and 13 sample products. The health and storefront APIs returned `200`; sample/preview notices were visible, and public catalog responses omitted supplier, SKU, inventory and fulfillment fields.
- A product with options opened its detail page. Attempting to add it without choosing an option now leaves the bag unchanged, focuses the option selector and displays a prompt. Selecting the sample option added the line to the demo bag and synced it to the server (`200`).
- The checkout preview clearly states that checkout is inactive. Its form advanced to the delivery/payment preview, which showed unconfigured shipping, taxes and payment methods. Finishing displayed: “Preview complete — no order was placed and no payment was taken.” The browser made no order request.
- Admin sign-in succeeded with a temporary test account. Products, categories, collections, orders and settings panels rendered. A sample product was created and edited through the admin UI; the public product response reflected the edit and did not expose internal fields.
- No browser console errors, failed browser requests or broken loaded images were observed. At the tested 912 × 626 browser viewport, the storefront had no horizontal overflow.
- Lighthouse homepage audits: **Accessibility 100, Best Practices 100, SEO 100**; no reported audit failures.

## Issue found and fixed

The product detail page previously allowed adding a product with required options before an option was selected. This could leave a local-only cart line that the API rejected. `app.js` now validates the selection, displays the existing option prompt and focuses the selector. The missing-option and successful-sync cases were both retested.

## Not verified / launch conditions

- Mobile/tablet device emulation, external security testing, production deployment and real email delivery were not tested.
- Payment processing, tax calculation, shipping rates, order placement, fulfillment and Shopify or other provider integrations remain unconfigured. Real checkout is intentionally disabled.
- Products, prices, stock and policy/shipping content remain illustrative placeholders. Confirm launch content and market-specific legal/commercial details before publishing.
