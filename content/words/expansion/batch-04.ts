import type { Word } from "@/content/types";
import { x } from "@/content/words/expansion/make";

/** Expansion batch 04: candidates 751–1000. Meanings are ours; forms from JMdict (© EDRDG, CC BY-SA 4.0). */
export const BATCH_04: Word[] = [
  x("1581310", "[側|がわ]", "noun", "side (of something); someone's side", "everyday"),
  x("1317110", "[示|しめ]す", "verb", "to show, to point out", "everyday", "godan"),
  x("1358760", "[尻|しり]", "noun", "buttocks, bottom (blunt)", "body"),
  x("1312260", "[試|ため]す", "verb", "to try out, to test", "everyday", "godan"),
  // moved to the lessons (n3-more/darake): 1056700 サッカー
  x("1208980", "[株式会社|かぶしきがいしゃ]", "noun", "corporation, company limited", "school-work"),
  x("1342510", "[処理|しょり]", "noun", "processing, dealing with (する: to deal with)", "school-work"),
  x("1355970", "[常|つね]に", "adverb", "always, constantly", "time"),
  x("1379380", "[生徒|せいと]", "noun", "pupil, student (school age)", "school-work"),
  x("1508900", "[米国|べいこく]", "noun", "the United States (formal, news)", "places"),
  x("1526860", "[満足|まんぞく]", "noun", "satisfaction (する: to be satisfied)", "feelings"),
  x("1556370", "[例|たと]えば", "adverb", "for example", "language"),
  // moved to the lessons (n4-plans/you-ni): 1559160 [練習|れんしゅう]
  // skipped: 1956480 [食|しょく] (a suffix or kanji element: "food, eating" in compounds)
  x("2772770", "やはり", "adverb", "as expected; after all (more formal)", "language"),
  // moved to the lessons (n4-plans/noni-purpose): 1427340 ちょうど
  x("1333550", "[集|あつ]まる", "verb", "to gather, to assemble", "everyday", "godan"),
  x("1254480", "[穴|あな]", "noun", "hole", "everyday"),
  x("1555710", "[輪|わ]", "noun", "ring, circle, loop", "everyday"),
  // skipped: 1472630 [杯|さかずき] (rare reading; 杯 is mostly the counter はい)
  x("1433030", "[通|とお]る", "verb", "to pass, to go through", "travel", "godan"),
  x("1592270", "[首|くび]", "noun", "neck", "body"),
  x("1593830", "[様々|さまざま]", "na-adj", "various, diverse", "everyday"),
  // moved to the lessons (n4-seeming/hazu): 1497980 [負|ま]ける
  x("1566210", "いずれ", "adverb", "sooner or later, eventually; which, either (formal)", "language"), // pos: was pronoun
  x("1502480", "[物語|ものがたり]", "noun", "story, tale", "language"),
  // moved to the lessons (n5-essentials/no-nominaliser): 1013050 ゆっくり
  x("1069370", "スタート", "noun", "start (する: to start)", "everyday"),
  x("1132420", "メーカー", "noun", "manufacturer, maker", "shopping"),
  x("1133570", "メッセージ", "noun", "message", "language"),
  x("1133620", "メディア", "noun", "media", "everyday"),
  // moved to the lessons (n3-relations/to-iu-yori): 1180570 [横|よこ]
  x("1198660", "[会場|かいじょう]", "noun", "venue, hall", "places"),
  x("1198880", "[会話|かいわ]", "noun", "conversation (する: to talk)", "language"),
  x("1296680", "[罪|つみ]", "noun", "crime, sin", "everyday"),
  x("1297800", "[作戦|さくせん]", "noun", "tactics, strategy", "everyday"),
  x("1325910", "[主張|しゅちょう]", "noun", "claim, assertion (する: to insist)", "language"),
  x("1341210", "[瞬間|しゅんかん]", "noun", "moment, instant", "time"),
  // skipped: 1374620 [制|せい] (suffix-like "system" in compounds)
  x("1419270", "[団体|だんたい]", "noun", "group, organization", "people"),
  x("1435490", "[定期|ていき]", "noun", "regular, periodic; commuter pass (short form)", "travel"),
  // moved to the lessons (n5-essentials/naide-kudasai): 1443000 [電気|でんき]
  x("1453550", "[同様|どうよう]", "noun", "same, just like", "everyday"),
  x("1453790", "[導入|どうにゅう]", "noun", "introduction, adoption (する: to introduce)", "school-work"),
  // skipped: 2581590 お[話|はなし] (お + 話, already an entry)
  x("1629170", "[竜|りゅう]", "noun", "dragon", "nature"),
  // skipped: 1333570 たかる (mostly "to sponge off people"; rare and slangy)
  x("1048830", "コース", "noun", "course, route; (meal) course", "everyday"),
  x("1113780", "ブラック", "noun", "black; black coffee; exploitative (of a company)", "food"),
  x("1212330", "[感覚|かんかく]", "noun", "sense, feeling, sensation", "feelings"),
  x("1241550", "[禁止|きんし]", "noun", "ban, prohibition (する: to ban)", "everyday"),
  x("1263810", "[現代|げんだい]", "noun", "the present day, modern times", "time"),
  x("1273280", "[公演|こうえん]", "noun", "public performance (する: to perform)", "hobbies"),
  x("1308690", "[市民|しみん]", "noun", "citizen", "people"),
  x("1309950", "[指導|しどう]", "noun", "guidance, coaching (する: to coach)", "school-work"),
  x("1318250", "[自体|じたい]", "noun", "itself, in itself", "language"),
  x("1400050", "[操作|そうさ]", "noun", "operation, handling (する: to operate)", "everyday"),
  x("1421060", "[地元|じもと]", "noun", "local area, hometown", "places"),
  x("1438210", "[天|てん]", "noun", "sky; heaven", "nature"),
  x("1497180", "[普段|ふだん]", "noun", "usual, ordinary; usually", "everyday"),
  x("1515730", "[報道|ほうどう]", "noun", "news report (する: to report)", "everyday"),
  // skipped: 1956260 [合|ごう] (traditional unit of volume; rare)
  // moved to the lessons (n3-degree/tatoe-temo): 2136180 [小|ちい]さな
  x("2164610", "[横浜|よこはま]", "noun", "Yokohama", "places"),
  x("1605280", "もともと", "adverb", "originally, from the start", "time"),
  x("1469870", "[悩|なや]む", "verb", "to worry, to be troubled", "feelings", "godan"),
  // skipped: 1583630 [付|つ]き (a suffix: "attached to, with")
  // moved to the lessons (n4-giving-voice/kenjougo): 1006780 そちら
  x("1365860", "つらい", "i-adj", "painful, hard to bear", "feelings"),
  x("1132680", "メイン", "noun", "main; main dish", "everyday"),
  x("1220810", "[機械|きかい]", "noun", "machine", "everyday"),
  x("1539980", "[友|とも]", "noun", "friend (written)", "people"),
  x("1304420", "しばらく", "adverb", "for a while; long time no see", "time"),
  x("1628260", "いただける", "verb", "to be able to receive (humble); (negative) unacceptable", "everyday", "ichidan"),
  x("1196000", "[過|す]ごす", "verb", "to spend (time), to pass", "time", "godan"),
  x("1015230", "アクセス", "noun", "access, way to get there (する: to access)", "travel"),
  x("1055780", "サイズ", "noun", "size", "shopping"),
  x("1069520", "スタイル", "noun", "figure, build; style", "everyday"),
  x("1100240", "バンド", "noun", "band (music); belt, strap", "hobbies"),
  x("1111640", "フリー", "na-adj", "free (unrestricted, or free of charge)", "everyday"),
  x("1386050", "[設置|せっち]", "noun", "installation, setting up (する: to install)", "everyday"),
  x("1409420", "[体験|たいけん]", "noun", "(hands-on) experience (する: to experience)", "everyday"),
  x("1499150", "[舞台|ぶたい]", "noun", "stage (theatre); setting", "hobbies"),
  x("1505070", "[雰囲気|ふんいき]", "noun", "atmosphere, mood", "feelings"),
  x("1508070", "[平和|へいわ]", "noun", "peace", "everyday"),
  x("2164670", "[広島|ひろしま]", "noun", "Hiroshima", "places"),
  // moved to the lessons (n4-plans/you-ni): 1591150 [聞|き]こえる
  // moved to the lessons (n3-relations/to-ieba): 1593710 [桜|さくら]
  x("1583260", "[避|さ]ける", "verb", "to avoid", "everyday", "ichidan"),
  // moved to the lessons (n4-plans/hajimeru): 1229840 [泣|な]く
  x("1478190", "[抜|ぬ]く", "verb", "to pull out; to leave out", "everyday", "godan"),
  x("1235950", "[境|さかい]", "noun", "border, boundary", "places"),
  x("1158450", "[維持|いじ]", "noun", "maintenance, keeping up (する: to maintain)", "everyday"),
  x("1199080", "[解説|かいせつ]", "noun", "explanation, commentary (する: to explain)", "language"),
  x("1212410", "[感情|かんじょう]", "noun", "emotion, feelings", "feelings"),
  x("1232920", "[距離|きょり]", "noun", "distance", "travel"),
  x("1239380", "[業界|ぎょうかい]", "noun", "industry, business world", "school-work"),
  x("1239540", "[業務|ぎょうむ]", "noun", "business, work duties", "school-work"),
  x("1312070", "[視聴|しちょう]", "noun", "watching (TV, video) (する: to watch)", "hobbies"),
  x("1359730", "[信頼|しんらい]", "noun", "trust, confidence (する: to trust)", "feelings"),
  x("1380840", "[西|にし]", "noun", "west", "places"),
  x("1386020", "[設計|せっけい]", "noun", "design, plan (する: to design)", "school-work"),
  // moved to the lessons (n4-conditions/advice): 1401210 [相談|そうだん]
  x("1401240", "[相当|そうとう]", "noun", "considerably, quite; equivalent (する: to equal)", "everyday"),
  // moved to the lessons (n3-more/connectors-then): 1406090 そこで
  x("1440800", "[店舗|てんぽ]", "noun", "shop, store (formal)", "shopping"),
  x("1477350", "[発言|はつげん]", "noun", "remark, statement (する: to speak up)", "language"),
  x("1479890", "[半分|はんぶん]", "noun", "half", "numbers"), // pos: was adverb
  x("1483420", "[批判|ひはん]", "noun", "criticism (する: to criticize)", "language"),
  x("1514830", "[募集|ぼしゅう]", "noun", "recruitment, call for applicants (する: to recruit)", "school-work"),
  x("1529560", "なし", "noun", "none, without", "language"),
  x("1546800", "[要素|ようそ]", "noun", "element, factor", "everyday"),
  // skipped: 2029030 ものの (grammar ending)
  // skipped: 1593410 [込|こ]む (mostly the compound suffix 〜込む; crowded is 混む)
  x("1591210", "[基準|きじゅん]", "noun", "standard, criterion", "everyday"),
  // moved to the lessons (n3-more/kke): 1004890 こんなに
  x("1032990", "オープン", "noun", "(a shop) opening; open, frank (する: to open)", "shopping"),
  x("1069210", "スター", "noun", "star, celebrity", "people"),
  x("1076010", "タイム", "noun", "time (race time); time out", "hobbies"),
  x("1141500", "リスト", "noun", "list", "everyday"),
  x("1205830", "[確実|かくじつ]", "na-adj", "certain, sure", "everyday"),
  x("1257890", "[検査|けんさ]", "noun", "inspection, test (する: to inspect)", "everyday"),
  x("1294090", "[最新|さいしん]", "noun", "latest, newest", "time"),
  x("1305500", "[仕様|しよう]", "noun", "specification; way of doing", "everyday"),
  x("1355710", "[城|しろ]", "noun", "castle", "places"),
  x("1375290", "[性格|せいかく]", "noun", "personality, character", "people"),
  x("1380760", "[製品|せいひん]", "noun", "product, manufactured goods", "shopping"),
  x("1436320", "[提案|ていあん]", "noun", "proposal, suggestion (する: to propose)", "school-work"),
  x("1445130", "[努力|どりょく]", "noun", "effort (する: to make an effort)", "school-work"),
  x("1447440", "[東|ひがし]", "noun", "east", "places"),
  x("1452510", "[同時|どうじ]に", "adverb", "at the same time", "time"),
  x("1500700", "[復活|ふっかつ]", "noun", "revival, comeback (する: to revive)", "everyday"),
  x("1538920", "[唯一|ゆいいつ]", "noun", "only, sole, unique", "language"),
  x("1478200", "[抜|ぬ]ける", "verb", "to come out, to fall out; to be missing", "everyday", "ichidan"),
  x("1430250", "[鳥|とり]", "noun", "bird; chicken (meat)", "nature"),
  x("1589220", "[落|お]ち[着|つ]く", "verb", "to calm down, to settle down", "feelings", "godan"),
  x("1376640", "まさに", "adverb", "exactly, truly", "language"),
  x("1600270", "[乗|の]せる", "verb", "to put on; to give a ride", "travel", "ichidan"),
  // skipped: 1610220 ただす (kana-only, a rare "to verify"; the common ただす is 正す/質す, other entries)
  x("1040060", "ガス", "noun", "gas (fuel); gas (matter)", "home"),
  x("1256750", "[剣|けん]", "noun", "sword", "everyday"),
  x("1420590", "[知識|ちしき]", "noun", "knowledge", "school-work"),
  // skipped: 2082450 [大|だい] (a prefix-like "big, great", not a free word)
  x("1009320", "どんどん", "adverb", "rapidly, steadily, one after another", "everyday"),
  x("1014200", "アイテム", "noun", "item", "shopping"),
  x("1144380", "レース", "noun", "race", "hobbies"),
  x("1192280", "[家庭|かてい]", "noun", "home, household", "home"),
  x("1258200", "[権利|けんり]", "noun", "right, privilege", "everyday"),
  x("1279790", "[構造|こうぞう]", "noun", "structure", "everyday"),
  x("1309650", "[指|ゆび]", "noun", "finger, toe", "body"),
  x("1374190", "[世代|せだい]", "noun", "generation", "people"),
  x("1428240", "[挑戦|ちょうせん]", "noun", "challenge (する: to challenge)", "hobbies"),
  x("1434920", "[停止|ていし]", "noun", "stop, halt (する: to stop)", "everyday"),
  // skipped: 1452400 [同士|どうし] (mostly a suffix: 友達同士)
  x("1468950", "[年代|ねんだい]", "noun", "era, period; decade (the 1990s); age group", "time"),
  x("1544590", "[余裕|よゆう]", "noun", "margin, room to spare", "everyday"),
  x("1583870", "[平均|へいきん]", "noun", "average (する: to average out)", "numbers"),
  x("2648780", "[品|ひん]", "noun", "elegance, class, refinement", "everyday"),
  x("1457200", "[届|とど]く", "verb", "to reach; to be delivered", "everyday", "godan"),
  x("1357990", "[触|ふ]れる", "verb", "to touch; to mention", "everyday", "ichidan"),
  x("1151230", "[悪|あく]", "noun", "evil", "everyday"),
  x("1342050", "[巡|めぐ]る", "verb", "to go around; to revolve around", "travel", "godan"),
  x("1119210", "ベース", "noun", "base, basis; bass guitar", "everyday"),
  x("1400530", "こぐ", "verb", "to row; to pedal", "hobbies", "godan"),
  x("1202260", "[皆様|みなさま]", "noun", "everyone (very polite); ladies and gentlemen", "people"),
  // moved to the lessons (n3-relations/ni-taishite): 1262530 [厳|きび]しい
  x("1019450", "アルバム", "noun", "album", "hobbies"),
  x("1040680", "キー", "noun", "key (keyboard, lock)", "everyday"),
  x("1041920", "キャラクター", "noun", "character (in a story); personality", "hobbies"),
  x("1107800", "ファイル", "noun", "file", "school-work"),
  x("1126140", "マーク", "noun", "mark, symbol (する: to mark)", "everyday"),
  x("1154910", "[闇|やみ]", "noun", "darkness", "nature"),
  x("1212210", "[患者|かんじゃ]", "noun", "patient", "people"),
  x("1223090", "[規模|きぼ]", "noun", "scale, size (of an event, business)", "everyday"),
  // moved to the lessons (n4-plans/hajimeru): 1228560 [急|きゅう]
  // moved to the lessons (n3-reasons/ni-yotte): 1257540 [建物|たてもの]
  x("1310270", "[支配|しはい]", "noun", "rule, control (する: to rule)", "everyday"),
  x("1320970", "[実験|じっけん]", "noun", "experiment (する: to experiment)", "school-work"),
  x("1325680", "[主人公|しゅじんこう]", "noun", "main character, hero", "hobbies"),
  x("1331300", "[周辺|しゅうへん]", "noun", "surrounding area, outskirts", "places"),
  x("1423430", "[中央|ちゅうおう]", "noun", "center, middle", "places"),
  x("1445470", "[土地|とち]", "noun", "land, plot; local area", "places"),
  x("1492570", "[不思議|ふしぎ]", "na-adj", "strange, mysterious", "feelings"),
  x("1513440", "[保険|ほけん]", "noun", "insurance", "everyday"),
  x("1513940", "[保存|ほぞん]", "noun", "saving, preservation (する: to save)", "everyday"),
  // skipped: 1528570 [民|たみ] (rare, literary "the people")
  x("1539280", "[優勝|ゆうしょう]", "noun", "winning the championship (する: to win)", "hobbies"),
  x("1010150", "はっきり", "adverb", "clearly, plainly (する: to be clear)", "language"),
  x("1228170", "[及|およ]ぶ", "verb", "to reach, to extend to", "everyday", "godan"),
  x("1596380", "[総合|そうごう]", "noun", "overall, comprehensive (する: to combine)", "everyday"),
  x("1590820", "[替|か]わる", "verb", "to be replaced, to change places", "everyday", "godan"),
  x("1602150", "[姫|ひめ]", "noun", "princess", "people"),
  x("1414920", "だいぶ", "adverb", "considerably, a lot", "everyday"),
  x("1199720", "[回復|かいふく]", "noun", "recovery (する: to recover)", "body"),
  x("1545820", "[様子|ようす]", "noun", "state, appearance, how things look", "everyday"),
  x("1372630", "ついに", "adverb", "finally, at last", "time"),
  x("1585460", "さて", "conjunction", "well, now then", "language"),
  x("1078040", "チャンス", "noun", "chance, opportunity", "everyday"),
  x("1140990", "リアル", "na-adj", "real, realistic", "everyday"),
  // moved to the lessons (n3-relations/ni-taishite): 1143920 ルール
  x("1272280", "[交通|こうつう]", "noun", "traffic, transportation", "travel"),
  x("1289400", "こんにちは", "interjection", "hello, good afternoon", "greetings"),
  x("1292960", "[再生|さいせい]", "noun", "playback; revival (する: to play back)", "hobbies"),
  // skipped: 1299100 [殺人|さつじん] (violent term: murder)
  x("1321040", "[実行|じっこう]", "noun", "carrying out, execution (する: to carry out)", "everyday"),
  x("1375950", "[政策|せいさく]", "noun", "policy", "everyday"),
  // skipped: 1390420 [戦闘|せんとう] (violent term: battle, combat)
  x("1475910", "[爆発|ばくはつ]", "noun", "explosion (する: to explode)", "everyday"),
  // moved to the lessons (n5-essentials/toki): 1490230 [病気|びょうき]
  x("1533550", "[面倒|めんどう]", "noun", "trouble, bother; troublesome; looking after", "feelings"),
  x("1556040", "[類|るい]", "noun", "kind, sort", "everyday"),
  x("1558800", "[恋愛|れんあい]", "noun", "romantic love, romance (する: to be in a relationship)", "feelings"),
  x("1581400", "[他人|たにん]", "noun", "other people; stranger", "people"),
  // moved to the lessons (n3-relations/to-iu-yori): 1212250 [感|かん]じ
  // moved to the lessons (n5-essentials/comparing): 1252560 [軽|かる]い
  // moved to the lessons (n3-states/stem-kiru): 1012800 やっと
  x("1047880", "ケース", "noun", "case (container); case (instance)", "everyday"),
  x("1070320", "ステージ", "noun", "stage", "hobbies"),
  x("1103270", "パンツ", "noun", "pants, trousers; underpants", "shopping"),
  x("1104780", "ビジネス", "noun", "business", "school-work"),
  x("1117080", "プログラム", "noun", "program; schedule of events", "everyday"),
  x("1143250", "リリース", "noun", "release (する: to release)", "everyday"),
  x("1196970", "[我慢|がまん]", "noun", "patience, endurance (する: to put up with)", "feelings"),
  x("1255060", "[血|ち]", "noun", "blood", "body"),
  // moved to the lessons (n3-time/goto-oki-ni): 1333450 [週|しゅう]
  x("1335590", "[獣|けもの]", "noun", "beast, wild animal", "nature"),
  x("1419950", "[段階|だんかい]", "noun", "stage, step, level", "everyday"),
  x("1457040", "[突然|とつぜん]", "adverb", "suddenly; sudden", "time"), // pos: was noun
  // moved to the lessons (n3-degree/negative-adverbs): 1509480 [別|べつ]に
  x("1546550", "[葉|は]", "noun", "leaf", "nature"),
  x("1578700", "[工場|こうじょう]", "noun", "factory", "places"),
  // moved to the lessons (n4-seeming/to-iu): 1600160 [値段|ねだん]
  x("1191680", "[嫁|よめ]", "noun", "bride; daughter-in-law; (casual) my wife", "people"),
  // moved to the lessons (n3-attitude/koto-ni-natte-iru): 1369900 ごみ
  x("1324520", "[弱|よわ]い", "i-adj", "weak", "everyday"),
  x("1324320", "もしくは", "conjunction", "or (formal, written)", "language"),
  x("1070830", "ストーリー", "noun", "story, plot", "hobbies"),
  // moved to the lessons (n3-degree/hodo): 1483190 [悲|かな]しい
  x("1007070", "それら", "pronoun", "those, they (things)", "language"),
  x("1021940", "イラスト", "noun", "illustration", "hobbies"),
  x("1077250", "ダンス", "noun", "dance (する: to dance)", "hobbies"),
  x("1096970", "バー", "noun", "bar (drinking); bar (rod)", "places"),
  x("1157760", "[異常|いじょう]", "na-adj", "abnormal, unusual", "everyday"),
  x("1164510", "[一体|いったい]", "adverb", "what on earth, ever (in questions)", "language"),
  x("1219110", "[基地|きち]", "noun", "base (military, expedition)", "places"),
  x("1237160", "[教授|きょうじゅ]", "noun", "professor", "school-work"),
  x("1310150", "[支持|しじ]", "noun", "support, backing (する: to support)", "everyday"),
  x("1333750", "[集中|しゅうちゅう]", "noun", "concentration (する: to concentrate)", "school-work"),
  x("1345430", "[女優|じょゆう]", "noun", "actress", "people"),
  // skipped: 1349820 [昭和|しょうわ] (era name, a proper noun; added in batch 10 at the owner's choice)
];
