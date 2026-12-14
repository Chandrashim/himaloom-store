#!/usr/bin/env python3
"""HIMALOOM storefront API and local SQLite scaffold (Python standard library only)."""
from __future__ import annotations

import base64
import hashlib
import hmac
import html
import json
import logging
import mimetypes
import os
import re
import secrets
import smtplib
import sqlite3
import sys
import time
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from email.message import EmailMessage
from getpass import getpass
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

from integrations.contracts import INTEGRATIONS, IntegrationNotConfigured

ROOT = Path(__file__).resolve().parent
SEED_FILE = ROOT / "seed-data.json"
DATA_DIR = Path(os.environ.get("HIMALOOM_DATA_DIR", ROOT / "data")).resolve()
DB_PATH = Path(os.environ.get("HIMALOOM_DB_PATH", DATA_DIR / "himaloom.sqlite3")).resolve()
APP_ENV = os.environ.get("HIMALOOM_ENV", "development").lower()
SESSION_COOKIE = "himaloom_session"
GUEST_COOKIE = "himaloom_guest_cart"
SESSION_SECONDS = 60 * 60 * 24 * 14
PASSWORD_ITERATIONS = 310_000
MAX_BODY = 1_000_000
STATIC_SUFFIXES = {".html", ".css", ".js", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff", ".woff2"}
LOG = logging.getLogger("himaloom")
RATE_BUCKETS: dict[str, list[float]] = {}

SCHEMA = """
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN ('customer','admin')),
  marketing_consent INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS password_resets (
  token_hash TEXT PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  used INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS addresses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  line1 TEXT NOT NULL,
  line2 TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL,
  region TEXT NOT NULL DEFAULT '',
  postal_code TEXT NOT NULL,
  country_code TEXT NOT NULL,
  is_default INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  parent_id TEXT REFERENCES categories(id),
  name_json TEXT NOT NULL,
  description_json TEXT NOT NULL DEFAULT '{}',
  icon TEXT NOT NULL DEFAULT 'spark',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  editorial INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS collections (
  id TEXT PRIMARY KEY,
  name_json TEXT NOT NULL,
  description_json TEXT NOT NULL DEFAULT '{}',
  slug TEXT NOT NULL UNIQUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS collection_products (
  collection_id TEXT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(collection_id, product_id)
);
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name_json TEXT NOT NULL,
  description_json TEXT NOT NULL DEFAULT '{}',
  specifications_json TEXT NOT NULL DEFAULT '{}',
  care_json TEXT NOT NULL DEFAULT '{}',
  category_id TEXT NOT NULL REFERENCES categories(id),
  subcategory_id TEXT REFERENCES categories(id),
  price_minor INTEGER NOT NULL DEFAULT 0 CHECK(price_minor >= 0),
  currency TEXT NOT NULL DEFAULT 'USD',
  status TEXT NOT NULL DEFAULT 'sample' CHECK(status IN ('draft','sample','published','archived')),
  is_sample INTEGER NOT NULL DEFAULT 1,
  featured INTEGER NOT NULL DEFAULT 0,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS variants (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  sku TEXT NOT NULL DEFAULT '',
  options_json TEXT NOT NULL DEFAULT '{}',
  price_minor INTEGER,
  inventory INTEGER NOT NULL DEFAULT 0,
  supplier_name TEXT NOT NULL DEFAULT '',
  supplier_sku TEXT NOT NULL DEFAULT '',
  fulfillment_status TEXT NOT NULL DEFAULT 'unconfigured',
  is_active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS product_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt_json TEXT NOT NULL DEFAULT '{}',
  display_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS inventory_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  variant_id TEXT NOT NULL REFERENCES variants(id) ON DELETE CASCADE,
  quantity_delta INTEGER NOT NULL,
  reason TEXT NOT NULL,
  reference TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS carts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER UNIQUE REFERENCES customers(id) ON DELETE CASCADE,
  guest_key TEXT UNIQUE,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS cart_items (
  cart_id INTEGER NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id),
  variant TEXT NOT NULL DEFAULT '',
  quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 99),
  PRIMARY KEY(cart_id, product_id, variant)
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  customer_id INTEGER REFERENCES customers(id),
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  payment_status TEXT NOT NULL DEFAULT 'unpaid',
  fulfillment_status TEXT NOT NULL DEFAULT 'unfulfilled',
  currency TEXT NOT NULL DEFAULT 'USD',
  subtotal_minor INTEGER NOT NULL DEFAULT 0,
  shipping_minor INTEGER NOT NULL DEFAULT 0,
  tax_minor INTEGER NOT NULL DEFAULT 0,
  duties_minor INTEGER NOT NULL DEFAULT 0,
  discount_minor INTEGER NOT NULL DEFAULT 0,
  total_minor INTEGER NOT NULL DEFAULT 0,
  shipping_address_json TEXT NOT NULL DEFAULT '{}',
  supplier_reference TEXT NOT NULL DEFAULT '',
  customer_note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT,
  variant_id TEXT,
  product_name TEXT NOT NULL,
  variant_name TEXT NOT NULL DEFAULT '',
  quantity INTEGER NOT NULL,
  unit_price_minor INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS discounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE COLLATE NOCASE,
  kind TEXT NOT NULL CHECK(kind IN ('percentage','fixed')),
  value INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  is_active INTEGER NOT NULL DEFAULT 0,
  starts_at TEXT,
  ends_at TEXT,
  usage_limit INTEGER,
  usage_count INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS store_settings (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY,
  description TEXT NOT NULL,
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id, status, display_order);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);
"""


class ClosingConnection(sqlite3.Connection):
    """Commit or roll back on context exit, then always release the DB handle."""

    def __exit__(self, exc_type, exc_value, traceback):
        try:
            return super().__exit__(exc_type, exc_value, traceback)
        finally:
            self.close()


def db_connect() -> sqlite3.Connection:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH, timeout=15, factory=ClosingConnection)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA busy_timeout = 15000")
    return connection


def json_dump(value: object) -> str:
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def json_load(value: str | None, fallback: object = None) -> object:
    try:
        return json.loads(value or "")
    except (ValueError, TypeError):
        return {} if fallback is None else fallback


def contains_sensitive_setting_key(value: object) -> bool:
    if isinstance(value, dict):
        for key, child in value.items():
            normalized = re.sub(r"[^a-z0-9]", "", str(key).lower())
            if any(marker in normalized for marker in (
                "password", "secret", "token", "credential", "authorization", "apikey", "oauth",
            )) or normalized.endswith("key"):
                return True
            if contains_sensitive_setting_key(child):
                return True
    elif isinstance(value, list):
        return any(contains_sensitive_setting_key(item) for item in value)
    return False


def localized(value: object) -> dict:
    if isinstance(value, dict):
        return value
    return {"en": str(value or "")}


def slug_part(value: str) -> str:
    value = value.lower().strip()
    value = re.sub(r"[^a-z0-9]+", "-", value).strip("-")
    return value[:70] or secrets.token_hex(4)


def bounded_int(value: object, label: str, default: int = 0, minimum: int = -100_000,
                maximum: int = 100_000) -> int:
    if value is None or value == "":
        value = default
    try:
        result = int(value)
    except (TypeError, ValueError, OverflowError):
        raise ValueError(f"{label} must be a whole number.")
    if not minimum <= result <= maximum:
        raise ValueError(f"{label} is outside the allowed range.")
    return result


