tell application "System Events"
	if not (exists disk item «image») then return "ERROR: image not found — " & «image»
end tell
tell application "Keynote"
	activate
«deck»
	tell theDoc
«search»
		if hitIdx = 0 then return "ERROR: no slide caption contains — " & «after»
		set newSlide to make new slide at after slide hitIdx with properties {base slide:(master slide «master» of theDoc)}
		tell newSlide
			make new image with properties {file:(POSIX file «image»), position:{0, 0}, width:1920, height:1080}
«caption»		end tell
«note»	end tell
	save theDoc
	return "INSERTED after slide " & hitIdx & " <- " & «name»
end tell