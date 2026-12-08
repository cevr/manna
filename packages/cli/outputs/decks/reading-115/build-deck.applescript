set rootPath to "/Users/cvr/Developer/personal/manna/packages/cli/outputs/decks/reading-115"
set savePath to "/Users/cvr/Developer/personal/manna/packages/cli/outputs/decks/reading-115/Reading 115 - The Ministration of Good Angels.key"
tell application "Keynote Creator Studio"
  activate
  set theDoc to make new document with properties {document theme:theme "Basic Black", width:1920, height:1080}
  save theDoc in POSIX file savePath
  tell theDoc
    set base slide of slide 1 to master slide "Blank"
    tell slide 1
      make new image with properties {file:(POSIX file (rootPath & "/images/title-full.png")), description:"deck:title", position:{0, 0}, width:1920, height:1080}
      set titleItem to make new text item with properties {object text:"The Ministration of Good Angels", position:{140, 820}, width:1640, height:100}
      set the font of the object text of titleItem to "Helvetica Neue Light"
      set the size of the object text of titleItem to 66
      set the color of the object text of titleItem to {65535, 65535, 65535}
      set subItem to make new text item with properties {object text:"Bible Readings — Chapter 115", position:{145, 925}, width:1500, height:60}
      set the font of the object text of subItem to "Helvetica Neue"
      set the size of the object text of subItem to 30
      set the color of the object text of subItem to {65535, 65535, 65535}
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s01-ephesians-3-14-15-full.png")), description:"deck:s01-ephesians-3-14-15 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "One family, two dwelling places: the family in heaven and the family in earth bear one name."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s01-ephesians-3-14-15-panel.png")), description:"deck:s01-ephesians-3-14-15 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"For this cause I bow my knees unto the Father of our Lord Jesus Christ, Of whom the whole family in heaven and earth is named,", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Ephesians 3:14-15", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "One family, two dwelling places: the family in heaven and the family in earth bear one name."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s02-job-1-6-full.png")), description:"deck:s02-job-1-6 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "\"Sons of God\" used of heavenly beings who present themselves before the Lord."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s02-job-1-6-panel.png")), description:"deck:s02-job-1-6 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Now there was a day when the sons of God came to present themselves before the LORD, and Satan came also among them.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Job 1:6", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "\"Sons of God\" used of heavenly beings who present themselves before the Lord."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s03-1-john-3-1-full.png")), description:"deck:s03-1-john-3-1 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "The same title, sons of God, is given to us."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s03-1-john-3-1-panel.png")), description:"deck:s03-1-john-3-1 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Behold, what manner of love the Father hath bestowed upon us, that we should be called the sons of God: therefore the world knoweth us not, because it knew him not.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"1 John 3:1", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "The same title, sons of God, is given to us."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s04-job-38-7-full.png")), description:"deck:s04-job-38-7 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Angels were present at creation and shouted for joy: they are older than the earth."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s04-job-38-7-panel.png")), description:"deck:s04-job-38-7 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"When the morning stars sang together, and all the sons of God shouted for joy?", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Job 38:7", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "Angels were present at creation and shouted for joy: they are older than the earth."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s05-genesis-3-24-full.png")), description:"deck:s05-genesis-3-24 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "On guard at Eden before any human being had died: angels are not the spirits of dead men."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s05-genesis-3-24-panel.png")), description:"deck:s05-genesis-3-24 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"So he drove out the man; and he placed at the east of the garden of Eden Cherubims, and a flaming sword which turned every way, to keep the way of the tree of life.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Genesis 3:24", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "On guard at Eden before any human being had died: angels are not the spirits of dead men."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s06-revelation-5-11-full.png")), description:"deck:s06-revelation-5-11 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Ten thousand times ten thousand, and thousands of thousands."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s06-revelation-5-11-panel.png")), description:"deck:s06-revelation-5-11 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"And I beheld, and I heard the voice of many angels round about the throne and the beasts and the elders: and the number of them was ten thousand times ten thousand, and thousands of thousands;", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Revelation 5:11", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "Ten thousand times ten thousand, and thousands of thousands."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s07-genesis-18-8-full.png")), description:"deck:s07-genesis-18-8 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Real beings: they sat under the tree and they did eat."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s07-genesis-18-8-panel.png")), description:"deck:s07-genesis-18-8 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"And he took butter, and milk, and the calf which he had dressed, and set it before them; and he stood by them under the tree, and they did eat.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Genesis 18:8", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "Real beings: they sat under the tree and they did eat."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s08-hebrews-1-14-full.png")), description:"deck:s08-hebrews-1-14 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "All of them, sent forth, for them who shall be heirs of salvation."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s08-hebrews-1-14-panel.png")), description:"deck:s08-hebrews-1-14 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Are they not all ministering spirits, sent forth to minister for them who shall be heirs of salvation?", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Hebrews 1:14", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "All of them, sent forth, for them who shall be heirs of salvation."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s09-matthew-18-10-full.png")), description:"deck:s09-matthew-18-10 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Their angels do always behold the face of the Father."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s09-matthew-18-10-panel.png")), description:"deck:s09-matthew-18-10 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Take heed that ye despise not one of these little ones; for I say unto you, That in heaven their angels do always behold the face of my Father which is in heaven.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Matthew 18:10", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "Their angels do always behold the face of the Father."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s10-psalm-34-7-full.png")), description:"deck:s10-psalm-34-7 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Encampeth: a camp pitched round about, not an occasional visit."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s10-psalm-34-7-panel.png")), description:"deck:s10-psalm-34-7 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"The angel of the LORD encampeth round about them that fear him, and delivereth them.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Psalm 34:7", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "Encampeth: a camp pitched round about, not an occasional visit."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s11-daniel-6-22-full.png")), description:"deck:s11-daniel-6-22 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "My God hath sent his angel, and hath shut the lions' mouths."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s11-daniel-6-22-panel.png")), description:"deck:s11-daniel-6-22 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"My God hath sent his angel, and hath shut the lions' mouths, that they have not hurt me: forasmuch as before him innocency was found in me; and also before thee, O king, have I done no hurt.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Daniel 6:22", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "My God hath sent his angel, and hath shut the lions' mouths."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s12-2-kings-6-17-full.png")), description:"deck:s12-2-kings-6-17 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "The host was already there; only the young man's eyes changed."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s12-2-kings-6-17-panel.png")), description:"deck:s12-2-kings-6-17 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"And Elisha prayed, and said, LORD, I pray thee, open his eyes, that he may see. And the LORD opened the eyes of the young man; and he saw: and, behold, the mountain was full of horses and chariots of fire round about Elisha.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"2 Kings 6:17", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "The host was already there; only the young man's eyes changed."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s13-acts-12-7-full.png")), description:"deck:s13-acts-12-7 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "The angel of the Lord came upon him, and his chains fell off."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s13-acts-12-7-panel.png")), description:"deck:s13-acts-12-7 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"And, behold, the angel of the Lord came upon him, and a light shined in the prison: and he smote Peter on the side, and raised him up, saying, Arise up quickly. And his chains fell off from his hands.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Acts 12:7", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "The angel of the Lord came upon him, and his chains fell off."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s14-daniel-3-25-full.png")), description:"deck:s14-daniel-3-25 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Four men loose, walking in the midst of the fire."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s14-daniel-3-25-panel.png")), description:"deck:s14-daniel-3-25 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"He answered and said, Lo, I see four men loose, walking in the midst of the fire, and they have no hurt; and the form of the fourth is like the Son of God.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Daniel 3:25", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "Four men loose, walking in the midst of the fire."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s15-1-kings-19-7-full.png")), description:"deck:s15-1-kings-19-7 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Arise and eat; because the journey is too great for thee."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s15-1-kings-19-7-panel.png")), description:"deck:s15-1-kings-19-7 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"And the angel of the LORD came again the second time, and touched him, and said, Arise and eat; because the journey is too great for thee.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"1 Kings 19:7", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "Arise and eat; because the journey is too great for thee."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s16-1-peter-1-12-full.png")), description:"deck:s16-1-peter-1-12 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Which things the angels desire to look into."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s16-1-peter-1-12-panel.png")), description:"deck:s16-1-peter-1-12 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Unto whom it was revealed, that not unto themselves, but unto us they did minister the things, which are now reported unto you by them that have preached the gospel unto you with the Holy Ghost sent down from heaven; which things the angels desire to look into.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"1 Peter 1:12", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "Which things the angels desire to look into."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s17-luke-15-10-full.png")), description:"deck:s17-luke-15-10 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Joy in the presence of the angels of God over one sinner that repenteth."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s17-luke-15-10-panel.png")), description:"deck:s17-luke-15-10 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Likewise, I say unto you, there is joy in the presence of the angels of God over one sinner that repenteth.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Luke 15:10", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "Joy in the presence of the angels of God over one sinner that repenteth."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s18-ecclesiastes-5-6-full.png")), description:"deck:s18-ecclesiastes-5-6 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Neither say thou before the angel that it was an error: our words are spoken before him."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s18-ecclesiastes-5-6-panel.png")), description:"deck:s18-ecclesiastes-5-6 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Suffer not thy mouth to cause thy flesh to sin; neither say thou before the angel, that it was an error: wherefore should God be angry at thy voice, and destroy the work of thine hands?", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Ecclesiastes 5:6", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "Neither say thou before the angel that it was an error: our words are spoken before him."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s19-malachi-3-16-full.png")), description:"deck:s19-malachi-3-16 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "A book of remembrance was written before Him."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s19-malachi-3-16-panel.png")), description:"deck:s19-malachi-3-16 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Then they that feared the LORD spake often one to another: and the LORD hearkened, and heard it, and a book of remembrance was written before him for them that feared the LORD, and that thought upon his name.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Malachi 3:16", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "A book of remembrance was written before Him."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s20-daniel-7-10-full.png")), description:"deck:s20-daniel-7-10 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "The judgment was set, and the books were opened, with the angels standing by."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s20-daniel-7-10-panel.png")), description:"deck:s20-daniel-7-10 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"A fiery stream issued and came forth from before him: thousand thousands ministered unto him, and ten thousand times ten thousand stood before him: the judgment was set, and the books were opened.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Daniel 7:10", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "The judgment was set, and the books were opened, with the angels standing by."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s21-revelation-3-5-full.png")), description:"deck:s21-revelation-3-5 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "I will confess his name before my Father, and before his angels."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s21-revelation-3-5-panel.png")), description:"deck:s21-revelation-3-5 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"He that overcometh, the same shall be clothed in white raiment; and I will not blot out his name out of the book of life, but I will confess his name before my Father, and before his angels.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Revelation 3:5", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "I will confess his name before my Father, and before his angels."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s22-matthew-16-27-full.png")), description:"deck:s22-matthew-16-27 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "He comes in the glory of His Father with His angels."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s22-matthew-16-27-panel.png")), description:"deck:s22-matthew-16-27 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"For the Son of man shall come in the glory of his Father with his angels; and then he shall reward every man according to his works.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Matthew 16:27", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "He comes in the glory of His Father with His angels."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s23-matthew-24-31-full.png")), description:"deck:s23-matthew-24-31 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "They shall gather together His elect from the four winds."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s23-matthew-24-31-panel.png")), description:"deck:s23-matthew-24-31 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"And he shall send his angels with a great sound of a trumpet, and they shall gather together his elect from the four winds, from one end of heaven to the other.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Matthew 24:31", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "They shall gather together His elect from the four winds."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s24-1-thessalonians-4-17-full.png")), description:"deck:s24-1-thessalonians-4-17 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Caught up together to meet the Lord in the air: the angels who guard now are the angels who gather then."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s24-1-thessalonians-4-17-panel.png")), description:"deck:s24-1-thessalonians-4-17 panel", position:{133, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"Then we which are alive and remain shall be caught up together with them in the clouds, to meet the Lord in the air: and so shall we ever be with the Lord.", position:{984, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 48
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"1 Thessalonians 4:17", position:{984, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {984, verseY}
      set position of refItem to {984, verseY + verseHeight + 40}
      set presenter notes to "Caught up together to meet the Lord in the air: the angels who guard now are the angels who gather then."
    end tell
    set fb to make new slide at end with properties {base slide:master slide "Blank"}
    tell fb
      make new image with properties {file:(POSIX file (rootPath & "/images/s25-revelation-15-3-full.png")), description:"deck:s25-revelation-15-3 full", position:{0, 0}, width:1920, height:1080}
      set presenter notes to "Great and marvellous are thy works: the song of the redeemed."
    end tell
    set sp to make new slide at end with properties {base slide:master slide "Blank"}
    tell sp
      make new image with properties {file:(POSIX file (rootPath & "/images/s25-revelation-15-3-panel.png")), description:"deck:s25-revelation-15-3 panel", position:{1037, 75}, width:750, height:903}
      set verseItem to make new text item with properties {object text:"And they sing the song of Moses the servant of God, and the song of the Lamb, saying, Great and marvellous are thy works, Lord God Almighty; just and true are thy ways, thou King of saints.", position:{131, 300}, width:805}
      set the font of the object text of verseItem to "Helvetica Neue Light"
      set the size of the object text of verseItem to 40
      set the color of the object text of verseItem to {65535, 65535, 65535}
      set refItem to make new text item with properties {object text:"Revelation 15:3", position:{131, 700}, width:805, height:55}
      set the font of the object text of refItem to "Helvetica Neue"
      set the size of the object text of refItem to 30
      set the color of the object text of refItem to {39321, 39321, 39321}
      set verseHeight to height of verseItem
      set verseY to (1080 - verseHeight - 95) div 2
      set position of verseItem to {131, verseY}
      set position of refItem to {131, verseY + verseHeight + 40}
      set presenter notes to "Great and marvellous are thy works: the song of the redeemed."
    end tell
    save theDoc
  end tell
  return "Built " & (count of slides of theDoc) & " slides at " & savePath
end tell
