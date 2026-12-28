PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS web_catalog_meta(key TEXT PRIMARY KEY,value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS web_recipe_catalog(
  id TEXT PRIMARY KEY,title TEXT NOT NULL,category TEXT NOT NULL,position INTEGER NOT NULL,payload TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS web_catalog_category ON web_recipe_catalog(category,position);
CREATE TABLE IF NOT EXISTS web_images(
  path TEXT PRIMARY KEY,mime_type TEXT NOT NULL,sha256 TEXT NOT NULL,
  byte_size INTEGER NOT NULL CHECK(byte_size>0),content BLOB NOT NULL CHECK(length(content)=byte_size)
);
CREATE TABLE IF NOT EXISTS web_recipe_photo_map(
  recipe_id TEXT PRIMARY KEY REFERENCES web_recipe_catalog(id) ON DELETE CASCADE,
  image_path TEXT NOT NULL REFERENCES web_images(path)
);
CREATE TABLE IF NOT EXISTS web_kitchen_tips(position INTEGER PRIMARY KEY,payload TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS web_device_guides(position INTEGER PRIMARY KEY,payload TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS web_users(
  id TEXT PRIMARY KEY,name TEXT NOT NULL,method TEXT NOT NULL CHECK(method IN ('email','phone')),
  identity TEXT NOT NULL,password_hash TEXT NOT NULL,created_at INTEGER NOT NULL, UNIQUE(method,identity)
);
CREATE TABLE IF NOT EXISTS web_sessions(
  token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES web_users(id) ON DELETE CASCADE,expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS web_sessions_user ON web_sessions(user_id);
CREATE TABLE IF NOT EXISTS web_preferences(
  user_id TEXT PRIMARY KEY REFERENCES web_users(id) ON DELETE CASCADE,
  theme TEXT NOT NULL DEFAULT 'system' CHECK(theme IN ('system','light','dark')),motion_paused INTEGER NOT NULL DEFAULT 0 CHECK(motion_paused IN (0,1))
);
CREATE TABLE IF NOT EXISTS web_favorites(
  user_id TEXT NOT NULL REFERENCES web_users(id) ON DELETE CASCADE,recipe_id TEXT NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(user_id,recipe_id)
);
CREATE TABLE IF NOT EXISTS web_custom_recipes(
  id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES web_users(id) ON DELETE CASCADE,created_at INTEGER NOT NULL,payload TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS web_custom_by_user ON web_custom_recipes(user_id,created_at DESC);
CREATE TABLE IF NOT EXISTS web_history(
  id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES web_users(id) ON DELETE CASCADE,
  recipe_id TEXT NOT NULL,title TEXT NOT NULL,completed_at INTEGER NOT NULL,servings INTEGER NOT NULL CHECK(servings BETWEEN 1 AND 100)
);
CREATE INDEX IF NOT EXISTS web_history_by_user ON web_history(user_id,completed_at DESC);
CREATE TABLE IF NOT EXISTS web_reviews(
  id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES web_users(id) ON DELETE CASCADE,
  recipe_id TEXT NOT NULL,author TEXT NOT NULL,rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),text TEXT NOT NULL,created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS web_reviews_by_user ON web_reviews(user_id,created_at DESC);
CREATE TABLE IF NOT EXISTS web_login_guard(
  identity_key TEXT PRIMARY KEY,failures INTEGER NOT NULL,window_start INTEGER NOT NULL
);
