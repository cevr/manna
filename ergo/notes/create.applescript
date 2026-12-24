
      tell application "Notes"
        set newNote to make new note with properties {name:"{title}", body:"{body}"}
        
        return id of newNote
      end tell
    