-- The layouts that a file holds, by name.
CREATE TABLE IF NOT EXISTS schema_versions (
         name TEXT PRIMARY KEY,
         version INTEGER NOT NULL
       );
