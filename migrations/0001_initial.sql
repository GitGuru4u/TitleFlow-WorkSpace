PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE, name TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('admin','examiner','reviewer')),
 password_hash TEXT NOT NULL, password_salt TEXT NOT NULL,
 is_active INTEGER NOT NULL DEFAULT 1, must_change_password INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL, updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
 id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 token_hash TEXT NOT NULL UNIQUE, expires_at TEXT NOT NULL, created_at TEXT NOT NULL,
 last_seen_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at);
CREATE TABLE IF NOT EXISTS orders (
 id TEXT PRIMARY KEY, title TEXT NOT NULL DEFAULT 'Untitled order', owner TEXT NOT NULL DEFAULT '',
 county TEXT NOT NULL DEFAULT '', state TEXT NOT NULL DEFAULT '', address TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'New', assigned_to_uid TEXT, assigned_reviewer_uid TEXT,
 data_json TEXT NOT NULL, created_by TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL,
 FOREIGN KEY(assigned_to_uid) REFERENCES users(id), FOREIGN KEY(assigned_reviewer_uid) REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_orders_examiner ON orders(assigned_to_uid, updated_at);
CREATE INDEX IF NOT EXISTS idx_orders_reviewer ON orders(assigned_reviewer_uid, updated_at);
CREATE TABLE IF NOT EXISTS activity (
 id TEXT PRIMARY KEY, order_id TEXT, actor_uid TEXT NOT NULL, action TEXT NOT NULL,
 details_json TEXT NOT NULL DEFAULT '{}', created_at TEXT NOT NULL,
 FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE SET NULL,
 FOREIGN KEY(actor_uid) REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_activity_order ON activity(order_id, created_at);
CREATE TABLE IF NOT EXISTS login_attempts (
 id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, ip_hash TEXT NOT NULL, attempted_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_login_attempts ON login_attempts(email, attempted_at);
