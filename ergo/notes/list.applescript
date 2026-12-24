
    set noteList to {}
    tell application "Notes"
      set allNotes to every note
      set noteCount to count of allNotes -- Get total count
      set counter to 0
      repeat with i from 1 to noteCount
        if counter is 20 then exit repeat -- Stop after 20
        set aNote to item i of allNotes

        set noteId to id of aNote
        set noteName to name of aNote
        set noteCreationDate to creation date of aNote as string
        set noteModificationDate to modification date of aNote as string
        set end of noteList to {noteId:noteId, noteName:noteName, creationDate:noteCreationDate, modificationDate:noteModificationDate}
        set counter to counter + 1 -- Increment counter
      end repeat
    end tell

    -- Format the output as a simple, parseable string (e.g., ID|Name|Created|Modified newline)
    set output to ""
    repeat with noteProps in noteList
      set output to output & noteProps's noteId & "|" & noteProps's noteName & "|" & noteProps's creationDate & "|" & noteProps's modificationDate & "
"
    end repeat
    return output
  