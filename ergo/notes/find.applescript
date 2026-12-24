
    tell application "Notes"
      try
        set targetFolder to missing value
        repeat with f in folders
          if name of f is "{folder}" then
            set targetFolder to f
            exit repeat
          end if
        end repeat
        if targetFolder is missing value then
          return "NOT_FOUND"
        end if
        set matchingNotes to (notes of targetFolder whose name is "{title}")
        if (count of matchingNotes) is 0 then
          return "NOT_FOUND"
        end if
        set theNote to item 1 of matchingNotes
        return id of theNote
      on error errMsg number errNum
        return "Error: " & errMsg & " (" & errNum & ")"
      end try
    end tell
  