
    tell application "Notes"
      try
        delete note id "{note}"
        return "Success"
      on error errMsg number errNum
         return "Error: Note not found or deletion failed. " & errMsg & " (" & errNum & ")"
      end try
    end tell
  