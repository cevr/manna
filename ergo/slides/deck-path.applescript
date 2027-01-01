	open POSIX file «path»
	if (count of (documents whose name is «name»)) = 0 then return "ERROR: could not open deck — " & «path»
	set theDoc to first document whose name is «name»