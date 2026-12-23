/* צ׳גזה – מילון המונחים.
   כל ערך: id (לכתובת /glossary#id), t המונח, o השם במקור, d הפירוש, s מקורות [שם, קישור], b ספרים, img תמונה מתוך דף המקור (u קובץ, l עמוד הקובץ, c כיתוב וקרדיט, p רישיון), more קישורים בתוך האתר [טקסט, כתובת], alt מילים נוספות לחיפוש.
   הסדר בעמוד נקבע לבד לפי האל״ף־בי״ת. ערך בלי מקור לא נכנס. */
globalThis.ChGlossary = (() => {
  const WHEEL = ['ויקיפדיה, Wheel of the Year', 'https://en.wikipedia.org/wiki/Wheel_of_the_Year'];
  const WORD = ['ביוגרפיה של מילה מסוכנת', '/article/history-of-the-word-witchcraft'];
  const EYE = ['טקסים להגנה מעין הרע', '/rituals/goal/' + encodeURIComponent('הגנה-מעין-הרע')];
  const IMG = {
   "coven": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Frans_Francken_%28II%29_-_Witches%27_Sabbath.jpg/960px-Frans_Francken_%28II%29_-_Witches%27_Sabbath.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Frans_Francken_(II)_-_Witches%27_Sabbath.jpg",
    "c": "פרנס פרנקן הבן, סבאט המכשפות, 1606",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "yule": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Drinking_scene_on_an_image_stone.jpg/960px-Drinking_scene_on_an_image_stone.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Drinking_scene_on_an_image_stone.jpg",
    "c": "סצנת שתייה על אבן מצוירת. צילום: Berig, 2008",
    "p": "CC BY-SA 4.0",
    "tall": 1
   },
   "imbolc": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Saint_Brigid%27s_cross.jpg/960px-Saint_Brigid%27s_cross.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Saint_Brigid%27s_cross.jpg",
    "c": "צלב בריגיד מקני סוף, מחוז דאון, אירלנד. צילום: Culnacreann, 2008",
    "p": "CC BY 3.0"
   },
   "beltane": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/2022_Festival_of_Fires_on_Hill_of_Uisneach.jpg/960px-2022_Festival_of_Fires_on_Hill_of_Uisneach.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:2022_Festival_of_Fires_on_Hill_of_Uisneach.jpg",
    "c": "פסטיבל האש על גבעת אישנך, אירלנד, מאי 2022. צילום: LookLookNoHands",
    "p": "CC BY-SA 4.0",
    "tall": 1
   },
   "wheel": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Wheel_of_the_Year.JPG/960px-Wheel_of_the_Year.JPG",
    "l": "https://commons.wikimedia.org/wiki/File:Wheel_of_the_Year.JPG",
    "c": "גלגל השנה, ציירה ויוויאן שאנלי, מוזיאון הכישוף בבוסקאסל, אנגליה. צילום: Midnightblueowl, 2009",
    "p": "CC BY-SA 3.0"
   },
   "samhain": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/8/88/Snap-Apple_Night_globalphilosophy.PNG",
    "l": "https://commons.wikimedia.org/wiki/File:Snap-Apple_Night_globalphilosophy.PNG",
    "c": "דניאל מקליז, ליל התפוחים, 1833: מסיבת ליל כל הקדושים בבלארני, אירלנד",
    "p": "נחלת הכלל"
   },
   "walpurgis": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Praetorius_Blocksberg.jpg/960px-Praetorius_Blocksberg.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Praetorius_Blocksberg.jpg",
    "c": "הסבאט על הבלוקסברג, מתוך ספרו של יוהנס פרטוריוס, לייפציג, 1668",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "sabbat": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Francisco_de_Goya_y_Lucientes_-_Witches_Sabbath_-_Google_Art_Project.jpg/960px-Francisco_de_Goya_y_Lucientes_-_Witches_Sabbath_-_Google_Art_Project.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Francisco_de_Goya_y_Lucientes_-_Witches_Sabbath_-_Google_Art_Project.jpg",
    "c": "פרנסיסקו גויה, סבאט המכשפות, 1797–1798",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "hecate": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Hecate_Chiaramonti_Inv1922.jpg/960px-Hecate_Chiaramonti_Inv1922.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Hecate_Chiaramonti_Inv1922.jpg",
    "c": "הקטה המשולשת, שיש, העתק רומי של מקור הלניסטי. מוזיאון קיארמונטי, הוותיקן",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "grimoire": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Kat_nr_062_Svartkonstbok%2C_fr%C3%A5n_Island_-_KMB_-_16000300015519_%28cropped%29.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Kat_nr_062_Svartkonstbok,_fr%C3%A5n_Island_-_KMB_-_16000300015519_(cropped).jpg",
    "c": "ספר כישוף איסלנדי, הארכיון של מועצת המורשת השוודית. צילום: Bengt A. Lundberg, 1996",
    "p": "CC BY 2.5"
   },
   "lilith": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Medieval_amulet_to_protect_mother_and_child._Wellcome_M0008070.jpg/960px-Medieval_amulet_to_protect_mother_and_child._Wellcome_M0008070.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Medieval_amulet_to_protect_mother_and_child._Wellcome_M0008070.jpg",
    "c": "קמע מימי הביניים להגנה על יולדת ותינוק מפני לילית. אוסף ולקאם, לונדון",
    "p": "CC BY 4.0"
   },
   "incantation-bowl": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Bowl_with_incantation_for_Buktuya_and_household%2C_Mandean_in_Mandaic_language_and_script%2C_Southern_Mesopotamia%2C_c._200-600_AD_-_Royal_Ontario_Museum_-_DSC09714.JPG/960px-thumbnail.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Bowl_with_incantation_for_Buktuya_and_household,_Mandean_in_Mandaic_language_and_script,_Southern_Mesopotamia,_c._200-600_AD_-_Royal_Ontario_Museum_-_DSC09714.JPG",
    "c": "קערה עם לחש במנדאית לבוקטויה ולבני ביתה, דרום מסופוטמיה. המוזיאון המלכותי של אונטריו, טורונטו. צילום: Daderot, 2011",
    "p": "CC0"
   },
   "hamsa": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/0/03/Morocco_Hand_of_Fatima_silver.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Morocco_Hand_of_Fatima_silver.jpg",
    "c": "חמסה מכסף, אמאזיגית, מרוקו, תחילת המאה ה־20. הטרופנמוזיאום, אמסטרדם. צילום: Andreas Praefcke, 2008",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "kamea": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/f/fd/J%C3%BCdisches_Halsgezeig.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:J%C3%BCdisches_Halsgezeig.jpg",
    "c": "צווארון עם מטבעות נגד עין הרע, שתינוקות יהודים בדרום גרמניה, באלזס ובשווייץ לבשו בברית. צילום: Dieter Hofer",
    "p": "CC BY-SA 4.0",
    "tall": 1
   },
   "talisman": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Talisman_de_Charlemagne_Tau.jpg/960px-Talisman_de_Charlemagne_Tau.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Talisman_de_Charlemagne_Tau.jpg",
    "c": "הטליסמן של קרל הגדול, המאה התשיעית. ארמון טאו, ריימס. צילום: Vassil, 2007",
    "p": "נחלת הכלל"
   },
   "tarot": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Print%2C_playing-card_%28BM_1904%2C0511.47.1-78_3%29.jpg/960px-Print%2C_playing-card_%28BM_1904%2C0511.47.1-78_3%29.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Print,_playing-card_(BM_1904,0511.47.1-78_3).jpg",
    "c": "טארוט מרסיי לפי ניקולא קונבר, 1760, בהדפסה מסוף המאה ה־19. המוזיאון הבריטי, לונדון",
    "p": "נחלת הכלל"
   },
   "witch-bottle": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Witch-bottle.jpg/960px-Witch-bottle.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Witch-bottle.jpg",
    "c": "בקבוק מכשפה. צילום: Portable Antiquities Scheme, לונדון, 2012",
    "p": "CC BY 2.0"
   },
   "sigil": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Goetia_seals.jpg/960px-Goetia_seals.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Goetia_seals.jpg",
    "c": "ארבעה חותמות מתוך ״המפתח הקטן של שלמה״. צילום: Rune370, 2018",
    "p": "CC BY-SA 4.0"
   },
   "scrying": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/9/99/John_William_Waterhouse_-_The_Crystal_Ball.JPG",
    "l": "https://commons.wikimedia.org/wiki/File:John_William_Waterhouse_-_The_Crystal_Ball.JPG",
    "c": "ג׳ון ויליאם ווטרהאוס, כדור הבדולח, 1902",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "familiar": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Witches%27Familiars1579.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Witches%27Familiars1579.jpg",
    "c": "מכשפה מאכילה את הפמיליארים שלה, מתוך עלון על משפטי המכשפות בווינדזור, 1579",
    "p": "נחלת הכלל"
   },
   "cunning-folk": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Cunning_Woman.jpg/960px-Cunning_Woman.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Cunning_Woman.jpg",
    "c": "אישה חכמה בביתה, תצוגה במוזיאון הכישוף בבוסקאסל, אנגליה. צילום: Midnightblueowl, 2009",
    "p": "CC BY-SA 3.0",
    "tall": 1
   },
   "evil-eye": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/1/17/John_Phillip_-_The_Evil_Eye_%281859%29.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:John_Phillip_-_The_Evil_Eye_(1859).jpg",
    "c": "ג׳ון פיליפ, עין הרע, 1859",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "apotropaic": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Eye-cup_Staatliche_Antikensammlungen_589.jpg/960px-Eye-cup_Staatliche_Antikensammlungen_589.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Eye-cup_Staatliche_Antikensammlungen_589.jpg",
    "c": "גביע עיניים יווני, כ־530 לפני הספירה. האוסף הלאומי לעתיקות, מינכן",
    "p": "נחלת הכלל"
   },
   "isiriq": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Peganum_harmala_kz02.jpg/960px-Peganum_harmala_kz02.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Peganum_harmala_kz02.jpg",
    "c": "הרמל בפריחה, ירוואן, ארמניה. צילום: Krzysztof Ziarnek, Kenraiz, 2016",
    "p": "CC BY-SA 4.0"
   },
   "segula": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Sefer_raziel_segulot.png",
    "l": "https://commons.wikimedia.org/wiki/File:Sefer_raziel_segulot.png",
    "c": "דף מתוך ״ספר רזיאל המלאך״",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "book-of-shadows": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Gardner%27s_Book_of_Shadows_front.JPG/960px-Gardner%27s_Book_of_Shadows_front.JPG",
    "l": "https://commons.wikimedia.org/wiki/File:Gardner%27s_Book_of_Shadows_front.JPG",
    "c": "אחד מספרי הצללים של ג׳רלד גרדנר. צילום: Midnightblueowl, 2010",
    "p": "CC BY-SA 3.0"
   },
   "wicca": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Horned_God_and_Mother_Goddess_%28Doreen_Valiente%27s_Altar%29.jpg/960px-Horned_God_and_Mother_Goddess_%28Doreen_Valiente%27s_Altar%29.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Horned_God_and_Mother_Goddess_(Doreen_Valiente%27s_Altar).jpg",
    "c": "האל המקורנן והאלה האם, מהמזבח של דורין ואליינטה. פיסול: Bel Bucca. צילום: Midnightblueowl, 2009",
    "p": "CC BY-SA 3.0"
   },
   "ostara": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Ostara.png/960px-Ostara.png",
    "l": "https://commons.wikimedia.org/wiki/File:Ostara.png",
    "c": "יוהנס גרטס, האלה אוסטרה, 1888",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "lughnasadh": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/1/16/Contemporary_male_Corn_dolly.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Contemporary_male_Corn_dolly.jpg",
    "c": "בובת קש של האל לוּ, עבודה עכשווית. צילום: Mountainash333, 2012",
    "p": "CC BY-SA 3.0",
    "tall": 1
   },
   "molad": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/New_Moon.jpg/960px-New_Moon.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:New_Moon.jpg",
    "c": "הסהר הראשון, הדמיה מנתוני החללית LRO. נאס״א, מרכז גודארד, 2011",
    "p": "CC BY 2.0"
   },
   "rosh-chodesh": {
    "u": "https://upload.wikimedia.org/wikipedia/commons/0/06/Rosh_Chodesh.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Rosh_Chodesh.jpg",
    "c": "ראש חודש, מתוך Jüdisches Ceremoniel, גרמניה, 1724. המרכז להיסטוריה יהודית, ניו יורק",
    "p": "ללא מגבלות ידועות"
   },
   "lachash": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Papyrus_magique_-_charme_d%27amour_-_BNUS_inv_1167.jpg/960px-Papyrus_magique_-_charme_d%27amour_-_BNUS_inv_1167.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Papyrus_magique_-_charme_d%27amour_-_BNUS_inv_1167.jpg",
    "c": "לחש אהבה ביוונית על פפירוס, המאה הרביעית. הספרייה הלאומית והאוניברסיטאית, שטרסבורג",
    "p": "נחלת הכלל"
   },
   "sympathetic": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Doll_with_pins_in_it%2C_Museum_of_Witchcraft.jpg/960px-Doll_with_pins_in_it%2C_Museum_of_Witchcraft.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Doll_with_pins_in_it,_Museum_of_Witchcraft.jpg",
    "c": "בובה נעוצת סיכות, מוזיאון הכישוף בבוסקאסל, אנגליה. צילום: Midnightblueowl, 2010",
    "p": "CC0",
    "tall": 1
   },
   "shabba": {
    "u": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Kaaliumi_maarjase_monikristallid2.JPG/960px-Kaaliumi_maarjase_monikristallid2.JPG",
    "l": "https://commons.wikimedia.org/wiki/File:Kaaliumi_maarjase_monikristallid2.JPG",
    "c": "גבישי אלום. צילום: Maxim Bilovitskiy, 2013",
    "p": "CC BY-SA 3.0"
   },
   "maqlu": {
    "u": "/media/maqlu-tablet-3-k2728-tall.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:The_religion_of_Babylonia_and_Assyria_especially_in_its_relations_to_Israel_%281908%29_%2814595837520%29.jpg",
    "c": "הלוח השלישי של מקלו, נינווה, המאה ה־7 לפני הספירה. המוזיאון הבריטי, K.2728. מתוך ספרו של רוברט רוג׳רס, 1908",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "kishuf": {
    "u": "/media/leningrad-exodus-22-column.jpg",
    "l": "https://commons.wikimedia.org/wiki/File:Leningrad_Codex_Folio_044b.jpg",
    "c": "״מכשפה לא תחיה״ בכתב יד לנינגרד, מצרים, בסביבות 1008. הספרייה הלאומית של רוסיה, סנקט פטרבורג",
    "p": "נחלת הכלל",
    "tall": 1
   },
   "golem": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Golem_%E2%80%93_Mikol%C3%A1%C5%A1_Ale%C5%A1_%28Star%C3%A9_pov%C4%9Bsti_%C4%8Desk%C3%A9%29.jpg/960px-Golem_%E2%80%93_Mikol%C3%A1%C5%A1_Ale%C5%A1_%28Star%C3%A9_pov%C4%9Bsti_%C4%8Desk%C3%A9%29.jpg","l":"https://commons.wikimedia.org/wiki/File:Golem_%E2%80%93_Mikol%C3%A1%C5%A1_Ale%C5%A1_%28Star%C3%A9_pov%C4%9Bsti_%C4%8Desk%C3%A9%29.jpg","c":"מיקולאש אלש, הגולם והמהר״ל, איור לספר אגדות צ׳כיות, 1899","p":"נחלת הכלל","tall":1},
   "dybbuk": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Dybbuk.jpg/960px-Dybbuk.jpg","l":"https://commons.wikimedia.org/wiki/File:Dybbuk.jpg","c":"אפרים משה ליליין, איור לספר איוב, מתוך Die Bücher der Bibel","p":"נחלת הכלל"},
   "shed": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Compendium_rarissimum_totius_Artis_Magicae._Wellcome_L0027769.jpg/960px-Compendium_rarissimum_totius_Artis_Magicae._Wellcome_L0027769.jpg","l":"https://commons.wikimedia.org/wiki/File:Compendium_rarissimum_totius_Artis_Magicae._Wellcome_L0027769.jpg","c":"דף מתוך Compendium rarissimum totius Artis Magicae, כתב יד על מאגיה. אוסף ולקאם, לונדון","p":"CC BY 4.0","tall":1},
   "ov": {"u":"https://upload.wikimedia.org/wikipedia/commons/c/c6/Witch_of_Endor_%28Martynov%29_detail.jpg","l":"https://commons.wikimedia.org/wiki/File:Witch_of_Endor_%28Martynov%29_detail.jpg","c":"דמיטרי מרטינוב, בעלת האוב מעין דור, פרט, 1857","p":"נחלת הכלל","tall":1},
   "terafim": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Kircher_oedipus_aegyptiacus_26_teraphim.png/960px-Kircher_oedipus_aegyptiacus_26_teraphim.png","l":"https://commons.wikimedia.org/wiki/File:Kircher_oedipus_aegyptiacus_26_teraphim.png","c":"תרפים כפי שדמיין אותם אתנסיוס קירכר, Oedipus Aegyptiacus, 1652","p":"נחלת הכלל"},
   "mandrake": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Mandragoras_454_Dodoens_1583.png/960px-Mandragoras_454_Dodoens_1583.png","l":"https://commons.wikimedia.org/wiki/File:Mandragoras_454_Dodoens_1583.png","c":"דודאים, מתוך ספר הצמחים של רמברט דודונס, אנטוורפן, 1583","p":"נחלת הכלל","tall":1},
   "gematria": {"u":"https://upload.wikimedia.org/wikipedia/commons/8/8f/Cabalistic-Gematria.png","l":"https://commons.wikimedia.org/wiki/File:Cabalistic-Gematria.png","c":"אלפבית מספרי, מתוך Cabbalologia של יוהאן הנינג, 1683","p":"נחלת הכלל","tall":1},
   "abracadabra": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Cluny_-_Mero_-_Croix-Talisman_motifs_magiques_bas%C3%A9_sur_Abracadabra_-_VIe-VII_si%C3%A8cle-_Ag_niell%C3%A9.jpg/960px-Cluny_-_Mero_-_Croix-Talisman_motifs_magiques_bas%C3%A9_sur_Abracadabra_-_VIe-VII_si%C3%A8cle-_Ag_niell%C3%A9.jpg","l":"https://commons.wikimedia.org/wiki/File:Cluny_-_Mero_-_Croix-Talisman_motifs_magiques_bas%C3%A9_sur_Abracadabra_-_VIe-VII_si%C3%A8cle-_Ag_niell%C3%A9.jpg","c":"צלב־קמע מכסף עם נוסח שמבוסס על אברקדברה, המאות השישית–השביעית. מוזיאון קליני, פריז. צילום: Cangadoba, 2017","p":"CC BY-SA 4.0"},
   "ashmedai": {"u":"https://upload.wikimedia.org/wikipedia/commons/9/94/Asmodeus.jpg","l":"https://commons.wikimedia.org/wiki/File:Asmodeus.jpg","c":"לואי לה ברטון, אשמדאי, מתוך ״המילון התופתי״, פריז, 1863","p":"נחלת הכלל","tall":1},
   "seal-solomon": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Seal_of_Solomon_%28Simple_Version%29.svg/960px-Seal_of_Solomon_%28Simple_Version%29.svg.png","l":"https://commons.wikimedia.org/wiki/File:Seal_of_Solomon_%28Simple_Version%29.svg","c":"חותם שלמה בצורתו הפשוטה. ציור: Securiger ו־Pitoutom, 2008","p":"CC BY-SA 3.0"},
   "kabbalah": {"u":"https://upload.wikimedia.org/wikipedia/commons/2/21/Portae_Lucis_1516.jpg","l":"https://commons.wikimedia.org/wiki/File:Portae_Lucis_1516.jpg","c":"אדם אוחז באילן הספירות, שער Portae Lucis, תרגום ״שערי אורה״ של יוסף ג׳יקטיליה, 1516","p":"נחלת הכלל","tall":1},
   "jinn": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Shah_Namah%2C_the_Persian_Epic_of_the_Kings_Wellcome_L0035191.jpg/960px-Shah_Namah%2C_the_Persian_Epic_of_the_Kings_Wellcome_L0035191.jpg","l":"https://commons.wikimedia.org/wiki/File:Shah_Namah%2C_the_Persian_Epic_of_the_Kings_Wellcome_L0035191.jpg","c":"פראמרז הורג את מלך השדים, מתוך כתב יד של ה״שאהנאמה״. אוסף ולקאם, לונדון","p":"CC BY 4.0","tall":1},
   "zar": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Z%C4%81r_ceremony_in_hormuz_island.jpg/960px-Z%C4%81r_ceremony_in_hormuz_island.jpg","l":"https://commons.wikimedia.org/wiki/File:Z%C4%81r_ceremony_in_hormuz_island.jpg","c":"טקס זאר באי הורמוז, איראן. צילום: Emad Nemati, 2017","p":"CC BY-SA 4.0"},
   "henna": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Henna_on_foot_in_Morocco.jpg/960px-Henna_on_foot_in_Morocco.jpg","l":"https://commons.wikimedia.org/wiki/File:Henna_on_foot_in_Morocco.jpg","c":"ציור חינה על כף רגל, מרוקו. צילום: Bjørn Christian Tørrissen, 2011","p":"CC BY-SA 3.0"},
   "bsisa": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Tunisian_bsisa.jpg/960px-Tunisian_bsisa.jpg","l":"https://commons.wikimedia.org/wiki/File:Tunisian_bsisa.jpg","c":"בסיסה תוניסאית עם שמן זית ופירות יבשים. צילום: Kamelgazzah, 2019","p":"CC BY-SA 4.0"},
   "nazar": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Kapadokya%27dan_Nazar_Boncu%C4%9Fu.jpg/960px-Kapadokya%27dan_Nazar_Boncu%C4%9Fu.jpg","l":"https://commons.wikimedia.org/wiki/File:Kapadokya%27dan_Nazar_Boncu%C4%9Fu.jpg","c":"חרוזי נזאר בקפדוקיה, טורקיה. צילום: Alev Akın, 2013","p":"CC BY-SA 4.0"},
   "cornicello": {"u":"https://upload.wikimedia.org/wikipedia/commons/f/fd/CornicelloCharm.jpg","l":"https://commons.wikimedia.org/wiki/File:CornicelloCharm.jpg","c":"קורניצ׳לו. צילום: Antonio Cavallo, 2010","p":"נחלת הכלל","tall":1},
   "pazuzu": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/PazuzuDemonAssyria1stMillenniumBCE_no_CGI_dropshadow_-_gradient_based_on.jpg/960px-PazuzuDemonAssyria1stMillenniumBCE_no_CGI_dropshadow_-_gradient_based_on.jpg","l":"https://commons.wikimedia.org/wiki/File:PazuzuDemonAssyria1stMillenniumBCE_no_CGI_dropshadow_-_gradient_based_on.jpg","c":"פסלון ברונזה של פאזוזו, האלף הראשון לפני הספירה. הלובר, פריז. צילום: PHGCOM, 2007","p":"CC BY 2.5","tall":1},
   "lamashtu": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Lamashtu_plaque_9163.jpg/960px-Lamashtu_plaque_9163.jpg","l":"https://commons.wikimedia.org/wiki/File:Lamashtu_plaque_9163.jpg","c":"לוחית ברונזה להגנה מפני למשתו, התקופה הנאו־אשורית. הלובר, פריז. צילום: Rama, 2007","p":"CC BY-SA 2.0 FR"},
   "curse-tablet": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Tablette_de_d%C3%A9fixion_d%27Eygui%C3%A8res.jpg/960px-Tablette_de_d%C3%A9fixion_d%27Eygui%C3%A8res.jpg","l":"https://commons.wikimedia.org/wiki/File:Tablette_de_d%C3%A9fixion_d%27Eygui%C3%A8res.jpg","c":"לוח קללה מאגייר, דרום צרפת. צילום: Pankratos, 2007","p":"נחלת הכלל"},
   "pgm": {"u":"https://upload.wikimedia.org/wikipedia/commons/6/6d/Greco-Roman_Set.jpg","l":"https://commons.wikimedia.org/wiki/File:Greco-Roman_Set.jpg","c":"האל סת בפפירוס מאגי דמוטי. המוזיאון הלאומי לעתיקות, ליידן. צילום: Monique van der Veen","p":"נחלת הכלל","tall":1},
   "sibyl": {"u":"https://upload.wikimedia.org/wikipedia/commons/1/19/DelphicSibylByMichelangelo.jpg","l":"https://commons.wikimedia.org/wiki/File:DelphicSibylByMichelangelo.jpg","c":"מיכלאנג׳לו, הסיבילה מדלפי, תקרת הקפלה הסיסטינית, 1509","p":"נחלת הכלל"},
   "pythia": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Eug%C3%A8ne_Delacroix_-_Lycurgus_Consulting_the_Pythia_-_Google_Art_Project.jpg/960px-Eug%C3%A8ne_Delacroix_-_Lycurgus_Consulting_the_Pythia_-_Google_Art_Project.jpg","l":"https://commons.wikimedia.org/wiki/File:Eug%C3%A8ne_Delacroix_-_Lycurgus_Consulting_the_Pythia_-_Google_Art_Project.jpg","c":"אז׳ן דלקרואה, ליקורגוס נועץ בפיתיה, 1835–1845","p":"נחלת הכלל"},
   "circe": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Circe_coi_maiali%2C_III-II_secolo_ac.jpg/960px-Circe_coi_maiali%2C_III-II_secolo_ac.jpg","l":"https://commons.wikimedia.org/wiki/File:Circe_coi_maiali%2C_III-II_secolo_ac.jpg","c":"קירקה עם חזירים, המאות השלישית–השנייה לפני הספירה. המוזיאון הארכאולוגי בספרלונגה. צילום: Sailko, 2017","p":"CC BY 3.0","tall":1},
   "medea": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Relief_of_Medea_and_the_Peliades_Antikensammlung_Berlin.jpg/960px-Relief_of_Medea_and_the_Peliades_Antikensammlung_Berlin.jpg","l":"https://commons.wikimedia.org/wiki/File:Relief_of_Medea_and_the_Peliades_Antikensammlung_Berlin.jpg","c":"מדיאה ובנות פליאס, שיש, העתק של מקור יווני מסביבות 420 לפני הספירה. אוסף העתיקות, ברלין. צילום: Marcus Cyron, 2010","p":"CC BY-SA 3.0","tall":1},
   "volva": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Lune_Grand_Palais_-_Velleda._Effet_de_lune_-_Jules_Lenepveu_-_without_border.jpg/960px-Lune_Grand_Palais_-_Velleda._Effet_de_lune_-_Jules_Lenepveu_-_without_border.jpg","l":"https://commons.wikimedia.org/wiki/File:Lune_Grand_Palais_-_Velleda._Effet_de_lune_-_Jules_Lenepveu_-_without_border.jpg","c":"ז׳ול לנפוו, ולדה, אפקט של ירח. ולדה הייתה רואה גרמאנית מהתקופה הרומית. צילום: Sukkoria, 2019","p":"CC BY-SA 4.0","tall":1},
   "runes": {"u":"https://upload.wikimedia.org/wikipedia/commons/7/7a/CodexRunicus.jpeg","l":"https://commons.wikimedia.org/wiki/File:CodexRunicus.jpeg","c":"קודקס רוניקוס, ספר חוקים דני שכתוב כולו ברונות, בסביבות 1300. אוסף ארנמגנוס, קופנהגן","p":"נחלת הכלל","tall":1},
   "babayaga": {"u":"https://upload.wikimedia.org/wikipedia/commons/6/6c/%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%91%D0%B0%D0%B1%D0%B0-%D1%8F%D0%B3%D0%B0_3.jpg","l":"https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%91%D0%B0%D0%B1%D0%B0-%D1%8F%D0%B3%D0%B0_3.jpg","c":"ניקולאי בוגטוב, באבא יאגה, 1894","p":"נחלת הכלל","tall":1},
   "changeling": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/F%C3%BCssli_-_Der_Wechselbalg_-_1780.jpeg/960px-F%C3%BCssli_-_Der_Wechselbalg_-_1780.jpeg","l":"https://commons.wikimedia.org/wiki/File:F%C3%BCssli_-_Der_Wechselbalg_-_1780.jpeg","c":"הנרי פוזלי, הילד המוחלף, 1780","p":"נחלת הכלל"},
   "broom": {"u":"https://upload.wikimedia.org/wikipedia/commons/6/69/Schleswig_Cathedral_fresco_of_woman_on_besom.jpg","l":"https://commons.wikimedia.org/wiki/File:Schleswig_Cathedral_fresco_of_woman_on_besom.jpg","c":"אישה על מטאטא, ציור קיר בקתדרלת שלזוויג, גרמניה, סוף המאה ה־15 או תחילת ה־16","p":"נחלת הכלל"},
   "ointment": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Preparation_for_the_Witches%27_Sabbath_%28David_Teniers_II%29.jpg/960px-Preparation_for_the_Witches%27_Sabbath_%28David_Teniers_II%29.jpg","l":"https://commons.wikimedia.org/wiki/File:Preparation_for_the_Witches%27_Sabbath_%28David_Teniers_II%29.jpg","c":"דוד טנירס הבן, הכנות לסבאט המכשפות, 1640–1650 בערך","p":"נחלת הכלל"},
   "malleus": {"u":"https://upload.wikimedia.org/wikipedia/commons/e/ee/Malleus_maleficarum%2C_K%C3%B6ln_1520%2C_Titelseite.jpg","l":"https://commons.wikimedia.org/wiki/File:Malleus_maleficarum%2C_K%C3%B6ln_1520%2C_Titelseite.jpg","c":"שער ״פטיש המכשפות״, מהדורת קלן, 1520","p":"נחלת הכלל"},
   "salem": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Salem_witch2.jpg/960px-Salem_witch2.jpg","l":"https://commons.wikimedia.org/wiki/File:Salem_witch2.jpg","c":"משפט מכשפות בסיילם, הדפס, 1892. ספריית הקונגרס, וושינגטון","p":"נחלת הכלל"},
   "hand-glory": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Hand_of_Glory.jpg/960px-Hand_of_Glory.jpg","l":"https://commons.wikimedia.org/wiki/File:Hand_of_Glory.jpg","c":"יד תהילה שנמצאה בקיר של קוטג׳ בדנבי, אנגליה. צילום: Badobadop, 2014","p":"CC BY-SA 4.0"},
   "hagstone": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/H%C3%BChnergott%2C_150615%2C_ako.jpg/960px-H%C3%BChnergott%2C_150615%2C_ako.jpg","l":"https://commons.wikimedia.org/wiki/File:H%C3%BChnergott%2C_150615%2C_ako.jpg","c":"אבן מחוררת. צילום: Ansgar Koreng, 2015","p":"CC BY-SA 3.0 DE"},
   "ladder": {"u":"https://upload.wikimedia.org/wikipedia/commons/6/62/Illustration_at_p._1_of_The_Folk-Lore_Journal%2C_vol_5%2C_1888.png","l":"https://commons.wikimedia.org/wiki/File:Illustration_at_p._1_of_The_Folk-Lore_Journal%2C_vol_5%2C_1888.png","c":"הסולם מסומרסט, איור מתוך The Folk-Lore Journal, כרך 5","p":"נחלת הכלל","tall":1},
   "athame": {"u":"https://upload.wikimedia.org/wikipedia/commons/4/4a/Athame.JPG","l":"https://commons.wikimedia.org/wiki/File:Athame.JPG","c":"אתאמה. צילום: Kim Dent-Brown, 2007","p":"Free Art License"},
   "pentagram": {"u":"https://upload.wikimedia.org/wikipedia/commons/d/dc/Pentagram_and_human_body_%28Agrippa%29.jpg","l":"https://commons.wikimedia.org/wiki/File:Pentagram_and_human_body_%28Agrippa%29.jpg","c":"גוף האדם בתוך פנטגרם, מתוך ספרו של אגריפה על הפילוסופיה הנסתרת","p":"נחלת הכלל"},
   "circle": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/John_William_Waterhouse_-_Magic_Circle.JPG/960px-John_William_Waterhouse_-_Magic_Circle.JPG","l":"https://commons.wikimedia.org/wiki/File:John_William_Waterhouse_-_Magic_Circle.JPG","c":"ג׳ון ויליאם ווטרהאוס, מעגל הקסם, 1886","p":"נחלת הכלל","tall":1},
   "triple": {"u":"https://upload.wikimedia.org/wikipedia/commons/3/32/Triple-Goddess-Symbol-.png","l":"https://commons.wikimedia.org/wiki/File:Triple-Goddess-Symbol-.png","c":"סמל האלה המשולשת: ירח מתמלא, ירח מלא וירח מתמעט. ציור: techwriter, 2013","p":"CC BY-SA 4.0"},
   "blue-moon": {"u":"https://upload.wikimedia.org/wikipedia/commons/9/9d/Blue_Moon_2020.jpg","l":"https://commons.wikimedia.org/wiki/File:Blue_Moon_2020.jpg","c":"הירח הכחול של 31 באוקטובר 2020. צילום: Yulia Kolosova","p":"CC BY 4.0"},
   "witching-hour": {"u":"https://upload.wikimedia.org/wikipedia/commons/d/da/La_Danse_du_Sabbat_%28no_caption%29.jpg","l":"https://commons.wikimedia.org/wiki/File:La_Danse_du_Sabbat_%28no_caption%29.jpg","c":"אמיל בייאר, מחול הסבאט, 1870","p":"נחלת הכלל","tall":1},
   "alchemy": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/E-codices_zbz-Ms-Rh-0172_044_max_copy.jpg/960px-E-codices_zbz-Ms-Rh-0172_044_max_copy.jpg","l":"https://commons.wikimedia.org/wiki/File:E-codices_zbz-Ms-Rh-0172_044_max_copy.jpg","c":"אוּרוֹבּוֹרוֹס מתוך Aurora consurgens, כתב יד אלכימי, בסביבות 1420. הספרייה המרכזית, ציריך","p":"נחלת הכלל"},
   "ouroboros": {"u":"https://upload.wikimedia.org/wikipedia/commons/7/71/Serpiente_alquimica.jpg","l":"https://commons.wikimedia.org/wiki/File:Serpiente_alquimica.jpg","c":"אורובורוס, כתב יד אלכימי יווני שהועתק בכרתים, 1478. הספרייה הלאומית של צרפת, פריז","p":"נחלת הכלל"},
   "occult": {"u":"https://upload.wikimedia.org/wikipedia/commons/9/92/Eliphas_Levi.png","l":"https://commons.wikimedia.org/wiki/File:Eliphas_Levi.png","c":"אליפס לוי, אוקולטיסט צרפתי (1810–1875)","p":"נחלת הכלל","tall":1},
   "seance": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/John_Beattie_Eugene_Rochas_seance.jpg/960px-John_Beattie_Eugene_Rochas_seance.jpg","l":"https://commons.wikimedia.org/wiki/File:John_Beattie_Eugene_Rochas_seance.jpg","c":"ג׳ון ביטי, צילום של סיאנס, 1872. האגודה הפילוסופית האמריקאית, פילדלפיה","p":"נחלת הכלל","tall":1},
   "ouija": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Ouija_board_-_Kennard_Novelty_Company.png/960px-Ouija_board_-_Kennard_Novelty_Company.png","l":"https://commons.wikimedia.org/wiki/File:Ouija_board_-_Kennard_Novelty_Company.png","c":"לוח ויג׳ה של חברת קנארד, בולטימור, בסביבות 1890","p":"נחלת הכלל"},
   "coffee": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Tea_leaf_reading.jpg/960px-Tea_leaf_reading.jpg","l":"https://commons.wikimedia.org/wiki/File:Tea_leaf_reading.jpg","c":"קריאה בעלי תה. צילום: MochaSwirl, 2011","p":"נחלת הכלל"},
   "palmistry": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Palm_Readings.jpg/960px-Palm_Readings.jpg","l":"https://commons.wikimedia.org/wiki/File:Palm_Readings.jpg","c":"קריאה בכף יד, הקווים מסומנים. צילום: Psychic 2Tarot, 2019","p":"CC BY 2.0"},
   "shaman": {"u":"https://upload.wikimedia.org/wikipedia/commons/2/2d/SB_-_Altay_shaman_with_drum.jpg","l":"https://commons.wikimedia.org/wiki/File:SB_-_Altay_shaman_with_drum.jpg","c":"שמאן עם תוף, הרי אלטאי. צילום: סרגיי בוריסוב, 1911–1914","p":"נחלת הכלל","tall":1},
   "vodou": {"u":"https://upload.wikimedia.org/wikipedia/commons/e/e6/VoodooValris.jpg","l":"https://commons.wikimedia.org/wiki/File:VoodooValris.jpg","c":"דגל וודו מעשה ידי Valris. צילום: Sam Fentress, 2005","p":"CC BY-SA 2.0"},
   "curandera": {"u":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Curandera_performing_a_limpieza.jpg/960px-Curandera_performing_a_limpieza.jpg","l":"https://commons.wikimedia.org/wiki/File:Curandera_performing_a_limpieza.jpg","c":"קורנדרה עורכת לימפייה. צילום: calliopejen, 2009","p":"CC BY-SA 2.0"}
  };
  const BOOKS = {
   "coven": [
    "Margaret Murray, The Witch-Cult in Western Europe, Oxford, 1921",
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "wicca": [
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "wheel": [
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "esbat": [
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "mabon": [
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "litha": [
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "book-of-shadows": [
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "sabbat": [
    "Ronald Hutton, The Witch: A History of Fear, Yale University Press, 2017",
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "ostara": [
    "Bede, The Reckoning of Time, trans. Faith Wallis, Liverpool University Press, 1999",
    "Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"
   ],
   "yule": [
    "Bede, The Reckoning of Time, trans. Faith Wallis, Liverpool University Press, 1999",
    "Ronald Hutton, The Stations of the Sun: A History of the Ritual Year in Britain, Oxford University Press, 1996"
   ],
   "imbolc": [
    "Ronald Hutton, The Stations of the Sun: A History of the Ritual Year in Britain, Oxford University Press, 1996"
   ],
   "beltane": [
    "Ronald Hutton, The Stations of the Sun: A History of the Ritual Year in Britain, Oxford University Press, 1996"
   ],
   "lughnasadh": [
    "Ronald Hutton, The Stations of the Sun: A History of the Ritual Year in Britain, Oxford University Press, 1996"
   ],
   "samhain": [
    "Ronald Hutton, The Stations of the Sun: A History of the Ritual Year in Britain, Oxford University Press, 1996"
   ],
   "walpurgis": [
    "Johannes Praetorius, Blockes-Berges Verrichtung, Leipzig, 1668",
    "יוהאן וולפגנג פון גתה, פאוסט, חלק ראשון, 1808"
   ],
   "grimoire": [
    "Owen Davies, Grimoires: A History of Magic Books, Oxford University Press, 2009"
   ],
   "sigil": [
    "Owen Davies, Grimoires: A History of Magic Books, Oxford University Press, 2009"
   ],
   "cunning-folk": [
    "Owen Davies, Popular Magic: Cunning-folk in English History, Hambledon Continuum, 2007"
   ],
   "familiar": [
    "Emma Wilby, Cunning Folk and Familiar Spirits, Sussex Academic Press, 2005"
   ],
   "hashbaa": [
    "יובל הררי, הכישוף היהודי הקדום, מוסד ביאליק ויד יצחק בן־צבי, 2010",
    "Gideon Bohak, Ancient Jewish Magic: A History, Cambridge University Press, 2008"
   ],
   "lachash": [
    "Joshua Trachtenberg, Jewish Magic and Superstition, New York, 1939",
    "Gideon Bohak, Ancient Jewish Magic: A History, Cambridge University Press, 2008"
   ],
   "kamea": [
    "Gideon Bohak, Ancient Jewish Magic: A History, Cambridge University Press, 2008",
    "Don C. Skemer, Binding Words: Textual Amulets in the Middle Ages, Pennsylvania State University Press, 2006"
   ],
   "talisman": [
    "Don C. Skemer, Binding Words: Textual Amulets in the Middle Ages, Pennsylvania State University Press, 2006"
   ],
   "segula": [
    "יובל הררי, הכישוף היהודי הקדום, מוסד ביאליק ויד יצחק בן־צבי, 2010",
    "Joshua Trachtenberg, Jewish Magic and Superstition, New York, 1939"
   ],
   "kishuf": [
    "יובל הררי, הכישוף היהודי הקדום, מוסד ביאליק ויד יצחק בן־צבי, 2010"
   ],
   "incantation-bowl": [
    "James A. Montgomery, Aramaic Incantation Texts from Nippur, Philadelphia, 1913",
    "Gideon Bohak, Ancient Jewish Magic: A History, Cambridge University Press, 2008"
   ],
   "lilith": [
    "James A. Montgomery, Aramaic Incantation Texts from Nippur, Philadelphia, 1913",
    "Joshua Trachtenberg, Jewish Magic and Superstition, New York, 1939"
   ],
   "tkufa": [
    "Joshua Trachtenberg, Jewish Magic and Superstition, New York, 1939"
   ],
   "evil-eye": [
    "Alan Dundes (ed.), The Evil Eye: A Casebook, University of Wisconsin Press, 1992",
    "Frederick Thomas Elworthy, The Evil Eye, London, 1895"
   ],
   "apotropaic": [
    "Frederick Thomas Elworthy, The Evil Eye, London, 1895"
   ],
   "hamsa": [
    "Edward Westermarck, Ritual and Belief in Morocco, Macmillan, 1926"
   ],
   "bukhur": [
    "Edward Westermarck, Ritual and Belief in Morocco, Macmillan, 1926"
   ],
   "tarot": [
    "Helen Farley, A Cultural History of Tarot, I.B. Tauris, 2009"
   ],
   "sympathetic": [
    "James George Frazer, The Golden Bough, Macmillan, 1890"
   ],
   "maqlu": [
    "Tzvi Abusch, The Witchcraft Series Maqlû, SBL Press, 2015"
   ],
   "qarina": [
    "Tewfik Canaan, Dämonenglaube im Lande der Bibel, Leipzig, 1929"
   ],
   "shabba": [
    "Tewfik Canaan, Aberglaube und Volksmedizin im Lande der Bibel, Hamburg, 1914"
   ],
   "witch-bottle": [
    "Joseph Blagrave, Astrological Practice of Physick, London, 1671"
   ],
   "scrying": [
    "Theodore Besterman, Crystal-Gazing, London, 1924"
   ],
   "hecate": [
    "Sarah Iles Johnston, Hekate Soteira, Scholars Press, 1990"
   ],
   "molad": [
    "רמב״ם, משנה תורה, הלכות קידוש החודש"
   ],
   "rosh-chodesh": [
    "משנה, מסכת ראש השנה"
   ],
   "raunacht": [
    "Jacob Grimm, Deutsche Mythologie, Göttingen, 1835"
   ],
   "golem": ["Moshe Idel, Golem: Jewish Magical and Mystical Traditions on the Artificial Anthropoid, State University of New York Press, 1990"],
   "dybbuk": ["J. H. Chajes, Between Worlds: Dybbuks, Exorcists, and Early Modern Judaism, University of Pennsylvania Press, 2003","ש. אנ־סקי, הדיבוק"],
   "shed": ["Joshua Trachtenberg, Jewish Magic and Superstition, New York, 1939"],
   "ov": ["יובל הררי, הכישוף היהודי הקדום, מוסד ביאליק ויד יצחק בן־צבי, 2010"],
   "terafim": ["James George Frazer, Folk-Lore in the Old Testament, Macmillan, 1918"],
   "mandrake": ["James George Frazer, Folk-Lore in the Old Testament, Macmillan, 1918"],
   "gematria": ["Gershom Scholem, Major Trends in Jewish Mysticism, Schocken, 1941"],
   "abracadabra": ["Don C. Skemer, Binding Words: Textual Amulets in the Middle Ages, Pennsylvania State University Press, 2006"],
   "ashmedai": ["Joshua Trachtenberg, Jewish Magic and Superstition, New York, 1939"],
   "seal-solomon": ["Gershom Scholem, The Messianic Idea in Judaism, Schocken, 1971"],
   "kabbalah": ["Gershom Scholem, Major Trends in Jewish Mysticism, Schocken, 1941"],
   "jinn": ["Amira El-Zein, Islam, Arabs, and the Intelligent World of the Jinn, Syracuse University Press, 2009"],
   "zar": ["Janice Boddy, Wombs and Alien Spirits: Women, Men, and the Zār Cult in Northern Sudan, University of Wisconsin Press, 1989"],
   "henna": ["Edward Westermarck, Ritual and Belief in Morocco, Macmillan, 1926"],
   "nazar": ["Alan Dundes (ed.), The Evil Eye: A Casebook, University of Wisconsin Press, 1992"],
   "cornicello": ["Frederick Thomas Elworthy, The Evil Eye, London, 1895"],
   "pazuzu": ["Nils P. Heeßel, Pazuzu, Brill/Styx, 2002"],
   "lamashtu": ["Walter Farber, Lamaštu, Eisenbrauns, 2014"],
   "curse-tablet": ["John G. Gager, Curse Tablets and Binding Spells from the Ancient World, Oxford University Press, 1992"],
   "pgm": ["Hans Dieter Betz (ed.), The Greek Magical Papyri in Translation, University of Chicago Press, 1986"],
   "sibyl": ["H. W. Parke, Sibyls and Sibylline Prophecy in Classical Antiquity, Routledge, 1988"],
   "pythia": ["Joseph Fontenrose, The Delphic Oracle, University of California Press, 1978"],
   "circe": ["הומרוס, אודיסאה, שיר י׳"],
   "medea": ["אוריפידס, מדיאה"],
   "volva": ["Neil Price, The Viking Way, Uppsala University, 2002"],
   "runes": ["Michael P. Barnes, Runes: A Handbook, Boydell Press, 2012"],
   "babayaga": ["Andreas Johns, Baba Yaga: The Ambiguous Mother and Witch of the Russian Folktale, Peter Lang, 2004"],
   "benandanti": ["Carlo Ginzburg, The Night Battles, Routledge & Kegan Paul, 1983"],
   "changeling": ["Katharine Briggs, A Dictionary of Fairies, Allen Lane, 1976"],
   "broom": ["Ronald Hutton, The Witch: A History of Fear, Yale University Press, 2017"],
   "ointment": ["Ronald Hutton, The Witch: A History of Fear, Yale University Press, 2017"],
   "malleus": ["Christopher S. Mackay (trans.), The Hammer of Witches, Cambridge University Press, 2009"],
   "salem": ["Paul Boyer and Stephen Nissenbaum, Salem Possessed, Harvard University Press, 1974"],
   "hand-glory": ["James George Frazer, The Golden Bough, Macmillan, 1890"],
   "hagstone": ["George Ewart Evans, The Pattern Under the Plough, Faber and Faber, 1966"],
   "ladder": ["Charles Godfrey Leland, Etruscan Roman Remains in Popular Tradition, T. Fisher Unwin, 1892"],
   "athame": ["Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"],
   "pentagram": ["Heinrich Cornelius Agrippa, De occulta philosophia libri tres, 1533"],
   "circle": ["Richard Kieckhefer, Magic in the Middle Ages, Cambridge University Press, 1989"],
   "triple": ["Robert Graves, The White Goddess, Faber and Faber, 1948","Ronald Hutton, The Triumph of the Moon: A History of Modern Pagan Witchcraft, Oxford University Press, 1999"],
   "witching-hour": ["ויליאם שייקספיר, המלט, מערכה שלישית, תמונה שנייה"],
   "alchemy": ["Lawrence M. Principe, The Secrets of Alchemy, University of Chicago Press, 2012"],
   "ouroboros": ["C. G. Jung, Psychologie und Alchemie, Rascher, 1944"],
   "occult": ["Wouter J. Hanegraaff, Western Esotericism: A Guide for the Perplexed, Bloomsbury, 2013"],
   "seance": ["Alex Owen, The Darkened Room: Women, Power and Spiritualism in Late Victorian England, Virago, 1989"],
   "ouija": ["Alex Owen, The Darkened Room: Women, Power and Spiritualism in Late Victorian England, Virago, 1989"],
   "palmistry": ["Cheiro, Cheiro’s Language of the Hand, 1894"],
   "shaman": ["Mircea Eliade, Le chamanisme et les techniques archaïques de l’extase, Payot, 1951"],
   "vodou": ["Karen McCarthy Brown, Mama Lola: A Vodou Priestess in Brooklyn, University of California Press, 1991"],
   "curandera": ["Robert T. Trotter and Juan Antonio Chavira, Curanderismo: Mexican American Folk Healing, University of Georgia Press, 1981"]
  };
  return [
    { id: 'emuna-tfela', t: 'אמונה תפלה', alt: 'טפלה superstition', d: 'שם שנותנים לאמונה של מישהו אחר. הכתיב המקורי בעברית היה ״טפלה״, בטי״ת: אמונה מדרגה שנייה, שנספחת לאמונה הנכונה. את הצירוף מייחסים לפילוסוף נחמן קרוכמל, במאה ה־19.', s: [['ויקיפדיה, אמונה טפלה', 'https://he.wikipedia.org/wiki/אמונה_טפלה']], more: [['מי קרא לאמונה שלי תפלה?', '/article/who-called-my-belief-superstition']] },
    { id: 'imbolc', t: 'אימבולק', o: 'Imbolc', d: 'חג גאלי ב־1 בפברואר, בתחילת האביב. חוקרים קושרים אותו לעונת ההמלטה של הכבשים ולבריגיד, אלה אירית שאחר כך נעשתה גם קדושה נוצרית.', s: [['TheCollector, חגי גלגל השנה', 'https://www.thecollector.com/wheel-year-pagan-calendar/']] },
    { id: 'isiriq', t: 'איסיריק', o: 'isiriq, שׂיח הרמל', alt: 'הרמל', d: 'צמח בר שתולים באוזבקיסטן על דלת הבית ועל שער החצר, כדי להרחיק עין הרע. מעשנים בו גם חדרים. כמות גדולה של העשן רעילה.', s: [['Makhkamov ואחרים, 2024', 'https://ethnobotanyjournal.org/index.php/era/article/download/6071/1954/58488']], more: [['איסיריק על דלת הבית', '/ritual/uz-isiriq']] },
    { id: 'indulko', t: 'אינדולקו', o: 'Indûlko', d: 'טקס ריפוי של ספרדים בירושלים: בחצות מפזרים מאכלים מתוקים סביב מיטת החולה ומבקשים מהשדים שלום. השם מגיע מהמילה הספרדית ל״מתוק״.', s: [['Hanauer, Folk-lore of the Holy Land, 1907', 'https://sacred-texts.com/book/folk-lore-of-the-holy-land/xiii-some-magic-cures']], more: [['הטקס המלא', '/ritual/sef-indulko']] },
    { id: 'esbat', t: 'אסבט', o: 'Esbat', d: 'מפגש רגיל של קובן, מחוץ לשמונת החגים של גלגל השנה. יש ויקנים שקובעים אותו לפי הירח: מולד, רבע או ירח מלא.', s: [['האוניברסיטה הפתוחה הבריטית', 'https://www.open.edu/openlearn/history-the-arts/a-spiritual-revolution-wicca-and-religious-change-the-1960s/content-section-3.2'], ['Modern Witchcraft For Dummies', 'https://www.dummies.com/article/body-mind-spirit/religion-spirituality/wicca/wicca-and-witchcraft-for-dummies-cheat-sheet-209055']] },
    { id: 'apotropaic', t: 'אפוטרופאי', o: 'apotropaic', d: 'כל מה שנועד להרחיק רע: עין מצוירת, חמסה, הקשה על עץ. מיוונית, ״להסיט הצידה״.', s: [['EPFL, Apotropaic magic', 'https://graphsearch.epfl.ch/en/concept/251794/concepts']], more: [EYE] },
    { id: 'ostara', t: 'אוסטרה', o: 'Ostara', d: 'שוויון האביב בגלגל השנה, בסביבות 20 במרץ. את השם הצמיד לחג הוויקן איידן קלי ב־1974.', s: [WHEEL] },
    { id: 'bukhur', t: 'בוכור', o: 'بخور', alt: 'בח׳ור בחור קטורת bukhur bakhoor', d: 'קטורת, בערבית. שבבי עץ ושרפים ששורפים על גחלים, כדי לבשם את הבית ואת האורחים. יש משפחות שמעשנות בה גם את הילדים, נגד עין הרע.', s: [['Visit Qatar, Bukhoor', 'https://visitqatar.com/intl-en/about-qatar/traditions/bukhoor'], ['Dazed MENA', 'https://www.dazed.me/beauty/is-tiktok-colonizing-global-perfumery-arabian-scents-push-virality']], more: [['גדלתי עם מכשפות', '/article/why-chegaza']] },
    { id: 'beltane', t: 'בלטיין', o: 'Beltane', d: 'חג גאלי ב־1 במאי. הוא פתח את הקיץ ואת החצי המואר של השנה, מול סאווין שפתח את החצי החשוך.', s: [['Almanac, Cross-Quarter Days', 'https://www.almanac.com/content/quarter-days-and-cross-quarter-days']] },
    { id: 'witch-bottle', t: 'בקבוק מכשפה', o: 'witch-bottle', d: 'בקבוק סגור עם שתן של החולה, מסמרים וסיכות, מאנגליה של המאה ה־17. הוא נועד לייסר את מי שכישפה ולהחזיר אליה את הרע. בזמנו ראו בו תרופה.', s: [['Annie Thwaite, 2020', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7116482']], more: [['הטקס המלא', '/ritual/witch-bottle']] },
    { id: 'wheel', t: 'גלגל השנה', o: 'Wheel of the Year', d: 'לוח של שמונה חגים בוויקה ובפגאניות המודרנית: שני ימי שוויון, שני היפוכים וארבע נקודות האמצע ביניהם. החגים שאבו ממסורות קלטיות ואנגלו־סקסיות נפרדות. הלוח המאוחד הוא מאנגליה של שנות החמישים.', s: [WHEEL] },
    { id: 'grimoire', t: 'גרימואר', o: 'grimoire', d: 'ספר הוראות למאגיה: לחשים, קמעות וזימון רוחות. לפי ההסבר המקובל, המילה הצרפתית היא גלגול של grammaire, ספר דקדוק.', s: [['World Wide Words', 'https://www.worldwidewords.org/ww-gri2.html'], ['London Review of Books', 'https://lrb.co.uk/the-paper/v46/n21/nick-richardson/a-walnut-in-sacrifice']] },
    { id: 'hashbaa', t: 'השבעה', d: 'פנייה למלאך או לשד בלשון ציווי: ״משביע אני עליך״. בכתבי מאגיה יהודיים ההשבעה נועדה לכפות על מלאכים לעזור לאדם.', s: [['יובל הררי, חלום, מלאך ואוצר', 'https://www.openu.ac.il/Lists/MediaServer_Documents/הררי יובל, חלום, מלאך ואוצר.pdf']] },
    { id: 'hecate', t: 'הקטה', o: 'Ἑκάτη', alt: 'hecate hekate הקאטה', d: 'אלה יוונית של צומתי דרכים, שהלילות החשוכים של הירח הוקדשו לה. במאה החמישית לפני הספירה התחילו באתונה לתאר אותה משולשת, מביטה לשלושה כיוונים. בתקופה הרומית כבר הייתה אלת הכישוף.', s: [['Ronald Hutton, Gresham College, 2025', 'https://www.gresham.ac.uk/node/16108']] },
    { id: 'walpurgis', t: 'ולפורגיס', o: 'Walpurgisnacht', alt: 'ליל ולפורגיס', d: 'הלילה שבין 30 באפריל ל־1 במאי. לפי הפולקלור הגרמני, מכשפות מכל הארץ נאספות אז על הר הברוקן. את רוב הפרסום הסיפור חייב לגתה, שהכניס אותו ל״פאוסט״. הלילה נקרא על שם קדושה נוצרית, ולפורגה.', s: [['Oxford University Press', 'https://blog.oup.com/2017/04/witches-walpurgis-night']] },
    { id: 'wicca', t: 'ויקה', o: 'Wicca', d: 'דת פגאנית מודרנית שנולדה באנגליה במחצית הראשונה של המאה ה־20. ג׳רלד גרדנר, פקיד בריטי בדימוס, הציג אותה לציבור ב־1954. לא כל מי שעוסקים בכישוף הם ויקנים.', s: [['ויקיפדיה, Wicca', 'https://en.wikipedia.org/wiki/Wicca'], ['History.com', 'https://www.history.com/articles/wicca']] },
    { id: 'hamsa', t: 'חמסה', o: 'خمسة', alt: 'khamsa hamsa יד פאטמה', d: 'קמע בצורת כף יד, נגד עין הרע. בערבית: חמש. בצפון אפריקה החזיקו בו יהודים ומוסלמים כאחד. המסורת המוסלמית קוראת לו ידה של פאטמה, ודימויי יד מוכרים באזור עוד מקרתגו.', s: [['Five in Your Eye: The Khamsa among Maghrebi Jews', 'https://www.academia.edu/14908808'], ['ויקיפדיה, Hamsa', 'https://en.wikipedia.org/wiki/Hamsa']], more: [EYE] },
    { id: 'tarot', t: 'טארוט', o: 'Tarot', d: 'חפיסת קלפים מצפון איטליה, מאמצע המאה ה־15. היא נוצרה למשחק. רק בסוף המאה ה־18, בצרפת, התחילו לקרוא בה עתידות ולספר שהיא ממצרים העתיקה.', s: [['Becker Library, אוניברסיטת וושינגטון', 'https://beckerexhibits.wustl.edu/s/tarot/page/home'], ['ויקיפדיה, Tarot card reading', 'https://en.wikipedia.org/wiki/Tarot_card_reading']] },
    { id: 'talisman', t: 'טליסמן', o: 'طلسم', alt: 'talisman', d: 'חפץ, לרוב חרוט בסימנים, שמייחסים לו כוח. המילה הגיעה מערבית, ולשם מיוונית. יש מי שמבחינים: קמע מגן, טליסמן מושך טוב. בפועל משתמשים בשתי המילים לאותו דבר.', s: [['Dictionary.com, talisman', 'https://www.dictionary.com/browse/talisman'], ['ספריית ווסטפורט, לפי בריטניקה', 'https://westportlibrary.libguides.com/AmuletsTalismans']] },
    { id: 'yule', t: 'יול', o: 'Yule, jól', d: 'חג חורף של העמים הגרמאניים, סביב היום הקצר בשנה. בֵּדָה, נזיר אנגלי מהמאה השמינית, כתב שהאנגלו־סקסים קראו גם לדצמבר וגם לינואר Giuli. עם ההתנצרות החג נבלע בחג המולד. היום חוגגים אותו שוב, כהיפוך החורף.', s: [['ויקיפדיה, Yule', 'https://en.wikipedia.org/wiki/Yule']], more: [['13 הפתקים: טקס ללילות שאחרי יול', '/ritual/raunacht-13-wishes']] },
    { id: 'kishuf', t: 'כישוף', o: 'kišpū', alt: 'מכשפה כשפים witchcraft', d: 'השורש כ־ש־ף משותף לעברית ולאכדית, שפתם של לחשי בבל. כבר שם המילה מופיעה שוב ושוב בנקבה: kaššāptu, מכשפה.', s: [['המקורות בסוף הכתבה', '/article/history-of-the-word-witchcraft']], more: [WORD] },
    { id: 'lughnasadh', t: 'לונאסה', o: 'Lughnasadh', alt: 'לונסה לוגנסאד lammas', d: 'חג הקציר הגאלי, ב־1 באוגוסט. נקרא על שם האל האירי לוּ.', s: [['Rollins College, Celtic Myths', 'https://myweb.rollins.edu/jsiry/Celtic_Myths.html']] },
    { id: 'lachash', t: 'לחש', d: 'נוסח קבוע שאומרים כדי לרפא, להגן או להשפיע. השם בא מאופן האמירה: בקול נמוך, כמעט בלי קול.', s: [['Encyclopedia.com, Amulets and Talismans', 'https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/amulets-and-talismans']], more: [['לחש מהתלמוד: שני האגודלים', '/ritual/berakhot-thumbs']] },
    { id: 'lilith', t: 'לילית', alt: 'lilith', d: 'שֵׁדָה שמיוחסת לה פגיעה ביולדות ובתינוקות. על קערות השבעה מבבל כתבו נגד ״ליליות״, ברבים. הסיפור שלה כאשתו הראשונה של אדם התגבש מאוחר יותר, בימי הביניים.', s: [['המוזיאון הבריטי, קערה 117881', 'https://www.britishmuseum.org/collection/object/W_1980-0415-28'], ['מקור ראשון, מדריך לשדים', 'https://www.makorrishon.co.il/culture/428337/']], more: [['מעגל סביב מיטת היולדת', '/ritual/lying-in-circle']] },
    { id: 'litha', t: 'ליתה', o: 'Litha', d: 'היום הארוך בשנה, בסביבות 21 ביוני, בגלגל השנה. גם השם הזה הוא הצעה של איידן קלי מ־1974.', s: [WHEEL] },
    { id: 'mabon', t: 'מאבון', o: 'Mabon', d: 'שוויון הסתיו בגלגל השנה, בסביבות 21 בספטמבר. השם לקוח מדמות במיתולוגיה הוולשית, מאבון בן מודרון. לחג הוא ניתן רק בשנות השבעים של המאה ה־20.', s: [['TheCollector, חגי גלגל השנה', 'https://www.thecollector.com/wheel-year-pagan-calendar/'], WHEEL] },
    { id: 'sympathetic', t: 'מאגיה סימפתטית', o: 'sympathetic magic', alt: 'דומה מוליד דומה פרייזר', d: 'הרעיון שדברים משפיעים זה על זה מרחוק. ג׳יימס פרייזר, ב״ענף הזהב״, חילק אותו לשניים: דומה משפיע על דומה (בובה בדמות אדם), ומה שנגע פעם נשאר קשור (שערה, בגד). פרייזר עצמו זלזל במאגיה. החלוקה שלו נשארה.', s: [['אוניברסיטת וירצבורג, Frazer and the Golden Bough', 'https://www.coptic-magic.phil.uni-wuerzburg.de/index.php/2019/03/15/anthropology-of-magic-ii-frazer-and-the-golden-bough/']] },
    { id: 'molad', t: 'מולד ירח', o: 'new moon', alt: 'ירח חדש מולד הלבנה', d: 'הרגע שבו הירח עומד בין כדור הארץ לשמש, והצד שפונה אלינו חשוך. במקור המילה תיארה את הלילה שבו רואים שוב את הסהר הראשון. בלוח העברי יש גם מולד מחושב, לפי אורך חודש קבוע.', s: [['המכלול, מולד הלבנה', 'https://www.hamichlol.org.il/מולד_הלבנה']] },
    { id: 'maqlu', t: 'מַקְלוּ', o: 'Maqlû', alt: 'מקלו', d: '״שריפה״. טקס מסופוטמי נגד כישוף, שבו שרפו צלמיות של המכשף והמכשפה כדי להחזיר אליהם את מה ששלחו. הוא תועד ביותר ממאה לוחות חרס.', s: [['המקורות בסוף הכתבה', '/article/history-of-the-word-witchcraft']], more: [WORD] },
    { id: 'samhain', t: 'סאווין', o: 'Samhain', alt: 'סמהיין סווין halloween האלווין', d: 'חג גאלי שמתחיל עם השקיעה של 31 באוקטובר ופותח את החורף. כותבים Samhain, אומרים סאווין. הוא נזכר בספרות האירית הקדומה, מהמאה התשיעית, ומנהגים שלו עברו לליל כל הקדושים.', s: [['World History Encyclopedia', 'https://www.worldhistory.org/samhain/'], ['ויקיפדיה, Samhain', 'https://en.wikipedia.org/wiki/Samhain']], more: [['שריפת האגוזים: טקס לליל כל הקדושים', '/ritual/burning-nuts']] },
    { id: 'sabbat', t: 'סבאט', o: 'Sabbat', d: 'שני דברים שונים. בסיפורים על מכשפות: כינוס לילי גדול, כמו זה שעל הר הברוקן. בוויקה של היום: כל אחד משמונת חגי גלגל השנה.', s: [['Oxford University Press', 'https://blog.oup.com/2017/04/witches-walpurgis-night'], WHEEL] },
    { id: 'segula', t: 'סגולה', d: 'פעולה, חפץ או נוסח שמייחסים להם השפעה טובה, במסורת התלמודית והקבלית. חוט אדום על פרק היד, למשל.', s: [['ויקיפדיה, Segula', 'https://en.wikipedia.org/wiki/Segula_(Kabbalah)']], more: [['מאגר הטקסים לפי מטרה', '/rituals/goals']] },
    { id: 'sigil', t: 'סיג׳יל', o: 'sigil', alt: 'סיגיל חותם', d: 'סימן מצויר עם כוונה. בימי הביניים הוא היה חתימה של מלאך או שד. הצייר אוסטין אוסמן ספייר, בתחילת המאה ה־20, הפך אותו לסימן שיוצרים ממשאלה אישית. מלטינית: sigillum, חותם.', s: [['ויקיפדיה, Sigil', 'https://en.wikipedia.org/wiki/Sigil']] },
    { id: 'scrying', t: 'סקריינג', o: 'scrying', alt: 'כדור בדולח מראה', d: 'צפייה ממושכת במשטח מבריק, כמו מים, מראה או כדור בדולח, כדי לראות בו חיזיון. במוזיאון הבריטי שמורה מראת אובסידיאן אצטקית שמיוחסת לג׳ון די, יועצה של אליזבת הראשונה.', s: [['EBSCO, Scrying', 'https://www.ebsco.com/research-starters/social-sciences-and-humanities/scrying'], ['Archaeology Magazine', 'https://archaeology.org/issues/online/collection/digs-england-obsidian-mirror/']], more: [['תפוח מול המראה', '/ritual/apple-mirror']] },
    { id: 'book-of-shadows', t: 'ספר הצללים', o: 'Book of Shadows', d: 'אוסף הטקסים והלחשים של הוויקה. גרדנר טען שהוא עתיק. דורין ואליינטה, הכוהנת הגדולה שלו, זיהתה בו את אליסטר קראולי וערכה אותו מחדש.', s: [['Encyclopedia.com, Wicca', 'https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/wicca'], ['History.com', 'https://www.history.com/articles/wicca']] },
    { id: 'evil-eye', t: 'עין הרע', alt: 'עין רעה evil eye', d: 'האמונה שמבט, ובעיקר מבט של קנאה, יכול להזיק. היא מופיעה בתלמוד ובתרבויות רבות, ונולדו סביבה עשרות דרכי הגנה.', s: [['The Jewish Encyclopedia, 1903', 'https://www.jewishencyclopedia.com/articles/5920-evil-eye']], more: [EYE] },
    { id: 'familiar', t: 'פמיליאר', o: 'familiar', alt: 'חתול שחור', d: 'רוח שמשרתת מכשפה, בדרך כלל בגוף של חיה קטנה: חתול, קרפדה, סמור. במשפטי המכשפות באנגליה זו הייתה ראיה. ב־1645 צייד המכשפות מתיו הופקינס חיפש פמיליאר אצל כל חשודה.', s: [['Helen Parish, Religions, 2019', 'https://www.mdpi.com/2077-1444/10/2/134/htm'], ['University of Massachusetts Boston', 'https://faculty.umb.edu/gary_zabel/Courses/Phil%20281b/Philosophy%20of%20Magic/Arcana/Witchcraft%20and%20Grimoires/familiar.html']] },
    { id: 'chegaza', t: 'צֶ׳גָזָה', alt: 'צ׳גזה צגזה chegaza', d: 'מגדת עתידות, בטריפוליטאית, שפתם של יהודי טריפולי. וגם השם של המגזין הזה.', s: [['מסורת משפחתית, יהודי טריפולי']], more: [['על המגזין', '/article/why-chegaza']] },
    { id: 'coven', t: 'קובן', o: 'coven', alt: 'כת מכשפות', d: 'קבוצת מכשפות שנפגשת לטקסים. המילה היא אחות של convent, מנזר. איזובל גאודי, שהודתה בכישוף בסקוטלנד ב־1662, אמרה שבכל קובן יש 13. ב־1921 מרגרט מאריי עשתה מזה כלל לכל אירופה, והמחקר לא קיבל אותו. בוויקה של היום יש קובנים גם של שלוש.', s: [['Etymonline, coven', 'https://www.etymonline.com/word/coven'], ['ויקיפדיה, Coven', 'https://en.wikipedia.org/wiki/Coven']] },
    { id: 'cunning-folk', t: 'קאנינג פולק', o: 'cunning folk', alt: 'אישה חכמה ריפוי עממי', d: 'אנשי ונשות מאגיה בתשלום, בכפרים ובערים של אנגליה. הם ריפאו, מצאו גנבות והסירו כישוף. ההיסטוריון אוון דייוויס משער שעד אמצע המאה ה־19 פעלו שם אולי כמה אלפים. ״קאנינג״ כאן פירושו יודעים.', s: [['ויקיפדיה, Cunning folk in Britain', 'https://en.wikipedia.org/wiki/Cunning_folk_in_Britain'], ['Owen Davies, 1997', 'https://uhra.herts.ac.uk/id/eprint/3510/']] },
    { id: 'kamea', t: 'קמע', alt: 'קמיע amulet', d: 'חפץ או כתב שנושאים על הגוף או תולים בבית, להגנה או לריפוי. מקובל לגזור את המילה משורש ארמי שפירושו לקשור, כי קשרו אותו לגוף.', s: [['המכלול, קמע', 'https://www.hamichlol.org.il/קמיע'], ['Science Museum Group Journal', 'https://journal.sciencemuseum.ac.uk/article/history-of-amulets']] },
    { id: 'incantation-bowl', t: 'קערת השבעה', o: 'incantation bowl', alt: 'קערות השבעה', d: 'קערת חרס מבבל, מהמאות החמישית עד השמינית, עם לחש שכתוב בספירלה. טמנו אותה הפוכה, לרוב מתחת לסף הבית. יש חוקרים שמציעים שהיא שימשה מלכודת לשדים.', s: [['המוזיאון הבריטי', 'https://artsandculture.google.com/asset/ceramic-bowl-with-aramaic-magic-inscription/fQEubwbd_KepFw'], ['ויקיפדיה, Incantation bowl', 'https://en.wikipedia.org/wiki/Incantation_bowl']] },
    { id: 'qarina', t: 'קַרִינָה', o: 'القرينة', alt: 'קרינה', d: 'שֵׁדָה שלפי אמונה עממית פלסטינית פוגעת בתינוקות ובאמהות. נגדה תפרו חרוזים כחולים לכובע של הילד. אין קשר לקרינה מהסוג שמודדים.', s: [['Garcia Probert, אוניברסיטת ליידן, 2021', 'https://scholarlypublications.universiteitleiden.nl/access/item:3245913/view']], more: [['חרוזים כחולים על כובע הילד', '/ritual/pal-blue-beads']] },
    { id: 'raunacht', t: 'ראונכטה', o: 'Rauhnächte', alt: 'רוינכט', d: '12 הלילות שבין חג המולד ל־6 בינואר, בגרמניה, באוסטריה ובשווייץ. לא ברור אם המנהגים שלהם הגיעו מהגרמאנים או מהקלטים.', s: [['SRF Wissen, 2022', 'https://www.srf.ch/wissen/mensch/magisches-zwischen-den-jahren-raunaechte-zeit-fuer-rituale-und-selbstreflexion']], more: [['13 הפתקים', '/ritual/raunacht-13-wishes']] },
    { id: 'rosh-chodesh', t: 'ראש חודש', d: 'היום שבו מתחיל חודש עברי, עם הסהר החדש. בעבר הכריזו עליו לפי עדים שראו את הירח. יש מנהג ישן שנשים לא עושות בו מלאכה, והשולחן ערוך קורא לו ״מנהג טוב״.', s: [['ישיבת הר עציון', 'https://etzion.org.il/he/node/31737'], ['שולחן ערוך, אורח חיים, תיז']] },
    { id: 'shabba', t: 'שַׁבָּה', o: 'شبّة', alt: 'שבה אלום', d: 'אלום, מינרל לבן. נושאים אותו בכיס קטן או שורפים ומעשנים בו, נגד עין הרע.', s: [['Garcia Probert, אוניברסיטת ליידן, 2021', 'https://scholarlypublications.universiteitleiden.nl/access/item:3245913/view']], more: [['שבה נגד עין הרע', '/ritual/pal-alum']] },
    { id: 'tkufa', t: 'תקופה', alt: 'תקופת טבת שוויון היפוך', d: 'כל אחת מארבע נקודות המפנה של השנה בלוח היהודי: שני ימי השוויון ושני ההיפוכים. הרמ״א מביא מנהג לא לשתות מים בשעה שהתקופה מתחלפת.', s: [['שולחן ערוך, יורה דעה, קטז, ה, הגהת הרמ״א']] },
    { id: "golem", t: "גולם", alt: "golem פראג מהר״ל", d: "דמות אדם מחומר שמקבלת חיים בכוח אותיות. בתלמוד רבא בורא איש ושולח אותו לרבי זירא. רבי זירא מדבר אליו, לא מקבל תשובה, ומחזיר אותו לעפר. הסיפור על המהר״ל מפראג מאוחר בהרבה.", s: [["סנהדרין סה ע״ב","https://www.sefaria.org.il/Sanhedrin.65b"],["ויקיפדיה, Golem","https://en.wikipedia.org/wiki/Golem"]] },
    { id: "dybbuk", t: "דיבוק", alt: "dybbuk", d: "רוח של מת שנכנסת לגוף של אדם חי ומדברת מגרונו. השם בא מהפועל ״להידבק״. כדי להוציא אותה עורכים טקס גירוש. המחזה של אנ־סקי הביא את הדיבוק מהעיירה לתיאטרון.", s: [["ויקיפדיה, Dybbuk","https://en.wikipedia.org/wiki/Dybbuk"]] },
    { id: "shed", t: "שד", alt: "שדים shedim demon", d: "יצור רוחני שיכול להזיק. בתנ״ך המילה מופיעה רק פעמיים, שתיהן ברבים ושתיהן על קורבנות. ייתכן שהיא קרובה ל״שֵׁדוּ״ האכדי, רוח שיכלה גם להגן.", s: [["דברים לב, יז","https://www.sefaria.org.il/Deuteronomy.32.17"],["ויקיפדיה, Shedim","https://en.wikipedia.org/wiki/Shedim"]] },
    { id: "ov", t: "בעלת אוב", alt: "אוב אוב וידעוני עין דור נקרומנטיה necromancy endor", d: "אישה שמעלה את רוחות המתים. הידועה מכולן חיה בעין דור. שאול, שגירש בעצמו את בעלי האוב מהארץ, בא אליה מחופש בלילה וביקש שתעלה את שמואל. אחרי הבשורה הרעה היא בישלה לו ארוחה.", s: [["שמואל א, כח","https://www.sefaria.org.il/I_Samuel.28"],["ויקיפדיה, Witch of Endor","https://en.wikipedia.org/wiki/Witch_of_Endor"]] },
    { id: "terafim", t: "תרפים", alt: "teraphim רחל", d: "חפצי פולחן ביתיים מהתנ״ך. איש לא יודע בוודאות איך נראו ומה עשו בהם. רחל גנבה את התרפים של לבן אביה, החביאה אותם בכר הגמל והתיישבה עליהם.", s: [["בראשית לא","https://www.sefaria.org.il/Genesis.31"],["ויקיפדיה, Teraphim","https://en.wikipedia.org/wiki/Teraphim"]] },
    { id: "mandrake", t: "דודאים", o: "Mandragora", alt: "מנדרגורה mandrake", d: "צמח רעיל ששורשו מזכיר גוף אדם. בבראשית רחל מוותרת על לילה עם יעקב תמורת הדודאים של לאה. באירופה סיפרו שהשורש צועק כשעוקרים אותו.", s: [["בראשית ל, יד–טז","https://www.sefaria.org.il/Genesis.30.14-16"],["ויקיפדיה, Mandrake","https://en.wikipedia.org/wiki/Mandrake"]] },
    { id: "gematria", t: "גימטריה", alt: "gematria", d: "חישוב הערך המספרי של מילה לפי אותיותיה. אם לשתי מילים יש אותו סכום, מחפשים ביניהן קשר: ״יין״ ו״סוד״ שווים 70, ומכאן ״נכנס יין יצא סוד״.", s: [["סנהדרין לח ע״א","https://www.sefaria.org.il/Sanhedrin.38a"],["ויקיפדיה, Gematria","https://en.wikipedia.org/wiki/Gematria"]] },
    { id: "abracadabra", t: "אברקדברה", o: "abracadabra", alt: "שברירי", d: "לחש שנכתב כמשולש: בכל שורה מורידים אות, עד שלא נשאר כלום. הרופא הרומי סרנוס סמוניקוס רשם אותו נגד חום, והאמינו שהמחלה תתכווץ עם המילה. בתלמוד יש לחש דומה, ״שברירי״.", s: [["עבודה זרה יב ע״ב","https://www.sefaria.org.il/Avodah_Zarah.12b"],["ויקיפדיה, Abracadabra","https://en.wikipedia.org/wiki/Abracadabra"]] },
    { id: "ashmedai", t: "אשמדאי", o: "Asmodeus", alt: "asmodeus", d: "מלך השדים. בתלמוד שלמה לוכד אותו ביין ובשרשרת, כי רק הוא יודע איפה השמיר, שחותך אבנים לבית המקדש. אחר כך אשמדאי משליך את שלמה ויושב על כיסאו.", s: [["גיטין סח","https://www.sefaria.org.il/Gittin.68a"],["ויקיפדיה, Asmodeus","https://en.wikipedia.org/wiki/Asmodeus"]] },
    { id: "seal-solomon", t: "חותם שלמה", alt: "מגן דוד הקסגרמה", d: "הטבעת שלפי האגדה נתנה לשלמה שליטה בשדים ובג׳ינים. מציירים את החותם ככוכב של שש או חמש צלעות. מגן הדוד התפתח ממנו.", s: [["ויקיפדיה, Seal of Solomon","https://en.wikipedia.org/wiki/Seal_of_Solomon"],["גיטין סח","https://www.sefaria.org.il/Gittin.68a"]] },
    { id: "kabbalah", t: "קבלה", alt: "kabbalah זוהר ספירות", d: "תורת הסוד היהודית. היא צמחה בפרובנס ובספרד במאות ה־12 וה־13. חוקרים מייחסים את ספר הזוהר, הטקסט המרכזי שלה, לרבי משה די לאון. במאה ה־16 צפת נעשתה המרכז שלה.", s: [["ויקיפדיה, Kabbalah","https://en.wikipedia.org/wiki/Kabbalah"]] },
    { id: "jinn", t: "ג׳ין", o: "جنّ", alt: "ג׳ינים jinn genie", d: "יצור נסתר באסלאם ובפולקלור הערבי. הג׳ינים חיים בשבטים משלהם, יש ביניהם מאמינים וכופרים, והם יכולים להופיע כנחש או כאדם. מי שמציק להם מסתכן בנקמה.", s: [["ויקיפדיה, Jinn","https://en.wikipedia.org/wiki/Jinn"]] },
    { id: "zar", t: "זאר", o: "زار", alt: "zar", d: "רוח שנכנסת לאדם, לרוב לאישה, וגם הטקס שעושים לה בקרן אפריקה, בסודן ובמצרים. בטקס מנגנים, אוכלים ורוקדים עד טראנס. לא מנסים לגרש את הרוח. מתפייסים איתה, ולפעמים לכל החיים.", s: [["ויקיפדיה, Zār","https://en.wikipedia.org/wiki/Zār"]] },
    { id: "henna", t: "חינה", o: "حنّاء", alt: "henna", d: "צבע אדום־חום מעלים טחונים, שמשמש לקישוט הגוף כבר מהעת העתיקה. בצפון אפריקה ובמזרח התיכון מורחים אותו על ידי הכלה לפני החתונה, ובמרוקו תיעדו אותו גם כהגנה מעין הרע ומג׳ינים.", s: [["ויקיפדיה, Henna","https://en.wikipedia.org/wiki/Henna"]] },
    { id: "bsisa", t: "בסיסה", o: "بسيسة", alt: "bsisa אבסיסה", d: "קמח של דגנים קלויים, וגם הטקס שיהודי לוב ודרום תוניסיה עורכים איתו בליל ראש חודש ניסן. מערבבים את הקמח בשמן זית עם מפתח הבית ומבקשים שנה של פרנסה.", s: [["הרשומה במאגר","/ritual/bsisa"],["ויקיפדיה, Bsisa","https://en.wikipedia.org/wiki/Bsisa"]], more: [["הטקס המלא","/ritual/bsisa"]] },
    { id: "nazar", t: "נזאר", o: "نظر", alt: "עין כחולה nazar boncuk", d: "חרוז זכוכית כחול בצורת עין, נגד עין הרע. המילה הערבית פירושה מבט. בטורקיה קוראים לו נזאר בונג׳ו, ביוון מאטי, ״עין״.", s: [["ויקיפדיה, Nazar","https://en.wikipedia.org/wiki/Nazar_(amulet)"]], more: [["חרוזים כחולים על כובע הילד","/ritual/pal-blue-beads"]] },
    { id: "cornicello", t: "קורניצ׳לו", o: "cornicello", alt: "קרן איטלקית malocchio", d: "קמע איטלקי בצורת קרן קטנה ומעוקלת, נגד עין הרע (malocchio) ומזל רע. בנאפולי ענדו אותו גם לפריון ולאון.", s: [["ויקיפדיה, Cornicello","https://en.wikipedia.org/wiki/Cornicello"]] },
    { id: "pazuzu", t: "פאזוזו", o: "Pazuzu", d: "שד ממסופוטמיה עם פני כלב וכנפיים. נשים בהיריון ענדו קמע עם ראשו, כי האמינו שהוא מסוגל לגרש שדה גרועה ממנו, למשתו.", s: [["ויקיפדיה, Pazuzu","https://en.wikipedia.org/wiki/Pazuzu"]] },
    { id: "lamashtu", t: "למשתו", o: "Lamaštu", alt: "lamashtu", d: "בתו של אל השמיים המסופוטמי אנו. ייחסו לה הפלות ומוות של תינוקות. הגנו מפניה בקמעות עם דמותו של פאזוזו, האויב שלה.", s: [["ויקיפדיה, Lamashtu","https://en.wikipedia.org/wiki/Lamashtu"]] },
    { id: "curse-tablet", t: "לוח קללה", o: "defixio", alt: "קללה curse tablet", d: "לוח קטן, לרוב מעופרת, שחרטו עליו קללה ביוון וברומא. ביקשו מהאלים או מהמתים לעצור יריב, גנב או מאהב. קיפלו אותו, נעצו בו מסמר והניחו בקבר או בבאר.", s: [["ויקיפדיה, Curse tablet","https://en.wikipedia.org/wiki/Curse_tablet"]] },
    { id: "pgm", t: "פפירוסים מאגיים", o: "Papyri Graecae Magicae", alt: "PGM פפירוס", d: "כתבים ממצרים היוונית־רומית, מהמאה השנייה לפני הספירה עד המאה החמישית לספירה: לחשים, המנונים והוראות לטקסים. רובם ביוונית, וחלקם בדמוטית ובקופטית.", s: [["ויקיפדיה, Greek Magical Papyri","https://en.wikipedia.org/wiki/Greek_Magical_Papyri"]] },
    { id: "sibyl", t: "סיבילה", o: "Σίβυλλα", alt: "sibyl", d: "נביאה בעולם היווני והרומי, שחזתה את העתיד במקומות קדושים. בהתחלה דיברו על סיבילה אחת. במאה הראשונה לפני הספירה כבר מנו לפחות עשר.", s: [["ויקיפדיה, Sibyl","https://en.wikipedia.org/wiki/Sibyl"]] },
    { id: "pythia", t: "פיתיה", o: "Πυθία", alt: "אורקל דלפי oracle", d: "הכוהנת הגדולה במקדש אפולו בדלפי, והאורקל שלו. שליטים באו לשאול אותה לפני מלחמות. הסיפור על אדים שהכניסו אותה לטראנס מקובל מאוד, וחוקרים מערערים עליו.", s: [["ויקיפדיה, Pythia","https://en.wikipedia.org/wiki/Pythia"]] },
    { id: "circe", t: "קירקה", o: "Κίρκη", alt: "circe", d: "אלה ומכשפה מהאודיסאה, בתו של הליוס אל השמש. היא מכירה כל צמח, והופכת את אנשיו של אודיסאוס לחזירים. אחר כך היא מחזירה להם צורת אדם, והוא נשאר אצלה שנה.", s: [["ויקיפדיה, Circe","https://en.wikipedia.org/wiki/Circe"]] },
    { id: "medea", t: "מדיאה", o: "Μήδεια", alt: "medea", d: "נסיכה מקולכיס, אחיינית של קירקה, ובמקורות רבים כוהנת של הקטה. בכשפיה יאסון השיג את גיזת הזהב. כשעזב אותה לטובת אחרת, היא רצחה לפי אוריפידס את ילדיהם.", s: [["ויקיפדיה, Medea","https://en.wikipedia.org/wiki/Medea"]] },
    { id: "volva", t: "וולווה", o: "vǫlva", alt: "volva seidr סיידר ולדה", d: "רואה עתידות בעולם הנורדי. השם בא מהמילה למטה, שהיה סימן ההיכר שלה. בסאגות היא נודדת בין החוות, יושבת על במה גבוהה ועונה לשאלות. לקסם שלה קראו סיידר.", s: [["ויקיפדיה, Seeress (Germanic)","https://en.wikipedia.org/wiki/Seeress_(Germanic)"],["ויקיפדיה, Seiðr","https://en.wikipedia.org/wiki/Seiðr"]] },
    { id: "runes", t: "רונות", o: "runes", alt: "rune futhark", d: "האותיות של העמים הגרמאניים, מהמאה השנייה בערך. כתבו בהן על אבן, עץ ומתכת, ולכל אות היה גם שם. השימוש ברונות כדי לקרוא עתידות, כמו שמכירים היום, הוא ברובו מודרני.", s: [["ויקיפדיה, Runes","https://en.wikipedia.org/wiki/Runes"]] },
    { id: "babayaga", t: "באבא יאגה", o: "Баба-яга", alt: "baba yaga", d: "הזקנה מהיער בסיפורים הסלאביים. היא עפה בתוך מכתש, מנווטת בעלי וגרה בבקתה על רגלי תרנגולת. בחלק מהסיפורים היא אוכלת ילדים. באחרים היא עוזרת למי שיודעת לבקש.", s: [["ויקיפדיה, Baba Yaga","https://en.wikipedia.org/wiki/Baba_Yaga"]] },
    { id: "benandanti", t: "בננדנטי", o: "benandanti", d: "״ההולכים הטובים״ מפריולי, צפון־מזרח איטליה, במאות ה־16 וה־17. מי שנולדו עטופים בקרום השליה סיפרו שרוחם יוצאת בלילה להילחם במכשפות, בגבעולי דורה, כדי להציל את היבול. האינקוויזיציה האשימה אותם בכישוף.", s: [["ויקיפדיה, Benandanti","https://en.wikipedia.org/wiki/Benandanti"]] },
    { id: "changeling", t: "ילד מוחלף", o: "changeling", alt: "פיות changeling", d: "בפולקלור האירופי, יצור שהפיות או השדים השאירו בעריסה במקום התינוק שגנבו. יש חוקרים שרואים בסיפורים האלה ניסיון להסביר ילדים עם מוגבלות התפתחותית.", s: [["ויקיפדיה, Changeling","https://en.wikipedia.org/wiki/Changeling"]] },
    { id: "broom", t: "מטאטא", o: "besom", alt: "broom בזום", d: "מטאטא זרדים, הרכב של המכשפה. נשים על מקלות מופיעות בציורים מסוף ימי הביניים, ובמשפטי מכשפות סיפרו על תעופה לסבאט. בוויקה מטאטאים בו את המקום לפני טקס.", s: [["ויקיפדיה, Besom","https://en.wikipedia.org/wiki/Besom"],["ויקיפדיה, Flying ointment","https://en.wikipedia.org/wiki/Flying_ointment"]] },
    { id: "ointment", t: "משחת תעופה", o: "Flugsalbe", alt: "flying ointment", d: "משחה שלפי משפטי המכשפות נמרחה על הגוף לפני הטיסה לסבאט. במתכונים שנרשמו יש צמחים רעילים כמו בלדונה ושיכרון, שגורמים להזיות ויכולים להרוג.", s: [["ויקיפדיה, Flying ointment","https://en.wikipedia.org/wiki/Flying_ointment"]] },
    { id: "malleus", t: "פטיש המכשפות", o: "Malleus Maleficarum", alt: "קרמר kramer hammer", d: "ספר הדרכה לציד מכשפות, שכתב איש הכנסייה היינריך קרמר ופרסם בשפייר ב־1486. הוא ממליץ על עינויים כדי להשיג הודאה. תאולוגים בקלן גינו אותו, והוא נמכר היטב בכל זאת.", s: [["ויקיפדיה, Malleus Maleficarum","https://en.wikipedia.org/wiki/Malleus_Maleficarum"]] },
    { id: "salem", t: "משפטי סיילם", o: "Salem witch trials", alt: "סאלם salem", d: "בפברואר 1692 התחילו בסיילם, מסצ׳וסטס, האשמות בכישוף. יותר ממאתיים בני אדם הואשמו ו־19 נתלו, 14 מהם נשים. ב־1711 ביטלה המושבה 22 מההרשעות. האחרונה, של אליזבת ג׳ונסון, נמחקה רק ב־2022.", s: [["ויקיפדיה, Salem witch trials","https://en.wikipedia.org/wiki/Salem_witch_trials"]] },
    { id: "hand-glory", t: "יד התהילה", o: "Hand of Glory", d: "יד מיובשת של אדם שנתלה, שהחזיקה נר או הוצתה בעצמה. גנבים האמינו שכל עוד היא דולקת, איש בבית לא יתעורר.", s: [["ויקיפדיה, Hand of Glory","https://en.wikipedia.org/wiki/Hand_of_Glory"]] },
    { id: "hagstone", t: "אבן מכשפות", o: "hag stone", alt: "אבן מחוררת adder stone", d: "אבן עם חור שנוצר באופן טבעי, לרוב מצור. באנגליה תלו אותה בבית ובאורווה, כדי שמכשפות לא ירכבו בלילה על הסוסים. בגרמניה קוראים לה ״אל התרנגולות״.", s: [["ויקיפדיה, Adder stone","https://en.wikipedia.org/wiki/Adder_stone"]] },
    { id: "ladder", t: "סולם מכשפות", o: "witch’s ladder", alt: "witch ladder קשרים", d: "חבל שקשורות בו נוצות. הראשון שתועד נמצא בעליית גג בסומרסט, אנגליה, לצד שישה מטאטאים, כשהרסו את הבית ב־1878. עד היום לא בטוח שזה היה כלי של כישוף.", s: [["ויקיפדיה, Witch's ladder","https://en.wikipedia.org/wiki/Witch's_ladder"]] },
    { id: "athame", t: "אתאמה", o: "athame", d: "סכין טקסית, לרוב עם ידית שחורה. בוויקה מכוונים בה אנרגיה ומסמנים מעגל, ולא חותכים בה דבר. ג׳רלד גרדנר כתב עליה בשנות החמישים, וסכין בשם דומה מופיעה כבר ב״מפתח שלמה״.", s: [["ויקיפדיה, Athame","https://en.wikipedia.org/wiki/Athame"]] },
    { id: "pentagram", t: "פנטגרם", o: "πεντάγραμμον", alt: "פנטקל pentacle כוכב מחומש", d: "כוכב בן חמש צלעות. מיוונית, ״חמישה קווים״. כשהוא בתוך עיגול קוראים לו פנטקל, וזה הסמל המוכר של הוויקה.", s: [["ויקיפדיה, Pentagram","https://en.wikipedia.org/wiki/Pentagram"]] },
    { id: "circle", t: "מעגל קסם", o: "magic circle", alt: "מעגל", d: "עיגול שמסמנים סביב מי שעורכים טקס, בגיר, במלח או בדמיון. בספרי הכישוף של ימי הביניים הוא הגן מפני הרוח שזימנו. בוויקה הוא מסמן מקום קדוש.", s: [["ויקיפדיה, Magic circle","https://en.wikipedia.org/wiki/Magic_circle"]], more: [["מעגל סביב מיטת היולדת","/ritual/lying-in-circle"]] },
    { id: "triple", t: "האלה המשולשת", o: "Triple Goddess", alt: "עלמה אם זקנה", d: "אלה אחת בשלוש דמויות: העלמה, האם והזקנה, לפי שלבי הירח. המשורר רוברט גרייבס עיצב את הרעיון ב־1948. הקטה הייתה משולשת עוד ביוון, אבל שלוש דמויותיה היו נשים באותו גיל.", s: [["ויקיפדיה, Triple Goddess (Neopaganism)","https://en.wikipedia.org/wiki/Triple_Goddess_(Neopaganism)"]] },
    { id: "blue-moon", t: "ירח כחול", o: "blue moon", d: "ירח מלא שני באותו חודש לועזי. זה קורה שבע פעמים ב־19 שנה. השם נשמע עתיק, אבל המשמעות הזאת נולדה ב־1946, אצל אסטרונום חובב אמריקאי.", s: [["ויקיפדיה, Blue moon","https://en.wikipedia.org/wiki/Blue_moon"]] },
    { id: "witching-hour", t: "שעת המכשפות", o: "witching hour", alt: "חצות", d: "השעה בלילה שבה מכשפות, שדים ורוחות בשיא כוחם. יש מי שמתכוונים לשעה שאחרי חצות, ויש מי שמתכוונים לשלוש עד ארבע לפנות בוקר. שייקספיר כתב על ״שעת הכשפים של הלילה״ כבר ב״המלט״.", s: [["ויקיפדיה, Witching hour","https://en.wikipedia.org/wiki/Witching_hour"]] },
    { id: "alchemy", t: "אלכימיה", o: "الكيمياء", alt: "alchemy אבן החכמים", d: "הניסיון להפוך מתכת פשוטה לזהב ולמצוא סם לחיי נצח. היא התחילה במצרים היוונית־רומית, עברה לעולם הערבי ומשם לאירופה. חלק מכלי המעבדה שלה עברו לכימיה.", s: [["ויקיפדיה, Alchemy","https://en.wikipedia.org/wiki/Alchemy"]] },
    { id: "ouroboros", t: "אורובורוס", o: "οὐροβόρος", alt: "ouroboros נחש", d: "נחש או דרקון שאוכל את הזנב של עצמו. סמל למחזור שאין לו סוף. הוא מופיע כבר במצרים העתיקה, ומשם עבר לפפירוסים המאגיים ולאלכימיה.", s: [["ויקיפדיה, Ouroboros","https://en.wikipedia.org/wiki/Ouroboros"]] },
    { id: "occult", t: "אוקולט", o: "occultus", alt: "נסתר occult", d: "״נסתר״, בלטינית. שם כולל לעיסוק בכוחות שאי אפשר לראות: מאגיה, אסטרולוגיה, אלכימיה. במאה ה־19 אליפס לוי ואחרים בצרפת הפכו אותו לתנועה של ממש.", s: [["ויקיפדיה, Occult","https://en.wikipedia.org/wiki/Occult"]] },
    { id: "seance", t: "סיאנס", o: "séance", alt: "מדיום ספיריטואליזם", d: "ישיבה סביב מדיום, כדי לדבר עם המתים. בצרפתית פירוש המילה פשוט ״ישיבה״. הסיאנסים התפשטו באמצע המאה ה־19, ונתנו לנשים במה ציבורית שלא הייתה להן במקום אחר.", s: [["ויקיפדיה, Séance","https://en.wikipedia.org/wiki/Séance"]] },
    { id: "ouija", t: "לוח ויג׳ה", o: "Ouija", alt: "ouija", d: "לוח עם אותיות, מספרים ו״כן״ ו״לא״, שמצביע נע עליו כדי לאיית מסרים מהמתים. אליג׳ה בונד רשם עליו פטנט ב־1891, כמשחק סלון. ההסבר המדעי: המשתתפים מזיזים את המצביע בלי לשים לב.", s: [["ויקיפדיה, Ouija","https://en.wikipedia.org/wiki/Ouija"]] },
    { id: "coffee", t: "קריאה בקפה", o: "tasseography", alt: "תה קפה tasseography", d: "ניחוש העתיד לפי הצורות שנשארות בתחתית הכוס, מקפה, מעלי תה או ממשקעי יין. השם המקצועי, טסאוגרפיה, בא מ־tasse, ספל בצרפתית, מילה שהגיעה מערבית.", s: [["ויקיפדיה, Tasseography","https://en.wikipedia.org/wiki/Tasseography"]] },
    { id: "palmistry", t: "קריאה בכף היד", o: "chiromancy", alt: "כירומנטיה palmistry", d: "קריאת אופי ועתיד לפי הקווים והתלוליות בכף היד. עוסקים בה בתרבויות רבות, והפירושים סותרים זה את זה לעיתים קרובות.", s: [["ויקיפדיה, Palmistry","https://en.wikipedia.org/wiki/Palmistry"]] },
    { id: "shaman", t: "שמאן", o: "šaman", alt: "שמאנית שמאניזם shaman", d: "מי שנכנסים לטראנס כדי לנסוע לעולם הרוחות ולחזור עם ריפוי או תשובה. המילה הגיעה מהשפות הטונגוסיות של סיביר. היום משתמשים בה על תרבויות רבות, ויש חוקרים שמתנגדים לכך.", s: [["ויקיפדיה, Shamanism","https://en.wikipedia.org/wiki/Shamanism"]] },
    { id: "vodou", t: "וודו", o: "Vodou", alt: "voodoo האיטי בובת וודו", d: "דת שנוצרה בהאיטי מתוך דתות ממערב אפריקה וממרכזה והקתוליות, אצל מי שהובאו לשם כעבדים. המאמינים פונים לרוחות, לְווֹא, בתיפוף ובריקוד. בובת הסיכות כמעט לא קשורה: הדביקו אותה לוודו ספרים וסרטים מהמערב.", s: [["ויקיפדיה, Haitian Vodou","https://en.wikipedia.org/wiki/Haitian_Vodou"],["ויקיפדיה, Voodoo doll","https://en.wikipedia.org/wiki/Voodoo_doll"]] },
    { id: "curandera", t: "קורנדרה", o: "curandera", alt: "מרפאה עממית curandero", d: "מרפאה עממית באמריקה הלטינית. היא עובדת עם צמחים, מים קדושים ותפילות, ועורכת ״לימפייה״, ניקוי של הגוף מרע. אחת הידועות היא מריה סבינה ממקסיקו.", s: [["ויקיפדיה, Curandero","https://en.wikipedia.org/wiki/Curandero"]] }
  ].map(g => ({ ...g, img: IMG[g.id], b: BOOKS[g.id] || [] }));
})();
