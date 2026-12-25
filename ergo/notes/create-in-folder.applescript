
      tell application "Notes"
        set targetFolder to missing value
        repeat with f in folders
          if name of f is "{folder}" then
            set targetFolder to f
            exit repeat
          end if
        end repeat
        if targetFolder is missing value then
          make new folder with properties {name:"{folder}"}
          set targetFolder to folder "{folder}"
        end if
        set newNote to make new note at targetFolder with properties {name:"{title}", body:"{body}"}
        
        return id of newNote
      end tell
    