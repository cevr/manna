CREATE TABLE verses (key INTEGER PRIMARY KEY, text TEXT NOT NULL);
CREATE VIRTUAL TABLE verses_fts USING fts5(text, content=verses, content_rowid=key, tokenize='porter unicode61 remove_diacritics 1');
CREATE TABLE vectors (width INTEGER NOT NULL, data BLOB NOT NULL);
CREATE TABLE built_from (key TEXT PRIMARY KEY, value TEXT NOT NULL);
