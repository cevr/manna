tell application "Keynote"
	activate
	set theDoc to make new document with properties {document theme:theme «theme», width:1920, height:1080}
	set beats to {«beats»}
	tell theDoc
		set isFirst to true
		repeat with b in beats
			if isFirst then
				set theSlide to slide 1
				set base slide of theSlide to master slide «master»
				set isFirst to false
			else
				set theSlide to make new slide at end with properties {base slide:master slide «master»}
			end if
			set imgP to imgPath of b
			set showImg to (hasImg of b)
			if showImg then
				tell application "System Events" to set showImg to (exists disk item imgP)
			end if
			tell theSlide
				if showImg then
					make new image with properties {file:(POSIX file imgP), position:{0, 0}, width:1920, height:1080}
				else
					make new text item with properties {object text:("[MISSING IMAGE: " & (theFile of b) & "]"), position:{160, 480}, width:1600, height:120}
				end if
				make new text item with properties {object text:(theLine of b), position:{160, 870}, width:1600, height:150}
				set presenter notes to (theNote of b)
			end tell
		end repeat
	end tell
	set slideCount to (count of slides of theDoc)
	save theDoc in POSIX file «out»
	repeat with d in (every document whose name starts with "Untitled")
		close d saving no
	end repeat
«close»	return "BUILD DONE — slides: " & slideCount
end tell