tell application "System Events"
	if not (exists disk item «image») then return "ERROR: image not found — " & «image»
end tell
tell application "Keynote"
	activate
«deck»
	set hitIdx to 0
	repeat with i from 1 to (count of slides of theDoc)
		set s to slide i of theDoc
		set capText to ""
		repeat with t in (text items of s)
			set capText to capText & (object text of t)
		end repeat
		if capText contains «caption» then
			set hitIdx to i
			exit repeat
		end if
	end repeat
	if hitIdx = 0 then return "ERROR: no slide caption contains — " & «caption»
	set s to slide hitIdx of theDoc
	tell s
		repeat with k from (count of images of s) to 1 by -1
			delete image k of s
		end repeat
		make new image with properties {file:(POSIX file «image»), position:{0, 0}, width:1920, height:1080}
	end tell
	save theDoc
	return "SWAPPED slide " & hitIdx & " <- " & «name»
end tell