	set «index» to 0
	repeat with i from 1 to (count of slides of theDoc)
		set s to slide i of theDoc
		set capText to ""
		repeat with t in (text items of s)
			set capText to capText & (object text of t)
		end repeat
		if capText contains «caption» then
			set «index» to i
			exit repeat
		end if
	end repeat