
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
        try
          move note id "{note}" to targetFolder
          return "Success"
        on error errMsg number errNum
          return "Error: " & errMsg & " (" & errNum & ")"
        end try
      end tell
    