tell application "Keynote"
	activate
«deck»
	set verses to {«verses»}
	-- Resolve every target index first (by caption substring), then insert from
	-- the BOTTOM up so earlier inserts don't renumber later targets.
	set hits to {}
	repeat with v in verses
		set hitIdx to 0
		repeat with i from 1 to (count of slides of theDoc)
			set s to slide i of theDoc
			set capText to ""
			repeat with t in (text items of s)
				set capText to capText & (object text of t)
			end repeat
			if capText contains (matchText of v) then
				set hitIdx to i
				exit repeat
			end if
		end repeat
		set end of hits to {idx:hitIdx, vt:(verseText of v), rt:(refText of v)}
	end repeat
	-- sort descending by idx (simple insertion: process larger indices first)
	set n to count of hits
	repeat with a from 1 to n
		repeat with b from 1 to (n - a)
			if (idx of (item b of hits)) < (idx of (item (b + 1) of hits)) then
				set tmp to item b of hits
				set item b of hits to item (b + 1) of hits
				set item (b + 1) of hits to tmp
			end if
		end repeat
	end repeat
	set inserted to 0
	set missed to ""
	repeat with h in hits
		if (idx of h) = 0 then
			set missed to missed & " | " & (vt of h)
		else
			set newSlide to make new slide at after slide (idx of h) of theDoc with properties {base slide:(master slide «master» of theDoc)}
			tell newSlide
				set vti to make new text item with properties {object text:(vt of h), position:{160, 360}, width:1600, height:380}
				set color of object text of vti to {65535, 65535, 65535}
				set size of object text of vti to 60
				set rti to make new text item with properties {object text:(rt of h), position:{160, 800}, width:1600, height:90}
				set color of object text of rti to {44000, 44000, 44000}
				set size of object text of rti to 32
			end tell
			set inserted to inserted + 1
		end if
	end repeat
	save theDoc
	return "INTERLEAVED " & inserted & " verse slide(s); slides now: " & (count of slides of theDoc) & missed
end tell