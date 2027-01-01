	if (count of (documents whose name contains «deck»)) = 0 then return "ERROR: deck not open — " & «deck»
	set theDoc to item 1 of (documents whose name contains «deck»)