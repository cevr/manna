CREATE TABLE paras (id INTEGER PRIMARY KEY, text TEXT NOT NULL, book INTEGER NOT NULL, ref TEXT NOT NULL, writer TEXT NOT NULL, witness INTEGER NOT NULL, place INTEGER NOT NULL);
CREATE TABLE refs (para INTEGER NOT NULL, verse INTEGER NOT NULL, kind TEXT NOT NULL, at INTEGER);
CREATE TABLE books (code TEXT, title TEXT, author TEXT, verdict TEXT, reason TEXT, detail TEXT, paragraphs INTEGER, refs INTEGER, id INTEGER);
CREATE VIRTUAL TABLE paras_fts USING fts5(text, content=paras, content_rowid=id, tokenize='porter unicode61 remove_diacritics 1');
CREATE TABLE built_from (key TEXT PRIMARY KEY, value TEXT NOT NULL);
