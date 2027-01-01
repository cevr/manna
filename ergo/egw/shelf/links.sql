-- A mark that changes with the links: what is made from them is made again.
CREATE TABLE IF NOT EXISTS link_revision (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      value TEXT NOT NULL
    );
