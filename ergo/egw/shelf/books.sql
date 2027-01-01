-- The library's books.
CREATE TABLE IF NOT EXISTS books (
        book_id INTEGER PRIMARY KEY,
        book_code TEXT NOT NULL,
        book_title TEXT NOT NULL,
        book_author TEXT NOT NULL,
        paragraph_count INTEGER DEFAULT 0,
        created_at TEXT NOT NULL
      );