def seed_database() -> None:
    with db_connect() as conn:
        conn.executescript(SCHEMA)
        current_version = conn.execute("SELECT COALESCE(MAX(version),0) FROM schema_migrations").fetchone()[0]
        if current_version > 1:
            raise RuntimeError("Database schema is newer than this application.")
        conn.execute(
            "INSERT OR IGNORE INTO schema_migrations(version,description) VALUES(1,'Initial HIMALOOM catalog, account and order schema')"
        )
        conn.execute("PRAGMA user_version=1")
        if conn.execute("SELECT COUNT(*) FROM categories").fetchone()[0] == 0:
            seed = json.loads(SEED_FILE.read_text(encoding="utf-8"))
            for category in seed["categories"]:
                conn.execute(
                    """INSERT INTO categories(id,parent_id,name_json,description_json,icon,display_order,is_active,editorial)
                       VALUES(?,NULL,?,?,?,?,1,?)""",
                    (category["id"], json_dump(category["name"]), json_dump(category.get("description", {})),
                     category.get("icon", "spark"), category.get("sortOrder", 0), int(category.get("editorial", False))),
                )
                for index, child_name in enumerate(category.get("subcategories", []), start=1):
                    child_id = f'{category["id"]}-{slug_part(child_name)}'
                    conn.execute(
                        """INSERT INTO categories(id,parent_id,name_json,description_json,icon,display_order,is_active,editorial)
                           VALUES(?,?,?,?,?,?,1,0)""",
                        (child_id, category["id"], json_dump({"en": child_name}), "{}", category.get("icon", "spark"), index),
                    )
            for index, product in enumerate(seed["products"], start=1):
                category_id = product["category"]
                sub_name = product.get("subcategory", "")
                sub = conn.execute(
                    "SELECT id FROM categories WHERE parent_id=? AND lower(json_extract(name_json,'$.en'))=lower(?)",
                    (category_id, sub_name),
                ).fetchone() if sub_name else None
                price = round(float(product.get("priceUSD", 0)) * 100)
                conn.execute(
                    """INSERT INTO products
                       (id,slug,name_json,description_json,specifications_json,care_json,category_id,subcategory_id,
                        price_minor,currency,status,is_sample,featured,display_order)
                       VALUES(?,?,?,?,?,?,?,?,?,'USD','sample',1,?,?)""",
                    (product["id"], product["slug"], json_dump(product["name"]), json_dump(product["description"]),
                     json_dump(product.get("specifications", {})), json_dump(product.get("care", {})), category_id,
                     sub["id"] if sub else None, price, int(index <= 4), index),
                )
                images = product.get("gallery") or [product.get("image", "assets/product-placeholder.svg")]
                for image_order, image_url in enumerate(images):
                    conn.execute(
                        "INSERT INTO product_images(product_id,url,alt_json,display_order) VALUES(?,?,?,?)",
                        (product["id"], image_url, json_dump(product.get("alt", {})), image_order),
                    )
                variant_info = product.get("variants") or {}
                for option_index, title in enumerate(variant_info.get("options", []), start=1):
                    variant_id = f'{product["id"]}-option-{option_index}'
                    conn.execute(
                        """INSERT INTO variants(id,product_id,title,sku,options_json,inventory,fulfillment_status)
                           VALUES(?,?,?,?,?,0,'unconfigured')""",
                        (variant_id, product["id"], title, "", json_dump({"option": title})),
                    )
                conn.execute(
                    """INSERT OR IGNORE INTO inventory_transactions(variant_id,quantity_delta,reason,reference)
                       SELECT id,0,'sample seed','' FROM variants WHERE product_id=?""",
                    (product["id"],),
                )
            for collection_id, title, order in (
                ("new-arrivals", "New Arrivals", 1),
                ("best-sellers", "Best Sellers", 2),
            ):
                conn.execute(
                    "INSERT INTO collections(id,name_json,description_json,slug,display_order,is_active) VALUES(?,?,? ,?,?,1)",
                    (collection_id, json_dump({"en": title}), json_dump({"en": "Editable collection placeholder; no sales claims are made."}), collection_id, order),
                )
            for key, value in seed.get("settings", {}).items():
                conn.execute("INSERT INTO store_settings(key,value_json) VALUES(?,?)", (key, json_dump(value)))
            LOG.info("Seeded SQLite catalog with sample-only products and editable categories.")
        conn.execute("DELETE FROM sessions WHERE expires_at < ?", (int(time.time()),))

    admin_email = os.environ.get("HIMALOOM_ADMIN_EMAIL", "").strip().lower()
    admin_password = os.environ.get("HIMALOOM_ADMIN_PASSWORD", "")
    if admin_email and admin_password:
        create_or_update_admin(admin_email, admin_password)


def password_hash(password: str) -> str:
    salt = secrets.token_bytes(16)
    derived = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, PASSWORD_ITERATIONS)
    return "pbkdf2_sha256${}${}${}".format(
        PASSWORD_ITERATIONS,
        base64.urlsafe_b64encode(salt).decode("ascii").rstrip("="),
        base64.urlsafe_b64encode(derived).decode("ascii").rstrip("="),
    )


def verify_password(password: str, stored: str) -> bool:
    try:
        algorithm, iteration_text, salt_text, digest_text = stored.split("$", 3)
        if algorithm != "pbkdf2_sha256":
            return False
        iterations = int(iteration_text)
        if iterations < 100_000 or iterations > 2_000_000:
            return False
        salt = base64.urlsafe_b64decode(salt_text + "=" * (-len(salt_text) % 4))
        expected = base64.urlsafe_b64decode(digest_text + "=" * (-len(digest_text) % 4))
        actual = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, iterations)
        return hmac.compare_digest(actual, expected)
    except (ValueError, TypeError):
        return False


def token_digest(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def create_or_update_admin(email: str, password: str) -> None:
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email) or len(password) < 16:
        raise ValueError("Use a valid admin email and a password with at least 16 characters.")
    with db_connect() as conn:
        row = conn.execute("SELECT id FROM customers WHERE email=?", (email,)).fetchone()
        if row:
            conn.execute("UPDATE customers SET role='admin',password_hash=? WHERE id=?", (password_hash(password), row["id"]))
        else:
            conn.execute(
                "INSERT INTO customers(name,email,password_hash,role) VALUES(?,?,?,'admin')",
                ("HIMALOOM Store Admin", email, password_hash(password)),
            )


def send_email(to_email: str, subject: str, body: str) -> bool:
    host = os.environ.get("SMTP_HOST", "").strip()
    if not host:
        return False
    message = EmailMessage()
    message["From"] = os.environ.get("SMTP_FROM", "store@example.invalid")
    message["To"] = to_email
    message["Subject"] = subject
    message.set_content(body)
    port = int(os.environ.get("SMTP_PORT", "587"))
    timeout = float(os.environ.get("SMTP_TIMEOUT", "10"))
    with smtplib.SMTP(host, port, timeout=timeout) as smtp:
        smtp.starttls()
        smtp_user = os.environ.get("SMTP_USER", "")
        smtp_password = os.environ.get("SMTP_PASSWORD", "")
        if smtp_user:
            smtp.login(smtp_user, smtp_password)
        smtp.send_message(message)
    return True


def check_rate(handler: BaseHTTPRequestHandler, key: str, limit: int = 8, window: int = 900) -> bool:
    now = time.time()
    address = handler.client_address[0] if handler.client_address else "unknown"
    bucket_key = f"{address}:{key}"
    stamps = [stamp for stamp in RATE_BUCKETS.get(bucket_key, []) if now - stamp < window]
    if len(stamps) >= limit:
        RATE_BUCKETS[bucket_key] = stamps
        return False
    stamps.append(now)
    RATE_BUCKETS[bucket_key] = stamps
    return True


def safe_customer(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "name": row["name"],
        "email": row["email"],
        "role": row["role"],
        "marketingConsent": bool(row["marketing_consent"]),
        "createdAt": row["created_at"],
    }


def customer_addresses(conn: sqlite3.Connection, customer_id: int) -> list[dict]:
    rows = conn.execute("SELECT * FROM addresses WHERE customer_id=? ORDER BY is_default DESC,id", (customer_id,)).fetchall()
    return [{
        "id": row["id"], "firstName": row["first_name"], "lastName": row["last_name"],
        "line1": row["line1"], "line2": row["line2"], "city": row["city"],
        "region": row["region"], "postalCode": row["postal_code"],
        "countryCode": row["country_code"], "isDefault": bool(row["is_default"]),
    } for row in rows]


def _localized_names(value: object) -> dict:
    result = localized(value)
    result.setdefault("en", "")
    return result


def list_categories(conn: sqlite3.Connection, include_inactive: bool = False) -> list[dict]:
    where = "" if include_inactive else "WHERE is_active=1"
    roots = conn.execute(f"SELECT * FROM categories {where} AND parent_id IS NULL ORDER BY display_order,id" if where else
                         "SELECT * FROM categories WHERE parent_id IS NULL ORDER BY display_order,id").fetchall()
    output = []
    for root in roots:
        children = conn.execute(
            "SELECT * FROM categories WHERE parent_id=? " + ("" if include_inactive else "AND is_active=1 ") + "ORDER BY display_order,id",
            (root["id"],),
        ).fetchall()
        output.append({
            "id": root["id"], "name": json_load(root["name_json"], {"en": ""}),
            "description": json_load(root["description_json"], {}),
            "icon": root["icon"], "editorial": bool(root["editorial"]),
            "parentId": None, "sortOrder": root["display_order"], "active": bool(root["is_active"]),
            "subcategories": [{
                "id": child["id"], "name": json_load(child["name_json"], {"en": ""}),
                "description": json_load(child["description_json"], {}),
                "parentId": root["id"], "icon": child["icon"],
                "sortOrder": child["display_order"], "active": bool(child["is_active"]),
            } for child in children],
        })
    return output


