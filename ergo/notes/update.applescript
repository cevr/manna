
      tell application "Notes"
        try
          set theNote to note id "{note}"
          set name of theNote to "{title}"
          set body of theNote to "{body}"
          
          return "Success"
        on error errMsg number errNum
          return "Error: " & errMsg & " (" & errNum & ")"
        end try
      end tell
    