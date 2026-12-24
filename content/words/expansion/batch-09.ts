import type { Word } from "@/content/types";
import { x } from "@/content/words/expansion/make";

/** Expansion batch 09: candidates 2001–2250. Meanings are ours; forms from JMdict (© EDRDG, CC BY-SA 4.0). */
export const BATCH_09: Word[] = [
  x("1204480", "[概念|がいねん]", "noun", "concept, general idea", "language"),
  x("1205040", "[各種|かくしゅ]", "noun", "every kind, all sorts of", "everyday"),
  // skipped: 1214740 [艦隊|かんたい] (naval fleet; too specialised)
  x("1221950", "[気温|きおん]", "noun", "air temperature", "nature"),
  x("1234080", "[競技|きょうぎ]", "noun", "sporting event, contest (する: to compete)", "hobbies"),
  x("1262240", "[原発|げんぱつ]", "noun", "nuclear power plant", "everyday"),
  x("1263550", "[現金|げんきん]", "noun", "cash, ready money", "shopping"),
  x("1309530", "[思考|しこう]", "noun", "thinking, thought (する: to think)", "everyday"),
  x("1321240", "[実績|じっせき]", "noun", "track record, results achieved", "school-work"),
  x("1329740", "[受験|じゅけん]", "noun", "taking an entrance exam (する: to sit an exam)", "school-work"),
  // moved to the lessons (n3-relations/tte): 1340000 [出発|しゅっぱつ]
  x("1344200", "[書類|しょるい]", "noun", "documents, papers", "school-work"),
  x("1372370", "[睡眠|すいみん]", "noun", "sleep", "body"),
  x("1374940", "[制服|せいふく]", "noun", "uniform", "school-work"),
  x("1434250", "[低下|ていか]", "noun", "decline, drop (する: to fall, to decline)", "everyday"),
  x("1465850", "[入学|にゅうがく]", "noun", "entering a school (する: to enter a school)", "school-work"),
  x("1467260", "[任務|にんむ]", "noun", "duty, mission, task", "school-work"),
  x("1470910", "[把握|はあく]", "noun", "grasp, understanding (する: to grasp)", "everyday"),
  x("1502790", "[物理|ぶつり]", "noun", "physics", "school-work"),
  x("1517030", "[方式|ほうしき]", "noun", "method, system, form", "everyday"),
  x("1544090", "[余計|よけい]", "na-adj", "unnecessary, uncalled-for; extra, more", "everyday"),
  x("1560040", "[路線|ろせん]", "noun", "route, line (bus, train, air)", "travel"),
  x("1562600", "[惑星|わくせい]", "noun", "planet", "nature"),
  x("1602900", "[不要|ふよう]", "na-adj", "unnecessary, not needed", "everyday"),
  x("1217270", "[岩|いわ]", "noun", "rock, boulder", "nature"),
  x("1593910", "さらす", "verb", "to expose (to sun, danger); to bleach", "everyday", "godan"),
  x("1327070", "[取得|しゅとく]", "noun", "obtaining (a licence, qualification) (する: to obtain)", "school-work"),
  x("1474620", "[博士|はかせ]", "noun", "expert, learned person; doctor (PhD)", "people"),
  // skipped: 2834601 [博士|はくし] (homograph; the degree reading, はかせ is the one people mean)
  x("1167610", "あふれる", "verb", "to overflow, to brim over", "everyday", "ichidan"),
  x("1475720", "[迫|せま]る", "verb", "to approach, to draw near; to press", "everyday", "godan"),
  x("1328710", "[狩|か]り", "noun", "hunting; picking (e.g. mushrooms)", "hobbies"),
  // moved to the lessons (n3-relations/ni-kurabete): 1372800 ずいぶん
  x("1283240", "[高|たか]める", "verb", "to raise, to boost, to heighten", "everyday", "ichidan"),
  // skipped: 1465580 [入|い]る (rare reading; the lessons teach はいる for entering)
  x("1379690", "[盛|も]り[上|あ]がる", "verb", "to liven up, to get excited; to swell", "feelings", "godan"),
  x("1231650", "[去|さ]る", "verb", "to leave, to go away; to pass (of time)", "everyday", "godan"),
  x("1370760", "[吹|ふ]く", "verb", "to blow (wind, breath); to play (a wind instrument)", "nature", "godan"),
  x("1123990", "ボディー", "noun", "body (of a person or vehicle)", "body"),
  // moved to the lessons (n4-giving-voice/passive): 1603550 [褒|ほ]める
  x("1979920", "あんた", "pronoun", "you (casual, can sound rude)", "language"),
  // skipped: 1340570 できごと (reading check; added in batch 10 at the owner's choice)
  // skipped: 1295250 [祭|まつ]る (rare "to enshrine"; 祭り covers the everyday word)
  x("1075000", "センス", "noun", "sense, taste (fashion, humour)", "feelings"),
  x("1088560", "ドライバー", "noun", "driver; screwdriver", "travel"),
  // skipped: 1130570 ミサイル (weapon term)
  x("1143830", "ルーム", "noun", "room (mostly in compounds)", "home"),
  x("1145310", "レストラン", "noun", "restaurant", "food"),
  x("1198060", "[介護|かいご]", "noun", "nursing care (する: to care for)", "people"),
  x("1199510", "[回数|かいすう]", "noun", "number of times, frequency", "numbers"),
  x("1199700", "[回避|かいひ]", "noun", "avoidance (する: to avoid)", "everyday"),
  // skipped: 1224110 [騎士|きし] (medieval knight; fantasy and history term)
  x("1225450", "[犠牲|ぎせい]", "noun", "sacrifice; victim", "everyday"),
  x("1263210", "[減少|げんしょう]", "noun", "decrease, decline (する: to decrease)", "everyday"),
  x("1308610", "[市長|しちょう]", "noun", "mayor", "people"),
  x("1312750", "[資産|しさん]", "noun", "assets, property, wealth", "shopping"),
  x("1328380", "[手法|しゅほう]", "noun", "technique, method", "school-work"),
  x("1375650", "[成果|せいか]", "noun", "result, outcome, fruits of effort", "school-work"),
  x("1381320", "[請求|せいきゅう]", "noun", "bill, claim, demand (する: to charge, to claim)", "shopping"),
  x("1399630", "[想定|そうてい]", "noun", "assumption, supposition (する: to assume)", "everyday"),
  x("1402820", "[送信|そうしん]", "noun", "sending, transmission (する: to send a message)", "everyday"),
  x("1403110", "[像|ぞう]", "noun", "statue, image, figure", "everyday"),
  x("1417030", "[単|たん]に", "adverb", "simply, merely", "everyday"),
  x("1418950", "[端末|たんまつ]", "noun", "terminal, device (phone, computer)", "everyday"),
  x("1429850", "[長期|ちょうき]", "noun", "long term", "time"),
  x("1440670", "[店員|てんいん]", "noun", "shop assistant, clerk", "people"),
  x("1443220", "[電源|でんげん]", "noun", "power supply, power switch", "home"),
  x("1483490", "[披露|ひろう]", "noun", "showing, presentation (する: to show, to perform)", "everyday"),
  x("1499540", "[部門|ぶもん]", "noun", "department, division, category", "school-work"),
  // moved to the lessons (n3-time/ue-de): 1512220 [返事|へんじ]
  // skipped: 1528790 [民主|みんしゅ] (mostly a party name or part of 民主主義)
  x("1530380", "[無線|むせん]", "noun", "wireless, radio communication", "everyday"),
  x("1538590", "[油|あぶら]", "noun", "oil (cooking, machine)", "food"),
  x("1538870", "[輸入|ゆにゅう]", "noun", "import (する: to import)", "shopping"),
  x("1541690", "[有料|ゆうりょう]", "noun", "paid, not free of charge", "shopping"),
  x("1554720", "[領域|りょういき]", "noun", "area, domain, field", "everyday"),
  x("1560940", "おおかみ", "noun", "wolf", "nature"),
  x("1575870", "[依存|いぞん]", "noun", "dependence, reliance (する: to depend on)", "feelings"),
  x("1578330", "[研究所|けんきゅうじょ]", "noun", "research institute, laboratory", "school-work"),
  x("1582030", "[天皇|てんのう]", "noun", "emperor (of Japan)", "people"),
  // skipped: 1956580 [早|はや] (literary adverb "already"; better met in 早い and 早く)
  // skipped: 2005620 いけめん (slang)
  x("1312970", "[飼|か]う", "verb", "to keep (a pet), to raise (animals)", "home", "godan"),
  x("1590480", "[格好|かっこう]", "noun", "appearance, look; what one is wearing; shape", "everyday"),
  x("1170660", "[隠|かく]れる", "verb", "to hide (oneself), to be hidden", "everyday", "ichidan"),
  x("1279990", "[港|みなと]", "noun", "harbour, port", "places"),
  x("1132460", "メイク", "noun", "make-up (する: to put on make-up)", "body"),
  x("2649690", "[載|の]る", "verb", "to appear (in print), to be listed; to be placed on", "everyday", "godan"),
  x("1526670", "[満|み]たす", "verb", "to fill, to satisfy (needs, conditions)", "everyday", "godan"),
  x("1289150", "[今更|いまさら]", "adverb", "now (too late), at this stage", "time"),
  x("1598810", "[届|とどけ]", "noun", "notice, report (filed with an office)", "school-work"),
  x("1335830", "[重|かさ]ねる", "verb", "to pile up, to stack; to repeat", "everyday", "ichidan"),
  x("1433820", "[潰|つぶ]す", "verb", "to crush, to squash; to waste (time)", "everyday", "godan"),
  x("1365330", "おやじ", "noun", "dad, one's old man (casual); middle-aged man", "people"),
  // skipped: 2871349 モテ (slang for being popular)
  // moved to the lessons (n5-essentials/toki): 1213400 [甘|あま]い
  x("1100850", "パートナー", "noun", "partner", "people"),
  x("1101440", "パス", "noun", "pass; passing (an exam) (する: to pass)", "everyday"),
  // skipped: 1124800 ポール (pole; low-value katakana, mostly in compounds and names)
  x("1158240", "[移行|いこう]", "noun", "transition, switchover (する: to move over)", "everyday"),
  x("1159500", "[遺伝子|いでんし]", "noun", "gene", "body"),
  x("1176510", "[延長|えんちょう]", "noun", "extension (する: to extend)", "time"),
  x("1210620", "[勘違|かんちが]い", "noun", "misunderstanding, mistake (する: to misunderstand)", "feelings"),
  x("1234140", "[競争|きょうそう]", "noun", "competition, rivalry (する: to compete)", "school-work"),
  x("1243040", "[金属|きんぞく]", "noun", "metal", "everyday"),
  x("1282410", "[貢献|こうけん]", "noun", "contribution (する: to contribute)", "school-work"),
  x("1318680", "[自慢|じまん]", "noun", "pride, boasting (する: to boast)", "feelings"),
  x("1319180", "[軸|じく]", "noun", "axis, shaft; focus", "everyday"),
  x("1325450", "[主催|しゅさい]", "noun", "hosting, sponsoring (する: to host)", "everyday"),
  x("1349520", "[承認|しょうにん]", "noun", "approval, recognition (する: to approve)", "school-work"),
  x("1361590", "[新幹線|しんかんせん]", "noun", "Shinkansen, bullet train", "travel"),
  x("1363650", "[真剣|しんけん]", "na-adj", "serious, earnest", "feelings"),
  x("1372980", "[数学|すうがく]", "noun", "mathematics", "school-work"),
  x("1373970", "[世間|せけん]", "noun", "the world, society, people at large", "people"),
  x("1388300", "[先日|せんじつ]", "noun", "the other day", "time"),
  x("1397340", "[素直|すなお]", "na-adj", "honest, frank; obedient, gentle", "feelings"),
  // skipped: 1397740 [訴訟|そしょう] (lawsuit; specialised legal term)
  x("1436050", "[底|そこ]", "noun", "bottom, sole; depths", "everyday"),
  // moved to the lessons (n3-more/to-tomo-ni): 1452500 [同時|どうじ]
  x("1454180", "[道具|どうぐ]", "noun", "tool, equipment", "everyday"),
  x("1473190", "[配布|はいふ]", "noun", "handing out, distribution (する: to hand out)", "everyday"),
  // skipped: 1475870 [爆弾|ばくだん] (bomb; violent)
  x("1485450", "[飛行|ひこう]", "noun", "flight, flying (する: to fly)", "travel"),
  x("1500720", "[復帰|ふっき]", "noun", "return, comeback (する: to return, to be back)", "everyday"),
  x("1520380", "[防止|ぼうし]", "noun", "prevention (する: to prevent)", "everyday"),
  x("1521200", "[北朝鮮|きたちょうせん]", "noun", "North Korea", "places"),
  // skipped: 1550770 [里|り] (old unit of distance; the everyday 里 is read さと)
  x("1074440", "セキュリティ", "noun", "security", "everyday"),
  x("1178940", "[汚|きたな]い", "i-adj", "dirty; messy; unfair", "everyday"),
  x("1457210", "[届|とど]ける", "verb", "to deliver, to send; to report", "everyday", "ichidan"),
  x("1164650", "いったん", "adverb", "once, for now; temporarily", "everyday"),
  x("1383680", "[跡|あと]", "noun", "trace, mark, remains", "everyday"),
  x("1600290", "[伸|の]ばす", "verb", "to stretch, to let grow (hair); to extend", "everyday", "godan"),
  // moved to the lessons (n3-reasons/wake-dewa-nai): 1495000 まずい
  x("1597780", "[捕|つか]まえる", "verb", "to catch, to capture, to arrest", "everyday", "ichidan"),
  x("1597200", "[頼|たよ]る", "verb", "to rely on, to depend on", "feelings", "godan"),
  x("1443970", "うさぎ", "noun", "rabbit", "nature"),
  // moved to the lessons (n5-essentials/naru-suru): 1154330 [暗|くら]い
  // skipped: 1552310 はやる (reading check; added in batch 10 at the owner's choice)
  x("1496240", "[付近|ふきん]", "noun", "neighbourhood, vicinity", "places"),
  x("1535850", "[戻|もど]す", "verb", "to put back, to return (something)", "everyday", "godan"),
  // moved to the lessons (n3-states/mama): 1606590 [別|わか]れる
  x("1553310", "[了解|りょうかい]", "noun", "understood, OK (する: to understand, to agree)", "language"),
  x("1041370", "キャスト", "noun", "cast (of a film or play)", "hobbies"),
  // moved to the lessons (n3-degree/amari): 1051970 コンサート
  x("1054230", "ゴール", "noun", "goal (sport); finish line (する: to score)", "hobbies"),
  x("1100810", "パート", "noun", "part-time work, part-timer; part (in music)", "school-work"),
  x("1109000", "フィギュア", "noun", "figurine; figure (skating)", "hobbies"),
  x("1127870", "マスク", "noun", "face mask", "everyday"),
  // moved to the lessons (n4-giving-voice/kenjougo): 1133790 メニュー
  // skipped: 1139940 ラン (low-value katakana; artefact of ランチ, ランド and 走る)
  // skipped: 1140190 ランド (low-value katakana, mostly in compounds like ディズニーランド)
  x("1158960", "[違法|いほう]", "na-adj", "illegal", "everyday"),
  x("1199010", "[解釈|かいしゃく]", "noun", "interpretation (する: to interpret)", "language"),
  // skipped: 1200220 けが (reading check)
  x("1220980", "[機種|きしゅ]", "noun", "model (of a phone or machine)", "shopping"),
  x("1252490", "[警備|けいび]", "noun", "security, guarding (する: to guard)", "everyday"),
  x("1258220", "[権力|けんりょく]", "noun", "power, authority", "everyday"),
  x("1281170", "[考慮|こうりょ]", "noun", "consideration (する: to take into account)", "everyday"),
  x("1286060", "[告白|こくはく]", "noun", "confession (する: to confess, to declare love)", "feelings"),
  x("1287180", "[国立|こくりつ]", "noun", "national, state-run", "school-work"),
  x("1296670", "[材料|ざいりょう]", "noun", "materials, ingredients", "food"),
  x("1297710", "[作者|さくしゃ]", "noun", "author, creator", "people"),
  x("1316470", "[次回|じかい]", "noun", "next time", "time"),
  x("1334340", "[充実|じゅうじつ]", "noun", "fullness, being fulfilling (する: to be full, to be rich)", "feelings"),
  x("1335400", "[従来|じゅうらい]", "noun", "up to now, traditional", "time"),
  x("1339220", "[出場|しゅつじょう]", "noun", "taking part in a match (する: to take part)", "hobbies"),
  // moved to the lessons (n3-degree/tatoe-temo): 1355540 [冗談|じょうだん]
  x("1376850", "[正規|せいき]", "noun", "regular, formal, official", "school-work"),
  x("1387640", "[先行|せんこう]", "noun", "going ahead, advance (する: to go ahead)", "everyday"),
  x("1393680", "[前提|ぜんてい]", "noun", "premise, prerequisite", "everyday"),
  x("1401810", "[総理|そうり]", "noun", "prime minister", "people"),
  x("1410190", "[対戦|たいせん]", "noun", "match, playing against (する: to play against)", "hobbies"),
  x("1422570", "[茶|ちゃ]", "noun", "tea", "food"),
  x("1454470", "[匿名|とくめい]", "noun", "anonymity", "everyday"),
  x("1483600", "[比較的|ひかくてき]", "adverb", "relatively, comparatively", "everyday"),
  x("1489320", "[票|ひょう]", "noun", "vote, ballot", "everyday"),
  // moved to the lessons (n3-relations/to-iu-no-wa): 1512080 [辺|あた]り
  x("1519750", "[棒|ぼう]", "noun", "stick, pole, rod", "everyday"),
  x("1519830", "[冒険|ぼうけん]", "noun", "adventure (する: to take a risk)", "hobbies"),
  // moved to the lessons (n4-plans/you-ni): 1524690 [毎週|まいしゅう]
  x("1543200", "[予測|よそく]", "noun", "prediction, forecast (する: to predict)", "everyday"),
  x("1604740", "[民族|みんぞく]", "noun", "ethnic group, people, nation", "people"),
  // skipped: 1611970 [明治|めいじ] (proper noun, an era name; added in batch 10 at the owner's choice)
  x("1648000", "ホームページ", "noun", "website, home page", "everyday"),
  x("1520190", "[防|ふせ]ぐ", "verb", "to prevent, to defend against", "everyday", "godan"),
  x("1516160", "[宝|たから]", "noun", "treasure", "everyday"),
  x("1566450", "ふざける", "verb", "to joke, to mess around; to make fun of", "feelings", "ichidan"),
  x("1535810", "もっとも", "conjunction", "though, mind you; reasonable, quite right", "language"),
  x("1518080", "[訪|おとず]れる", "verb", "to visit; to arrive (of a season)", "travel", "ichidan"),
  x("1012940", "やりとり", "noun", "exchange (of messages, words) (する: to exchange)", "language"),
  x("1559450", "[連合|れんごう]", "noun", "union, alliance (する: to ally)", "everyday"),
  x("1594720", "[収集|しゅうしゅう]", "noun", "collecting (する: to collect)", "hobbies"),
  x("1379620", "しょうが", "noun", "ginger", "food"),
  // moved to the lessons (n5-essentials/tari): 1390980 [洗濯|せんたく]
  // moved to the lessons (n3-reasons/okage-sei): 1237680 [狭|せま]い
  x("1168060", "[印|しるし]", "noun", "mark, sign, symbol", "everyday"),
  x("1049870", "コイン", "noun", "coin", "shopping"),
  x("1051540", "コレクション", "noun", "collection (する: to collect)", "hobbies"),
  x("1064880", "ジム", "noun", "gym", "hobbies"),
  // skipped: 1065560 ジャパン (proper noun, used in names and brands; 日本 covers it)
  // moved to the lessons (n4-plans/te-aru): 1078630 テーブル
  x("1089280", "ドレス", "noun", "dress", "shopping"),
  // skipped: 1100090 バン (kana form here is an artefact; "bun (hairstyle)" is rare, mostly van or ばん)
  x("1100750", "パーツ", "noun", "part, component", "everyday"),
  x("1133090", "メキシコ", "noun", "Mexico", "places"),
  x("1147280", "ロゴ", "noun", "logo", "everyday"),
  // skipped: 1148550 ワールド (low-value katakana, mostly in compounds; 世界 covers it)
  x("1156690", "[意図|いと]", "noun", "intention, aim (する: to intend)", "feelings"),
  x("1169660", "[引用|いんよう]", "noun", "quotation (する: to quote)", "language"),
  x("1174450", "[英国|えいこく]", "noun", "United Kingdom, Britain", "places"),
  x("1214900", "[観察|かんさつ]", "noun", "observation (する: to observe)", "school-work"),
  x("1227720", "[休憩|きゅうけい]", "noun", "break, rest (する: to take a break)", "everyday"),
  x("1233630", "[供給|きょうきゅう]", "noun", "supply (する: to supply)", "shopping"),
  x("1274550", "[公表|こうひょう]", "noun", "official announcement (する: to announce publicly)", "everyday"),
  x("1298000", "[作用|さよう]", "noun", "action, effect (する: to act on)", "everyday"),
  x("1308640", "[市内|しない]", "noun", "in the city, within the city", "places"),
  x("1312130", "[視点|してん]", "noun", "point of view, perspective", "everyday"),
  x("1330450", "[需要|じゅよう]", "noun", "demand", "shopping"),
  x("1337780", "[塾|じゅく]", "noun", "cram school, private tutoring school", "school-work"),
  x("1345020", "[女王|じょおう]", "noun", "queen", "people"),
  x("1351030", "[症状|しょうじょう]", "noun", "symptoms", "body"),
  x("1375150", "[勢力|せいりょく]", "noun", "influence, power, strength", "everyday"),
  x("1410290", "[対立|たいりつ]", "noun", "conflict, opposition (する: to be opposed)", "everyday"),
  x("1414790", "[大半|たいはん]", "noun", "majority, most of", "everyday"),
  x("1414870", "[大幅|おおはば]", "na-adj", "large, drastic (of a change)", "everyday"),
  x("1421180", "[地上|ちじょう]", "noun", "above ground, on the ground", "places"),
  x("1431330", "[直前|ちょくぜん]", "noun", "just before", "time"),
  // moved to the lessons (n3-relations/ni-taishite): 1442750 [田舎|いなか]
  x("1451350", "[動作|どうさ]", "noun", "movement, action, motion", "body"),
  x("1471970", "[俳優|はいゆう]", "noun", "actor, actress", "people"),
  x("1472100", "[廃止|はいし]", "noun", "abolition, discontinuation (する: to abolish)", "everyday"),
  x("1478730", "[判明|はんめい]", "noun", "coming to light (する: to become clear)", "everyday"),
  x("1482110", "[晩|ばん]", "noun", "evening, night", "time"),
  x("1483800", "[皮|かわ]", "noun", "skin (of fruit, animals), peel, hide", "food"),
  x("1508670", "[閉鎖|へいさ]", "noun", "closure (する: to close down)", "everyday"),
  // skipped: 1528880 [民主党|みんしゅとう] (proper noun, a party name)
  x("1549350", "[欄|らん]", "noun", "column, box (on a form or in a paper)", "school-work"),
  x("1583190", "[半年|はんとし]", "noun", "half a year, six months", "time"),
  // skipped: 1894260 ついてる (inflected form of つく; the resolver builds it)
  x("1984130", "[通販|つうはん]", "noun", "mail order, online shopping", "shopping"),
  x("1588840", "[覆|おお]う", "verb", "to cover, to hide", "everyday", "godan"),
  x("1426090", "[仲良|なかよ]く", "adverb", "on good terms, in a friendly way", "people"),
  x("1383160", "[責|せ]める", "verb", "to blame, to criticise; to press", "feelings", "ichidan"),
  x("1525250", "[末|すえ]", "noun", "end (of a period); after (much effort); the future", "time"),
  // skipped: 1525260 [末|まつ] (homograph; suffix-like 〜末 "end of (a month, year)")
  x("1595080", "どく", "verb", "to step aside, to get out of the way", "everyday", "godan"),
  x("2154810", "さよなら", "interjection", "goodbye, farewell", "greetings"),
  x("1560700", "いじる", "verb", "to fiddle with, to touch; to tinker with", "everyday", "godan"),
  // skipped: 1279450 くい (reading check)
];
