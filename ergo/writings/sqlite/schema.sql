-- The store of the writings, empty, as packages/core/src/egw-db makes it.
BEGIN;

CREATE TABLE schema_versions (
   name TEXT PRIMARY KEY,
   version INTEGER NOT NULL
 );

CREATE TABLE books (
  book_id INTEGER PRIMARY KEY,
  book_code TEXT NOT NULL,
  book_title TEXT NOT NULL,
  book_author TEXT NOT NULL,
  paragraph_count INTEGER DEFAULT 0,
  created_at TEXT NOT NULL
, book_type TEXT, book_subtype TEXT, folder_id INTEGER, section TEXT);

CREATE INDEX idx_books_author ON books(book_author);

CREATE INDEX idx_books_code ON books(book_code);

CREATE INDEX idx_books_classification ON books(section, book_type, book_subtype);

CREATE TABLE paragraphs (
  book_id INTEGER NOT NULL,
  ref_code TEXT NOT NULL,
  para_id TEXT,
  refcode_short TEXT,
  refcode_long TEXT,
  nodes_json TEXT NOT NULL,
  content_text TEXT NOT NULL,
  puborder INTEGER NOT NULL,
  element_type TEXT,
  element_subtype TEXT,
  page_number INTEGER,
  paragraph_number INTEGER,
  is_chapter_heading INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (book_id, ref_code),
  FOREIGN KEY (book_id) REFERENCES books(book_id)
);

CREATE INDEX idx_paragraphs_book_id ON paragraphs(book_id);

CREATE INDEX idx_paragraphs_ref_code ON paragraphs(ref_code);

CREATE INDEX idx_paragraphs_puborder ON paragraphs(book_id, puborder);

CREATE INDEX idx_paragraphs_para_id ON paragraphs(para_id);

CREATE INDEX idx_paragraphs_refcode_key ON paragraphs(lower(replace(refcode_short, '  ', ' ')));

CREATE INDEX idx_paragraphs_page ON paragraphs(book_id, page_number);

CREATE INDEX idx_paragraphs_chapter ON paragraphs(book_id, is_chapter_heading) WHERE is_chapter_heading = 1;

CREATE TABLE paragraph_bible_refs (
  para_book_id INTEGER NOT NULL,
  para_ref_code TEXT NOT NULL,
  bible_book INTEGER NOT NULL,
  bible_chapter INTEGER NOT NULL,
  bible_verse INTEGER,
  PRIMARY KEY (para_book_id, para_ref_code, bible_book, bible_chapter, bible_verse),
  FOREIGN KEY (para_book_id, para_ref_code) REFERENCES paragraphs(book_id, ref_code)
);

CREATE INDEX idx_pbr_bible ON paragraph_bible_refs(bible_book, bible_chapter, bible_verse);

CREATE TABLE link_revision (
id INTEGER PRIMARY KEY CHECK (id = 1),
value TEXT NOT NULL
    );

CREATE VIRTUAL TABLE paragraphs_fts USING fts5(
  content_text,
  refcode_short,
  book_id UNINDEXED,
  content=paragraphs,
  content_rowid=rowid
);

CREATE TRIGGER paragraphs_fts_after_insert
AFTER INSERT ON paragraphs BEGIN
  INSERT INTO paragraphs_fts(rowid, content_text, refcode_short, book_id)
  VALUES (new.rowid, new.content_text, new.refcode_short, new.book_id);
END;

CREATE TRIGGER paragraphs_fts_after_delete
AFTER DELETE ON paragraphs BEGIN
  INSERT INTO paragraphs_fts(
    paragraphs_fts, rowid, content_text, refcode_short, book_id
  ) VALUES (
    'delete', old.rowid, old.content_text, old.refcode_short, old.book_id
  );
END;

CREATE TRIGGER paragraphs_fts_after_update
AFTER UPDATE ON paragraphs BEGIN
  INSERT INTO paragraphs_fts(
    paragraphs_fts, rowid, content_text, refcode_short, book_id
  ) VALUES (
    'delete', old.rowid, old.content_text, old.refcode_short, old.book_id
  );
  INSERT INTO paragraphs_fts(rowid, content_text, refcode_short, book_id)
  VALUES (new.rowid, new.content_text, new.refcode_short, new.book_id);
END;

CREATE TABLE sync_status (
  book_id INTEGER PRIMARY KEY,
  book_code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  error_message TEXT,
  last_attempt TEXT NOT NULL,
  paragraph_count INTEGER DEFAULT 0,
  source TEXT,
  revision TEXT,
  digest TEXT
);

CREATE INDEX idx_sync_status ON sync_status(status);

INSERT INTO schema_versions (name, version) VALUES ('egw_paragraphs', 3);

COMMIT;