def _product_record(conn: sqlite3.Connection, row: sqlite3.Row, include_internal: bool = False) -> dict:
    images = conn.execute("SELECT * FROM product_images WHERE product_id=? ORDER BY display_order,id", (row["id"],)).fetchall()
    variants = conn.execute("SELECT * FROM variants WHERE product_id=? AND is_active=1 ORDER BY id", (row["id"],)).fetchall()
    options = [variant["title"] for variant in variants if variant["title"]]
    category = conn.execute("SELECT name_json FROM categories WHERE id=?", (row["category_id"],)).fetchone()
    record = {
        "id": row["id"], "slug": row["slug"], "name": json_load(row["name_json"], {"en": ""}),
        "category": row["category_id"], "subcategory": row["subcategory_id"] or "",
        "categoryName": json_load(category["name_json"], {}) if category else {},
        "priceUSD": row["price_minor"] / 100, "currency": row["currency"],
        "status": row["status"], "sample": bool(row["is_sample"]), "featured": bool(row["featured"]),
        "sortOrder": row["display_order"],
        "image": images[0]["url"] if images else "assets/product-placeholder.svg",
        "gallery": [image["url"] for image in images],
        "alt": json_load(images[0]["alt_json"], {}) if images else {},
        "description": json_load(row["description_json"], {}),
        "specifications": json_load(row["specifications_json"], {}),
        "care": json_load(row["care_json"], {}),
        "variants": {"label": {"en": "Option"}, "options": options} if options else None,
    }
    if include_internal:
        base_sku = variants[0]["sku"] if variants else ""
        if len(options) > 1 and base_sku:
            suffix = f"-{slug_part(variants[0]['title'])}"
            if base_sku.endswith(suffix):
                base_sku = base_sku[:-len(suffix)]
        record.update({
            "inventory": sum(variant["inventory"] for variant in variants),
            "inventoryPerVariant": variants[0]["inventory"] if variants else 0,
            "sku": base_sku,
            "supplier": variants[0]["supplier_name"] if variants else "",
            "supplierSku": variants[0]["supplier_sku"] if variants else "",
            "fulfillmentStatus": variants[0]["fulfillment_status"] if variants else "unconfigured",
        })
    return record


def products_query(conn: sqlite3.Connection, query: str = "", category: str = "", subcategory: str = "",
                   sort: str = "featured", offset: int = 0, limit: int = 100,
                   include_hidden: bool = False, include_internal: bool = False) -> tuple[list[dict], int]:
    filters = []
    values: list[object] = []
    if not include_hidden:
        filters.append("p.status IN ('sample','published')")
    if category:
        filters.append("(p.category_id=? OR p.subcategory_id=?)")
        values.extend([category, category])
    if subcategory:
        filters.append("p.subcategory_id=?")
        values.append(subcategory)
    if query:
        filters.append("(p.name_json LIKE ? OR p.description_json LIKE ? OR p.slug LIKE ?)")
        term = f"%{query[:100]}%"
        values.extend([term, term, term])
    where = " WHERE " + " AND ".join(filters) if filters else ""
    order_by = {
        "name": "json_extract(p.name_json,'$.en') COLLATE NOCASE ASC",
        "low": "p.price_minor ASC",
        "high": "p.price_minor DESC",
        "newest": "p.created_at DESC",
        "featured": "p.featured DESC,p.display_order ASC,p.created_at DESC",
    }.get(sort, "p.featured DESC,p.display_order ASC,p.created_at DESC")
    count = conn.execute("SELECT COUNT(*) FROM products p" + where, values).fetchone()[0]
    rows = conn.execute("SELECT p.* FROM products p" + where + f" ORDER BY {order_by} LIMIT ? OFFSET ?",
                        values + [max(1, min(limit, 100)), max(0, offset)]).fetchall()
    return [_product_record(conn, row, include_internal=include_internal) for row in rows], count


def list_collections(conn: sqlite3.Connection) -> list[dict]:
    rows = conn.execute("SELECT * FROM collections WHERE is_active=1 ORDER BY display_order,id").fetchall()
    return [{
        "id": row["id"], "slug": row["slug"], "name": json_load(row["name_json"], {}),
        "description": json_load(row["description_json"], {}),
        "products": [item["product_id"] for item in conn.execute(
            "SELECT product_id FROM collection_products WHERE collection_id=? ORDER BY display_order", (row["id"],)
        ).fetchall()],
    } for row in rows]


def get_settings(conn: sqlite3.Connection) -> dict:
    return {row["key"]: json_load(row["value_json"], {}) for row in
            conn.execute("SELECT key,value_json FROM store_settings ORDER BY key").fetchall()}


def get_public_settings(conn: sqlite3.Connection) -> dict:
    return {
        key: value for key, value in get_settings(conn).items()
        if not contains_sensitive_setting_key({key: value})
    }


def get_cart(conn: sqlite3.Connection, customer_id: int | None = None, guest_key: str | None = None) -> tuple[sqlite3.Row | None, list[dict]]:
    if customer_id:
        cart = conn.execute("SELECT * FROM carts WHERE customer_id=?", (customer_id,)).fetchone()
    else:
        cart = conn.execute("SELECT * FROM carts WHERE guest_key=?", (guest_key,)).fetchone() if guest_key else None
    if not cart:
        return None, []
    lines = conn.execute("SELECT product_id,variant,quantity FROM cart_items WHERE cart_id=? ORDER BY rowid", (cart["id"],)).fetchall()
    return cart, [{"key": f'{row["product_id"]}::{row["variant"]}', "id": row["product_id"],
                   "variant": row["variant"], "qty": row["quantity"]} for row in lines]


def ensure_cart(conn: sqlite3.Connection, customer_id: int | None = None, guest_key: str | None = None) -> sqlite3.Row:
    cart = conn.execute("SELECT * FROM carts WHERE customer_id=?" if customer_id else "SELECT * FROM carts WHERE guest_key=?",
                        (customer_id if customer_id else guest_key,)).fetchone()
    if cart:
        return cart
    cursor = conn.execute("INSERT INTO carts(customer_id,guest_key) VALUES(?,?)", (customer_id, guest_key))
    return conn.execute("SELECT * FROM carts WHERE id=?", (cursor.lastrowid,)).fetchone()


def valid_cart_lines(conn: sqlite3.Connection, values: object) -> list[tuple[str, str, int]]:
    if not isinstance(values, list):
        raise ValueError("Cart items must be a list.")
    clean = []
    for item in values[:100]:
        if not isinstance(item, dict):
            continue
        product_id = str(item.get("id", ""))[:100]
        variant = str(item.get("variant", ""))[:120]
        try:
            quantity = int(item.get("qty", 0))
        except (TypeError, ValueError):
            continue
        product = conn.execute("SELECT status FROM products WHERE id=?", (product_id,)).fetchone()
        if not product or product["status"] not in ("sample", "published") or not 1 <= quantity <= 99:
            continue
        active_options = conn.execute(
            "SELECT title FROM variants WHERE product_id=? AND is_active=1 AND title<>''", (product_id,)
        ).fetchall()
        option_titles = {row["title"] for row in active_options}
        if (variant and variant not in option_titles) or (not variant and option_titles):
            continue
        clean.append((product_id, variant, quantity))
    return clean


def replace_cart(conn: sqlite3.Connection, cart_id: int, items: object) -> list[dict]:
    clean = valid_cart_lines(conn, items)
    conn.execute("DELETE FROM cart_items WHERE cart_id=?", (cart_id,))
    for product_id, variant, quantity in clean:
        conn.execute(
            """INSERT INTO cart_items(cart_id,product_id,variant,quantity) VALUES(?,?,?,?)
               ON CONFLICT(cart_id,product_id,variant) DO UPDATE SET quantity=MIN(99,quantity+excluded.quantity)""",
            (cart_id, product_id, variant, quantity),
        )
    conn.execute("UPDATE carts SET updated_at=CURRENT_TIMESTAMP WHERE id=?", (cart_id,))
    return get_cart(conn, customer_id=conn.execute("SELECT customer_id FROM carts WHERE id=?", (cart_id,)).fetchone()["customer_id"],
                    guest_key=conn.execute("SELECT guest_key FROM carts WHERE id=?", (cart_id,)).fetchone()["guest_key"])[1]


def merge_cart(conn: sqlite3.Connection, customer_id: int, items: object) -> list[dict]:
    cart = ensure_cart(conn, customer_id=customer_id)
    for product_id, variant, quantity in valid_cart_lines(conn, items):
        conn.execute(
            """INSERT INTO cart_items(cart_id,product_id,variant,quantity) VALUES(?,?,?,?)
               ON CONFLICT(cart_id,product_id,variant) DO UPDATE SET quantity=MIN(99,quantity+excluded.quantity)""",
            (cart["id"], product_id, variant, quantity),
        )
    conn.execute("UPDATE carts SET updated_at=CURRENT_TIMESTAMP WHERE id=?", (cart["id"],))
    return get_cart(conn, customer_id=customer_id)[1]


