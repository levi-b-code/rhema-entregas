CREATE TABLE IF NOT EXISTS drivers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL DEFAULT 60,
  global INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  meals INTEGER NOT NULL,
  notes TEXT DEFAULT '',
  driver_id TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL,
  delivered_at TEXT,
  FOREIGN KEY(driver_id) REFERENCES drivers(id)
);
CREATE INDEX IF NOT EXISTS idx_orders_driver_status ON orders(driver_id,status);
