tell application "Keynote"
	activate
«deck»
	tell theDoc
«search»
		if fromIdx = 0 then return "ERROR: no slide caption contains — " & «caption»
«search-anchor»
		if anchorIdx = 0 then return "ERROR: no anchor caption contains — " & «anchor»
		if fromIdx = anchorIdx then return "ERROR: move source and anchor are the same slide"
		move slide fromIdx to «side» slide anchorIdx
	end tell
	save theDoc
	return "MOVED slide from " & fromIdx & " to «side» " & anchorIdx
end tell