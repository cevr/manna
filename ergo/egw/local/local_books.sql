-- The local books, each with what it was read from.
CREATE TABLE IF NOT EXISTS local_books (
      book_id INTEGER PRIMARY KEY,
      book_code TEXT NOT NULL UNIQUE,
      digest TEXT NOT NULL,
      year INTEGER NOT NULL,
      publisher TEXT NOT NULL,
      source_url TEXT NOT NULL,
      source_sha256 TEXT NOT NULL,
      added_at TEXT NOT NULL
    );
