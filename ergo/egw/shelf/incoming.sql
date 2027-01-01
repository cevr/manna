-- A book as it comes in, before it takes the place of the one held, and what
-- changed when it did.
CREATE TABLE IF NOT EXISTS paragraphs_incoming (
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
        PRIMARY KEY (book_id, ref_code)
      );

CREATE TABLE IF NOT EXISTS paragraph_bible_refs_incoming (
        para_book_id INTEGER NOT NULL,
        para_ref_code TEXT NOT NULL,
        bible_book INTEGER NOT NULL,
        bible_chapter INTEGER NOT NULL,
        bible_verse INTEGER,
        PRIMARY KEY (para_book_id, para_ref_code, bible_book, bible_chapter, bible_verse)
      );

CREATE TABLE IF NOT EXISTS paragraph_changes (
        book_id INTEGER NOT NULL,
        ref_code TEXT NOT NULL,
        para_id TEXT,
        refcode_short TEXT,
        kind TEXT NOT NULL CHECK (kind IN ('added', 'removed', 'edited')),
        before_text TEXT,
        after_text TEXT,
        puborder INTEGER NOT NULL,
        from_revision TEXT,
        to_revision TEXT NOT NULL,
        recorded_at TEXT NOT NULL,
        PRIMARY KEY (book_id, to_revision, kind, ref_code)
      );