class StoreHandler(BaseHTTPRequestHandler):
    server_version = "HIMALOOM-Store/0.1"

    def log_message(self, fmt: str, *args: object) -> None:
        LOG.info("%s - %s", self.client_address[0], fmt % args)

    def _send_json(self, status: int, data: object, headers: dict[str, str] | None = None) -> None:
        body = json_dump(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Content-Security-Policy", "default-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' https: data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'")
        for name, value in (headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def _set_session_cookie(self, token: str | None) -> None:
        secure = "; Secure" if os.environ.get("HIMALOOM_SECURE_COOKIES", "0") == "1" else ""
        if token:
            self.send_header("Set-Cookie", f"{SESSION_COOKIE}={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age={SESSION_SECONDS}{secure}")
        else:
            self.send_header("Set-Cookie", f"{SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0{secure}")

    def _set_guest_cookie(self, token: str) -> None:
        secure = "; Secure" if os.environ.get("HIMALOOM_SECURE_COOKIES", "0") == "1" else ""
        self.send_header("Set-Cookie", f"{GUEST_COOKIE}={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000{secure}")

    def _parse_body(self) -> dict:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise ValueError("Invalid request body.")
        if length < 0 or length > MAX_BODY:
            raise ValueError("Request body is too large.")
        if not length:
            return {}
        if "application/json" not in self.headers.get("Content-Type", ""):
            raise ValueError("Expected a JSON request.")
        try:
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, ValueError):
            raise ValueError("Invalid JSON.")
        if not isinstance(body, dict):
            raise ValueError("JSON body must be an object.")
        return body

    def _verify_origin(self) -> bool:
        origin = self.headers.get("Origin")
        if not origin:
            return True
        parsed = urlparse(origin)
        host = self.headers.get("Host", "")
        return parsed.netloc.lower() == host.lower() and parsed.scheme in ("http", "https")

    def _cookies(self) -> SimpleCookie:
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
        except Exception:
            pass
        return cookie

    def _session(self, conn: sqlite3.Connection) -> sqlite3.Row | None:
        cookie = self._cookies()
        morsel = cookie.get(SESSION_COOKIE)
        if not morsel:
            return None
        row = conn.execute(
            """SELECT c.* FROM sessions s JOIN customers c ON c.id=s.customer_id
               WHERE s.token_hash=? AND s.expires_at>?""",
            (token_digest(morsel.value), int(time.time())),
        ).fetchone()
        return row

    def _require_customer(self, conn: sqlite3.Connection) -> sqlite3.Row | None:
        customer = self._session(conn)
        if not customer:
            self._send_json(401, {"error": "Sign in to continue."})
            return None
        return customer

    def _require_admin(self, conn: sqlite3.Connection) -> sqlite3.Row | None:
        customer = self._session(conn)
        if not customer:
            self._send_json(401, {"error": "Sign in to continue."})
            return None
        if customer["role"] != "admin":
            self._send_json(403, {"error": "Administrator access is required."})
            return None
        return customer

    def _route(self) -> tuple[str, dict[str, list[str]]]:
        parsed = urlparse(self.path)
        return unquote(parsed.path), parse_qs(parsed.query)

    def do_GET(self) -> None:
        path, query = self._route()
        if path.startswith("/api/"):
            try:
                self._get_api(path, query)
            except Exception:
                LOG.exception("Unhandled GET API error on %s", path)
                self._send_json(500, {"error": "The request could not be completed."})
            return
        self._serve_static(path)

    def do_POST(self) -> None:
        if not self._verify_origin():
            self._send_json(403, {"error": "Request origin was not accepted."})
            return
        path, _ = self._route()
        try:
            body = self._parse_body()
            if path.startswith("/api/"):
                self._post_api(path, body)
            else:
                self._send_json(404, {"error": "Not found."})
        except ValueError as error:
            self._send_json(400, {"error": str(error)})
        except Exception:
            LOG.exception("Unhandled POST API error on %s", path)
            self._send_json(500, {"error": "The request could not be completed."})

    def do_PUT(self) -> None:
        self.do_POST()

    def do_PATCH(self) -> None:
        self.do_POST()

    def do_DELETE(self) -> None:
        self.do_POST()

    def _serve_static(self, path: str) -> None:
        relative = "index.html" if path in ("", "/") else path.lstrip("/")
        target = (ROOT / relative).resolve()
        if ROOT not in target.parents and target != ROOT:
            self.send_error(404)
            return
        if path.startswith("/products/"):
            slug = path[len("/products/"):].strip("/")
            with db_connect() as conn:
                product_row = conn.execute(
                    "SELECT * FROM products WHERE slug=? AND status IN ('sample','published')", (slug,)
                ).fetchone()
                if not product_row:
                    self.send_error(404)
                    return
                product = _product_record(conn, product_row)
            target = ROOT / "index.html"
            try:
                document = target.read_text(encoding="utf-8")
            except OSError:
                self.send_error(404)
                return
            title = str(product["name"].get("en", "HIMALOOM product"))[:200]
            description = str(product["description"].get("en", ""))[:300]
            base_url = os.environ.get("HIMALOOM_PUBLIC_URL", "http://localhost:8000").rstrip("/")
            canonical = f"{base_url}/products/{slug}"
            document = re.sub(r"<title>.*?</title>", f"<title>{html.escape(title)} — HIMALOOM</title>",
                              document, count=1, flags=re.IGNORECASE | re.DOTALL)
            document = re.sub(r'(<meta name="description" content=")[^"]*(">)',
                              lambda match: match.group(1) + html.escape(description, quote=True) + match.group(2),
                              document, count=1, flags=re.IGNORECASE)
            structured = {
                "@context": "https://schema.org",
                "@type": "Product",
                "name": title,
                "description": description,
                "image": [image if image.startswith(("http://", "https://")) else f"{base_url}/{image.lstrip('/')}"
                          for image in product.get("gallery", [])],
                "brand": {"@type": "Brand", "name": "HIMALOOM"},
            }
            jsonld = json_dump(structured).replace("</", "<\\/")
            canonical_markup = (
                f'<link rel="canonical" href="{html.escape(canonical, quote=True)}">'
                f'<script type="application/ld+json">{jsonld}</script>'
            )
            document = document.replace("</head>", canonical_markup + "</head>", 1)
            body = document.encode("utf-8")
        else:
            body = b""
        if target.is_dir():
            target = target / "index.html"
        try:
            relative_parts = target.relative_to(ROOT).parts
        except ValueError:
            self.send_error(404)
            return
        if any(part.startswith(".") for part in relative_parts):
            self.send_error(404)
            return
        if path.startswith("/products/"):
            mime = "text/html"
        elif not target.is_file() or (
            target.suffix.lower() not in STATIC_SUFFIXES and relative_parts != ("robots.txt",)
        ):
            self.send_error(404)
            return
        else:
            try:
                body = target.read_bytes()
            except OSError:
                self.send_error(404)
                return
            mime = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        self.send_response(200)
        self.send_header("Content-Type", mime + ("; charset=utf-8" if mime.startswith(("text/", "application/javascript")) else ""))
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Security-Policy", "default-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; img-src 'self' https: data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'")
        self.end_headers()
        self.wfile.write(body)

    def _get_api(self, path: str, query: dict[str, list[str]]) -> None:
        if path == "/api/health":
            self._send_json(200, {"ok": True, "environment": APP_ENV, "commerce": "scaffold"})
            return
        with db_connect() as conn:
            if path == "/api/storefront":
                products, _ = products_query(conn, limit=100)
                seed = json.loads(SEED_FILE.read_text(encoding="utf-8"))
                settings = get_public_settings(conn)
                self._send_json(200, {
                    "brand": settings.get("brand", seed["brand"]), "categories": list_categories(conn),
                    "products": products, "collections": list_collections(conn),
                    "settings": settings,
                    "previewNotice": {
                        "en": "Store preview · sample products and commercial settings require confirmation",
                        "ar": "معاينة المتجر · يجب تأكيد المنتجات التجريبية وإعدادات المتجر",
                    },
                })
                return
            if path == "/api/products":
                page = max(1, int((query.get("page") or ["1"])[0]))
                limit = max(1, min(100, int((query.get("limit") or ["24"])[0])))
                products, count = products_query(conn, (query.get("q") or [""])[0],
                                                 (query.get("category") or [""])[0],
                                                 (query.get("subcategory") or [""])[0],
                                                 (query.get("sort") or ["featured"])[0],
                                                 (page - 1) * limit, limit)
                self._send_json(200, {"items": products, "page": page, "limit": limit,
                                      "total": count, "pages": (count + limit - 1) // limit})
                return
            if path.startswith("/api/products/"):
                slug = path.rsplit("/", 1)[-1]
                row = conn.execute("SELECT * FROM products WHERE (slug=? OR id=?) AND status IN ('sample','published')",
                                   (slug, slug)).fetchone()
                if not row:
                    self._send_json(404, {"error": "Product not found."})
                else:
                    self._send_json(200, _product_record(conn, row))
                return
            if path == "/api/auth/me":
                customer = self._session(conn)
                if not customer:
                    self._send_json(200, {"customer": None, "cart": []})
                else:
                    self._send_json(200, {"customer": safe_customer(customer),
                                          "cart": get_cart(conn, customer_id=customer["id"])[1]})
                return
            if path == "/api/cart":
                customer = self._session(conn)
                guest = self._cookies().get(GUEST_COOKIE)
                if customer:
                    cart = get_cart(conn, customer_id=customer["id"])[1]
                elif guest:
                    cart = get_cart(conn, guest_key=token_digest(guest.value))[1]
                else:
                    cart = []
                self._send_json(200, {"items": cart})
                return
            if path == "/api/account/profile":
                customer = self._require_customer(conn)
                if customer:
                    self._send_json(200, {"customer": safe_customer(customer)})
                return
            if path == "/api/account/addresses":
                customer = self._require_customer(conn)
                if customer:
                    self._send_json(200, {"items": customer_addresses(conn, customer["id"])})
                return
            if path == "/api/account/orders":
                customer = self._require_customer(conn)
                if customer:
                    rows = conn.execute("SELECT * FROM orders WHERE customer_id=? ORDER BY created_at DESC",
                                        (customer["id"],)).fetchall()
                    self._send_json(200, {"items": [self._order_summary(conn, row) for row in rows]})
                return
            if path.startswith("/api/admin/"):
                admin = self._require_admin(conn)
                if not admin:
                    return
                self._get_admin(conn, path, query)
                return
        self._send_json(404, {"error": "Not found."})

    def _post_api(self, path: str, body: dict) -> None:
        with db_connect() as conn:
            if path == "/api/auth/register":
                if not check_rate(self, "register", 5):
                    self._send_json(429, {"error": "Please wait before trying again."})
                    return
                name = str(body.get("name", "")).strip()[:100]
                email = str(body.get("email", "")).strip().lower()[:254]
                password = str(body.get("password", ""))
                if len(name) < 1 or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
                    self._send_json(400, {"error": "Enter your name and a valid email address."})
                    return
                if len(password) < 12 or len(password) > 128:
                    self._send_json(400, {"error": "Use a password between 12 and 128 characters."})
                    return
                try:
                    cursor = conn.execute(
                        "INSERT INTO customers(name,email,password_hash,marketing_consent) VALUES(?,?,?,?)",
                        (name, email, password_hash(password), int(bool(body.get("marketingConsent", False)))),
                    )
                except sqlite3.IntegrityError:
                    self._send_json(409, {"error": "An account with this email may already exist. Try signing in."})
                    return
                customer_id = cursor.lastrowid
                cart = merge_cart(conn, customer_id, body.get("cart", []))
                self._create_session(conn, customer_id, cart)
                return
            if path == "/api/auth/login":
                if not check_rate(self, "login", 10):
                    self._send_json(429, {"error": "Too many sign-in attempts. Please wait and try again."})
                    return
                email = str(body.get("email", "")).strip().lower()[:254]
                password = str(body.get("password", ""))
                customer = conn.execute("SELECT * FROM customers WHERE email=?", (email,)).fetchone()
                if not customer or not verify_password(password, customer["password_hash"]):
                    self._send_json(401, {"error": "Email or password was not recognized."})
                    return
                local_owner = str(body.get("cartOwner", ""))
                guest_items = body.get("cart", []) if local_owner != str(customer["id"]) else []
                cart = merge_cart(conn, customer["id"], guest_items)
                self._create_session(conn, customer["id"], cart, customer)
                return
            if path == "/api/auth/logout":
                cookie = self._cookies().get(SESSION_COOKIE)
                if cookie:
                    conn.execute("DELETE FROM sessions WHERE token_hash=?", (token_digest(cookie.value),))
                secure = "; Secure" if os.environ.get("HIMALOOM_SECURE_COOKIES", "0") == "1" else ""
                self._send_json(200, {"ok": True}, {"Set-Cookie": f"{SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0{secure}"})
                return
            if path == "/api/auth/forgot-password":
                if not check_rate(self, "forgot", 5):
                    self._send_json(429, {"error": "Please wait before trying again."})
                    return
                email = str(body.get("email", "")).strip().lower()[:254]
                row = conn.execute("SELECT id,email FROM customers WHERE email=?", (email,)).fetchone()
                dev_reset = None
                if row:
                    token = secrets.token_urlsafe(32)
                    conn.execute("INSERT INTO password_resets(token_hash,customer_id,expires_at) VALUES(?,?,?)",
                                 (token_digest(token), row["id"], int(time.time()) + 3600))
                    reset_url = f'{self._base_url()}/#/account/reset-password?token={token}'
                    sent = False
                    try:
                        sent = send_email(row["email"], "Reset your HIMALOOM password",
                                          f"Use this one-time link within one hour to reset your password:\n\n{reset_url}\n")
                    except Exception:
                        LOG.exception("Password reset email could not be sent.")
                    if not sent and APP_ENV != "production":
                        LOG.info("Development password-reset link for %s: %s", row["email"], reset_url)
                        dev_reset = reset_url
                response = {"message": "If an account matches that email, password reset instructions will be sent."}
                if dev_reset and APP_ENV != "production":
                    response["developmentResetUrl"] = dev_reset
                self._send_json(200, response)
                return
            if path == "/api/auth/reset-password":
                token = str(body.get("token", ""))
                password = str(body.get("password", ""))
                if len(password) < 12 or len(password) > 128:
                    self._send_json(400, {"error": "Use a password between 12 and 128 characters."})
                    return
                reset = conn.execute("SELECT * FROM password_resets WHERE token_hash=? AND used=0 AND expires_at>?",
                                     (token_digest(token), int(time.time()))).fetchone()
                if not reset:
                    self._send_json(400, {"error": "This reset link is invalid or has expired. Request a new one."})
                    return
                conn.execute("UPDATE customers SET password_hash=? WHERE id=?",
                             (password_hash(password), reset["customer_id"]))
                conn.execute("UPDATE password_resets SET used=1 WHERE customer_id=?", (reset["customer_id"],))
                conn.execute("DELETE FROM sessions WHERE customer_id=?", (reset["customer_id"],))
                self._send_json(200, {"message": "Password updated. You can now sign in."})
                return
            if path == "/api/cart":
                customer = self._session(conn)
                if customer:
                    cart = ensure_cart(conn, customer_id=customer["id"])
                    items = replace_cart(conn, cart["id"], body.get("items", []))
                    self._send_json(200, {"items": items})
                    return
                guest = self._cookies().get(GUEST_COOKIE)
                guest_token = guest.value if guest else secrets.token_urlsafe(24)
                cart = ensure_cart(conn, guest_key=token_digest(guest_token))
                items = replace_cart(conn, cart["id"], body.get("items", []))
                secure = "; Secure" if os.environ.get("HIMALOOM_SECURE_COOKIES", "0") == "1" else ""
                self._send_json(200, {"items": items}, {"Set-Cookie": f"{GUEST_COOKIE}={guest_token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000{secure}"})
                return
            if path == "/api/cart/merge":
                customer = self._require_customer(conn)
                if customer:
                    items = merge_cart(conn, customer["id"], body.get("items", []))
                    self._send_json(200, {"items": items})
                return
            if path == "/api/account/profile":
                customer = self._require_customer(conn)
                if not customer:
                    return
                name = str(body.get("name", "")).strip()[:100]
                if not name:
                    self._send_json(400, {"error": "Name is required."})
                    return
                conn.execute("UPDATE customers SET name=? WHERE id=?", (name, customer["id"]))
                updated = conn.execute("SELECT * FROM customers WHERE id=?", (customer["id"],)).fetchone()
                self._send_json(200, {"customer": safe_customer(updated)})
                return
            if path == "/api/account/addresses":
                customer = self._require_customer(conn)
                if customer:
                    self._save_address(conn, customer["id"], body)
                return
            if path.startswith("/api/account/addresses/") and self.command == "DELETE":
                customer = self._require_customer(conn)
                if not customer:
                    return
                raw_id = path.rsplit("/", 1)[-1]
                if not raw_id.isdigit():
                    self._send_json(404, {"error": "Address not found."})
                    return
                result = conn.execute("DELETE FROM addresses WHERE id=? AND customer_id=?",
                                      (int(raw_id), customer["id"]))
                if not result.rowcount:
                    self._send_json(404, {"error": "Address not found."})
                    return
                self._send_json(200, {"items": customer_addresses(conn, customer["id"])})
                return
            if path == "/api/orders":
                try:
                    INTEGRATIONS.checkout.create_checkout(body, None)
                except IntegrationNotConfigured:
                    self._send_json(503, {"error": "Checkout is not active. Configure and verify a commerce and payment provider before accepting orders."})
                    return
                self._send_json(503, {"error": "Order submission is disabled until a verified checkout adapter is implemented."})
                return
            if path.startswith("/api/admin/"):
                admin = self._require_admin(conn)
                if not admin:
                    return
                self._post_admin(conn, path, body)
                return
        self._send_json(404, {"error": "Not found."})

    def _create_session(self, conn: sqlite3.Connection, customer_id: int, cart: list[dict],
                        customer: sqlite3.Row | None = None) -> None:
        token = secrets.token_urlsafe(40)
        conn.execute("INSERT INTO sessions(token_hash,customer_id,expires_at) VALUES(?,?,?)",
                     (token_digest(token), customer_id, int(time.time()) + SESSION_SECONDS))
        if customer is None:
            customer = conn.execute("SELECT * FROM customers WHERE id=?", (customer_id,)).fetchone()
        headers = {}
        secure = "; Secure" if os.environ.get("HIMALOOM_SECURE_COOKIES", "0") == "1" else ""
        headers["Set-Cookie"] = f"{SESSION_COOKIE}={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age={SESSION_SECONDS}{secure}"
        self._send_json(200, {"customer": safe_customer(customer), "cart": cart}, headers)

    def _base_url(self) -> str:
        configured = os.environ.get("HIMALOOM_PUBLIC_URL", "").strip().rstrip("/")
        if configured:
            return configured
        return "http://localhost:8000"

    def _save_address(self, conn: sqlite3.Connection, customer_id: int, body: dict) -> None:
        fields = {
            "first_name": str(body.get("firstName", "")).strip()[:80],
            "last_name": str(body.get("lastName", "")).strip()[:80],
            "line1": str(body.get("line1", "")).strip()[:180],
            "line2": str(body.get("line2", "")).strip()[:180],
            "city": str(body.get("city", "")).strip()[:100],
            "region": str(body.get("region", "")).strip()[:100],
            "postal_code": str(body.get("postalCode", "")).strip()[:32],
            "country_code": str(body.get("countryCode", "")).strip().upper()[:2],
        }
        if any(not fields[k] for k in ("first_name", "last_name", "line1", "city", "postal_code")):
            self._send_json(400, {"error": "Complete the required address fields."})
            return
        if not re.fullmatch(r"[A-Z]{2}", fields["country_code"]):
            self._send_json(400, {"error": "Choose a valid two-letter country code."})
            return
        raw_address_id = body.get("id")
        address_id = None
        if raw_address_id not in (None, ""):
            if isinstance(raw_address_id, bool) or not str(raw_address_id).isdigit():
                self._send_json(400, {"error": "Address ID is invalid."})
                return
            address_id = int(raw_address_id)
            if address_id < 1:
                self._send_json(400, {"error": "Address ID is invalid."})
                return
        is_default = body.get("isDefault", False) is True
        if address_id is not None:
            owned = conn.execute("SELECT id FROM addresses WHERE id=? AND customer_id=?", (address_id, customer_id)).fetchone()
            if not owned:
                self._send_json(404, {"error": "Address not found."})
                return
        if is_default:
            conn.execute("UPDATE addresses SET is_default=0 WHERE customer_id=?", (customer_id,))
        if address_id is not None:
            conn.execute(
                """UPDATE addresses SET first_name=?,last_name=?,line1=?,line2=?,city=?,region=?,postal_code=?,
                   country_code=?,is_default=? WHERE id=? AND customer_id=?""",
                (*fields.values(), int(is_default), address_id, customer_id),
            )
        else:
            conn.execute(
                """INSERT INTO addresses(customer_id,first_name,last_name,line1,line2,city,region,postal_code,country_code,is_default)
                   VALUES(?,?,?,?,?,?,?,?,?,?)""",
                (customer_id, *fields.values(), int(is_default)),
            )
        self._send_json(200, {"items": customer_addresses(conn, customer_id)})

    def _order_summary(self, conn: sqlite3.Connection, row: sqlite3.Row,
                       include_internal: bool = False) -> dict:
        items = conn.execute("SELECT product_name,variant_name,quantity,unit_price_minor FROM order_items WHERE order_id=?",
                             (row["id"],)).fetchall()
        summary = {
            "id": row["id"], "status": row["status"], "paymentStatus": row["payment_status"],
            "fulfillmentStatus": row["fulfillment_status"], "currency": row["currency"],
            "subtotal": row["subtotal_minor"] / 100, "total": row["total_minor"] / 100,
            "createdAt": row["created_at"],
            "shippingAddress": json_load(row["shipping_address_json"], {}),
            "items": [{
                "name": item["product_name"], "variant": item["variant_name"],
                "quantity": item["quantity"], "unitPrice": item["unit_price_minor"] / 100,
            } for item in items],
        }
        if include_internal:
            summary.update({"email": row["email"], "supplierReference": row["supplier_reference"]})
        return summary

    def _get_admin(self, conn: sqlite3.Connection, path: str, query: dict[str, list[str]]) -> None:
        if path == "/api/admin/products":
            page = max(1, int((query.get("page") or ["1"])[0]))
            limit = max(1, min(100, int((query.get("limit") or ["50"])[0])))
            products, count = products_query(conn, (query.get("q") or [""])[0],
                                             (query.get("category") or [""])[0], "",
                                             (query.get("sort") or ["featured"])[0],
                                             (page - 1) * limit, limit, include_hidden=True, include_internal=True)
            self._send_json(200, {"items": products, "page": page, "total": count})
        elif path == "/api/admin/categories":
            self._send_json(200, {"items": list_categories(conn, include_inactive=True)})
        elif path == "/api/admin/collections":
            rows = conn.execute("SELECT * FROM collections ORDER BY display_order,id").fetchall()
            self._send_json(200, {"items": [{
                "id": row["id"], "slug": row["slug"], "name": json_load(row["name_json"], {}),
                "description": json_load(row["description_json"], {}), "active": bool(row["is_active"]),
                "products": [item["product_id"] for item in conn.execute(
                    "SELECT product_id FROM collection_products WHERE collection_id=? ORDER BY display_order",
                    (row["id"],)).fetchall()],
            } for row in rows]})
        elif path == "/api/admin/orders":
            rows = conn.execute("SELECT * FROM orders ORDER BY created_at DESC LIMIT 200").fetchall()
            self._send_json(200, {"items": [self._order_summary(conn, row, include_internal=True) for row in rows]})
        elif path == "/api/admin/settings":
            integration_status = INTEGRATIONS.status()
            integration_status["email"] = "configured" if os.environ.get("SMTP_HOST") else "not_connected"
            self._send_json(200, {"settings": get_public_settings(conn), "integrations": integration_status})
        else:
            self._send_json(404, {"error": "Not found."})

    def _post_admin(self, conn: sqlite3.Connection, path: str, body: dict) -> None:
        method = self.command
        if path == "/api/admin/products" and method == "POST":
            self._write_product(conn, "", body)
            return
        if path.startswith("/api/admin/products/"):
            product_id = path.rsplit("/", 1)[-1]
            if method == "DELETE":
                result = conn.execute("UPDATE products SET status='archived',updated_at=CURRENT_TIMESTAMP WHERE id=?",
                                      (product_id,))
                if not result.rowcount:
                    self._send_json(404, {"error": "Product not found."})
                else:
                    self._send_json(200, {"ok": True})
            elif method in ("POST", "PATCH", "PUT"):
                self._write_product(conn, product_id, body)
            else:
                self._send_json(405, {"error": "Method not allowed."})
            return
        if path == "/api/admin/categories" and method == "POST":
            self._write_category(conn, "", body)
            return
        if path.startswith("/api/admin/categories/"):
            category_id = path.rsplit("/", 1)[-1]
            if method == "DELETE":
                if conn.execute("SELECT 1 FROM products WHERE category_id=? OR subcategory_id=? LIMIT 1",
                                (category_id, category_id)).fetchone():
                    self._send_json(409, {"error": "Move or archive its products before archiving this category."})
                    return
                result = conn.execute("UPDATE categories SET is_active=0 WHERE id=?", (category_id,))
                self._send_json(200 if result.rowcount else 404, {"ok": bool(result.rowcount)})
            elif method in ("POST", "PATCH", "PUT"):
                self._write_category(conn, category_id, body)
            else:
                self._send_json(405, {"error": "Method not allowed."})
            return
        if path == "/api/admin/collections" and method == "POST":
            supplied_name = body.get("name") if isinstance(body.get("name"), dict) else {}
            collection_id = slug_part(str(body.get("id") or body.get("slug") or supplied_name.get("en", "collection")))
            name = localized(body.get("name"))
            if not str(name.get("en", "")).strip():
                self._send_json(400, {"error": "Collection name is required."})
                return
            raw_slug = str(body.get("slug") or collection_id).strip()
            if not re.fullmatch(r"[A-Za-z0-9]+(?:[-_ ][A-Za-z0-9]+)*", raw_slug):
                self._send_json(400, {"error": "Enter a URL slug using letters, numbers, spaces or hyphens."})
                return
            try:
                conn.execute("INSERT INTO collections(id,name_json,description_json,slug,display_order,is_active) VALUES(?,?,?,?,?,?)",
                             (collection_id, json_dump(name), json_dump(localized(body.get("description"))),
                              slug_part(raw_slug), bounded_int(body.get("sortOrder"), "Display order"), int(bool(body.get("active", True)))))
            except sqlite3.IntegrityError:
                self._send_json(409, {"error": "A collection with this ID or URL already exists."})
                return
            self._write_collection_products(conn, collection_id, body.get("products", []))
            self._send_json(201, {"id": collection_id})
            return
        if path.startswith("/api/admin/collections/") and method in ("POST", "PATCH", "PUT", "DELETE"):
            collection_id = path.rsplit("/", 1)[-1]
            row = conn.execute("SELECT id,slug FROM collections WHERE id=?", (collection_id,)).fetchone()
            if not row:
                self._send_json(404, {"error": "Collection not found."})
                return
            if method == "DELETE":
                conn.execute("UPDATE collections SET is_active=0 WHERE id=?", (collection_id,))
                self._send_json(200, {"ok": True})
                return
            name = localized(body.get("name"))
            if not str(name.get("en", "")).strip():
                self._send_json(400, {"error": "Collection name is required."})
                return
            raw_slug = str(body.get("slug") or row["slug"]).strip()
            if not re.fullmatch(r"[A-Za-z0-9]+(?:[-_ ][A-Za-z0-9]+)*", raw_slug):
                self._send_json(400, {"error": "Enter a URL slug using letters, numbers, spaces or hyphens."})
                return
            try:
                conn.execute("UPDATE collections SET name_json=?,description_json=?,slug=?,display_order=?,is_active=? WHERE id=?",
                             (json_dump(name), json_dump(localized(body.get("description"))), slug_part(raw_slug),
                              bounded_int(body.get("sortOrder"), "Display order"), int(bool(body.get("active", True))), collection_id))
            except sqlite3.IntegrityError:
                self._send_json(409, {"error": "A collection with this URL already exists."})
                return
            if "products" in body:
                self._write_collection_products(conn, collection_id, body["products"])
            self._send_json(200, {"ok": True})
            return
        if path.startswith("/api/admin/orders/") and method in ("POST", "PATCH", "PUT"):
            order_id = path.rsplit("/", 1)[-1]
            status = str(body.get("status", ""))[:40]
            fulfillment = str(body.get("fulfillmentStatus", ""))[:40]
            allowed = {"pending", "confirmed", "processing", "cancelled", "refunded", "complete"}
            if status and status not in allowed:
                self._send_json(400, {"error": "Unsupported order status."})
                return
            allowed_fulfillment = {"unfulfilled", "pending", "processing", "fulfilled", "cancelled", "returned"}
            if fulfillment and fulfillment not in allowed_fulfillment:
                self._send_json(400, {"error": "Unsupported fulfillment status."})
                return
            updates, values = [], []
            if status:
                updates.append("status=?")
                values.append(status)
            if fulfillment:
                updates.append("fulfillment_status=?")
                values.append(fulfillment)
            if not updates:
                self._send_json(400, {"error": "Provide a status to update."})
                return
            values.append(order_id)
            result = conn.execute(f"UPDATE orders SET {','.join(updates)},updated_at=CURRENT_TIMESTAMP WHERE id=?", values)
            self._send_json(200 if result.rowcount else 404, {"ok": bool(result.rowcount)})
            if result.rowcount:
                order = conn.execute("SELECT email,status FROM orders WHERE id=?", (order_id,)).fetchone()
                if order and os.environ.get("SMTP_HOST"):
                    try:
                        send_email(order["email"], f"Order {order_id} status update",
                                   f"The status of order {order_id} is now {order['status']}.")
                    except Exception:
                        LOG.exception("Order status email hook failed.")
            return
        if path == "/api/admin/settings" and method in ("POST", "PATCH", "PUT"):
            settings = body.get("settings")
            if not isinstance(settings, dict):
                self._send_json(400, {"error": "Settings must be an object."})
                return
            if contains_sensitive_setting_key(settings):
                self._send_json(400, {"error": "Credentials belong in server environment variables, not store settings."})
                return
            for key, value in settings.items():
                key = str(key)[:80]
                conn.execute(
                    """INSERT INTO store_settings(key,value_json,updated_at) VALUES(?,?,CURRENT_TIMESTAMP)
                       ON CONFLICT(key) DO UPDATE SET value_json=excluded.value_json,updated_at=CURRENT_TIMESTAMP""",
                    (key, json_dump(value)),
                )
            self._send_json(200, {"settings": get_public_settings(conn)})
            return
        self._send_json(404, {"error": "Not found."})

    def _write_product(self, conn: sqlite3.Connection, product_id: str, body: dict) -> None:
        name = localized(body.get("name"))
        name["en"] = str(name.get("en", "")).strip()[:200]
        category_id = str(body.get("category", body.get("categoryId", "")))[:100]
        if not name["en"] or not conn.execute("SELECT id FROM categories WHERE id=? AND parent_id IS NULL AND is_active=1",
                                              (category_id,)).fetchone():
            self._send_json(400, {"error": "Provide a product name and an active top-level category."})
            return
        try:
            price_value = Decimal(str(body.get("priceUSD", 0)))
            if not price_value.is_finite():
                raise InvalidOperation
            price = int((price_value * 100).quantize(Decimal("1"), rounding=ROUND_HALF_UP))
        except (InvalidOperation, ValueError, TypeError, OverflowError):
            self._send_json(400, {"error": "Enter a valid price."})
            return
        if not 0 <= price <= 100_000_000:
            self._send_json(400, {"error": "Price is outside the allowed range."})
            return
        currency = str(body.get("currency", "USD")).strip().upper()
        if not re.fullmatch(r"[A-Z]{3}", currency):
            self._send_json(400, {"error": "Enter a valid three-letter currency code."})
            return
        subcategory_id = str(body.get("subcategory", body.get("subcategoryId", "")))[:120] or None
        if subcategory_id and not conn.execute("SELECT id FROM categories WHERE id=? AND parent_id=? AND is_active=1",
                                               (subcategory_id, category_id)).fetchone():
            self._send_json(400, {"error": "Choose a subcategory belonging to the selected category."})
            return
        status = str(body.get("status", "draft"))
        if status not in ("draft", "sample", "published", "archived"):
            self._send_json(400, {"error": "Unsupported product status."})
            return
        slug = slug_part(str(body.get("slug") or name["en"]))
        if not product_id:
            product_id = slug_part(str(body.get("id") or slug))
        current = conn.execute("SELECT id FROM products WHERE id=?", (product_id,)).fetchone()
        if current and body.get("id") and str(body.get("id")) != product_id:
            self._send_json(400, {"error": "Product ID cannot be changed."})
            return
        raw_images = body.get("gallery")
        if raw_images is None:
            raw_images = [body.get("image")] if body.get("image") else ["assets/product-placeholder.svg"]
        if not isinstance(raw_images, list):
            self._send_json(400, {"error": "Product images must be a list."})
            return
        images = [str(item).strip()[:500] for item in raw_images if isinstance(item, str) and item.strip()][:20]
        variants_data = body.get("variants")
        options = []
        if isinstance(variants_data, dict):
            raw_options = variants_data.get("options", [])
            if not isinstance(raw_options, list):
                self._send_json(400, {"error": "Variant options must be a list."})
                return
            options = [str(option).strip()[:120] for option in raw_options if str(option).strip()][:100]
            if len({option.casefold() for option in options}) != len(options):
                self._send_json(400, {"error": "Variant options must be unique."})
                return
        try:
            display_order = bounded_int(body.get("sortOrder"), "Display order")
            inventory_count = bounded_int(body.get("inventory"), "Inventory", minimum=0, maximum=1_000_000)
        except ValueError as error:
            self._send_json(400, {"error": str(error)})
            return
        values = (
            product_id, slug, json_dump(name), json_dump(localized(body.get("description"))),
            json_dump(localized(body.get("specifications"))), json_dump(localized(body.get("care"))),
            category_id, subcategory_id, price, currency,
            status, int(bool(body.get("sample", status == "sample"))), int(bool(body.get("featured", False))),
            display_order,
        )
        try:
            conn.execute(
                """INSERT INTO products(id,slug,name_json,description_json,specifications_json,care_json,
                   category_id,subcategory_id,price_minor,currency,status,is_sample,featured,display_order)
                   VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)
                   ON CONFLICT(id) DO UPDATE SET slug=excluded.slug,name_json=excluded.name_json,
                   description_json=excluded.description_json,specifications_json=excluded.specifications_json,
                   care_json=excluded.care_json,category_id=excluded.category_id,subcategory_id=excluded.subcategory_id,
                   price_minor=excluded.price_minor,currency=excluded.currency,status=excluded.status,
                   is_sample=excluded.is_sample,featured=excluded.featured,display_order=excluded.display_order,
                   updated_at=CURRENT_TIMESTAMP""", values,
            )
        except sqlite3.IntegrityError:
            self._send_json(409, {"error": "A product with this ID or URL already exists."})
            return
        conn.execute("DELETE FROM product_images WHERE product_id=?", (product_id,))
        alt = localized(body.get("alt"))
        for index, image in enumerate(images):
            conn.execute("INSERT INTO product_images(product_id,url,alt_json,display_order) VALUES(?,?,?,?)",
                         (product_id, image, json_dump(alt), index))
        supplier = str(body.get("supplier", ""))[:120]
        supplier_sku = str(body.get("supplierSku", ""))[:120]
        base_sku = str(body.get("sku", ""))[:80]
        fulfillment = str(body.get("fulfillmentStatus", "unconfigured"))[:40]
        existing_variants = {
            row["id"]: row for row in conn.execute("SELECT * FROM variants WHERE product_id=?", (product_id,)).fetchall()
        }
        existing_by_title = {row["title"]: row for row in existing_variants.values()}
        retained_variant_ids = set()
        for option in (options if options else [""]):
            old_variant = existing_by_title.get(option)
            variant_id = old_variant["id"] if old_variant else (
                f"{product_id}-default" if not option else f"{product_id}-variant-{slug_part(option)}"
            )
            if variant_id in retained_variant_ids:
                variant_id = f"{variant_id}-{len(retained_variant_ids) + 1}"
            retained_variant_ids.add(variant_id)
            variant_sku = (f"{base_sku}-{slug_part(option)}" if base_sku and len(options) > 1
                           else (base_sku if base_sku else ""))
            option_data = {"option": option} if option else {"default": True}
            if old_variant:
                quantity_delta = inventory_count - old_variant["inventory"]
                conn.execute(
                    """UPDATE variants SET title=?,sku=?,options_json=?,inventory=?,supplier_name=?,supplier_sku=?,
                       fulfillment_status=?,is_active=1 WHERE id=?""",
                    (option, variant_sku, json_dump(option_data), inventory_count,
                     supplier, supplier_sku, fulfillment, variant_id),
                )
            else:
                quantity_delta = inventory_count
                conn.execute(
                    """INSERT INTO variants(id,product_id,title,sku,options_json,inventory,supplier_name,supplier_sku,fulfillment_status,is_active)
                       VALUES(?,?,?,?,?,?,?,?,?,1)""",
                    (variant_id, product_id, option, variant_sku, json_dump(option_data),
                     inventory_count, supplier, supplier_sku, fulfillment),
                )
            if quantity_delta:
                conn.execute(
                    """INSERT INTO inventory_transactions(variant_id,quantity_delta,reason,reference)
                       VALUES(?,?,'admin inventory adjustment',?)""",
                    (variant_id, quantity_delta, product_id),
                )
        for old_id, old_variant in existing_variants.items():
            if old_id not in retained_variant_ids and old_variant["is_active"]:
                conn.execute("UPDATE variants SET is_active=0 WHERE id=?", (old_id,))
        self._send_json(201 if not current else 200, {"product": _product_record(conn,
                          conn.execute("SELECT * FROM products WHERE id=?", (product_id,)).fetchone(),
                          include_internal=True)})

    def _write_category(self, conn: sqlite3.Connection, category_id: str, body: dict) -> None:
        name = localized(body.get("name"))
        name["en"] = str(name.get("en", "")).strip()[:120]
        if not name["en"]:
            self._send_json(400, {"error": "Category name is required."})
            return
        if not category_id:
            category_id = slug_part(str(body.get("id") or name["en"]))
        parent_id = str(body.get("parentId", ""))[:100] or None
        if parent_id == category_id:
            self._send_json(400, {"error": "A category cannot be its own parent."})
            return
        if parent_id and not conn.execute("SELECT id FROM categories WHERE id=? AND parent_id IS NULL AND is_active=1",
                                          (parent_id,)).fetchone():
            self._send_json(400, {"error": "Choose an active top-level parent category."})
            return
        existing = conn.execute("SELECT parent_id FROM categories WHERE id=?", (category_id,)).fetchone()
        if existing and existing["parent_id"] != parent_id:
            has_products = conn.execute(
                "SELECT 1 FROM products WHERE category_id=? OR subcategory_id=? LIMIT 1",
                (category_id, category_id),
            ).fetchone()
            has_children = conn.execute(
                "SELECT 1 FROM categories WHERE parent_id=? LIMIT 1", (category_id,)
            ).fetchone()
            if has_products or has_children:
                self._send_json(409, {"error": "Move its products and subcategories before changing its parent."})
                return
        active = int(bool(body.get("active", True)))
        try:
            conn.execute(
                """INSERT INTO categories(id,parent_id,name_json,description_json,icon,display_order,is_active,editorial)
                   VALUES(?,?,?,?,?,?,?,?)
                   ON CONFLICT(id) DO UPDATE SET parent_id=excluded.parent_id,name_json=excluded.name_json,
                   description_json=excluded.description_json,icon=excluded.icon,display_order=excluded.display_order,
                   is_active=excluded.is_active,editorial=excluded.editorial""",
                (category_id, parent_id, json_dump(name), json_dump(localized(body.get("description"))),
                 str(body.get("icon", "spark"))[:40], bounded_int(body.get("sortOrder"), "Display order"), active, int(bool(body.get("editorial", False)))),
            )
        except sqlite3.IntegrityError:
            self._send_json(409, {"error": "Category could not be saved; check the ID and parent."})
            return
        self._send_json(201, {"id": category_id})

    def _write_collection_products(self, conn: sqlite3.Connection, collection_id: str, values: object) -> None:
        if not isinstance(values, list):
            raise ValueError("Collection products must be a list.")
        conn.execute("DELETE FROM collection_products WHERE collection_id=?", (collection_id,))
        for index, product_id in enumerate(values[:500]):
            if conn.execute("SELECT id FROM products WHERE id=?", (str(product_id),)).fetchone():
                conn.execute("INSERT OR IGNORE INTO collection_products(collection_id,product_id,display_order) VALUES(?,?,?)",
                             (collection_id, str(product_id), index))


def main() -> None:
    logging.basicConfig(level=os.environ.get("LOG_LEVEL", "INFO").upper(),
                        format="%(asctime)s %(levelname)s %(name)s %(message)s")
    try:
        seed_database()
    except Exception:
        LOG.exception("Could not initialize HIMALOOM database.")
        raise
    if "--create-admin" in sys.argv:
        email = input("Admin email: ").strip().lower()
        password = getpass("Admin password (16+ characters): ")
        confirm = getpass("Confirm password: ")
        if password != confirm:
            raise SystemExit("Passwords did not match.")
        create_or_update_admin(email, password)
        print("Admin account is ready. Sign in at /admin.html.")
        return
    host = os.environ.get("HIMALOOM_HOST", "127.0.0.1")
    port = int(os.environ.get("HIMALOOM_PORT", "8000"))
    server = ThreadingHTTPServer((host, port), StoreHandler)
    server.daemon_threads = True
    LOG.info("HIMALOOM preview server listening on http://%s:%s", host, port)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        LOG.info("Server shutdown requested.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
