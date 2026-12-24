/**
 * The cloze deck's hand-reviewed data (E5), keyed by card id ("unit/lesson#hash", lib/cloze-cards.ts clozeId),
 * each with its line beside it. Lines are also left out by rule (lib/cloze-cards.ts): pair lines whose other side
 * fits the same gap, lines with several highlights, highlights covering most of the line, and the kana lessons.
 */

/** Lines left out by hand: another answer is equally right, or the line doesn't test what its lesson teaches. */
export const CLOZE_EXCLUSIONS: Record<string, string> = {
  // その [本|ほん] ＿＿ [昨日|きのう] [読|よ]んだ。 (は)
  "word-order/topic-comment#1hp5wdf": "を also fits “I read that book yesterday”.",
  // この [町|まち] ＿＿ [静|しず]か です。 (は)
  "particles/wa-topic#49hyv3": "が also fits “This town is quiet”.",
  // [弟|おとうと] ＿＿ [好|す]き な [歌|うた] (が)
  "particles/wa-vs-ga#v14nhi": "の also fits in a describing clause (弟の好きな歌).",
  // [家|いえ] ＿＿ [出|で]る。 (を)
  "particles/wo-object#1tb44dt": "から also fits “leave the house” (家から出る).",
  // [夜|よる] [九時|くじ] ＿＿ です。 (まで)
  "particles/kara-made#1hklyup": "“Nine in the evening” doesn't say “until”; only the dialogue gives まで.",
  // [十時|じゅうじ] ＿＿ です。 (から)
  "particles/kara-made#1q0f3th": "“At ten” doesn't say “from”; only the dialogue gives から.",
  // ＿＿ [電車|でんしゃ] が [便利|べんり] です。 ([日本|にほん] は)
  "word-order/topic-comment#1cztdb9": "日本では also fits “Trains are convenient in Japan”.",
  // ＿＿ [電車|でんしゃ] が [便利|べんり] だ よ。 ([日本|にほん] は)
  "word-order/topic-comment#ww2spr": "日本では also fits “Trains are convenient in Japan”.",
  // すみません、 ＿＿ は いくら です か？ (それ)
  "grammar/kosoado#nuh6ou": "あれ also fits “How much is that?”; the English doesn't say where the thing is.",
  // ＿＿ は [五千円|ごせんえん] です。 (あれ)
  "grammar/kosoado#azqce4": "それ also fits “That one's 5,000 yen”.",
  // ＿＿ は [学生|がくせい] です か？ (あなた)
  "culture/avoid-anata#1vlsxhu": "Any name or title fits, and the lesson teaches avoiding あなた, not using it.",
  // ＿＿ は [学生|がくせい] です か？ ([田中|たなか]-さん)
  "culture/avoid-anata#1tm2qiv": "Any name or title fits “Are you a student?”.",
  // わざわざ ＿＿。 (すみません)
  "culture/sumimasen#1ou0qwj": "ありがとう(ございます) also fits “Thank you for going to all that trouble”.",
  // [!私|わたし] は ＿＿ が [!好|す]き です。 (コーヒー)
  "start/three-scripts#3zf6ea": "three-scripts shows the scripts and teaches neither word; the learner hasn't met kana yet.",
  // ＿＿ を [!勉強|べんきょう] して います。 ([!日本語|にほんご])
  "start/three-scripts#3xgh1b": "three-scripts shows the scripts and teaches neither word; the learner hasn't met kana yet.",
  // [夏休|なつやす]み ＿＿ どこか [行|い]きました か？ (に)
  "particles/ni-target#12v2wwu": "は also fits (夏休みはどこか行きましたか？).",
  // [帰|かえ]＿＿ (る), and the same for 入る, 走る, 知る and 切る
  "verbs/verb-groups#1h7fwx5": "The gap is the dictionary ending る, which the English gives away; the card tests nothing.",
  "verbs/verb-groups#owvqls": "The gap is the dictionary ending る, which the English gives away; the card tests nothing.",
  "verbs/verb-groups#15s6ws4": "The gap is the dictionary ending る, which the English gives away; the card tests nothing.",
  "verbs/verb-groups#qokyqk": "The gap is the dictionary ending る, which the English gives away; the card tests nothing.",
  "verbs/verb-groups#rrvmw4": "The gap is the dictionary ending る, which the English gives away; the card tests nothing.",
  // [変|か]え＿＿ (ます)
  "verbs/verb-groups#1ler4ia": "The gap is the ending ます alone, which the English gives away; the card tests nothing.",
  // [電話|でんわ]＿＿ です。 and three more: the answer is the kanji 中
  "suffixes/chuu-juu#alelyp": "Typing ちゅう or じゅう gives the kanji 中, so the card can't test the reading the lesson teaches.",
  "suffixes/chuu-juu#8bu5y3": "Typing ちゅう or じゅう gives the kanji 中, so the card can't test the reading the lesson teaches.",
  "suffixes/chuu-juu#17adcuf": "Typing ちゅう or じゅう gives the kanji 中, so the card can't test the reading the lesson teaches.",
  "suffixes/chuu-juu#at5bm6": "Typing ちゅう or じゅう gives the kanji 中, so the card can't test the reading the lesson teaches.",
  "suffixes/chuu-juu#1o4hs3y": "Typing ちゅう or じゅう gives the kanji 中, so the card can't test the reading the lesson teaches.",
  "suffixes/chuu-juu#1pznjnw": "Typing ちゅう or じゅう gives the kanji 中, so the card can't test the reading the lesson teaches.",
  // [映画|えいが] ＿＿ [好|す]き です。 (が)
  "n5-essentials/no-nominaliser#deq20n": "は also fits “I like films” (映画は好きです).",
  // [田中|たなか]-さん は たぶん [来|こ]ない ＿＿。 (でしょう)
  "n5-essentials/deshou#upouy9": "たぶん already says “probably”, so です also fits (来ないです).",
  // たぶん [電車|でんしゃ] の [中|なか] ＿＿。 (でしょう)
  "n5-essentials/deshou#130ktxv": "たぶん already says “probably”, so です also fits (電車の中です).",
  // この [時計|とけい] は ＿＿ [高|たか]い です。 (とても)
  "n5-essentials/sugiru#knkjpy": "すごく and other words for “very” fit too.",
  // この [薬|くすり] を [飲|の]＿＿、 [元気|げんき] に なります よ。 (めば), and the other ば gaps where たら and と fit
  // as well (a natural result, directions): the card would only check that some “if” was formed.
  "n4-conditions/ba#x21e62": "たら and と fit as well, so the card can't test ば.",
  "n4-conditions/ba#10ji0w4": "たら and と fit as well, so the card can't test ば.",
  // [毎日|まいにち] [勉強|べんきょう] ＿＿、 [日本語|にほんご] が [上手|じょうず] に なります よ。 (すれば), and its casual line
  "n4-conditions/ba#10qx5lu": "たら and と fit as well, so the card can't test ば.",
  "n4-conditions/ba#axxo24": "たら and と fit as well, so the card can't test ば.",
  // [早|はや]く [寝|ね]＿＿、 [明日|あした] [起|お]きられません よ。 (なければ)
  "n4-conditions/ba#1rn5t6o": "たら and と fit as well, so the card can't test ば.",
  // あの [角|かど] を [右|みぎ] に [曲|ま]が＿＿、 すぐ です よ。 (れば)
  "n4-conditions/ba#125wv8u": "たら and と fit as well, so the card can't test ば.",
  // [急|いそ]＿＿、 [電車|でんしゃ] に [乗|の]れます よ。 (げば), and its casual line
  "n4-conditions/conditionals-compared#13jpp34": "たら and と fit as well, so the card can't test ば.",
  "n4-conditions/conditionals-compared#1pvn8ja": "たら and と fit as well, so the card can't test ば.",
  // [一時間|いちじかん] [待|ま]った ＿＿、 [彼|かれ] は [来|き]ません でした。 (のに), and its casual line
  "n4-conditions/noni#1yz4a1z": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  "n4-conditions/noni#19mf467": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  // この [店|みせ] は [安|やす]い ＿＿、 おいしい です。 (のに), and its casual line
  "n4-conditions/noni#1lia4ib": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  "n4-conditions/noni#1dr61j0": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  // [傘|かさ] を [持|も]って いる ＿＿、 [使|つか]わない ん です か？ (のに), and its casual line
  "n4-conditions/noni#1qjwck2": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  "n4-conditions/noni#1dbwvqs": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  // [待|ま]って いた ＿＿… (のに)
  "n4-conditions/noni#u5yxfd": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  // え、 [昨日|きのう]、 [来|く]る って [言|い]って いた ＿＿… (のに)
  "n4-conditions/noni#a2mh5c": "けど also fits; only the English (“still”, “and yet”) points to のに.",
  // [今日|きょう] は [雨|あめ] だ ＿＿、 [家|いえ] に いよう。 (し), and its polite line
  "n4-conditions/shi#29khod": "から also fits “It's raining today, so let's stay in”.",
  "n4-conditions/shi#18043h9": "から also fits “It's raining today, so let's stay in”.",
  // [時間|じかん] も ない ＿＿、 タクシー で [行|い]きましょう。 (し), and its casual line
  "n4-conditions/shi#al1db1": "から also fits.",
  "n4-conditions/shi#evu0u5": "から also fits.",
  // あの [店|みせ] は [安|やす]い し、 おいしい ＿＿、 いつも [人|ひと] が [多|おお]い です。 (し), and its casual line
  "n4-conditions/shi#1fh56kc": "から also fits.",
  "n4-conditions/shi#1nuzrm8": "から also fits.",
  // [頭|あたま] も [痛|いた]い ＿＿、 [今日|きょう] は [早|はや]く [帰|かえ]ります。 (し), and its casual line
  "n4-conditions/shi#hhtz4k": "から also fits.",
  "n4-conditions/shi#17zy3ey": "から also fits.",
  // [駅|えき] から [近|ちか]い し、 [広|ひろ]い ＿＿。 (し): an answer to どうして
  "n4-conditions/shi#19zygtf": "から also fits.",
  // [病院|びょういん] に [行|い]っ＿＿？ (たら どう), and [一度|いちど] [先生|せんせい] に [相談|そうだん] し＿＿？: their polite twins
  // gap the same line, and the casual card can't name its register (the English is the same).
  "n4-conditions/advice#1bjjq1h": "Its polite line has the same English, so たらどうですか fits as well and the card can't name a register.",
  "n4-conditions/advice#opfax0": "Its polite line has the same English, so たらどうですか fits as well and the card can't name a register.",
  // この ナイフ は パン を [切|き]る ＿＿ [使|つか]います。 (のに), and its casual line
  "n4-plans/noni-purpose#160a47b": "ために (N3) also fits “I use this knife for cutting bread”.",
  "n4-plans/noni-purpose#130p8mq": "ために (N3) also fits “I use this knife for cutting bread”.",
  // この [仕事|しごと] を する ＿＿ [日本語|にほんご] が [必要|ひつよう] です か？ (のに), and its casual line
  "n4-plans/noni-purpose#2w5q2c": "ために (N3) also fits “Do you need Japanese to do this job?”.",
  "n4-plans/noni-purpose#uej4sn": "ために (N3) also fits “Do you need Japanese to do this job?”.",
  // [卵|たまご] を [焼|や]く ＿＿ [使|つか]う ん だ よ。 (のに)
  "n4-plans/noni-purpose#q1qkhk": "ために (N3) also fits “It's for frying eggs”.",
  // [駅|えき] まで [走|はし]った ＿＿、 [間|ま]に[合|あ]いません でした。 (のに)
  "n4-plans/noni-purpose#1xzqu91": "けど also fits, and it's the “even though” のに, not this lesson's.",
  // [遅|おく]れない ＿＿ ね。 (よう に して)
  "n4-plans/you-ni-suru-naru#gcwr98": "で also fits: 遅れないでね (don't be late).",
  // [今日|きょう] は [早|はや]く [寝|ね]＿＿。 (よう と [思|おも]う), and its polite line
  "n4-plans/you-to-omou#wwo8cj": "よう alone also fits “I think I'll get to bed early” (寝よう).",
  "n4-plans/you-to-omou#xc1aes": "ます also fits “I think I'll get to bed early” (寝ます).",
  // [来週|らいしゅう] の [土曜日|どようび] は [友達|ともだち] と [会|あ]う ＿＿ が ある。 ([予定|よてい]), and its polite line
  "n4-plans/you-to-omou#1ggrnaa": "やくそく (a promise to meet) also fits.",
  "n4-plans/you-to-omou#1hcckto": "やくそく (a promise to meet) also fits.",
  // [今夜|こんや] は ＿＿ が ある から、 [行|い]けない。 ([予定|よてい]), and its polite line
  "n4-plans/you-to-omou#1vsurl3": "用事 and 約束 also fit “I've got plans tonight”.",
  "n4-plans/you-to-omou#rinjd9": "用事 and 約束 also fit “I've got plans tonight”.",
  // [来月|らいげつ]、 [京都|きょうと] に [行|い]く ＿＿ です。 ([予定|よてい])
  "n4-plans/you-to-omou#sj2i6d": "つもり also fits; the pair's point is the contrast.",
  // [来月|らいげつ]、 [京都|きょうと] に [行|い]＿＿。 (こう と [思|おも]って います)
  "n4-plans/you-to-omou#1xs2nck": "きます and くつもりです also fit; the pair's point is the contrast.",
  // いい ね。 [僕|ぼく] は [家|いえ] で ゆっくり する ＿＿。 (つもり)
  "n4-plans/you-to-omou#19boaqy": "予定 also fits, and つもり is another lesson's point.",
  // [宿題|しゅくだい] は もう [全部|ぜんぶ] やって ＿＿。 (しまいました)
  "n4-plans/te-shimau#mmherj": "あります and おきました also fit “I've already done all my homework”.",
  // [宿題|しゅくだい] は もう [全部|ぜんぶ] やっ＿＿。 (ちゃった): its casual line
  "n4-plans/te-shimau#o6x2m6": "た also fits “I've already done all my homework” (やった).",
  // この [本|ほん]、 [一日|いちにち] で [読|よ]ん＿＿。 (じゃった)
  "n4-plans/te-shimau#1aw374l": "だ also fits: 読んだ.",
  // [会議|かいぎ] に [遅|おく]れ＿＿、 ごめん。 (ちゃって)
  "n4-plans/te-shimau#9vwo3l": "て also fits: 遅れて、ごめん.",
  // [今日中|きょうじゅう] に [洗濯|せんたく] を して ＿＿。 (しまおう), and its polite line
  "n4-plans/te-shimau#mwfgh5": "おこう (ておく) also fits “Let's get the washing done today”.",
  "n4-plans/te-shimau#1c3qpif": "おきましょう (ておく) also fits “Let's get the washing done today”.",
  // [宿題|しゅくだい] を [忘|わす]れ＿＿。 (ました)
  "n4-plans/te-shimau#ifnsr5": "The pair's plain side: ちゃった and てしまいました fit too, and it doesn't test てしまう.",
  // [宿題|しゅくだい] を [忘|わす]れて ＿＿。 (しまいました): the pair's other side
  "n4-plans/te-shimau#1efbfny": "きました also fits “I'm afraid I've forgotten my homework” (忘れてきました).",
  // [授業|じゅぎょう] の [前|まえ] に、 この ページ を [読|よ]んで ＿＿ ください。 (おいて), and its casual line
  "n4-plans/te-oku#p7bnuf": "読んでください alone says “Please read this page”; みて fits too.",
  "n4-plans/te-oku#adozxs": "で also fits: 読んでね (please read it).",
  // その まま に して ＿＿ ください。 (おいて), and its casual line
  "n4-plans/te-oku#1rb6twe": "そのままにしてください says the same, so nothing in the hint calls for おいて.",
  "n4-plans/te-oku#o2a1ec": "て also fits: そのままにして.",
  // [使|つか]った お[皿|さら] は、 [後|あと] で [洗|あら]う から、 そこ に [置|お]いて ＿＿。 (おいて), and its polite line
  "n4-plans/te-oku#1p8oywj": "ね also fits: そこに置いてね.",
  "n4-plans/te-oku#1i9jirm": "置いてください alone says “Leave the plates there”.",
  // [切符|きっぷ] を [買|か]い＿＿。 (ました), and the pair's other side
  "n4-plans/te-oku#x346w3": "The pair's plain side: it doesn't test ておく.",
  "n4-plans/te-oku#zb24h7": "あります (てある) also fits “I've got the tickets in”.",
  // ホテル は もう [予約|よやく] して ＿＿。 (あります), and its casual line
  "n4-plans/te-aru#1us35nn": "います (予約しています) also fits “The hotel's already booked”.",
  "n4-plans/te-aru#1qr7kg1": "いる (予約してるよ) also fits “The hotel's already booked”.",
  // [飲|の]み[物|もの] は テーブル の [上|うえ] に [並|なら]べて ＿＿。 (あります)
  "n4-plans/te-aru#10vdkl": "おきました (ておく) also fits after は.",
  // [部屋|へや] の エアコン は もう つけて ＿＿。 (あります)
  "n4-plans/te-aru#1fbyuh9": "おきました and います also fit after は.",
  // [新|あたら]しい ラーメン[屋|や] に [行|い]って ＿＿。 (みました)
  "n4-plans/te-miru#z7uqjx": "きました (went there) also fits “I tried the new ramen place”.",
  // [新|あたら]しい ラーメン[屋|や] に [行|い]って ＿＿。 (みた)
  "n4-plans/te-miru#eb9uck": "きた (went there) also fits “I tried the new ramen place”.",
  // [駅|えき] の [前|まえ] の [店|みせ] で カレー を [食|た]べ＿＿。 (ました)
  "n4-plans/te-miru#13km446": "The pair's plain side: てみました fits too, and it doesn't test てみる.",
  // [作|つく]り[方|かた] を [母|はは] に [聞|き]いて ＿＿ ね。 (みる)
  "n4-plans/te-miru#9vcfuh": "おく (ておく) also fits “I'll ask my mum”.",
  // [増|ふ]えて ＿＿ でしょう。 (いく)
  "n4-plans/te-iku-kuru#1xy2a8j": "くる also fits: 増えてくるでしょう (will start to grow).",
  // これ から [日本|にほん] に [来|く]る [人|ひと] は [増|ふ]えて ＿＿ だろう。 (いく), the casual line
  "n4-plans/te-iku-kuru#poad4n": "くる also fits: 増えてくるだろう (will start to grow).",
  // [明日|あした] の パーティー、 [何|なに] か [持|も]って ＿＿ か？ (いこう)
  "n4-plans/te-iku-kuru#18ckhhx": "こよう (持ってこようか) also fits “Shall I bring something to tomorrow's party?”.",
  // [分|わ]かった。 [妹|いもうと] も [連|つ]れて ＿＿ も いい？ (いって)
  "n4-plans/te-iku-kuru#12own3x": "きて also fits: asked of the host, 連れてきてもいい？ is as natural.",
  // [今|いま]、 [家|いえ] に [着|つ]いた ＿＿。 (ところ です), and its casual line
  "n4-plans/tokoro#17wmb4m": "ばかり also fits “I've just got home”.",
  "n4-plans/tokoro#1vfz4vw": "ばかり also fits “I've just got home”.",
  // [映画|えいが] が [始|はじ]まった ＿＿。 (ところ です)
  "n4-plans/tokoro#86ath0": "ばかり also fits “The film's just started”.",
  // [昼|ひる]ご[飯|はん] を [食|た]べた ＿＿ だ から (ところ)
  "n4-plans/tokoro#jc7bf1": "ばかり also fits “I've just had lunch, so I'm fine”.",
  // [昼|ひる]ご[飯|はん] を [食|た]べた ＿＿ です から (ところ)
  "n4-plans/tokoro#vsiar3": "ばかり also fits “I've just had lunch, so I'm fine”.",
  // はい、 [焼|や]いた ＿＿ です よ。 (ばかり)
  "n4-plans/ta-bakari#1ja72cl": "ところ also fits “it's fresh out of the oven”.",
  // [暗|くら]く なる ＿＿ [家|いえ] に [着|つ]きたい。 (まで に)
  "n4-plans/made-ni-aida#osdsm1": "前に also fits “by the time it gets dark”.",
  // [暗|くら]く なる ＿＿ [家|いえ] に [着|つ]きたい です。 (まで に)
  "n4-plans/made-ni-aida#196j0h3": "前に also fits “by the time it gets dark”.",
  // [料理|りょうり] を [作|つく]って いる ＿＿、 [子供|こども]たち は … いました。 ([間|あいだ])
  "n4-plans/made-ni-aida#chv56f": "とき also fits “While I was cooking”.",
  // [料理|りょうり] を [作|つく]って いる ＿＿、 [子供|こども]たち は … いた。 ([間|あいだ])
  "n4-plans/made-ni-aida#1sndmss": "とき also fits “While I was cooking”.",
  // [弟|おとうと] が いない ＿＿、 … [食|た]べちゃった。 ([間|あいだ] に)
  "n4-plans/made-ni-aida#1eyyslt": "ときに also fits “while he wasn't around”.",
  // [弟|おとうと] が いない ＿＿、 … しまいました。 ([間|あいだ] に)
  "n4-plans/made-ni-aida#7w42h6": "ときに also fits “while he wasn't around”.",
  // [彼|かれ] が [話|はな]して いる ＿＿、 [私|わたし] は [寝|ね]て しまいました。 ([間|あいだ] に)
  "n4-plans/made-ni-aida#653rzr": "とき and ときに also fit “I fell asleep while he was talking”.",
  // [今日|きょう] [帰|かえ]る ＿＿ やって おきます。 (まで に)
  "n4-plans/made-ni-aida#1spnntt": "前に also fits “before I go home today”.",
  // [待|ま]って いる ＿＿、 この [雑誌|ざっし] を … ([間|あいだ]), and its casual line
  "n4-plans/made-ni-aida#16y1xmt": "とき also fits “while you wait”.",
  "n4-plans/made-ni-aida#mohb0x": "とき also fits “while you wait”.",
  // [彼|かれ] が [話|はな]して いる ＿＿、 [私|わたし] は ずっと [聞|き]いて いました。 ([間|あいだ])
  "n4-plans/made-ni-aida#1quu6gv": "とき also fits “I listened the whole time he was talking”.",
  // [日本|にほん] に いる ＿＿、 [一度|いちど] [京都|きょうと] に … ([間|あいだ] に), and its casual line
  "n4-plans/made-ni-aida#1gkzcek": "ときに also fits “While I'm in Japan”.",
  "n4-plans/made-ni-aida#1l0b2zc": "ときに also fits “While I'm in Japan”.",
  // [砂糖|さとう] が ＿＿、 [困|こま]りました。 (なくて)
  "n4-plans/naide-zuni#1gaabz9": "なかったから and なかったので also fit “There was no sugar, so I was stuck”.",
  // n4-giving-voice/sonkeigo and kenjougo: every gap is a keigo verb, and the plain polite verb (言います, います, あります) fits it too.
  "n4-giving-voice/sonkeigo#17mwjyw": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#1q5s4iv": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#1b7xpp0": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#i78opy": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#1j4rvnm": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#1szw7kl": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#1s41wmh": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#hgt96u": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#1v9ttwy": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/sonkeigo#1ty2uq5": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#8qhahe": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#1huluwt": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#28q667": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#134ojia": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#1g2f72g": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#12nvag4": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#1y0syiy": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#14psxoq": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#3lno4q": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#5oil2s": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#cucoy0": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#1uhwxcx": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#rdiwi": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#1mt8yyj": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  "n4-giving-voice/kenjougo#mhwduq": "the plain polite verb fits too; keigo is drilled by the quiz and the conjugation trainer's honorific and humble forms.",
  // どう ＿＿。 [最近|さいきん] [忙|いそが]しい みたい だ よ。 (かな)
  "n4-seeming/kana#ssz5c8": "どうだろう fits “Hard to say” as well.",
  // Purpose, cause and reasons (unit 十四)
  // [事故|じこ] が あった ＿＿、 [道|みち] が [混|こ]んで います。 (ため に)
  "n3-reasons/tame-ni#sk9jt2": "ので and から also fit the cause after a verb; only the formality differs.",
  // [町|まち] の [人口|じんこう] が [増|ふ]えた ＿＿、 [新|あたら]しい [学校|がっこう] が できました。 (ため に)
  "n3-reasons/tame-ni#1tuxfva": "ので and から also fit the cause after a verb; only the formality differs.",
  // [早|はや]く [着|つ]いた ＿＿、 [一時間|いちじかん] [待|ま]ちました。 (ため に)
  "n3-reasons/tame-ni#1lv78rn": "ので and から also fit the cause after a verb; only the formality differs.",
  // [早|はや]く [着|つ]く ＿＿、 タクシー に [乗|の]りました。 (ため に)
  "n3-reasons/tame-ni#446e9o": "ように also fits “so as to get there early” (早く着くように).",
  // [昨日|きのう] は [大雨|おおあめ] でした。 ＿＿、 [多|おお]く の [電車|でんしゃ] が [遅|おく]れました。 (その ため)
  "n3-reasons/tame-ni#19xbatl": "だから and それで also fit “because of that” between two sentences.",
  // この [町|まち] は [駅|えき] から [遠|とお]い です。 ＿＿、 [車|くるま] が ない と [不便|ふべん] です。 (その ため)
  "n3-reasons/tame-ni#104ikub": "だから and それで also fit “because of that” between two sentences.",
  // [友達|ともだち] が [手伝|てつだ]って くれた ＿＿、 [掃除|そうじ] が [早|はや]く [終|お]わった。 (おかげ で)
  "n3-reasons/okage-sei#zzmr01": "から and ので also fit the cause after a verb or adjective; only the credit differs.",
  // [友達|ともだち] が [手伝|てつだ]って くれた ＿＿、 [掃除|そうじ] が [早|はや]く [終|お]わりました。 (おかげ で)
  "n3-reasons/okage-sei#14imqp5": "から and ので also fit the cause after a verb or adjective; only the credit differs.",
  // [駅|えき] が [近|ちか]い ＿＿、 [通勤|つうきん] が [楽|らく] です。 (おかげ で)
  "n3-reasons/okage-sei#ngnx8k": "から and ので also fit the cause after a verb or adjective; only the credit differs.",
  // [合格|ごうかく] した よ！ ノート を [貸|か]して くれた ＿＿ よ。 ありがとう。 (おかげ だ)
  "n3-reasons/okage-sei#wk0anl": "から and ので also fit the cause after a verb or adjective; only the credit differs.",
  // [寝坊|ねぼう] した ＿＿、 [会議|かいぎ] に [遅|おく]れました。 (せい で)
  "n3-reasons/okage-sei#1qd01l4": "ので and から also fit the cause after a verb or adjective; only the blame differs.",
  // [寝坊|ねぼう] した ＿＿、 [会議|かいぎ] に [遅|おく]れた。 (せい で)
  "n3-reasons/okage-sei#58hgmf": "ので and から also fit the cause after a verb or adjective; only the blame differs.",
  // [部屋|へや] が [狭|せま]い ＿＿、 [机|つくえ] が [置|お]けない。 (せい で)
  "n3-reasons/okage-sei#1c0prpv": "ので and から also fit the cause after a verb or adjective; only the blame differs.",
  // [部屋|へや] が [狭|せま]い ＿＿、 [机|つくえ] が [置|お]けません。 (せい で)
  "n3-reasons/okage-sei#1we2w2f": "ので and から also fit the cause after a verb or adjective; only the blame differs.",
  // よかった！ [私|わたし] は [前|まえ] の [日|ひ] に [寝|ね]なかった ＿＿、 [全然|ぜんぜん] だめ だった… (せい で)
  "n3-reasons/okage-sei#k8dz6e": "ので and から also fit the cause after a verb or adjective; only the blame differs.",
  // [地震|じしん] ＿＿、 [多|おお]く の [建物|たてもの] が [壊|こわ]れました。 (によって)
  "n3-reasons/ni-yotte#1sk4zle": "で also fits the cause or means, as the lesson's pair says.",
  // [雪|ゆき] ＿＿ [電車|でんしゃ] の [遅|おく]れ が [出|で]て います。 (による)
  "n3-reasons/ni-yotte#r12czh": "で also fits the cause or means, as the lesson's pair says.",
  // [試験|しけん] の [結果|けっか] は メール ＿＿ [知|し]らせます。 (によって)
  "n3-reasons/ni-yotte#lkwnu0": "で also fits the cause or means, as the lesson's pair says.",
  // この [問題|もんだい] は [話|はな]し[合|あ]い ＿＿ [決|き]まりました。 (によって)
  "n3-reasons/ni-yotte#1r2hyy5": "で also fits the cause or means, as the lesson's pair says.",
  // インターネット ＿＿ [買|か]い[物|もの] が [増|ふ]えて います。 (による)
  "n3-reasons/ni-yotte#1d9d7o7": "での also fits (インターネットでの買い物).",
  // [窓|まど] が [開|あ]いて いる。 [寒|さむ]い ＿＿。 (わけ だ)
  "n3-reasons/wake-da#8i6ui": "はずだ can also say “no wonder”.",
  // [窓|まど] が [開|あ]いて います。 [寒|さむ]い ＿＿。 (わけ です)
  "n3-reasons/wake-da#1yg0dy8": "はずだ can also say “no wonder”.",
  // [彼|かれ] は [十年|じゅうねん] も [日本|にほん] に [住|す]んで いた ん です か？ [日本語|にほんご] が [上手|じょうず] な ＿＿ ね。 (わけ です)
  "n3-reasons/wake-da#1awzdd5": "はずだ can also say “no wonder”.",
  // [彼|かれ] は [十年|じゅうねん] も [日本|にほん] に [住|す]んで いた の？ [日本語|にほんご] が [上手|じょうず] な ＿＿ ね。 (わけ だ)
  "n3-reasons/wake-da#1coaqax": "はずだ can also say “no wonder”.",
  // [毎晩|まいばん] [三時|さんじ] まで ゲーム を して いる の？ [眠|ねむ]い ＿＿ よ。 (わけ だ)
  "n3-reasons/wake-da#ecrj2x": "はずだ can also say “no wonder”.",
  // [毎晩|まいばん] [三時|さんじ] まで ゲーム を して いる ん です か？ [眠|ねむ]い ＿＿ よ。 (わけ です)
  "n3-reasons/wake-da#w0rc7": "はずだ can also say “no wonder”.",
  // [駅|えき] の [前|まえ] に [大|おお]きい [会社|かいしゃ] が できた。 だから [朝|あさ] の [電車|でんしゃ] が [混|こ]んで いる ＿＿。 (わけ だ)
  "n3-reasons/wake-da#9bm4yd": "はずだ can also say “no wonder”.",
  // [駅|えき] の [前|まえ] に [大|おお]きい [会社|かいしゃ] が できました。 だから [朝|あさ] の [電車|でんしゃ] が [混|こ]んで いる ＿＿。 (わけ です)
  "n3-reasons/wake-da#pqzlww": "はずだ can also say “no wonder”.",
  // [会議|かいぎ] に [山田|やまだ]-さん が いません ね。 [今日|きょう] は [休|やす]み な ＿＿。 (わけ です)
  "n3-reasons/wake-da#16zzy8n": "はずです also fits: “he must be off today” reads as a conclusion too.",
  // [山田|やまだ]-さん は [今日|きょう] [休|やす]み です。 だから [会議|かいぎ] に [来|こ]ない ＿＿。 (はず です)
  "n3-reasons/wake-da#ps97m1": "わけです also fits, as the lesson's pair says.",
  // [一日|いちにち] [二時間|にじかん] なら、 [一週間|いっしゅうかん] で [十四時間|じゅうよじかん] ＿＿。 (と いう わけ だ)
  "n3-reasons/wake-da#14egdv7": "だ (です) alone also fits “makes fourteen hours a week”.",
  // [一日|いちにち] [二時間|にじかん] なら、 [一週間|いっしゅうかん] で [十四時間|じゅうよじかん] ＿＿。 (と いう わけ です)
  "n3-reasons/wake-da#13l0lvj": "だ (です) alone also fits “makes fourteen hours a week”.",
  // こんな [難|むずか]しい [問題|もんだい]、 [私|わたし] に [解|と]ける ＿＿。 (わけ が ない)
  "n3-reasons/wake-dewa-nai#1bf2zph": "はずがない also fits “there's no way”, as the lesson says.",
  // こんな [難|むずか]しい [問題|もんだい]、 [私|わたし] に [解|と]ける ＿＿。 (わけ が ありません)
  "n3-reasons/wake-dewa-nai#1oqqsif": "はずがない also fits “there's no way”, as the lesson says.",
  // [一週間|いっしゅうかん] で [英語|えいご] が [話|はな]せる よう に なる ＿＿。 (わけ が ない)
  "n3-reasons/wake-dewa-nai#14afro": "はずがない also fits “there's no way”, as the lesson says.",
  // [一週間|いっしゅうかん] で [英語|えいご] が [話|はな]せる よう に なる ＿＿。 (わけ が ありません)
  "n3-reasons/wake-dewa-nai#1levbrs": "はずがない also fits “there's no way”, as the lesson says.",
  // あの [店|みせ] の ラーメン が まずい ＿＿。 いつも たくさん の [人|ひと] が [並|なら]んで いる ん だ から。 (わけ が ない)
  "n3-reasons/wake-dewa-nai#123d6e2": "はずがない also fits “there's no way”, as the lesson says.",
  // そんな [高|たか]い [車|くるま]、 [買|か]える ＿＿ よ。 (わけ ない)
  "n3-reasons/wake-dewa-nai#31t0ul": "はずがない also fits “there's no way”, as the lesson says.",
  // そんな [高|たか]い [車|くるま]、 [買|か]える ＿＿ よ。 (わけ が ありません)
  "n3-reasons/wake-dewa-nai#180fwuj": "はずがない also fits “there's no way”, as the lesson says.",
  // [熱|ねつ] が ある けど、 [今日|きょう] は ＿＿。 ([休|やす]めない)
  "n3-reasons/wake-ni-wa-ikanai#tyzcn2": "休むわけにはいかない, the pair's other side, also fits.",
  // Time and change (unit 十五)
  // [学生|がくせい] の ＿＿、 たくさん [本|ほん] を [読|よ]んで おいた ほう が いい よ。 (うち に)
  "n3-time/uchi-ni#1jth6k0": "[間|あいだ]に also fits “while you're still a student” (学生の間に).",
  // [学生|がくせい] の ＿＿、 たくさん [本|ほん] を [読|よ]んで おいた ほう が いい です よ。 (うち に)
  "n3-time/uchi-ni#a1yfmc": "[間|あいだ]に also fits “while you're still a student” (学生の間に).",
  // そう なん だ。 じゃあ、 [東京|とうきょう] に いる ＿＿、 [一緒|いっしょ] に [飲|の]み に [行|い]こう よ。 (うち に)
  "n3-time/uchi-ni#1fwoala": "[間|あいだ]に also fits “while you're still in Tokyo” (東京にいる間に).",
  // The "while still …" cards where 間に is just as natural are out. The ない-form "before …" cards stay: the English says
  // "before", which 間に ("while") doesn't translate, and 温かいうちに is the idiomatic way to say it.
  // [覚|おぼ]えて いる ＿＿、 メモ して おこう。 (うち に)
  "n3-time/uchi-ni#x9ludm": "[間|あいだ]に also fits “while I still remember it” (覚えている間に).",
  // [覚|おぼ]えて いる ＿＿、 メモ して おきます。 (うち に)
  "n3-time/uchi-ni#1pmo7d5": "[間|あいだ]に also fits “while I still remember it” (覚えている間に).",
  // [若|わか]い ＿＿、 たくさん の [国|くに] へ [行|い]って みたい。 (うち に)
  "n3-time/uchi-ni#x63tl7": "[間|あいだ]に also fits “while I'm still young” (若い間に).",
  // [若|わか]い ＿＿、 たくさん の [国|くに] へ [行|い]って みたい です。 (うち に)
  "n3-time/uchi-ni#upgvi1": "[間|あいだ]に also fits “while I'm still young” (若い間に).",
  // [両親|りょうしん] が [元気|げんき] な ＿＿、 [一緒|いっしょ] に [旅行|りょこう] したい です。 (うち に)
  "n3-time/uchi-ni#yzipit": "[間|あいだ]に also fits “while they're in good health” (元気な間に).",
  // [両親|りょうしん] が [元気|げんき] な ＿＿、 [一緒|いっしょ] に [旅行|りょこう] したい。 (うち に)
  "n3-time/uchi-ni#17qq0s7": "[間|あいだ]に also fits “while they're in good health” (元気な間に).",
  // [知|し]らない ＿＿、 [冬|ふゆ] に なって いた。 (うち に)
  "n3-time/uchi-ni#14ia20r": "[間|あいだ]に also fits “before I knew it” (知らない間に).",
  // [知|し]らない ＿＿、 [冬|ふゆ] に なって いました。 (うち に)
  "n3-time/uchi-ni#1vykipo": "[間|あいだ]に also fits “before I knew it” (知らない間に).",
  // [気|き]づかない ＿＿、 [財布|さいふ] が なく なって いた。 (うち に)
  "n3-time/uchi-ni#j0t21v": "[間|あいだ]に also fits “without my noticing” (気づかない間に).",
  // [気|き]づかない ＿＿、 [財布|さいふ] が なく なって いました。 (うち に)
  "n3-time/uchi-ni#7bkd78": "[間|あいだ]に also fits “without my noticing” (気づかない間に).",
  // [話|はな]して いる ＿＿、 [夜|よる] に なって いた。 (うち に)
  "n3-time/uchi-ni#1wgklpe": "[間|あいだ]に also fits “while we were talking” (話している間に).",
  // [話|はな]して いる ＿＿、 [夜|よる] に なって いました。 (うち に)
  "n3-time/uchi-ni#kqwg19": "[間|あいだ]に also fits “while we were talking” (話している間に).",
  // (間に also fits most 最中に lines, but the English "right in the middle of" carries 最中, so those cards stay.)
  // [料理|りょうり] を [作|つく]って いる ＿＿、 [友達|ともだち] が [来|き]ました。 ([最中|さいちゅう] に)
  "n3-time/saichuu-ni#1us7m76": "ているところに also fits a friend turning up mid-cooking (作っているところに).",
  // [料理|りょうり] を [作|つく]って いる ＿＿、 [友達|ともだち] が [来|き]た。 ([最中|さいちゅう] に)
  "n3-time/saichuu-ni#sa5x9d": "ているところに also fits a friend turning up mid-cooking (作っているところに).",
  // すみません、 [今|いま] [資料|しりょう] を [作|つく]って いる ＿＿ なん です。 [後|あと] で も いい です か？ ([最中|さいちゅう])
  "n3-time/saichuu-ni#1058fuh": "ているところなんです also fits “I'm in the middle of …”.",
  // [町|まち] の [小|ちい]さい [店|みせ] が [減|へ]って ＿＿。 (きました)
  "n3-time/ippou-da#dv2iy7": "減っています also fits “have been getting fewer”.",
  // よく [考|かんが]えた ＿＿、 [決|き]めます。 ([上|うえ] で)
  "n3-time/ue-de#5snsy9": "[後|あと]で also fits “once I've thought it over”.",
  // よく [考|かんが]えた ＿＿、 [決|き]める よ。 ([上|うえ] で)
  "n3-time/ue-de#47y7ix": "[後|あと]で also fits “once I've thought it over”.",
  // [説明|せつめい] を よく [読|よ]んだ ＿＿、 [名前|なまえ] を [書|か]いて ください。 ([上|うえ] で)
  "n3-time/ue-de#1dw0urt": "[後|あと]で also fits “after reading”.",
  // [家族|かぞく] と [相談|そうだん] の ＿＿、 [返事|へんじ] します。 ([上|うえ] で)
  "n3-time/ue-de#v1xu4r": "[後|あと]で also fits “after talking it over” (相談の後で).",
  // [家族|かぞく] と [相談|そうだん] の ＿＿、 [返事|へんじ] する ね。 ([上|うえ] で)
  "n3-time/ue-de#oozpe4": "[後|あと]で also fits “after talking it over” (相談の後で).",
  // [両親|りょうしん] に [話|はな]した ＿＿、 [留学|りゅうがく] する こと に した。 ([上|うえ] で)
  "n3-time/ue-de#spo8r1": "[後|あと]で also fits “after discussing it”.",
  // [両親|りょうしん] に [話|はな]した ＿＿、 [留学|りゅうがく] する こと に しました。 ([上|うえ] で)
  "n3-time/ue-de#1vqf4n2": "[後|あと]で also fits “after discussing it”.",
  // ありがとう ございます。 [一度|いちど] [中|なか] を よく [見|み]た ＿＿、 [決|き]めて ください。 ([上|うえ] で)
  "n3-time/ue-de#romlg8": "[後|あと]で also fits “have a good look round first, and then decide”.",
  // The topic ta-ue-de is left with no cloze card of its own: 上で and あとで overlap by nature, and a gap on 上 only
  // gives 後. The "in doing" cards (ue-de-doing) stay.
  // [先生|せんせい] に [相談|そうだん] した ＿＿、 [決|き]めました。 ([上|うえ] で)
  "n3-time/ue-de#zon339": "[後|あと]で also fits “after talking it over” (相談した後で).",
  // たび on verb lines: と also fits (見るたびに = 見ると), as the lesson says. The noun lines (の＋たび) stay: と can't follow a noun.
  // この [歌|うた] を [聞|き]く ＿＿、 [昔|むかし] の こと を [思|おも]い[出|だ]す。 (たび に)
  "n3-time/tabi-ni#1vwjldy": "と also fits a habit (聞くと), as the lesson says.",
  // この [歌|うた] を [聞|き]く ＿＿、 [昔|むかし] の こと を [思|おも]い[出|だ]します。 (たび に)
  "n3-time/tabi-ni#19weu2v": "と also fits a habit (聞くと), as the lesson says.",
  // [祖母|そぼ] の [家|いえ] に [行|い]く ＿＿、 [料理|りょうり] を [教|おし]えて もらいました。 (たび に)
  "n3-time/tabi-ni#d5tzmy": "と also fits a habit (行くと), as the lesson says.",
  // [祖母|そぼ] の [家|いえ] に [行|い]く ＿＿、 [料理|りょうり] を [教|おし]えて もらった。 (たび に)
  "n3-time/tabi-ni#qoasfs": "と also fits a habit (行くと), as the lesson says.",
  // [彼|かれ] は [会|あ]う ＿＿ [違|ちが]う [車|くるま] に [乗|の]って いる。 (たび に)
  "n3-time/tabi-ni#11nwye4": "と also fits a habit (会うと), as the lesson says.",
  // [地震|じしん] の ニュース を [見|み]る ＿＿、 [家族|かぞく] の こと が [心配|しんぱい] に なります。 (たび に)
  "n3-time/tabi-ni#83j9yh": "と also fits a habit (見ると), as the lesson says.",
  // [地震|じしん] の ニュース を [見|み]る ＿＿、 [家族|かぞく] の こと が [心配|しんぱい] に なる。 (たび に)
  "n3-time/tabi-ni#1w3i47f": "と also fits a habit (見ると), as the lesson says.",
  // うん。 [東京|とうきょう] に [行|い]く ＿＿、 [何|なに] か [買|か]っちゃう ん だ。 (たび に)
  "n3-time/tabi-ni#ejlegs": "と also fits a habit (行くと), as the lesson says.",
  // Relations, viewpoint and what's said (unit 十六)
  // [明日|あした] の [会議|かいぎ] で、 [新|あたら]しい [計画|けいかく] ＿＿ [話|はな]します。 (について)
  "n3-relations/ni-tsuite#1ps150v": "を also fits “talk about the plan” (計画を話す).",
  // [明日|あした] の [会議|かいぎ] で、 [新|あたら]しい [計画|けいかく] ＿＿ [話|はな]す よ。 (について)
  "n3-relations/ni-tsuite#fgjavq": "を also fits “talk about the plan” (計画を話す).",
  // [日本|にほん] の [歴史|れきし] ＿＿ [調|しら]べて います。 (について)
  "n3-relations/ni-tsuite#6c16dz": "を also fits “look into history” (歴史を調べる).",
  // [日本|にほん] の [歴史|れきし] ＿＿ [調|しら]べて いる。 (について)
  "n3-relations/ni-tsuite#3gztqr": "を also fits “look into history” (歴史を調べる).",
  // その [問題|もんだい] ＿＿、 どう [思|おも]う？ (について)
  "n3-relations/ni-tsuite#m12bxl": "を also fits “what do you think of that problem” (その問題をどう思う？).",
  // その [問題|もんだい] ＿＿、 どう [思|おも]います か？ (について)
  "n3-relations/ni-tsuite#2b32wf": "を also fits “what do you think of that problem” (その問題をどう思う？).",
  // [先生|せんせい]、 [来週|らいしゅう] の [発表|はっぴょう] は [何|なに] ＿＿ [話|はな]せば いい です か？ (について)
  "n3-relations/ni-tsuite#h6j357": "を also fits “what should I talk about” (何を話せば).",
  // [国|くに] の [文化|ぶんか] ＿＿ [話|はな]して ください。 (について)
  "n3-relations/ni-tsuite#c14wt1": "を also fits “talk about the culture” (文化を話す).",
  // [東京|とうきょう] は [人口|じんこう] が [増|ふ]えて いる ＿＿、 [田舎|いなか] は [減|へ]って いる。 (の に[対|たい]して)
  "n3-relations/ni-taishite#ldx8ry": "けど also fits after a plain verb (増えているけど), and the lesson's pair teaches it.",
  // [東京|とうきょう] は [人口|じんこう] が [増|ふ]えて いる ＿＿、 [田舎|いなか] は [減|へ]って います。 (の に[対|たい]して)
  "n3-relations/ni-taishite#r1y76w": "けど also fits after a plain verb (増えているけど), and the lesson's pair teaches it.",
  // [去年|きょねん] は [雨|あめ] が [多|おお]かった ＿＿、 [今年|ことし] は ほとんど [降|ふ]って いない。 (の に[対|たい]して)
  "n3-relations/ni-taishite#wys3jo": "けど also fits after a past adjective (多かったけど), and the lesson's pair teaches it.",
  // [去年|きょねん] は [雨|あめ] が [多|おお]かった ＿＿、 [今年|ことし] は ほとんど [降|ふ]って いません。 (の に[対|たい]して)
  "n3-relations/ni-taishite#5un7ti": "けど also fits after a past adjective (多かったけど), and the lesson's pair teaches it.",
  // [新|あたら]しい ルール ＿＿、 [何|なに]か [意見|いけん] は あります か？ (に[対|たい]して)
  "n3-relations/ni-taishite#1k6r1j5": "について also fits “views on the new rules” (ルールについて).",
  // はい。 [若|わか]い [人|ひと] は いい と [言|い]って いる ＿＿、 [年|とし] が [上|うえ] の [人|ひと] は [反対|はんたい] して います。 (の に[対|たい]して)
  "n3-relations/ni-taishite#1ao1g90": "けど also fits after a plain verb (言っているけど), and the lesson's pair teaches it.",
  // [兄|あに] は [通訳|つうやく] ＿＿ [働|はたら]いて います。 (として)
  "n3-relations/toshite#pnlocb": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // [兄|あに] は [通訳|つうやく] ＿＿ [働|はたら]いて いる。 (として)
  "n3-relations/toshite#1mmgcmv": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // [田中|たなか]-さん は チーム の [代表|だいひょう] ＿＿ [会議|かいぎ] に [出|で]ます。 (として)
  "n3-relations/toshite#17443jg": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // [田中|たなか]-さん は チーム の [代表|だいひょう] ＿＿ [会議|かいぎ] に [出|で]る よ。 (として)
  "n3-relations/toshite#ci8xey": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // これ は お[土産|みやげ] ＿＿ [人気|にんき] が ある お[菓子|かし] です。 (として)
  "n3-relations/toshite#1pfyf5t": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // これ は お[土産|みやげ] ＿＿ [人気|にんき] が ある お[菓子|かし] だ よ。 (として)
  "n3-relations/toshite#1ekujaj": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // [私|わたし] ＿＿、 [来週|らいしゅう] の ほう が いい です。 (として は)
  "n3-relations/toshite#10jbkk4": "は also fits (私は、来週のほうがいい).",
  // [私|わたし] ＿＿、 [来週|らいしゅう] の ほう が いい。 (として は)
  "n3-relations/toshite#f7verk": "は also fits (私は、来週のほうがいい).",
  // [親|おや] ＿＿、 [子供|こども] の [将来|しょうらい] が [心配|しんぱい] です。 (として も)
  "n3-relations/toshite#de7a3l": "も also fits (親も、子供の将来が心配です).",
  // [親|おや] ＿＿、 [子供|こども] の [将来|しょうらい] が [心配|しんぱい] だ。 (として も)
  "n3-relations/toshite#pu5bzv": "も also fits (親も、子供の将来が心配です).",
  // [医者|いしゃ] ＿＿ [経験|けいけん] は まだ [短|みじか]い です。 (として の)
  "n3-relations/toshite#ge95c8": "の alone also fits (医者の経験, 先生の経験).",
  // [留学生|りゅうがくせい] ＿＿ [日本|にほん] に [来|き]ました。 (として)
  "n3-relations/toshite#18cxa4w": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // [学校|がっこう] の [先生|せんせい] ＿＿、 [五年|ごねん] [働|はたら]いて いました。 (として)
  "n3-relations/toshite#duesky": "で also fits a role in speech (通訳で働く), as the lesson says.",
  // そう です か。 [先生|せんせい] ＿＿ [経験|けいけん] は、 この [仕事|しごと] に も [役|やく] に [立|た]ちそう です ね。 (として の)
  "n3-relations/toshite#rpwc0h": "の alone also fits (医者の経験, 先生の経験).",
  // [東京|とうきょう] は [大阪|おおさか] ＿＿ [人|ひと] が [多|おお]い。 (より)
  "n3-relations/ni-kurabete#196n7ia": "に比べて also fits (大阪に比べて人が多い).",
  // [初|はじ]めて [作|つく]った ＿＿、 よく できて います ね。 (に して は)
  "n3-relations/ni-shite-wa#1ymxdn0": "の割に also fits after a verb (作った割に).",
  // [初|はじ]めて [作|つく]った ＿＿、 よく できてる ね。 (に して は)
  "n3-relations/ni-shite-wa#1dfwuog": "の割に also fits after a verb (作った割に).",
  // この [映画|えいが] は [有名|ゆうめい] な ＿＿、 あまり [面白|おもしろ]くなかった。 ([割|わり] に)
  "n3-relations/ni-shite-wa#1ovdwvj": "のに also fits (有名なのに, よく食べるのに, 安いのに).",
  // この [映画|えいが] は [有名|ゆうめい] な ＿＿、 あまり [面白|おもしろ]くなかった です。 ([割|わり] に)
  "n3-relations/ni-shite-wa#1xflw0d": "のに also fits (有名なのに, よく食べるのに, 安いのに).",
  // [弟|おとうと] は よく [食|た]べる ＿＿ [太|ふと]らない。 ([割|わり] に)
  "n3-relations/ni-shite-wa#6jqbq4": "のに also fits (有名なのに, よく食べるのに, 安いのに).",
  // [弟|おとうと] は よく [食|た]べる ＿＿ [太|ふと]りません。 ([割|わり] に)
  "n3-relations/ni-shite-wa#1q3jw1v": "のに also fits (有名なのに, よく食べるのに, 安いのに).",
  // この かばん は [安|やす]い ＿＿ [便利|べんり] だ よ。 ([割|わり] に)
  "n3-relations/ni-shite-wa#1v4locx": "のに also fits (有名なのに, よく食べるのに, 安いのに).",
  // この かばん は [安|やす]い ＿＿ [便利|べんり] です よ。 ([割|わり] に)
  "n3-relations/ni-shite-wa#1i2xpx3": "のに also fits (有名なのに, よく食べるのに, 安いのに).",
  // [日本|にほん] ＿＿ [韓国|かんこく] で [人気|にんき] が あります。 (や)
  "n3-relations/wo-hajime#7x4l2h": "と also fits (日本と韓国で).",
  // n3-relations/tte: は fits every topic gap by definition (that is what the lesson says), so narrowing can't help; the quote cards carry the lesson.
  // [日本|にほん] の [夏|なつ] ＿＿、 [本当|ほんとう] に [暑|あつ]い ね。 (って)
  "n3-relations/tte#5a5wmi": "は also fits a topic gap (日本の夏は、…).",
  // [田中|たなか]-さん ＿＿、 どんな [人|ひと]？ (って)
  "n3-relations/tte#1peneeo": "は also fits a topic gap (日本の夏は、…).",
  // 「[空気|くうき] を [読|よ]む」 ＿＿、 どういう [意味|いみ]？ (って)
  "n3-relations/tte#15zuugl": "は also fits a topic gap (日本の夏は、…).",
  // [一人|ひとり] で [旅行|りょこう] する の ＿＿、 [楽|たの]しい よ。 (って)
  "n3-relations/tte#unasky": "は also fits a topic gap (日本の夏は、…).",
  // [彼|かれ] ＿＿、 いつも [遅|おく]れて くる よね。 (って)
  "n3-relations/tte#wlngqt": "は also fits a topic gap (日本の夏は、…).",
  // 「ありがとう」 ＿＿ [伝|つた]えて ね。 (って)
  "n3-relations/tte#13v97uw": "と also fits (「ありがとう」と伝えて).",
  // [週末|しゅうまつ] の キャンプ ＿＿、 [何時|なんじ] に [出発|しゅっぱつ]？ (って)
  "n3-relations/tte#1k6wnq5": "は also fits a topic gap (日本の夏は、…).",
  // n3-relations/n-datte: no card. Narrowing the gap to ん / なん would test nothing about hearsay, and narrowing ということだ to と いう
  // leaves a gap that とのことです also fits; そうだ and らしい fit the whole-pattern gaps.
  // [山田|やまだ]-さん、 [来月|らいげつ] [会社|かいしゃ] を [辞|や]める ＿＿。 (ん だって)
  "n3-relations/n-datte#1ya5j4t": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // あの [映画|えいが]、 すごく [怖|こわ]い ＿＿。 (ん だって)
  "n3-relations/n-datte#oqjgk3": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // [明日|あした] は [雪|ゆき] ＿＿。 (なん だって)
  "n3-relations/n-datte#1qx21ao": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // [駅前|えきまえ] の パン[屋|や]、 [先週|せんしゅう] [閉|し]まった ＿＿。 (ん だって)
  "n3-relations/n-datte#mue8mv": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // [佐藤|さとう]-さん の お[兄|にい]さん、 [医者|いしゃ] ＿＿。 (だって)
  "n3-relations/n-datte#1drum5k": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // [天気予報|てんきよほう] によると、 [明日|あした] は [晴|は]れる ＿＿。 (と いう こと です)
  "n3-relations/n-datte#hzjdkr": "そうです and らしいです (the hearsay lessons) also fit every hearsay gap; とのことです fits the same ＿＿ こと です.",
  // [部長|ぶちょう] は [今日|きょう] [休|やす]み だ ＿＿。 (と いう こと です)
  "n3-relations/n-datte#16m3il4": "そうです and らしいです (the hearsay lessons) also fit every hearsay gap; とのことです fits the same ＿＿ こと です.",
  // [事故|じこ] の ため、 [電車|でんしゃ] が [遅|おく]れて いる ＿＿。 (と いう こと です)
  "n3-relations/n-datte#526wyw": "そうです and らしいです (the hearsay lessons) also fit every hearsay gap; とのことです fits the same ＿＿ こと です.",
  // [田中|たなか]-さん から [電話|でんわ] が あって、 [少|すこ]し [遅|おく]れる ＿＿。 (と いう こと でした)
  "n3-relations/n-datte#1w2fm3h": "そうです and らしいです (the hearsay lessons) also fit every hearsay gap; とのことです fits the same ＿＿ こと です.",
  // ニュース によると、 [今年|ことし] の [冬|ふゆ] は [寒|さむ]く なる ＿＿。 (と いう こと だ)
  "n3-relations/n-datte#1dvkguj": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // ねえ、 [聞|き]いた？ [来週|らいしゅう] の テスト、 [中止|ちゅうし] に なった ＿＿。 (ん だって)
  "n3-relations/n-datte#1aby2hw": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // [森|もり]-さん。 [先生|せんせい] が [病気|びょうき] ＿＿。 (なん だって)
  "n3-relations/n-datte#9cqbnz": "そうだ and らしい (the hearsay lessons) also fit every hearsay gap.",
  // Degree, limits and emphasis (unit 十七)
  // [忙|いそが]しくて、 [昼|ひる]ご[飯|はん] を [食|た]べる [時間|じかん] ＿＿ ありません でした。 (さえ)
  "n3-degree/sae#mctwf5": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // [忙|いそが]しくて、 [昼|ひる]ご[飯|はん] を [食|た]べる [時間|じかん] ＿＿ なかった。 (さえ)
  "n3-degree/sae#i9qjnj": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // [隣|となり] に [住|す]んで いる [人|ひと] の [名前|なまえ] ＿＿ [知|し]らない。 (さえ)
  "n3-degree/sae#1js7xug": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // [隣|となり] に [住|す]んで いる [人|ひと] の [名前|なまえ] ＿＿ [知|し]りません。 (さえ)
  "n3-degree/sae#16mt6xj": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // この [問題|もんだい] は [先生|せんせい] ＿＿ [分|わ]からなかった。 (で さえ)
  "n3-degree/sae#1vp7zfr": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // この [問題|もんだい] は [先生|せんせい] ＿＿ [分|わ]かりません でした。 (で さえ)
  "n3-degree/sae#14p6evg": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // [疲|つか]れて いて、 [立|た]つ こと ＿＿ できなかった。 (さえ)
  "n3-degree/sae#jlbjrw": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // [疲|つか]れて いて、 [立|た]つ こと ＿＿ できません でした。 (さえ)
  "n3-degree/sae#1idupqw": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // この こと は [家族|かぞく] に ＿＿ [話|はな]して いません。 (さえ)
  "n3-degree/sae#h7oo4m": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // この こと は [家族|かぞく] に ＿＿ [話|はな]して いない。 (さえ)
  "n3-degree/sae#1gn23gk": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // [難|むずか]しい よ。 まだ [子供|こども] の [本|ほん] ＿＿ [読|よ]めない ん だ。 (さえ)
  "n3-degree/sae#1n5qhn": "も (でも after a noun) also fits “even” in a negative line, as the lesson's pair says.",
  // [健康|けんこう] ＿＿ [一番|いちばん] [大切|たいせつ] な もの だ と [思|おも]う。 (こそ)
  "n3-degree/koso#ysad1": "は and が also fit (健康が一番大切).",
  // [健康|けんこう] ＿＿ [一番|いちばん] [大切|たいせつ] な もの だ と [思|おも]います。 (こそ)
  "n3-degree/koso#11q8pfo": "は and が also fit (健康が一番大切).",
  // [難|むずか]しかった ＿＿、 やめた。 (から)
  "n3-degree/koso#1lx6hqe": "ので also fits “so I gave up”.",
  // [日本語|にほんご] は [思|おも]った ＿＿ [難|むずか]しくなかった です。 (ほど)
  "n3-degree/hodo#fz2r2w": "より also fits (思ったより難しくなかった, 前よりおいしくない).",
  // [日本語|にほんご] は [思|おも]った ＿＿ [難|むずか]しくなかった。 (ほど)
  "n3-degree/hodo#11v0ves": "より also fits (思ったより難しくなかった, 前よりおいしくない).",
  // この [店|みせ] の ラーメン は、 [前|まえ] ＿＿ おいしく ありません。 (ほど)
  "n3-degree/hodo#16ro0n": "より also fits (思ったより難しくなかった, 前よりおいしくない).",
  // この [店|みせ] の ラーメン は、 [前|まえ] ＿＿ おいしくない。 (ほど)
  "n3-degree/hodo#u9adap": "より also fits (思ったより難しくなかった, 前よりおいしくない).",
  // [返事|へんじ] は [早|はや]い ＿＿ いい です。 (ほど)
  "n3-degree/ba-hodo#uwhr9e": "ほうが also fits (早いほうがいい).",
  // [返事|へんじ] は [早|はや]い ＿＿ いい よ。 (ほど)
  "n3-degree/ba-hodo#qv2nji": "ほうが also fits (早いほうがいい).",
  // [練習|れんしゅう] する ＿＿、 [上手|じょうず] に なって きた。 (につれて)
  "n3-degree/ba-hodo#101xeu0": "うちに also fits (練習するうちに).",
  // [遅|おく]れる なら、 [電話|でんわ] ＿＿ して よ。 (くらい)
  "n3-degree/kurai-extent#1he9p5o": "でも also fits (電話でもして).",
  // [遅|おく]れる なら、 [電話|でんわ] ＿＿ して ください。 (くらい)
  "n3-degree/kurai-extent#1upq082": "でも also fits (電話でもして).",
  // [忙|いそが]しくて も、 [朝|あさ]ご[飯|はん] ＿＿ [食|た]べた ほう が いい です よ。 (くらい)
  "n3-degree/kurai-extent#8v4iyk": "Contrastive は also fits (朝ご飯は食べたほうがいい, ひらがなは読めます).",
  // [忙|いそが]しくて も、 [朝|あさ]ご[飯|はん] ＿＿ [食|た]べた ほう が いい よ。 (くらい)
  "n3-degree/kurai-extent#jwn9js": "Contrastive は also fits (朝ご飯は食べたほうがいい, ひらがなは読めます).",
  // ひらがな ＿＿ [読|よ]めます よ。 (ぐらい)
  "n3-degree/kurai-extent#gcrrh4": "Contrastive は also fits (朝ご飯は食べたほうがいい, ひらがなは読めます).",
  // ひらがな ＿＿ [読|よ]める よ。 (ぐらい)
  "n3-degree/kurai-extent#1g43x72": "Contrastive は also fits (朝ご飯は食べたほうがいい, ひらがなは読めます).",
  // ひらがな ＿＿ [読|よ]めます。 (くらい)
  "n3-degree/kurai-extent#176xnqr": "Contrastive は also fits (朝ご飯は食べたほうがいい, ひらがなは読めます).",
  // [部屋|へや] ＿＿ [片付|かたづ]けなさい。 (くらい)
  "n3-degree/kurai-extent#pa2jg8": "を also fits (部屋を片付けなさい).",
  // この [問題|もんだい] は ＿＿ [難|むずか]しくて、 [誰|だれ] も [答|こた]えられなかった。 (あまりに)
  "n3-degree/amari#4ygotr": "とても also fits “so … that” (とても難しくて…).",
  // この [問題|もんだい] は ＿＿ [難|むずか]しくて、 [誰|だれ] も [答|こた]えられません でした。 (あまりに)
  "n3-degree/amari#1vi3xf9": "とても also fits “so … that” (とても難しくて…).",
  // [値段|ねだん] が ＿＿ [高|たか]い ので、 [買|か]う の を やめました。 (あまりに も)
  "n3-degree/amari#ina2jw": "とても also fits “so … that” (とても難しくて…).",
  // [値段|ねだん] が ＿＿ [高|たか]い ので、 [買|か]う の を やめた。 (あまりに も)
  "n3-degree/amari#1e4o9gr": "とても also fits “so … that” (とても難しくて…).",
  // [景色|けしき] が ＿＿ きれい で、 [言葉|ことば] が [出|で]なかった。 (あまりに)
  "n3-degree/amari#1oub1rb": "とても also fits “so … that” (とても難しくて…).",
  // [景色|けしき] が ＿＿ きれい で、 [言葉|ことば] が [出|で]ません でした。 (あまりに)
  "n3-degree/amari#1l9bzvh": "とても also fits “so … that” (とても難しくて…).",
  // [話|はなし] が ＿＿ [長|なが]くて、 [途中|とちゅう] で [眠|ねむ]く なりました。 (あまりに も)
  "n3-degree/amari#tffebm": "とても also fits “so … that” (とても難しくて…).",
  // [話|はなし] が ＿＿ [長|なが]くて、 [途中|とちゅう] で [眠|ねむ]く なった。 (あまりに も)
  "n3-degree/amari#1c5nim6": "とても also fits “so … that” (とても難しくて…).",
  // [昨日|きのう] の [夜|よる] は ＿＿ [暑|あつ]くて、 [眠|ねむ]れなかった。 (あまり)
  "n3-degree/amari#1qr5thy": "とても also fits “so … that” (とても難しくて…).",
  // [昨日|きのう] の [夜|よる] は ＿＿ [暑|あつ]くて、 [眠|ねむ]れません でした。 (あまり)
  "n3-degree/amari#11cqsjq": "とても also fits “so … that” (とても難しくて…).",
  // ＿＿ [素晴|すば]らしくて、 [途中|とちゅう] で [泣|な]いちゃった。 (あまりに も)
  "n3-degree/amari#rue9ou": "とても also fits “so … that” (とても難しくて…).",
  // ＿＿ [寒|さむ]い ので、 [家|いえ] に いた。 (あまり)
  "n3-degree/amari#1us8mrs": "とても also fits “so … that” (とても難しくて…).",
  // ＿＿ [寒|さむ]くない ので、 [外|そと] で [遊|あそ]んだ。 (あまり)
  "n3-degree/amari#1237197": "それほど and そんなに also fit “not very”.",
  // うち の [子供|こども] は [甘|あま]い もの ＿＿ [食|た]べて います。 (ばかり)
  "n3-degree/bakari#1mt95r": "だけ also fits (甘いものだけ, 男の子だけ).",
  // うち の [子供|こども] は [甘|あま]い もの ＿＿ [食|た]べて いる。 (ばかり)
  "n3-degree/bakari#1yaywfv": "だけ also fits (甘いものだけ, 男の子だけ).",
  // この クラス は [男|おとこ]の[子|こ] ＿＿ だ。 (ばかり)
  "n3-degree/bakari#140xapa": "だけ also fits (甘いものだけ, 男の子だけ).",
  // この クラス は [男|おとこ]の[子|こ] ＿＿ です。 (ばかり)
  "n3-degree/bakari#unsh3e": "だけ also fits (甘いものだけ, 男の子だけ).",
  // [彼|かれ] は いつも [文句|もんく] ＿＿ [言|い]って いる。 (ばかり)
  "n3-degree/bakari#1h0ejyi": "を also fits (いつも文句を言っている).",
  // [彼|かれ] は いつも [文句|もんく] ＿＿ [言|い]って います。 (ばかり)
  "n3-degree/bakari#cn9azo": "を also fits (いつも文句を言っている).",
  // [今|いま]、 [食|た]べた ＿＿ です。 (ばかり)
  "n3-degree/bakari#1gpe4t": "ところ also fits (食べたところ).",
  // [飲|の]み[物|もの] は、 お[茶|ちゃ] ＿＿ どう？ (なんか)
  "n3-degree/nanka-nante#4n77sd": "でも also fits (お茶でもどう？).",
  // [飲|の]み[物|もの] は、 お[茶|ちゃ] ＿＿ どう です か？ (なんか)
  "n3-degree/nanka-nante#1mft8ou": "でも also fits (お茶でもどう？).",
  // [勉強|べんきょう] ＿＿、 [嫌|きら]い だ。 (なんて)
  "n3-degree/nanka-nante#crmo11": "は also fits (勉強は嫌いだ, 彼の言うことは信じないほうがいい).",
  // [彼|かれ] の [言|い]う こと ＿＿、 [信|しん]じない ほう が いい よ。 (なんか)
  "n3-degree/nanka-nante#93bdfi": "は also fits (勉強は嫌いだ, 彼の言うことは信じないほうがいい).",
  // [彼|かれ] の [言|い]う こと ＿＿、 [信|しん]じない ほう が いい です よ。 (なんか)
  "n3-degree/nanka-nante#8c1le2": "は also fits (勉強は嫌いだ, 彼の言うことは信じないほうがいい).",
  // こんな ところ で [会|あ]う ＿＿、 [思|おも]わなかった。 (なんて)
  "n3-degree/nanka-nante#1c66i4t": "とは (and と) also fit (会うとは思わなかった).",
  // こんな ところ で [会|あ]う ＿＿、 [思|おも]いません でした。 (なんて)
  "n3-degree/nanka-nante#1vulh2a": "とは (and と) also fit (会うとは思わなかった).",
  // [約束|やくそく] を [忘|わす]れる ＿＿、 ひどい よ。 (なんて)
  "n3-degree/nanka-nante#doydn7": "のは also fits (約束を忘れるのはひどい).",
  // [約束|やくそく] を [忘|わす]れる ＿＿、 ひどい です よ。 (なんて)
  "n3-degree/nanka-nante#1362g35": "のは also fits (約束を忘れるのはひどい).",
  // この [映画|えいが] は ＿＿ [面白|おもしろ]くなかった。 ([別|べつ]に)
  "n3-degree/negative-adverbs#co709u": "あまり also fits (あまり面白くなかった, あまり行きたくない).",
  // この [映画|えいが] は ＿＿ [面白|おもしろ]くなかった です。 ([別|べつ]に)
  "n3-degree/negative-adverbs#4hovj2": "あまり also fits (あまり面白くなかった, あまり行きたくない).",
  // ＿＿ [行|い]きたくない けど、 [誘|さそ]われた から [行|い]く。 ([別|べつ]に)
  "n3-degree/negative-adverbs#ma8arf": "あまり also fits (あまり面白くなかった, あまり行きたくない).",
  // ＿＿ [行|い]きたくない けど、 [誘|さそ]われた から [行|い]きます。 ([別|べつ]に)
  "n3-degree/negative-adverbs#1k9432y": "あまり also fits (あまり面白くなかった, あまり行きたくない).",
  // この [料理|りょうり] は ＿＿ おいしい。 (とても)
  "n3-degree/negative-adverbs#teebe2": "すごく and 本当に also fit “very”.",
  // [時間|じかん] ＿＿ あれば、 もっと [本|ほん] を [読|よ]みたい です。 (さえ)
  "n3-degree/sae#1t8ri9q": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // [時間|じかん] ＿＿ あれば、 もっと [本|ほん] を [読|よ]みたい。 (さえ)
  "n3-degree/sae#19jgy9u": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // この [薬|くすり] ＿＿ [飲|の]めば、 すぐ よく なります よ。 (さえ)
  "n3-degree/sae#11uvnjc": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // この [薬|くすり] ＿＿ [飲|の]めば、 すぐ よく なる よ。 (さえ)
  "n3-degree/sae#8vapbq": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // [天気|てんき] ＿＿ よければ、 [明日|あした] は [山|やま] に [登|のぼ]る つもり だ。 (さえ)
  "n3-degree/sae#1qxt1i8": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // [天気|てんき] ＿＿ よければ、 [明日|あした] は [山|やま] に [登|のぼ]る つもり です。 (さえ)
  "n3-degree/sae#1uqk7pg": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // [住所|じゅうしょ] ＿＿ [分|わ]かれば、 [地図|ちず] で [探|さが]せます。 (さえ)
  "n3-degree/sae#sjh93l": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // [住所|じゅうしょ] ＿＿ [分|わ]かれば、 [地図|ちず] で [探|さが]せる。 (さえ)
  "n3-degree/sae#16id7sp": "が (or を) also fits: the English says “as long as” or “if only” either way.",
  // [家賃|やちん] は [安|やす]い ＿＿ いい。 (ほど)
  "n3-degree/ba-hodo#we5rwn": "ほう が also fits (安いほうがいい).",
  // [家賃|やちん] は [安|やす]い ＿＿ いい です。 (ほど)
  "n3-degree/ba-hodo#pi4w1x": "ほう が also fits (安いほうがいい).",
  // [私|わたし] ＿＿、 まだ [彼氏|かれし] も いない のに。 (なんか)
  "n3-degree/nanka-nante#170et1g": "は also fits (私は、まだ彼氏もいないのに).",
  // [人|ひと] が [多|おお]い ＿＿ [楽|たの]しい です。 (ほど)
  "n3-degree/ba-hodo#1t5huqy": "ほう が also fits (人が多いほうが楽しい).",
  // [人|ひと] が [多|おお]い ＿＿ [楽|たの]しい よ。 (ほど)
  "n3-degree/ba-hodo#f24acm": "ほう が also fits (人が多いほうが楽しい).",
  // [兄|あに] は もう [大人|おとな] な のに、 よく [子供|こども]＿＿ こと を [言|い]います。 (っぽい)
  "n3-states/ppoi#zvu8w": "みたい(な) also fits: like a child.",
  // [兄|あに] は もう [大人|おとな] な のに、 よく [子供|こども]＿＿ こと を [言|い]う。 (っぽい)
  "n3-states/ppoi#1jr8hm1": "みたい(な) also fits: like a child.",
  // かわいい けど、 ちょっと [子供|こども]＿＿ かな。 (っぽい)
  "n3-states/ppoi#11d0tjh": "みたい(な) also fits: like a child.",
  // [娘|むすめ] は [最近|さいきん]、 [大人|おとな]＿＿ なりました。 (っぽく)
  "n3-states/ppoi#qk5qpb": "らしく(て) also fits: grown-up.",
  // [娘|むすめ] は [最近|さいきん]、 [大人|おとな]＿＿ なった。 (っぽく)
  "n3-states/ppoi#wocix3": "らしく(て) also fits: grown-up.",
  // うん、 [大人|おとな]＿＿、 いい と [思|おも]う。 (っぽくて)
  "n3-states/ppoi#19r7yix": "らしく(て) also fits: grown-up.",
  // この かばん、 [安|やす]＿＿ [見|み]えない？ (っぽく)
  "n3-states/ppoi#1mnurj1": "く also fits: look cheap.",
  // この かばん、 [安|やす]＿＿ [見|み]えません か？ (っぽく)
  "n3-states/ppoi#mq3w8k": "く also fits: look cheap.",
  // [年|とし] を [取|と]る と、 [忘|わす]れ＿＿ なる。 (っぽく)
  "n3-states/ppoi#1yd2iba": "やすい also fits: do it easily.",
  // [年|とし] を [取|と]る と、 [忘|わす]れ＿＿ なります。 (っぽく)
  "n3-states/ppoi#1j2xfmw": "やすい also fits: do it easily.",
  // [最近|さいきん] [忘|わす]れ＿＿ から、 すぐ メモ する よう に して います。 (っぽい)
  "n3-states/ppoi#1wqj34b": "やすい also fits: do it easily.",
  // [最近|さいきん] [忘|わす]れ＿＿ から、 すぐ メモ する よう に して いる。 (っぽい)
  "n3-states/ppoi#l2viw7": "やすい also fits: do it easily.",
  // [父|ちち] は [怒|おこ]り＿＿ けど、 [本当|ほんとう] は [優|やさ]しい [人|ひと] です。 (っぽい)
  "n3-states/ppoi#l62gtm": "やすい also fits: do it easily.",
  // [父|ちち] は [怒|おこ]り＿＿ けど、 [本当|ほんとう] は [優|やさ]しい [人|ひと] だ よ。 (っぽい)
  "n3-states/ppoi#1swdkh2": "やすい also fits: do it easily.",
  // [弟|おとうと] は [飽|あ]き＿＿、 [何|なに] を [始|はじ]めて も すぐ やめて しまう。 (っぽくて)
  "n3-states/ppoi#1ruupdd": "やすい also fits: do it easily.",
  // [弟|おとうと] は [飽|あ]き＿＿、 [何|なに] を [始|はじ]めて も すぐ やめて しまいます。 (っぽくて)
  "n3-states/ppoi#ymf8q0": "やすい also fits: do it easily.",
  // [冬|ふゆ] は [運動不足|うんどうぶそく] に なり＿＿ です。 (がち)
  "n3-states/gachi-gimi#lh1wg3": "やすい です also fits: easily, tend to.",
  // [一人|ひとり] で [住|す]んで いる と、 [野菜|やさい] が [足|た]りなく なり＿＿ です。 (がち)
  "n3-states/gachi-gimi#vv41mv": "やすい です also fits: easily, tend to.",
  // [雪|ゆき] の [日|ひ] は、 バス が [遅|おく]れ＿＿ です。 (がち)
  "n3-states/gachi-gimi#1f7nfa9": "やすい です also fits: easily, tend to.",
  // [忙|いそが]しい と、 [無理|むり] を し＿＿ です から ね。 [今日|きょう] は [早|はや]く [帰|かえ]って ください。 (がち)
  "n3-states/gachi-gimi#71maxs": "やすい です also fits: easily, tend to.",
  // [今日|きょう] は ちょっと [風邪|かぜ]＿＿ です。 ([気味|ぎみ])
  "n3-states/gachi-gimi#1xfoouc": "っぽい です also fits: feel like a cold.",
  // [最近|さいきん]、 [少|すこ]し [太|ふと]り＿＿ です。 ([気味|ぎみ])
  "n3-states/gachi-gimi#7k411k": "すぎ also fits: a little overweight.",
  // [最近|さいきん]、 [少|すこ]し [太|ふと]り＿＿ だ。 ([気味|ぎみ])
  "n3-states/gachi-gimi#1i06dvo": "すぎ also fits: a little overweight.",
  // [友達|ともだち] に [本|ほん] を [借|か]りた ＿＿、 まだ [返|かえ]して いない。 (まま)
  "n3-states/mama#12uj95c": "けど also fits: borrowed it, but haven't given it back.",
  // [友達|ともだち] に [本|ほん] を [借|か]りた ＿＿、 まだ [返|かえ]して いません。 (まま)
  "n3-states/mama#y97sxm": "けど also fits: borrowed it, but haven't given it back.",
  // [彼|かれ] は [何|なに] も [言|い]わない ＿＿、 [部屋|へや] を [出|で]た。 (まま)
  "n3-states/mama#19dy0cs": "で also fits: ないで, without doing.",
  // [彼|かれ] は [何|なに] も [言|い]わない ＿＿、 [部屋|へや] を [出|で]ました。 (まま)
  "n3-states/mama#1d246vr": "で also fits: ないで, without doing.",
  // お[互|たが]い に [名前|なまえ] も [聞|き]かない ＿＿、 [別|わか]れました。 (まま)
  "n3-states/mama#h4jgmh": "で also fits: ないで, without doing.",
  // お[互|たが]い に [名前|なまえ] も [聞|き]かない ＿＿、 [別|わか]れた。 (まま)
  "n3-states/mama#1rxzxda": "で also fits: ないで, without doing.",
  // [答|こた]え が [分|わ]からない ＿＿、 [試験|しけん] が [終|お]わって しまいました。 (まま)
  "n3-states/mama#13w6dri": "うちに also fits: while still not.",
  // [答|こた]え が [分|わ]からない ＿＿、 [試験|しけん] が [終|お]わって しまった。 (まま)
  "n3-states/mama#33ptj8": "うちに also fits: while still not.",
  // [宿題|しゅくだい] が [終|お]わらない ＿＿、 [朝|あさ] に なった。 (まま)
  "n3-states/mama#1owxt1x": "うちに also fits: while still not.",
  // [宿題|しゅくだい] が [終|お]わらない ＿＿、 [朝|あさ] に なりました。 (まま)
  "n3-states/mama#bn01ot": "うちに also fits: while still not.",
  // テレビ を ＿＿ [晩|ばん]ご[飯|はん] を [食|た]べた。 (つけた まま)
  "n3-states/mama#r7io4x": "つけて also fits: with the TV on.",
  // [彼女|かのじょ] は [何|なに]か [言|い]い＿＿、 やめた。 (かけて)
  "n3-states/stem-kakeru#115kpmj": "そうに なる also fits: nearly do.",
  // [彼女|かのじょ] は [何|なに]か [言|い]い＿＿、 やめました。 (かけて)
  "n3-states/stem-kakeru#5d1tx8": "そうに なる also fits: nearly do.",
  // [大事|だいじ] な [約束|やくそく] を [忘|わす]れ＿＿ いました。 (かけて)
  "n3-states/stem-kakeru#3h6cyz": "そうに なる also fits: nearly do.",
  // [大事|だいじ] な [約束|やくそく] を [忘|わす]れ＿＿ いた。 (かけて)
  "n3-states/stem-kakeru#umoyz4": "そうに なる also fits: nearly do.",
  // [眠|ねむ]り＿＿ とき、 [電話|でんわ] が [鳴|な]った。 (かけた)
  "n3-states/stem-kakeru#jiwnt4": "そうに なる also fits: nearly do.",
  // [眠|ねむ]り＿＿ とき、 [電話|でんわ] が [鳴|な]りました。 (かけた)
  "n3-states/stem-kakeru#aiu3f0": "そうに なる also fits: nearly do.",
  // [子供|こども] の とき、 [川|かわ] で [死|し]に＿＿ こと が あります。 (かけた)
  "n3-states/stem-kakeru#1nv6dr6": "そうに なる also fits: nearly do.",
  // [子供|こども] の とき、 [川|かわ] で [死|し]に＿＿ こと が ある。 (かけた)
  "n3-states/stem-kakeru#zh6lnw": "そうに なる also fits: nearly do.",
  // [長|なが]い [小説|しょうせつ] を [二日|ふつか] で [読|よ]み＿＿。 ([切|き]った)
  "n3-states/stem-kiru#298sek": "終わる also fits: finish doing.",
  // [長|なが]い [小説|しょうせつ] を [二日|ふつか] で [読|よ]み＿＿。 ([切|き]りました)
  "n3-states/stem-kiru#ns1nmc": "終わる also fits: finish doing.",
  // [三日|みっか] かかって、 レポート を [書|か]き＿＿。 ([上|あ]げました)
  "n3-states/stem-kiru#a54tdv": "終わる also fits: finish doing.",
  // [三日|みっか] かかって、 レポート を [書|か]き＿＿。 ([上|あ]げた)
  "n3-states/stem-kiru#o4r26q": "終わる also fits: finish doing.",
  // [祖母|そぼ] は この セーター を [一週間|いっしゅうかん] で [編|あ]み＿＿。 ([上|あ]げた)
  "n3-states/stem-kiru#ddnxyr": "終わる also fits: finish doing.",
  // [祖母|そぼ] は この セーター を [一週間|いっしゅうかん] で [編|あ]み＿＿。 ([上|あ]げました)
  "n3-states/stem-kiru#1aug4fy": "終わる also fits: finish doing.",
  // [兄|あに] は [一晩|ひとばん] で この [絵|え] を [描|か]き＿＿。 ([上|あ]げた)
  "n3-states/stem-kiru#1v4x3t4": "終わる also fits: finish doing.",
  // [兄|あに] は [一晩|ひとばん] で この [絵|え] を [描|か]き＿＿。 ([上|あ]げました)
  "n3-states/stem-kiru#u4bxo1": "終わる also fits: finish doing.",
  // こんな に たくさん、 [一人|ひとり] で は [食|た]べ＿＿ よ。 ([切|き]れない)
  "n3-states/stem-kiru#1fbou7k": "the plain potential also fits: can't.",
  // こんな に たくさん、 [一人|ひとり] で は [食|た]べ＿＿ よ。 ([切|き]れません)
  "n3-states/stem-kiru#um3hw4": "the plain potential also fits: can't.",
  // [山|やま] の [上|うえ] で は、 [星|ほし] が [数|かぞ]え＿＿ ほど [見|み]えました。 ([切|き]れない)
  "n3-states/stem-kiru#tz80ir": "the plain potential also fits: can't.",
  // [山|やま] の [上|うえ] で は、 [星|ほし] が [数|かぞ]え＿＿ ほど [見|み]えた。 ([切|き]れない)
  "n3-states/stem-kiru#i31apk": "the plain potential also fits: can't.",
  // [漢字|かんじ] は [多|おお]くて、 [一年|いちねん] で は [覚|おぼ]え＿＿ と [思|おも]います。 ([切|き]れない)
  "n3-states/stem-kiru#1tdlwli": "the plain potential also fits: can't.",
  // [漢字|かんじ] は [多|おお]くて、 [一年|いちねん] で は [覚|おぼ]え＿＿ と [思|おも]う。 ([切|き]れない)
  "n3-states/stem-kiru#1usirz": "the plain potential also fits: can't.",
  // おなか が すいて いた から。 でも、 [食|た]べ＿＿ かも。 ([切|き]れない)
  "n3-states/stem-kiru#1ia0b04": "the plain potential also fits: can't.",
  // [答|こた]え が [違|ちが]います。 もう [一度|いちど] [計算|けいさん] し＿＿ ください。 ([直|なお]して)
  "n3-states/stem-naosu#1htvmrk": "the plain て form also fits: もう一度 already says again.",
  // [答|こた]え が [違|ちが]う よ。 もう [一度|いちど] [計算|けいさん] し＿＿。 ([直|なお]して)
  "n3-states/stem-naosu#1wcvsdx": "the plain て form also fits: もう一度 already says again.",
  // もう [一度|いちど] [考|かんが]え＿＿ もらえません か？ ([直|なお]して)
  "n3-states/stem-naosu#17iocfa": "the plain て form also fits: もう一度 already says again.",
  // もう [一度|いちど] [考|かんが]え＿＿ もらえない？ ([直|なお]して)
  "n3-states/stem-naosu#k4y2rr": "the plain て form also fits: もう一度 already says again.",
  // [隣|となり] に [座|すわ]った [人|ひと] と、 お[互|たが]い に [名前|なまえ] を [教|おし]え＿＿。 ([合|あ]った)
  "n3-states/stem-au#e18waf": "the plain past also fits: お互いに already says each other.",
  // [隣|となり] に [座|すわ]った [人|ひと] と、 お[互|たが]い に [名前|なまえ] を [教|おし]え＿＿。 ([合|あ]いました)
  "n3-states/stem-au#ep5wtt": "the plain past also fits: お互いに already says each other.",
  // [失敗|しっぱい] して も、 [最初|さいしょ] から やり＿＿ いい よ。 ([直|なお]せば)
  "n3-states/stem-naosu#caf87z": "てもいい also fits: you may start over (やり直してもいい).",
  // [失敗|しっぱい] して も、 [最初|さいしょ] から やり＿＿ いい です よ。 ([直|なお]せば)
  "n3-states/stem-naosu#11qpvgt": "てもいい also fits: you may start over (やり直してもいい).",
  // バス を [降|お]り＿＿ とき、 [切符|きっぷ] が ない の に [気|き]づいた。 (よう と した)
  "n3-attitude/you-to-suru#515ypa": "かけた also fits: just about to.",
  // バス を [降|お]り＿＿ とき、 [切符|きっぷ] が ない の に [気|き]づきました。 (よう と した)
  "n3-attitude/you-to-suru#1k8k1hu": "かけた also fits: just about to.",
  // [長|なが]い [夏|なつ] が [終|お]わ＿＿。 (ろう と して います)
  "n3-attitude/you-to-suru#1di6msh": "る ところ also fits: about to end.",
  // [長|なが]い [夏|なつ] が [終|お]わ＿＿。 (ろう と して いる)
  "n3-attitude/you-to-suru#90g2w3": "る ところ also fits: about to end.",
  // [帰|かえ]＿＿ とき、 [部長|ぶちょう] に [仕事|しごと] を [頼|たの]まれました。 (ろう と した)
  "n3-attitude/you-to-suru#43efzf": "りかけた also fits: just about to.",
  // [帰|かえ]＿＿ とき、 [部長|ぶちょう] に [仕事|しごと] を [頼|たの]まれた。 (ろう と した)
  "n3-attitude/you-to-suru#1xbtfm8": "りかけた also fits: just about to.",
  // [大事|だいじ] な こと は、 [家族|かぞく] に [相談|そうだん] ＿＿。 (すべき です)
  "n3-attitude/beki#da7dxm": "した ほう が いい also fits: ought to.",
  // [大事|だいじ] な こと は、 [家族|かぞく] に [相談|そうだん] ＿＿。 (すべき だ)
  "n3-attitude/beki#4ek7io": "した ほう が いい also fits: ought to.",
  // この こと は [先生|せんせい] に も [話|はな]す ＿＿ でしょう か？ (べき)
  "n3-attitude/beki#uvku83": "ほう が いい also fits: ought I to.",
  // この こと は [先生|せんせい] に も [話|はな]す ＿＿ かな？ (べき)
  "n3-attitude/beki#1e7owpy": "ほう が いい also fits: ought I to.",
  // [子供|こども] の [前|まえ] で そんな [話|はなし] を する ＿＿。 (べき で は ありません)
  "n3-attitude/beki#17svu5l": "もの では ない also fits: one shouldn't.",
  // [子供|こども] の [前|まえ] で そんな [話|はなし] を する ＿＿。 (べき じゃ ない)
  "n3-attitude/beki#thiai8": "もの では ない also fits: one shouldn't.",
  // あんな ひどい こと を [言|い]う ＿＿。 (べき じゃ なかった)
  "n3-attitude/beki#2id0v2": "ん じゃ なかった also fits: I shouldn't have.",
  // あんな ひどい こと を [言|い]う ＿＿。 (べき じゃ ありません でした)
  "n3-attitude/beki#1fouscw": "ん じゃ なかった also fits: I shouldn't have.",
  // まだ。 やっぱり [言|い]う ＿＿ かな。 (べき)
  "n3-attitude/beki#7bzy7g": "ほう が いい also fits: I suppose I ought to.",
  // もちろん。 すぐ [言|い]う ＿＿ よ。 (べき だ)
  "n3-attitude/beki#joa6z1": "ほう が いい and こと だ also fit.",
  // [一年|いちねん] は [早|はや]い ＿＿ ね。 (もの です)
  "n3-attitude/mono-da#aoo1hc": "です / ん だ also fit: how quickly.",
  // [一年|いちねん] は [早|はや]い ＿＿ ね。 (もの だ)
  "n3-attitude/mono-da#jdu1g": "です / ん だ also fit: how quickly.",
  // [約束|やくそく] は [守|まも]る ＿＿。 (もの です)
  "n3-attitude/mono-da#e7m3dh": "べき だ also fits: promises should be kept.",
  // [約束|やくそく] は [守|まも]る ＿＿。 (もの だ)
  "n3-attitude/mono-da#1cbonq9": "べき だ also fits: promises should be kept.",
  // [食|た]べる [前|まえ] に は、 [手|て] を [洗|あら]う ＿＿ よ。 (もの だ)
  "n3-attitude/mono-da#kwydyi": "ん だ and こと だ also fit: telling someone what to do.",
  // [食|た]べる [前|まえ] に は、 [手|て] を [洗|あら]う ＿＿ よ。 (もの です)
  "n3-attitude/mono-da#1prti8c": "ん だ and こと だ also fit: telling someone what to do.",
  // [疲|つか]れて いる とき は、 [無理|むり] を しない ＿＿。 (こと だ)
  "n3-attitude/koto-da#f3qyll": "ほう が いい also fits: better not to overdo it.",
  // [疲|つか]れて いる とき は、 [無理|むり] を しない ＿＿。 (こと です)
  "n3-attitude/koto-da#26fzp9": "ほう が いい also fits: better not to overdo it.",
  // これ から [会議|かいぎ] を [始|はじ]め＿＿。 (させて いただきます)
  "n3-attitude/sasete-morau#1mjnqkf": "The plain polite verb also fits.",
  // [今日|きょう] は [五時|ごじ] で [閉|し]め＿＿。 (させて いただきます)
  "n3-attitude/sasete-morau#qg5gl2": "The plain polite verb also fits.",
  // [彼|かれ] は [知|し]って いる ＿＿、 [何|なに] も [教|おし]えて くれなかった。 (くせ に)
  "n3-attitude/kuse-ni#12ddiv1": "のに also fits.",
  // [彼|かれ] は [知|し]って いる ＿＿、 [何|なに] も [教|おし]えて くれません でした。 (くせ に)
  "n3-attitude/kuse-ni#1swhwa7": "のに also fits.",
  // [弟|おとうと] は お[金|かね] が ない ＿＿、 [高|たか]い [服|ふく] ばかり [買|か]って います。 (くせ に)
  "n3-attitude/kuse-ni#1gxvvnu": "のに also fits.",
  // [弟|おとうと] は お[金|かね] が ない ＿＿、 [高|たか]い [服|ふく] ばかり [買|か]って いる。 (くせ に)
  "n3-attitude/kuse-ni#1mqby78": "のに also fits.",
  // [若|わか]い ＿＿、 すぐ 「[疲|つか]れた」 と [言|い]う ん だ から。 (くせ に)
  "n3-attitude/kuse-ni#1pdyawb": "のに also fits.",
  // [父|ちち] は [歌|うた] が [下手|へた] な ＿＿、 カラオケ が [大好|だいす]き だ。 (くせ に)
  "n3-attitude/kuse-ni#1qhoewt": "のに also fits.",
  // [父|ちち] は [歌|うた] が [下手|へた] な ＿＿、 カラオケ が [大好|だいす]き です。 (くせ に)
  "n3-attitude/kuse-ni#1oed5mb": "のに also fits.",
  // さっき 「[朝|あさ] まで [歌|うた]おう」 って [言|い]って いた ＿＿。 (くせ に)
  "n3-attitude/kuse-ni#rg8rc9": "のに also fits.",
  // ごめん ね。 もっと [早|はや]く [言|い]う ＿＿。 (べき だった)
  "n3-attitude/beki#apbl92": "ん だった also fits: I should have.",
  // すみません。 もっと [早|はや]く [言|い]う ＿＿。 (べき でした)
  "n3-attitude/beki#kdxsy0": "ん だった also fits: I should have.",
  // [出|で]かける [前|まえ] に、 [天気予報|てんきよほう] を [見|み]る ＿＿。 (べき でした)
  "n3-attitude/beki#x5tzb8": "ん だった also fits: I should have.",
  // [出|で]かける [前|まえ] に、 [天気予報|てんきよほう] を [見|み]る ＿＿。 (べき だった)
  "n3-attitude/beki#1tph79d": "ん だった also fits: I should have.",
  // [学生|がくせい] の とき に、 もっと [勉強|べんきょう] する ＿＿。 (べき だった)
  "n3-attitude/beki#1imxnwe": "ん だった also fits: I should have.",
  // [学生|がくせい] の とき に、 もっと [勉強|べんきょう] する ＿＿。 (べき でした)
  "n3-attitude/beki#1yjqdz": "ん だった also fits: I should have.",
  // あの とき、 [誰|だれ]か に [手伝|てつだ]って もらう ＿＿。 (べき でした)
  "n3-attitude/beki#1ybpbu4": "ん だった also fits: I should have.",
  // あの とき、 [誰|だれ]か に [手伝|てつだ]って もらう ＿＿。 (べき だった)
  "n3-attitude/beki#1r0reax": "ん だった also fits: I should have.",
  // [彼女|かのじょ] の [秘密|ひみつ] を [誰|だれ]か に [話|はな]す ＿＿ よ。 (べき で は ない)
  "n3-attitude/beki#2s0x2u": "もの では ない also fits: one shouldn't.",
  // [彼女|かのじょ] の [秘密|ひみつ] を [誰|だれ]か に [話|はな]す ＿＿ よ。 (べき で は ありません)
  "n3-attitude/beki#50dnh2": "もの では ない also fits: one shouldn't.",
  // [先輩|せんぱい] に は [先|さき] に [挨拶|あいさつ] する ＿＿ と [言|い]われた。 (もの だ)
  "n3-attitude/mono-da#1dzledz": "べき だ also fits.",
  // [先輩|せんぱい] に は [先|さき] に [挨拶|あいさつ] する ＿＿ と [言|い]われました。 (もの だ)
  "n3-attitude/mono-da#uetjaw": "べき だ also fits.",
  // [困|こま]って いる [人|ひと] が いたら、 [助|たす]ける ＿＿。 (もの だ)
  "n3-attitude/mono-da#r9qqh8": "べき だ also fits.",
  // [困|こま]って いる [人|ひと] が いたら、 [助|たす]ける ＿＿。 (もの です)
  "n3-attitude/mono-da#1gjlnjq": "べき だ also fits.",
  // うち で は、 [最後|さいご] に お[風呂|ふろ] に [入|はい]った [人|ひと] が [掃除|そうじ] する こと に ＿＿。 (なって いる)
  "n3-attitude/koto-ni-natte-iru#1mgs5vo": "して いる also fits: the family's own rule.",
  // うち で は、 [最後|さいご] に お[風呂|ふろ] に [入|はい]った [人|ひと] が [掃除|そうじ] する こと に ＿＿。 (なって います)
  "n3-attitude/koto-ni-natte-iru#10ebr2w": "して いる also fits: the family's own rule.",
  // [夏休|なつやす]み は、 [家族|かぞく] で [北海道|ほっかいどう] に [行|い]く こと に ＿＿ ん だ。 (なって いる)
  "n3-attitude/koto-ni-natte-iru#9x4gdx": "して いる also fits: the family's own rule.",
  // [夏休|なつやす]み は、 [家族|かぞく] で [北海道|ほっかいどう] に [行|い]く こと に ＿＿ ん です。 (なって いる)
  "n3-attitude/koto-ni-natte-iru#1gwzte3": "して いる also fits: the family's own rule.",
  // More N3 (unit 二十)
  // [猫|ねこ] の [名前|なまえ] を [呼|よ]びました。 ＿＿、 [猫|ねこ] は すぐ に [走|はし]って きました。 (すると)
  "n3-more/connectors-then#6r6y92": "そして also fits: and then it came.",
  // [猫|ねこ] の [名前|なまえ] を [呼|よ]んだ。 ＿＿、 [猫|ねこ] は すぐ に [走|はし]って きた。 (すると)
  "n3-more/connectors-then#16v8ygt": "そして also fits: and then it came.",
  // [会議|かいぎ] は [三時|さんじ] に [終|お]わります。 ＿＿、 [四時|よじ] の [電車|でんしゃ] に [乗|の]れます ね。 (そうすると)
  "n3-more/connectors-then#shf1p9": "それなら and じゃあ also fit: so in that case.",
  // [会議|かいぎ] は [三時|さんじ] に [終|お]わる。 ＿＿、 [四時|よじ] の [電車|でんしゃ] に [乗|の]れる ね。 (そうすると)
  "n3-more/connectors-then#npgh9t": "それなら and じゃあ also fit: so in that case.",
  // [明日|あした] は [兄|あに] も [来|く]る。 ＿＿、 [全部|ぜんぶ] で [六人|ろくにん] だ ね。 (そうすると)
  "n3-more/connectors-then#126j3ux": "それなら and じゃあ also fit: so in that case.",
  // [明日|あした] は [兄|あに] も [来|き]ます。 ＿＿、 [全部|ぜんぶ] で [六人|ろくにん] です ね。 (そうすると)
  "n3-more/connectors-then#iz40sv": "それなら and じゃあ also fit: so in that case.",
  // [道|みち] が [分|わ]からなく なった。 ＿＿、 [近|ちか]く の [店|みせ] で [聞|き]いて みた。 (そこで)
  "n3-more/connectors-then#f5lcht": "だから and それで also fit: so.",
  // [道|みち] が [分|わ]からなく なりました。 ＿＿、 [近|ちか]く の [店|みせ] で [聞|き]いて みました。 (そこで)
  "n3-more/connectors-then#a3tt8m": "だから and それで also fit: so.",
  // [雪|ゆき] で [電車|でんしゃ] が [止|と]まって しまいました。 ＿＿、 タクシー で [会社|かいしゃ] に [向|む]かいました。 (そこで)
  "n3-more/connectors-then#19o28hu": "だから and それで also fit: so.",
  // [雪|ゆき] で [電車|でんしゃ] が [止|と]まって しまった。 ＿＿、 タクシー で [会社|かいしゃ] に [向|む]かった。 (そこで)
  "n3-more/connectors-then#bmz0fi": "だから and それで also fit: so.",
  // お[客|きゃく]さん が [減|へ]って いた。 ＿＿、 [店長|てんちょう] は [新|あたら]しい メニュー を [考|かんが]えた。 (そこで)
  "n3-more/connectors-then#dwwq6d": "だから and それで also fit: so.",
  // お[客|きゃく]さん が [減|へ]って いました。 ＿＿、 [店長|てんちょう] は [新|あたら]しい メニュー を [考|かんが]えました。 (そこで)
  "n3-more/connectors-then#6yvppp": "だから and それで also fit: so.",
  // [来月|らいげつ]、 [町|まち] の お[祭|まつ]り が あります。 ＿＿、 みなさん に お[願|ねが]い が あります。 (そこで)
  "n3-more/connectors-then#1toavqj": "だから and それで also fit: so.",
  // [妹|いもうと] が [泣|な]き[出|だ]した。 ＿＿、 [犬|いぬ] が [来|き]た。 (すると)
  "n3-more/connectors-then#1lxa6r4": "そして also fits: and then it came.",
  // [妹|いもうと] が [泣|な]き[出|だ]した。 ＿＿、 [犬|いぬ] を [連|つ]れて きた。 (そこで)
  "n3-more/connectors-then#1lxkhj": "だから and それで also fit: so.",
  // ＿＿、 [七時|しちじ] に は [家|いえ] を [出|で]ない と。 (そうすると)
  "n3-more/connectors-then#pbjwld": "それなら and じゃあ also fit: so in that case.",
  // [天気予報|てんきよほう] は [晴|は]れ と [言|い]って いた。 ＿＿、 [朝|あさ] から ずっと [雨|あめ] だった。 (ところが)
  "n3-more/connectors-but#qj9xgw": "でも also fits: but.",
  // [天気予報|てんきよほう] は [晴|は]れ と [言|い]って いました。 ＿＿、 [朝|あさ] から ずっと [雨|あめ] でした。 (ところが)
  "n3-more/connectors-but#1r3mu40": "でも also fits: but.",
  // いつも より [早|はや]く [家|いえ] を [出|で]ました。 ＿＿、 バス が [来|こ]なくて、 [会議|かいぎ] に [遅|おく]れて しまいました。 (ところが)
  "n3-more/connectors-but#50niw2": "でも also fits: but.",
  // いつも より [早|はや]く [家|いえ] を [出|で]た。 ＿＿、 バス が [来|こ]なくて、 [会議|かいぎ] に [遅|おく]れて しまった。 (ところが)
  "n3-more/connectors-but#1m65ub9": "でも also fits: but.",
  // [有名|ゆうめい] な [店|みせ] だ から、 [楽|たの]しみ に して いた。 ＿＿、 [全然|ぜんぜん] おいしくなかった。 (ところが)
  "n3-more/connectors-but#1jsylk9": "でも also fits: but.",
  // [有名|ゆうめい] な [店|みせ] だ から、 [楽|たの]しみ に して いました。 ＿＿、 [全然|ぜんぜん] おいしくなかった です。 (ところが)
  "n3-more/connectors-but#ggyeha": "でも also fits: but.",
  // みんな [青|あお] チーム が [勝|か]つ と [思|おも]って いた。 ＿＿、 [最後|さいご] に [負|ま]けて しまった。 (ところが)
  "n3-more/connectors-but#pr2rhk": "でも also fits: but.",
  // みんな [青|あお] チーム が [勝|か]つ と [思|おも]って いました。 ＿＿、 [最後|さいご] に [負|ま]けて しまいました。 (ところが)
  "n3-more/connectors-but#fm95lr": "でも also fits: but.",
  // [新|あたら]しい スマホ を [買|か]った ん だ。 ＿＿、 すぐ [壊|こわ]れちゃった。 (ところが)
  "n3-more/connectors-but#z24qpj": "でも also fits: but.",
  // [最初|さいしょ] は [勝|か]って いた ん だ。 ＿＿、 [雨|あめ] で [中止|ちゅうし] に なっちゃった。 (ところが)
  "n3-more/connectors-but#1tk2lu": "でも also fits: but.",
  // [母|はは] が [教|おし]えて くれた ＿＿ [作|つく]ったら、 おいしく できた。 (とおり に)
  "n3-more/toori#1qqvr91": "よう に also fits: the way.",
  // [母|はは] が [教|おし]えて くれた ＿＿ [作|つく]ったら、 おいしく できました。 (とおり に)
  "n3-more/toori#11oitna": "よう に also fits: the way.",
  // [私|わたし] が [言|い]う ＿＿ [書|か]いて ください。 (とおり に)
  "n3-more/toori#8p5zd9": "よう に also fits: the way.",
  // [私|わたし] が [言|い]う ＿＿ [書|か]いて。 (とおり に)
  "n3-more/toori#1ji3vnd": "よう に also fits: the way.",
  // [地図|ちず] の ＿＿ [歩|ある]いた のに、 [道|みち] に [迷|まよ]って しまった。 (とおり に)
  "n3-more/toori#1jewbpu": "よう に also fits: the way.",
  // [地図|ちず] の ＿＿ [歩|ある]いた のに、 [道|みち] に [迷|まよ]って しまいました。 (とおり に)
  "n3-more/toori#1y2jjpc": "よう に also fits: the way.",
  // [説明書|せつめいしょ] の ＿＿ ボタン を [押|お]しました が、 [音|おと] が [出|で]ません。 (とおり に)
  "n3-more/toori#ife00g": "よう に also fits: the way.",
  // [説明書|せつめいしょ] の ＿＿ ボタン を [押|お]した けど、 [音|おと] が [出|で]ない。 (とおり に)
  "n3-more/toori#1t3idwb": "よう に also fits: the way.",
  // [休|やす]み の [日|ひ] も、 いつも＿＿ [七時|しちじ] に [起|お]きる。 (どおり)
  "n3-more/toori#13a5jik": "の よう に also fits: as always.",
  // [休|やす]み の [日|ひ] も、 いつも＿＿ [七時|しちじ] に [起|お]きます。 (どおり)
  "n3-more/toori#23n6ya": "の よう に also fits: as always.",
  // [箱|はこ] に [書|か]いて ある ＿＿ [作|つく]った だけ だ よ。 (とおり に)
  "n3-more/toori#162o9sy": "よう に also fits: the way.",
  // あの [歌手|かしゅ] の [名前|なまえ]、 [何|なん] でした ＿＿？ (っけ)
  "n3-more/kke#1pu9yfs": "か also fits: the plain polite question.",
  // [次|つぎ] の テスト は いつ でした ＿＿？ (っけ)
  "n3-more/kke#13nm1a2": "か also fits: the plain polite question.",
  // [会議|かいぎ] は [何時|なんじ] から でした ＿＿？ (っけ)
  "n3-more/kke#801f4j": "か also fits: the plain polite question.",
  // [田中|たなか]-さん の [家|いえ] は どこ でした ＿＿？ (っけ)
  "n3-more/kke#w9djc4": "か also fits: the plain polite question.",
  // [部屋|へや] の [鍵|かぎ]、 かけた ＿＿？ (っけ)
  "n3-more/kke#7fmc8p": "かな also fits: I wonder.",
  // [部屋|へや] の [鍵|かぎ]、 かけました ＿＿？ (っけ)
  "n3-more/kke#1cw1oro": "か also fits: the plain polite question.",
  // [昨日|きのう] の [晩|ばん]ご[飯|はん]、 [何|なに] を [食|た]べた ＿＿？ (っけ)
  "n3-more/kke#1irv4mq": "かな also fits: I wonder.",
  // [昨日|きのう] の [晩|ばん]ご[飯|はん]、 [何|なに] を [食|た]べました ＿＿？ (っけ)
  "n3-more/kke#19h586r": "か also fits: the plain polite question.",
  // [前|まえ] に どこ か で [会|あ]いました ＿＿？ (っけ)
  "n3-more/kke#enkd4": "か also fits: the plain polite question.",
  // [前|まえ] に どこ か で [会|あ]った ＿＿？ (っけ)
  "n3-more/kke#1xrcvpa": "かな also fits: I wonder.",
  // この [店|みせ]、 こんなに [高|たか]かった ＿＿？ (っけ)
  "n3-more/kke#ymtkrf": "かな also fits: I wonder.",
  // この [漢字|かんじ]、 どう [読|よ]む ん でした ＿＿？ (っけ)
  "n3-more/kke#15vd689": "か also fits: the plain polite question.",
  // [明日|あした] は [誰|だれ] が [来|く]る ん でした ＿＿？ (っけ)
  "n3-more/kke#1pojqdp": "か also fits: the plain polite question.",
  // [次|つぎ] の [駅|えき] で [降|お]りる ん でした ＿＿？ (っけ)
  "n3-more/kke#6ncdps": "か also fits: the plain polite question.",
  // [次|つぎ] の [駅|えき] で [降|お]りる ん だ ＿＿？ (っけ)
  "n3-more/kke#thqu9f": "よね also fits: that's right, isn't it?",
  // [彼|かれ] は [納豆|なっとう] が [嫌|きら]い なん だ ＿＿？ (っけ)
  "n3-more/kke#1ar4ytd": "よね also fits: that's right, isn't it?",
  // [彼|かれ] は [納豆|なっとう] が [嫌|きら]い なん でした ＿＿？ (っけ)
  "n3-more/kke#c73wwq": "か also fits: the plain polite question.",
  // [仕事|しごと] の ＿＿ [寄|よ]った だけ だ から、 すぐ [帰|かえ]る よ。 (ついで に)
  "n3-more/tsuide-ni#9vp455": "[途中|とちゅう] で also fits: on the way.",
  // [仕事|しごと] の ＿＿ [寄|よ]った だけ です から、 すぐ [帰|かえ]ります よ。 (ついで に)
  "n3-more/tsuide-ni#2kugyx": "[途中|とちゅう] で also fits: on the way.",
  // [買|か]い[物|もの] の ＿＿、 [母|はは] の [家|いえ] に [寄|よ]った。 (ついで に)
  "n3-more/tsuide-ni#pxpyll": "[途中|とちゅう] で also fits: on the way.",
  // [週末|しゅうまつ] に＿＿、 もっと [寒|さむ]く なる らしい よ。 (かけて)
  "n3-more/ni-kakete#vw0dmf": "[向|む]かって also fits: towards.",
  // [駅|えき] から [公園|こうえん] に＿＿、 [新|あたら]しい [店|みせ] が [増|ふ]えて きた。 (かけて)
  "n3-more/ni-kakete#7apv8n": "[向|む]かって also fits: towards.",
  // [駅|えき] から [公園|こうえん] に＿＿、 [新|あたら]しい [店|みせ] が [増|ふ]えて きました。 (かけて)
  "n3-more/ni-kakete#npi5u0": "[向|む]かって also fits: towards.",
  // この [山|やま] から [海|うみ] に＿＿、 [昔|むかし] は [緑|みどり] が [多|おお]かった です。 (かけて)
  "n3-more/ni-kakete#19d17ks": "[向|む]かって also fits: towards.",
  // この [山|やま] から [海|うみ] に＿＿、 [昔|むかし] は [緑|みどり] が [多|おお]かった。 (かけて)
  "n3-more/ni-kakete#eli3l4": "[向|む]かって also fits: towards.",
  // [仕事|しごと] に＿＿ [一番|いちばん] [重要|じゅうよう] な の は、 [約束|やくそく] を [守|まも]る こと です。 (おいて)
  "n3-more/ni-oite#bxevuy": "とって also fits: for.",
  // [今|いま] の [社会|しゃかい] に＿＿、 ネット は [必要|ひつよう] な もの だ。 (おいて)
  "n3-more/ni-oite#1p707p7": "とって also fits: for.",
  // [朝|あさ] [六時|ろくじ] に ＿＿、 [駅|えき] まで [歩|ある]いた。 ([起|お]き)
  "n3-more/de-aru#1o2xcjg": "The て form also fits.",
  // [町|まち] の [人口|じんこう] は ＿＿、 [店|みせ] も [少|すく]なく なった。 ([減|へ]り)
  "n3-more/de-aru#1vusppz": "The て form also fits.",
  // [学生|がくせい] は この [本|ほん] を ＿＿、 レポート を [書|か]く。 ([読|よ]み)
  "n3-more/de-aru#1hkiqee": "The て form also fits.",
  // この [島|しま] は、 [冬|ふゆ] は ＿＿、 [夏|なつ] は とても [暑|あつ]い。 ([寒|さむ]く)
  "n3-more/de-aru#forie1": "The て form also fits.",
  // [彼女|かのじょ] は [医者|いしゃ] で ＿＿、 [有名|ゆうめい] な [作家|さっか] で も ある。 (あり)
  "n3-more/de-aru#2tp2h7": "The て form also fits.",
  // [駅|えき] で [昔|むかし] の [友達|ともだち] に [会|あ]って、 [二時間|にじかん] も [話|はな]し＿＿ しまいました。 ([込|こ]んで)
  "n3-more/stem-komu#148kaw8": "The plain て form also fits.",
  // [駅|えき] で [昔|むかし] の [友達|ともだち] に [会|あ]って、 [二時間|にじかん] も [話|はな]し＿＿ しまった。 ([込|こ]んで)
  "n3-more/stem-komu#7qav1m": "The plain て form also fits.",
  // [彼|かれ] は [窓|まど] の [前|まえ] で [何|なに]か [考|かんが]え＿＿ いる。 ([込|こ]んで)
  "n3-more/stem-komu#1vzf5ln": "The plain て form also fits.",
  // [彼|かれ] は [窓|まど] の [前|まえ] で [何|なに]か [考|かんが]え＿＿ います。 ([込|こ]んで)
  "n3-more/stem-komu#1ow3kvz": "The plain て form also fits.",
  // [祖母|そぼ] は その うそ を [本当|ほんとう] だ と [信|しん]じ＿＿ います。 ([込|こ]んで)
  "n3-more/stem-komu#o3wfjw": "The plain て form also fits.",
  // [祖母|そぼ] は その うそ を [本当|ほんとう] だ と [信|しん]じ＿＿ いる。 ([込|こ]んで)
  "n3-more/stem-komu#s1jzj6": "The plain て form also fits.",
  // それ は [信|しん]じ＿＿ [話|はなし] です。 (がたい)
  "n3-more/stem-gatai#1oib05a": "られない also fits: can't believe, can't forget, can't throw away.",
  // それ は [信|しん]じ＿＿ [話|はなし] だ。 (がたい)
  "n3-more/stem-gatai#1w85u1u": "られない also fits: can't believe, can't forget, can't throw away.",
  // あの [夏|なつ] の [旅行|りょこう] は、 [忘|わす]れ＿＿ [思|おも]い[出|で] に なりました。 (がたい)
  "n3-more/stem-gatai#rsvzrx": "られない also fits: can't believe, can't forget, can't throw away.",
  // あの [夏|なつ] の [旅行|りょこう] は、 [忘|わす]れ＿＿ [思|おも]い[出|で] に なった。 (がたい)
  "n3-more/stem-gatai#bv16g5": "られない also fits: can't believe, can't forget, can't throw away.",
  // [古|ふる]い [時計|とけい] だ が、 [祖母|そぼ] に もらった [物|もの] な ので [捨|す]て＿＿。 (がたい)
  "n3-more/stem-gatai#1vimsjf": "られない also fits: can't believe, can't forget, can't throw away.",
  // [電気|でんき] の ない [生活|せいかつ] は、 [想像|そうぞう] し＿＿。 (がたい)
  "n3-more/stem-gatai#fynxaz": "にくい also fits: hard to.",
  // [電気|でんき] の ない [生活|せいかつ] は、 [想像|そうぞう] し＿＿ です。 (がたい)
  "n3-more/stem-gatai#13oletl": "にくい also fits: hard to.",
  // [彼|かれ] の [説明|せつめい] は [理解|りかい] し＿＿。 (がたい)
  "n3-more/stem-gatai#1189fnv": "にくい also fits: hard to.",
  // ドア を [開|あ]け＿＿ に しないで ください。 (っぱなし)
  "n3-more/ppanashi#84zd8m": "た まま also fits: left that way.",
  // ドア を [開|あ]け＿＿ に しないで。 (っぱなし)
  "n3-more/ppanashi#cfg61k": "た まま also fits: left that way.",
  // [昨日|きのう] は テレビ を つけ＿＿ で [寝|ね]て しまった。 (っぱなし)
  "n3-more/ppanashi#1aruvdn": "た まま also fits: left that way.",
  // [昨日|きのう] は テレビ を つけ＿＿ で [寝|ね]て しまいました。 (っぱなし)
  "n3-more/ppanashi#5b60k1": "た まま also fits: left that way.",
  // [借|か]り＿＿ だった [本|ほん] を、 やっと [返|かえ]しました。 (っぱなし)
  "n3-more/ppanashi#17mfjma": "た まま also fits: left that way.",
  // [借|か]り＿＿ だった [本|ほん] を、 やっと [返|かえ]した。 (っぱなし)
  "n3-more/ppanashi#8epu9": "た まま also fits: left that way.",
  // [台所|だいどころ] の [電気|でんき]、 また つけ＿＿ だった よ。 (っぱなし)
  "n3-more/ppanashi#aixr27": "た まま also fits: left that way.",
  // [冷蔵庫|れいぞうこ] も [開|あ]け＿＿ だった し… (っぱなし)
  "n3-more/ppanashi#1mofiw1": "た まま also fits: left that way.",
  // うち の チーム は、 [今年|ことし] ずっと [負|ま]け＿＿ だ。 (っぱなし)
  "n3-more/ppanashi#1lyk0ey": "て ばかり also fits: nothing but.",
  // うち の チーム は、 [今年|ことし] ずっと [負|ま]け＿＿ です。 (っぱなし)
  "n3-more/ppanashi#1vfet5i": "て ばかり also fits: nothing but.",
  // [二人|ふたり]＿＿ で [話|はな]したい こと が あります。 (きり)
  "n3-more/ppanashi#1k928hv": "だけ also fits: only, just.",
  // [二人|ふたり]＿＿ で [話|はな]したい こと が ある ん だ。 (きり)
  "n3-more/ppanashi#1uizqv2": "だけ also fits: only, just.",
  // [子供|こども]たち が [出|で]かけて、 [家|いえ] に [一人|ひとり]＿＿ に なった。 (きり)
  "n3-more/ppanashi#14z7pm5": "だけ also fits: only, just.",
  // [子供|こども]たち が [出|で]かけて、 [家|いえ] に [一人|ひとり]＿＿ に なりました。 (きり)
  "n3-more/ppanashi#18337r9": "だけ also fits: only, just.",
  // [彼|かれ] と [話|はな]した の は、 [一度|いちど]＿＿ です。 (きり)
  "n3-more/ppanashi#5ja05f": "だけ also fits: only, just.",
  // [彼|かれ] と [話|はな]した の は、 [一度|いちど]＿＿ だ。 (きり)
  "n3-more/ppanashi#1iudabx": "だけ also fits: only, just.",
  // [残|のこ]って いる お[金|かね] は、 これ＿＿ だ。 (きり)
  "n3-more/ppanashi#9nfcl4": "だけ also fits: only, just.",
  // [残|のこ]って いる お[金|かね] は、 これ＿＿ です。 (きり)
  "n3-more/ppanashi#9c4la4": "だけ also fits: only, just.",
  // [昨日|きのう] は [二人|ふたり] ＿＿ で [食事|しょくじ] を した。 (だけ)
  "n3-more/ppanashi#d7qpc1": "だけ also fits: only, just.",
  // [昨日|きのう] は [二人|ふたり]＿＿ で [食事|しょくじ] を した。 (きり)
  "n3-more/ppanashi#191wl9": "だけ also fits: only, just.",
  // [兄|あに] は [朝|あさ] [出|で]かけた ＿＿、 まだ [帰|かえ]って きません。 (きり)
  "n3-more/ppanashi#xt861y": "まま also fits: went out, and still not back.",
  // [兄|あに] は [朝|あさ] [出|で]かけた ＿＿、 まだ [帰|かえ]って こない。 (きり)
  "n3-more/ppanashi#aitunu": "まま also fits: went out, and still not back.",
  // [彼女|かのじょ] は 「ごめん」 と [言|い]った ＿＿、 [何|なに] も [話|はな]さなかった。 (きり)
  "n3-more/ppanashi#116ke5m": "まま also fits: went out, and still not back.",
  // [彼女|かのじょ] は 「ごめん」 と [言|い]った ＿＿、 [何|なに] も [話|はな]しません でした。 (きり)
  "n3-more/ppanashi#r4d20g": "まま also fits: went out, and still not back.",
  // この レポート は [間違|まちが]い＿＿ です。 (だらけ)
  "n3-more/darake#1x819f5": "ばかり also fits: nothing but.",
  // この レポート は [間違|まちが]い＿＿ だ。 (だらけ)
  "n3-more/darake#51mmh7": "ばかり also fits: nothing but.",
  // [祭|まつ]り の [後|あと]、 [公園|こうえん] は ごみ＿＿ だった。 (だらけ)
  "n3-more/darake#5v7scx": "ばかり also fits: nothing but.",
  // [祭|まつ]り の [後|あと]、 [公園|こうえん] は ごみ＿＿ でした。 (だらけ)
  "n3-more/darake#1eumdca": "ばかり also fits: nothing but.",
  // [彼|かれ] の [話|はなし] は うそ＿＿ だ から、 [信|しん]じない ほう が いい よ。 (だらけ)
  "n3-more/darake#1gzt7fu": "ばかり also fits: nothing but.",
  // [彼|かれ] の [部屋|へや] は [本|ほん] ＿＿ だ。 (ばかり)
  "n3-more/darake#1ftlwyn": "だけ also fits: only books.",
  // この ゲーム は ルール が [簡単|かんたん] で、 [初心者|しょしんしゃ]＿＿ です。 ([向|む]き)
  "n3-more/muki-muke#1ng6jyd": "[向|む]け and [用|よう] also fit: for them.",
  // この ゲーム は ルール が [簡単|かんたん] で、 [初心者|しょしんしゃ]＿＿ だ よ。 ([向|む]き)
  "n3-more/muki-muke#1t29hrz": "[向|む]け and [用|よう] also fit: for them.",
  // もう [少|すこ]し [夏|なつ]＿＿ の [服|ふく] は ありません か？ ([向|む]き)
  "n3-more/muki-muke#bde72w": "[向|む]け and [用|よう] also fit: for them.",
  // もう [少|すこ]し [夏|なつ]＿＿ の [服|ふく] は ない？ ([向|む]き)
  "n3-more/muki-muke#4uo43p": "[向|む]け and [用|よう] also fit: for them.",
  // これ は [軽|かる]くて [乗|の]りやすい ので、 [初|はじ]めて の [人|ひと]＿＿ です よ。 ([向|む]き)
  "n3-more/muki-muke#xq84lq": "[向|む]け and [用|よう] also fit: for them.",
  // これ は [小学生|しょうがくせい]＿＿ の [辞書|じしょ] です。 ([向|む]け)
  "n3-more/muki-muke#q8egg1": "の ため and [用|よう] also fit: for them.",
  // これ は [小学生|しょうがくせい]＿＿ の [辞書|じしょ] だ よ。 ([向|む]け)
  "n3-more/muki-muke#1rgeb3f": "の ため and [用|よう] also fit: for them.",
  // この [大学|だいがく] に は、 [留学生|りゅうがくせい]＿＿ の クラス が たくさん ある。 ([向|む]け)
  "n3-more/muki-muke#1q1itao": "の ため and [用|よう] also fit: for them.",
  // この [大学|だいがく] に は、 [留学生|りゅうがくせい]＿＿ の クラス が たくさん あります。 ([向|む]け)
  "n3-more/muki-muke#58bfxa": "の ため and [用|よう] also fit: for them.",
  // この [小説|しょうせつ] は、 [若|わか]い [人|ひと]＿＿ に [書|か]かれた。 ([向|む]け)
  "n3-more/muki-muke#x90x5d": "の ため and [用|よう] also fit: for them.",
  // この [小説|しょうせつ] は、 [若|わか]い [人|ひと]＿＿ に [書|か]かれました。 ([向|む]け)
  "n3-more/muki-muke#8o9xg2": "の ため and [用|よう] also fit: for them.",
  // すみません、 [子供|こども]＿＿ の [自転車|じてんしゃ] は あります か？ ([向|む]け)
  "n3-more/muki-muke#1m4rtu0": "の ため and [用|よう] also fit: for them.",
  // [雨|あめ] が [降|ふ]った ＿＿、 [道|みち] が ぬれて いる。 (から)
  "n3-more/koto-kara#jkin0h": "ので and ため also fit: because.",
  // [寒|さむ]く なる ＿＿、 [風邪|かぜ] を [引|ひ]く [人|ひと] が [増|ふ]えて います。 (とともに)
  "n3-more/to-tomo-ni#1fhpprs": "につれて also fits: as one thing changes.",
  // [寒|さむ]く なる ＿＿、 [風邪|かぜ] を [引|ひ]く [人|ひと] が [増|ふ]えて いる。 (とともに)
  "n3-more/to-tomo-ni#1j018f2": "につれて also fits: as one thing changes.",
  // [町|まち] の [人口|じんこう] が [増|ふ]える ＿＿、 [新|あたら]しい [店|みせ] も [増|ふ]えて きた。 (とともに)
  "n3-more/to-tomo-ni#1kub0iy": "につれて also fits: as one thing changes.",
  // [町|まち] の [人口|じんこう] が [増|ふ]える ＿＿、 [新|あたら]しい [店|みせ] も [増|ふ]えて きました。 (とともに)
  "n3-more/to-tomo-ni#1j73eth": "につれて also fits: as one thing changes.",
  // ドア が [開|あ]いた ＿＿、 [犬|いぬ] が [外|そと] に [走|はし]って いった。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#17p326u": "とたん also fits: the moment it opened.",
  // ドア が [開|あ]いた ＿＿、 [犬|いぬ] が [外|そと] に [走|はし]って いきました。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#19rxeb": "とたん also fits: the moment it opened.",
  // [彼|かれ] の [部屋|へや] は [本|ほん]＿＿ だ。 (だらけ)
  "n3-more/darake#1hnjliw": "pair line: the other side fits the same gap",
  // この [島|しま] は、 [猫|ねこ] が [多|おお]い ＿＿ から 「[猫|ねこ] の [島|しま]」 と [呼|よ]ばれて います。 (こと)
  "n3-more/koto-kara#c5zbi3": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // この [島|しま] は、 [猫|ねこ] が [多|おお]い ＿＿ から 「[猫|ねこ] の [島|しま]」 と [呼|よ]ばれて いる。 (こと)
  "n3-more/koto-kara#1xureyf": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [花火|はなび] が よく [見|み]える ＿＿ から、 この [橋|はし] は 「[花火|はなび] の [橋|はし]」 と [呼|よ]ばれる よう に なった。 (こと)
  "n3-more/koto-kara#1meme8s": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [花火|はなび] が よく [見|み]える ＿＿ から、 この [橋|はし] は 「[花火|はなび] の [橋|はし]」 と [呼|よ]ばれる よう に なりました。 (こと)
  "n3-more/koto-kara#1bpmrqo": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [同|おな]じ [大学|だいがく] だった ＿＿ から、 [二人|ふたり] は よく [話|はな]す よう に なりました。 (こと)
  "n3-more/koto-kara#rf1l17": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [同|おな]じ [大学|だいがく] だった ＿＿ から、 [二人|ふたり] は よく [話|はな]す よう に なった。 (こと)
  "n3-more/koto-kara#qq8mur": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [駅|えき] に [近|ちか]くて [便利|べんり] な ＿＿ から、 この [町|まち] は [若|わか]い [人|ひと] に [人気|にんき] が ある。 (こと)
  "n3-more/koto-kara#8wuvfo": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [駅|えき] に [近|ちか]くて [便利|べんり] な ＿＿ から、 この [町|まち] は [若|わか]い [人|ひと] に [人気|にんき] が あります。 (こと)
  "n3-more/koto-kara#acybmi": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [声|こえ] が よく [似|に]て いる ＿＿ から、 [二人|ふたり] は [兄弟|きょうだい] だ と [分|わ]かりました。 (こと)
  "n3-more/koto-kara#z7vxf5": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [声|こえ] が よく [似|に]て いる ＿＿ から、 [二人|ふたり] は [兄弟|きょうだい] だ と [分|わ]かった。 (こと)
  "n3-more/koto-kara#k0vdsp": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [古|ふる]い [皿|さら] が たくさん [見|み]つかった ＿＿ から、 [昔|むかし] ここ に [町|まち] が あった と [考|かんが]えられて います。 (こと)
  "n3-more/koto-kara#fdjn58": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [古|ふる]い [皿|さら] が たくさん [見|み]つかった ＿＿ から、 [昔|むかし] ここ に [町|まち] が あった と [考|かんが]えられて いる。 (こと)
  "n3-more/koto-kara#1vkxgaa": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [窓|まど] が [割|わ]られて いた ＿＿ から、 [誰|だれ]か が [入|はい]った と [分|わ]かった。 (こと)
  "n3-more/koto-kara#kcpobf": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [窓|まど] が [割|わ]られて いた ＿＿ から、 [誰|だれ]か が [入|はい]った と [分|わ]かりました。 (こと)
  "n3-more/koto-kara#rmk08z": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [店|みせ] の [前|まえ] に いつも [人|ひと] が [並|なら]んで いる ＿＿ から、 [人気|にんき] が ある こと が [分|わ]かります。 (こと)
  "n3-more/koto-kara#16nlu57": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [店|みせ] の [前|まえ] に いつも [人|ひと] が [並|なら]んで いる ＿＿ から、 [人気|にんき] が ある こと が [分|わ]かる。 (こと)
  "n3-more/koto-kara#1w6s9yh": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [道|みち] が ぬれて いる ＿＿ から、 [雨|あめ] が [降|ふ]った と [分|わ]かる。 (こと)
  "n3-more/koto-kara#zyyi9z": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [昔|むかし]、 [山|やま] の [猿|さる] が よく [渡|わた]って いた ＿＿ から、 この [名前|なまえ] に なりました。 (こと)
  "n3-more/koto-kara#r7s6m": "こと alone is the only possible answer; with から in the gap, から and ので fit.",
  // [思|おも]った ＿＿、 あの [映画|えいが] は [面白|おもしろ]くなかった。 (とおり)
  "n3-more/toori#1xabbrm": "よう に also fits: as I thought.",
  // [思|おも]った ＿＿、 あの [映画|えいが] は [面白|おもしろ]くなかった です。 (とおり)
  "n3-more/toori#vjxfbi": "よう に also fits: as I thought.",
  // コンビニ に [行|い]く ＿＿、 この [手紙|てがみ] を [出|だ]して くれます か？ (ついで に)
  "n3-more/tsuide-ni#ih2vvx": "[途中|とちゅう] で also fits: on the way.",
  // コンビニ に [行|い]く ＿＿、 この [手紙|てがみ] を [出|だ]して くれる？ (ついで に)
  "n3-more/tsuide-ni#fvrra2": "[途中|とちゅう] で also fits: on the way.",
  // [買|か]い[物|もの] の ＿＿、 [図書館|としょかん] で [本|ほん] を [借|か]りて きました。 (ついで に)
  "n3-more/tsuide-ni#zr71xe": "[途中|とちゅう] で also fits: on the way.",
  // [買|か]い[物|もの] の ＿＿、 [図書館|としょかん] で [本|ほん] を [借|か]りて きた。 (ついで に)
  "n3-more/tsuide-ni#1j00ibl": "[途中|とちゅう] で also fits: on the way.",
  // [旅行|りょこう] の ＿＿、 [大学|だいがく] の [友達|ともだち] に [会|あ]って きた。 (ついで に)
  "n3-more/tsuide-ni#w7nnk5": "[途中|とちゅう] で also fits: on the way.",
  // [旅行|りょこう] の ＿＿、 [大学|だいがく] の [友達|ともだち] に [会|あ]って きました。 (ついで に)
  "n3-more/tsuide-ni#ewu0py": "[途中|とちゅう] で also fits: on the way.",
  // [散歩|さんぽ] の ＿＿、 ごみ を [出|だ]して きて。 (ついで に)
  "n3-more/tsuide-ni#184nua0": "[途中|とちゅう] で also fits: on the way.",
  // [散歩|さんぽ] の ＿＿、 ごみ を [出|だ]して きて ください。 (ついで に)
  "n3-more/tsuide-ni#bvdvue": "[途中|とちゅう] で also fits: on the way.",
  // [出張|しゅっちょう] で [京都|きょうと] に [行|い]った ＿＿、 [有名|ゆうめい] な お[寺|てら] を [見|み]て きた。 (ついで に)
  "n3-more/tsuide-ni#40gsdt": "ときに also fits: when I went.",
  // [出張|しゅっちょう] で [京都|きょうと] に [行|い]った ＿＿、 [有名|ゆうめい] な お[寺|てら] を [見|み]て きました。 (ついで に)
  "n3-more/tsuide-ni#ds9kxe": "ときに also fits: when I went.",
  // お[茶|ちゃ] を [入|い]れる ＿＿、 [私|わたし] の も [入|い]れて。 (ついで に)
  "n3-more/tsuide-ni#1dq3bhv": "なら also fits: if you're making some.",
  // お[茶|ちゃ] を [入|い]れる ＿＿、 [私|わたし] の も [入|い]れて ください。 (ついで に)
  "n3-more/tsuide-ni#u26d8v": "なら also fits: if you're making some.",
  // [言葉|ことば] は [時代|じだい] ＿＿ [変|か]わる。 (とともに)
  "n3-more/to-tomo-ni#wj0t2k": "につれて also fits: with the times.",
  // [言葉|ことば] は [時代|じだい] ＿＿ [変|か]わります。 (とともに)
  "n3-more/to-tomo-ni#15wqtk2": "につれて also fits: with the times.",
  // いつ の [時代|じだい] に＿＿ も、 [健康|けんこう] は [大切|たいせつ] な もの だ。 (おいて)
  "n3-more/ni-oite#dub8c6": "なって and あって also fit: in any age.",
  // Reasons, triggers and results (unit 二十一)
  // プロ で ある ＿＿、 [同|おな]じ [失敗|しっぱい] は [許|ゆる]されない。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#1kawyg5": "から and ので also fit when no は follows.",
  // プロ で ある ＿＿、 [同|おな]じ [失敗|しっぱい] は [許|ゆる]されません。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#1semdod": "から and ので also fit when no は follows.",
  // [日本|にほん] に [来|き]た ＿＿、 [日本語|にほんご] が [上手|じょうず] に なった。 (から)
  "n2-reasons/kara-ni-wa#19jcfl7": "から and ので also fit when no は follows.",
  // [道|みち] が [混|こ]んで いた ＿＿、 [遅|おく]れて しまいました。 (もの です から)
  "n2-reasons/mono-dakara#qf5e47": "から and ので also fit; only the excuse differs.",
  // [道|みち] が [混|こ]んで いた ＿＿、 [遅|おく]れて しまった。 (もの だ から)
  "n2-reasons/mono-dakara#579roh": "から and ので also fit; only the excuse differs.",
  // とても [安|やす]かった ＿＿、 [三|みっ]つ も [買|か]って しまった。 (もの だ から)
  "n2-reasons/mono-dakara#1yko4ay": "から and ので also fit; only the excuse differs.",
  // とても [安|やす]かった ＿＿、 [三|みっ]つ も [買|か]って しまいました。 (もの です から)
  "n2-reasons/mono-dakara#lqptjm": "から and ので also fit; only the excuse differs.",
  // [猫|ねこ] が [好|す]き な ＿＿、 また [写真|しゃしん] を [撮|と]って しまった。 (もの だ から)
  "n2-reasons/mono-dakara#1jcyr4d": "から and ので also fit; only the excuse differs.",
  // [猫|ねこ] が [好|す]き な ＿＿、 また [写真|しゃしん] を [撮|と]って しまいました。 (もの です から)
  "n2-reasons/mono-dakara#re167f": "から and ので also fit; only the excuse differs.",
  // [日本|にほん] は [初|はじ]めて な ＿＿、 まだ [何|なに] も [分|わ]かりません。 (もの です から)
  "n2-reasons/mono-dakara#1s9ve0s": "から and ので also fit; only the excuse differs.",
  // [日本|にほん] は [初|はじ]めて な ＿＿、 まだ [何|なに] も [分|わ]からない。 (もの だ から)
  "n2-reasons/mono-dakara#1iu3dqp": "から and ので also fit; only the excuse differs.",
  // [風邪|かぜ] を [引|ひ]いて いた ＿＿、 [電話|でんわ] に [出|で]られません でした。 (もの で)
  "n2-reasons/mono-dakara#1hxsn2v": "から and ので also fit; only the excuse differs.",
  // [風邪|かぜ] を [引|ひ]いて いた ＿＿、 [電話|でんわ] に [出|で]られなかった。 (もの で)
  "n2-reasons/mono-dakara#1vmwh79": "から and ので also fit; only the excuse differs.",
  // [急|いそ]いで いた ＿＿、 [挨拶|あいさつ] も しないで [帰|かえ]って しまいました。 (もの で)
  "n2-reasons/mono-dakara#1r5ha43": "から and ので also fit; only the excuse differs.",
  // [急|いそ]いで いた ＿＿、 [挨拶|あいさつ] も しないで [帰|かえ]って しまった。 (もの で)
  "n2-reasons/mono-dakara#lfns2x": "から and ので also fit; only the excuse differs.",
  // すみません、 [目|め] が [悪|わる]い ＿＿、 よく [見|み]えない ん です。 (もの で)
  "n2-reasons/mono-dakara#8ed885": "から and ので also fit; only the excuse differs.",
  // ごめん、 [目|め] が [悪|わる]い ＿＿、 よく [見|み]えない ん だ。 (もの で)
  "n2-reasons/mono-dakara#1sl0f8r": "から and ので also fit; only the excuse differs.",
  // すみません、 [仕事|しごと] が なかなか [終|お]わらなかった ＿＿… (もの で)
  "n2-reasons/mono-dakara#54qxnj": "から and ので also fit; only the excuse differs.",
  // だって、 まだ [眠|ねむ]い ＿＿。 (もん)
  "n2-reasons/mono-dakara#v8qjip": "から also fits at the end of the sentence; only the sulk differs.",
  // [今日|きょう] は [行|い]かない よ。 [雨|あめ] が [降|ふ]って いる ＿＿。 (もん)
  "n2-reasons/mono-dakara#1qzdfvw": "から also fits at the end of the sentence; only the sulk differs.",
  // だって、 [誰|だれ] も [教|おし]えて くれなかった ん だ ＿＿。 (もん)
  "n2-reasons/mono-dakara#18toyib": "から also fits at the end of the sentence; only the sulk differs.",
  // [一人|ひとり] で できる よ。 もう [子供|こども] じゃ ない ＿＿。 (もん)
  "n2-reasons/mono-dakara#1oq63hq": "から also fits at the end of the sentence; only the sulk differs.",
  // [彼女|かのじょ] は [上手|じょうず] だ よ。 [毎日|まいにち] [練習|れんしゅう] して いる ＿＿。 (もの)
  "n2-reasons/mono-dakara#1ho2ebj": "から also fits at the end of the sentence; only the sulk differs.",
  // だって、 [今日|きょう] は ない ＿＿。 (もん)
  "n2-reasons/mono-dakara#fzvuui": "から also fits at the end of the sentence; only the sulk differs.",
  // [靴|くつ] が ない ＿＿、 もう [出|で]かけた と [分|わ]かった。 (こと から)
  "n2-reasons/koto-dakara#utg3q2": "ので also fits: because his shoes were gone.",
  // [京都|きょうと] で [一番|いちばん] [有名|ゆうめい] な お[寺|てら] ＿＿、 いつも [人|ひと] が いっぱい です。 (だけ あって)
  "n2-reasons/dake-atte#qwi2sy": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [京都|きょうと] で [一番|いちばん] [有名|ゆうめい] な お[寺|てら] ＿＿、 いつも [人|ひと] が いっぱい だ。 (だけ あって)
  "n2-reasons/dake-atte#19mahva": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [彼女|かのじょ] の [英語|えいご] は [素晴|すば]らしい。 イギリス に [留学|りゅうがく] した ＿＿。 (だけ の こと は ある)
  "n2-reasons/dake-atte#ucw4yq": "わけだ also fits: no wonder, that's why.",
  // [彼女|かのじょ] の [英語|えいご] は [素晴|すば]らしい です。 イギリス に [留学|りゅうがく] した ＿＿。 (だけ の こと は あります)
  "n2-reasons/dake-atte#1tdfmzm": "わけだ also fits: no wonder, that's why.",
  // ここ の ラーメン、 おいしい ね。 [有名|ゆうめい] な ＿＿ よ。 (だけ の こと は ある)
  "n2-reasons/dake-atte#12zs8hq": "わけだ also fits: no wonder, that's why.",
  // ここ の ラーメン、 おいしい です ね。 [有名|ゆうめい] な ＿＿ よ。 (だけ の こと は あります)
  "n2-reasons/dake-atte#qhe9og": "わけだ also fits: no wonder, that's why.",
  // [週末|しゅうまつ] ＿＿、 [映画館|えいがかん] は [混|こ]んで いた。 (だけ に)
  "n2-reasons/dake-atte#1e2w6w5": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [週末|しゅうまつ] ＿＿、 [映画館|えいがかん] は [混|こ]んで いました。 (だけ に)
  "n2-reasons/dake-atte#zyv58m": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [急|きゅう] な [話|はなし] ＿＿、 みんな [困|こま]って います。 (だけ に)
  "n2-reasons/dake-atte#aiscyh": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [急|きゅう] な [話|はなし] ＿＿、 みんな [困|こま]って いる。 (だけ に)
  "n2-reasons/dake-atte#opw9tt": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [期待|きたい] して いた ＿＿、 [負|ま]けた の は とても [残念|ざんねん] だ。 (だけ に)
  "n2-reasons/dake-atte#1ii9tws": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [期待|きたい] して いた ＿＿、 [負|ま]けた の は とても [残念|ざんねん] です。 (だけ に)
  "n2-reasons/dake-atte#1ggesb4": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [何度|なんど] も [失敗|しっぱい] した ＿＿、 [合格|ごうかく] できて [本当|ほんとう] に うれしい です。 (だけ に)
  "n2-reasons/dake-atte#9b7o6j": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [何度|なんど] も [失敗|しっぱい] した ＿＿、 [合格|ごうかく] できて [本当|ほんとう] に うれしい。 (だけ に)
  "n2-reasons/dake-atte#127xtbx": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // いつも [元気|げんき] な [人|ひと] ＿＿、 [入院|にゅういん] した と [聞|き]いて [驚|おどろ]いた。 (だけ に)
  "n2-reasons/dake-atte#zvp96o": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // いつも [元気|げんき] な [人|ひと] ＿＿、 [入院|にゅういん] した と [聞|き]いて [驚|おどろ]きました。 (だけ に)
  "n2-reasons/dake-atte#1n0ch44": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [初|はじ]めて の [子供|こども] ＿＿、 [両親|りょうしん] は とても [心配|しんぱい] して います。 (だけ に)
  "n2-reasons/dake-atte#v4q5qc": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [初|はじ]めて の [子供|こども] ＿＿、 [両親|りょうしん] は とても [心配|しんぱい] して いる。 (だけ に)
  "n2-reasons/dake-atte#1z0lwkq": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [有名|ゆうめい] な [店|みせ] ＿＿、 とても おいしかった。 (だけ あって)
  "n2-reasons/dake-atte#4mry7m": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [有名|ゆうめい] な [店|みせ] ＿＿、 おいしくなくて びっくり した。 (だけ に)
  "n2-reasons/dake-atte#1xrp066": "から, だから or なので also fits; only the praise or the “all the more” differs.",
  // [本当|ほんとう] の こと を [言|い]った ＿＿、 [友達|ともだち] を なくして しまった。 (ばかり に)
  "n2-reasons/bakari-ni#68joch": "から, ので and せいで also fit; only the regret differs.",
  // [本当|ほんとう] の こと を [言|い]った ＿＿、 [友達|ともだち] を なくして しまいました。 (ばかり に)
  "n2-reasons/bakari-ni#tfwwqj": "から, ので and せいで also fit; only the regret differs.",
  // [五分|ごふん] [寝坊|ねぼう] した ＿＿、 [飛行機|ひこうき] に [乗|の]れません でした。 (ばかり に)
  "n2-reasons/bakari-ni#ev3tln": "から, ので and せいで also fit; only the regret differs.",
  // [五分|ごふん] [寝坊|ねぼう] した ＿＿、 [飛行機|ひこうき] に [乗|の]れなかった。 (ばかり に)
  "n2-reasons/bakari-ni#ner9wp": "から, ので and せいで also fit; only the regret differs.",
  // お[金|かね] が ない ＿＿、 [留学|りゅうがく] を [諦|あきら]めた。 (ばかり に)
  "n2-reasons/bakari-ni#84f42u": "から, ので and せいで also fit; only the regret differs.",
  // お[金|かね] が ない ＿＿、 [留学|りゅうがく] を [諦|あきら]めました。 (ばかり に)
  "n2-reasons/bakari-ni#1t4sz9t": "から, ので and せいで also fit; only the regret differs.",
  // [字|じ] が [下手|へた] な ＿＿、 いつも [名前|なまえ] を [間違|まちが]えられる。 (ばかり に)
  "n2-reasons/bakari-ni#18xt62p": "から, ので and せいで also fit; only the regret differs.",
  // [字|じ] が [下手|へた] な ＿＿、 いつも [名前|なまえ] を [間違|まちが]えられます。 (ばかり に)
  "n2-reasons/bakari-ni#1b1v2hl": "から, ので and せいで also fit; only the regret differs.",
  // [外国人|がいこくじん] で ある ＿＿、 [部屋|へや] を [貸|か]して もらえません でした。 (ばかり に)
  "n2-reasons/bakari-ni#1rb2ohl": "から, ので and せいで also fit; only the regret differs.",
  // [外国人|がいこくじん] で ある ＿＿、 [部屋|へや] を [貸|か]して もらえなかった。 (ばかり に)
  "n2-reasons/bakari-ni#1gnmrmr": "から, ので and せいで also fit; only the regret differs.",
  // [窓|まど] を [開|あ]けて [寝|ね]た ＿＿、 [風邪|かぜ] を [引|ひ]いちゃった。 (ばかり に)
  "n2-reasons/bakari-ni#efsws7": "から, ので and せいで also fit; only the regret differs.",
  // [発表|はっぴょう] は [二階|にかい] の [教室|きょうしつ] ＿＿ [行|おこな]います。 (にて)
  "n2-reasons/ni-tsuki#1ju17d2": "で and sometimes において also fit; only the formality differs.",
  // [結果|けっか] は メール ＿＿ ご[連絡|れんらく] いたします。 (にて)
  "n2-reasons/ni-tsuki#3ci54c": "で and sometimes において also fit; only the formality differs.",
  // [本日|ほんじつ] の [営業|えいぎょう] は [九時|くじ] ＿＿ [終了|しゅうりょう] いたします。 (にて)
  "n2-reasons/ni-tsuki#pq85ms": "で and sometimes において also fit; only the formality differs.",
  // [駅|えき] の [改札|かいさつ] [前|まえ] ＿＿ お[待|ま]ち して おります。 (にて)
  "n2-reasons/ni-tsuki#10u8v0v": "で and sometimes において also fit; only the formality differs.",
  // [工事中|こうじちゅう] ＿＿、 [気|き] を つけて ください ね。 (な ので)
  "n2-reasons/ni-tsuki#tyjx93": "だから and ですから also fit.",
  // [雪|ゆき] の [事故|じこ] ＿＿、 [電車|でんしゃ] が [止|と]まった。 (によって)
  "n2-reasons/kikkake#651r7z": "で also fits: a direct cause.",
  // よく [調|しら]べた ＿＿、 [原因|げんいん] が [分|わ]かった。 ([結果|けっか])
  "n2-reasons/kekka-sue-ageku#1ecmcvy": "ので and ところ also fit after a た form.",
  // よく [調|しら]べた ＿＿、 [原因|げんいん] が [分|わ]かりました。 ([結果|けっか])
  "n2-reasons/kekka-sue-ageku#1huo70i": "ので and ところ also fit after a た form.",
  // みんな で [話|はな]し[合|あ]った ＿＿、 [旅行|りょこう] は [来年|らいねん] に なりました。 ([結果|けっか])
  "n2-reasons/kekka-sue-ageku#3w78gk": "ので and ところ also fit after a た form.",
  // みんな で [話|はな]し[合|あ]った ＿＿、 [旅行|りょこう] は [来年|らいねん] に なった。 ([結果|けっか])
  "n2-reasons/kekka-sue-ageku#2q5xcg": "ので and ところ also fit after a た form.",
  // [長|なが]い [話|はな]し[合|あ]い の ＿＿ に、 やっと みんな の [意見|いけん] が [同|おな]じ に なりました。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#8yz5ul": "[最後|さいご]に and [後|あと]に also fit after a noun.",
  // [長|なが]い [話|はな]し[合|あ]い の ＿＿ に、 やっと みんな の [意見|いけん] が [同|おな]じ に なった。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#1xn397p": "[最後|さいご]に and [後|あと]に also fit after a noun.",
  // [三時間|さんじかん] の [試合|しあい] の ＿＿ に、 [青|あお] チーム が [勝|か]った。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#1v9jsp7": "[最後|さいご]に and [後|あと]に also fit after a noun.",
  // [三時間|さんじかん] の [試合|しあい] の ＿＿ に、 [青|あお] チーム が [勝|か]ちました。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#4hlm8u": "[最後|さいご]に and [後|あと]に also fit after a noun.",
  // さんざん [待|ま]たされた ＿＿、 チケット は [買|か]えなかった。 (あげく)
  "n2-reasons/kekka-sue-ageku#wyg2nh": "[末|すえ]に and [結果|けっか] also fit; only the sigh differs.",
  // さんざん [待|ま]たされた ＿＿、 チケット は [買|か]えません でした。 (あげく)
  "n2-reasons/kekka-sue-ageku#19i81bz": "[末|すえ]に and [結果|けっか] also fit; only the sigh differs.",
  // さんざん [文句|もんく] を [言|い]った ＿＿、 [彼|かれ] は お[金|かね] を [払|はら]わないで [帰|かえ]って しまいました。 (あげく)
  "n2-reasons/kekka-sue-ageku#1mmqo97": "[末|すえ]に and [結果|けっか] also fit; only the sigh differs.",
  // さんざん [文句|もんく] を [言|い]った ＿＿、 [彼|かれ] は お[金|かね] を [払|はら]わないで [帰|かえ]って しまった。 (あげく)
  "n2-reasons/kekka-sue-ageku#10s1b4h": "[末|すえ]に and [結果|けっか] also fit; only the sigh differs.",
  // [長|なが]い けんか の ＿＿ に、 [二人|ふたり] は [別|わか]れて しまいました。 (あげく)
  "n2-reasons/kekka-sue-ageku#18xwrpl": "[最後|さいご]に and [後|あと]に also fit after a noun.",
  // [長|なが]い けんか の ＿＿ に、 [二人|ふたり] は [別|わか]れて しまった。 (あげく)
  "n2-reasons/kekka-sue-ageku#1mnpww3": "[最後|さいご]に and [後|あと]に also fit after a noun.",
  // [何日|なんにち] も [考|かんが]えた ＿＿、 [何|なに] も [決|き]められなかった。 (あげく)
  "n2-reasons/kekka-sue-ageku#1agoy7w": "[末|すえ]に and [結果|けっか] also fit; only the sigh differs.",
  // [一人|ひとり] で [住|す]む の は [寂|さび]しい。 ＿＿、 [家族|かぞく] と [住|す]みたい わけ で は ない。 (だからといって)
  "n2-reasons/kara-to-itte#ylagox": "でも also fits: but.",
  // [一人|ひとり] で [住|す]む の は [寂|さび]しい です。 ＿＿、 [家族|かぞく] と [住|す]みたい わけ で は ありません。 (だからといって)
  "n2-reasons/kara-to-itte#18plqil": "でも also fits: but.",
  // [安|やす]い ＿＿、 [買|か]う。 (から)
  "n2-reasons/kara-to-itte#d03kv4": "ので and し also fit.",
  // [子供|こども] の [数|かず] が [減|へ]って いる。 ＿＿、 [学校|がっこう] も [少|すく]なく なる だろう。 (したがって)
  "n2-reasons/connectors-so#1b7l6cv": "だから, ですから and そのため also fit; only the formality differs.",
  // [子供|こども] の [数|かず] が [減|へ]って います。 ＿＿、 [学校|がっこう] も [少|すく]なく なる でしょう。 (したがって)
  "n2-reasons/connectors-so#dhz1zh": "だから, ですから and そのため also fit; only the formality differs.",
  // この [薬|くすり] を [飲|の]む と、 [眠|ねむ]く なります。 ＿＿、 [飲|の]んだ [後|あと] は [運転|うんてん] できません。 (したがって)
  "n2-reasons/connectors-so#6puffj": "だから, ですから and そのため also fit; only the formality differs.",
  // この [薬|くすり] を [飲|の]む と、 [眠|ねむ]く なる。 ＿＿、 [飲|の]んだ [後|あと] は [運転|うんてん] できない。 (したがって)
  "n2-reasons/connectors-so#1620x2t": "だから, ですから and そのため also fit; only the formality differs.",
  // [彼|かれ] は その [夜|よる]、 [大阪|おおさか] に いた。 ＿＿、 [東京|とうきょう] で [彼|かれ] を [見|み]た と いう [話|はなし] は [正|ただ]しくない。 (したがって)
  "n2-reasons/connectors-so#1mpgfyt": "だから, ですから and そのため also fit; only the formality differs.",
  // [彼|かれ] は その [夜|よる]、 [大阪|おおさか] に いました。 ＿＿、 [東京|とうきょう] で [彼|かれ] を [見|み]た と いう [話|はなし] は [正|ただ]しく ありません。 (したがって)
  "n2-reasons/connectors-so#uyvq7i": "だから, ですから and そのため also fit; only the formality differs.",
  // [今年|ことし] の [夏|なつ] は [雨|あめ] が [少|すく]なかった。 ＿＿、 [野菜|やさい] の [値段|ねだん] が [上|あ]がって いる。 (したがって)
  "n2-reasons/connectors-so#13qk562": "だから, ですから and そのため also fit; only the formality differs.",
  // [今年|ことし] の [夏|なつ] は [雨|あめ] が [少|すく]なかった です。 ＿＿、 [野菜|やさい] の [値段|ねだん] が [上|あ]がって います。 (したがって)
  "n2-reasons/connectors-so#16etrtk": "だから, ですから and そのため also fit; only the formality differs.",
  // お[客|きゃく]さん が [減|へ]った。 ＿＿、 [新|あたら]しい メニュー を [作|つく]ろう よ。 (だから)
  "n2-reasons/connectors-so#2ad1go": "それで and じゃあ also fit.",
  // [客|きゃく] の [数|かず] が [減|へ]った。 ＿＿、 [新|あたら]しい [計画|けいかく] が [必要|ひつよう] で ある。 (したがって)
  "n2-reasons/connectors-so#39bimt": "だから, ですから and そのため also fit; only the formality differs.",
  // [一年|いちねん] [悩|なや]んだ ＿＿ に、 [会社|かいしゃ] を [辞|や]める こと に した。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#1eilhgj": "後 also fits after a た form.",
  // [一年|いちねん] [悩|なや]んだ ＿＿ に、 [会社|かいしゃ] を [辞|や]める こと に しました。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#1blfjdg": "後 also fits after a た form.",
  // [何度|なんど] も [考|かんが]えた ＿＿ に、 [国|くに] に [帰|かえ]る こと に しました。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#1eta1zz": "後 also fits after a た form.",
  // [何度|なんど] も [考|かんが]えた ＿＿ に、 [国|くに] に [帰|かえ]る こと に した。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#xp8des": "後 also fits after a た form.",
  // [何日|なんにち] も [考|かんが]えた ＿＿ に、 いい [名前|なまえ] を [決|き]めた。 ([末|すえ])
  "n2-reasons/kekka-sue-ageku#1699pf5": "後 also fits after a た form.",
  // [一時間|いちじかん] も [迷|まよ]った ＿＿ に、 [何|なに] も [買|か]わないで [帰|かえ]った。 (あげく)
  "n2-reasons/kekka-sue-ageku#163dpqw": "後 also fits after a た form.",
  // [一時間|いちじかん] も [迷|まよ]った ＿＿ に、 [何|なに] も [買|か]わないで [帰|かえ]りました。 (あげく)
  "n2-reasons/kekka-sue-ageku#1iye89o": "後 also fits after a た form.",
  // ううん。 [三時間|さんじかん] も [迷|まよ]った ＿＿ に、 [買|か]わなかった。 (あげく)
  "n2-reasons/kekka-sue-ageku#p4mw86": "後 also fits after a た form.",
  // [試験|しけん] の ＿＿、 [妹|いもうと] は [一番|いちばん] [上|うえ] の クラス に [入|はい]った。 ([結果|けっか])
  "n2-reasons/kekka-sue-ageku#wxagsj": "後 also fits.",
  // [試験|しけん] の ＿＿、 [妹|いもうと] は [一番|いちばん] [上|うえ] の クラス に [入|はい]りました。 ([結果|けっか])
  "n2-reasons/kekka-sue-ageku#1cc8i8b": "後 also fits.",
  // [工事中|こうじちゅう] に＿＿、 この [橋|はし] は [渡|わた]れません。 (つき)
  "n2-reasons/ni-tsuki#180g8oc": "により also fits: the reason by によって.",
  // [本日|ほんじつ] は [定休日|ていきゅうび] に＿＿、 お[休|やす]み させて いただきます。 (つき)
  "n2-reasons/ni-tsuki#139quoj": "により also fits: the reason by によって.",
  // [台風|たいふう] に＿＿、 [本日|ほんじつ] の [営業|えいぎょう] は [三時|さんじ] まで と いたします。 (つき)
  "n2-reasons/ni-tsuki#zgnxb": "により also fits: the reason by によって.",
  // [好評|こうひょう] に＿＿、 [冬|ふゆ] の メニュー を [来月|らいげつ] まで [続|つづ]けます。 (つき)
  "n2-reasons/ni-tsuki#1t6daz0": "により also fits: the reason by によって.",
  // [工事中|こうじちゅう] に＿＿、 ご[注意|ちゅうい] ください。 (つき)
  "n2-reasons/ni-tsuki#saq1oz": "により also fits: the reason by によって.",
  // [先生|せんせい] が [教|おし]えて くれた ＿＿、 [合格|ごうかく] できた。 (おかげ で)
  "n2-reasons/kai-ga-aru#1jsz8qr": "から and ので also fit; the pair line tests another point.",
  // [部屋|へや] が [静|しず]か な ＿＿ か、 よく [眠|ねむ]れた。 (せい)
  "n2-reasons/bakari-ni#9x0vad": "おかげ also fits: a good result.",
  // [部屋|へや] が [静|しず]か な ＿＿ か、 よく [眠|ねむ]れました。 (せい)
  "n2-reasons/bakari-ni#1ypcfye": "おかげ also fits: a good result.",
  // [静|しず]か で きれい だ し、 この ホテル は [高|たか]い ＿＿ ね。 (だけ の こと は ある)
  "n2-reasons/dake-atte#1r08jh3": "わけだ also fits: no wonder.",
  // [静|しず]か で きれい です し、 この ホテル は [高|たか]い ＿＿ ね。 (だけ の こと は あります)
  "n2-reasons/dake-atte#14wsa69": "わけだ also fits: no wonder.",
  // Occasions, order and change (unit 二十二)
  // この カード は、 [本|ほん] を [借|か]りる ＿＿ [必要|ひつよう] です。 ([際|さい] に)
  "n2-time/sai-ni#7icwiu": "とき also fits; only the formality differs.",
  // この カード は、 [本|ほん] を [借|か]りる ＿＿ [必要|ひつよう] だ。 ([際|さい] に)
  "n2-time/sai-ni#o3brxm": "とき also fits; only the formality differs.",
  // お[降|お]り の ＿＿、 お[忘|わす]れ[物|もの] に ご[注意|ちゅうい] ください。 ([際|さい] は)
  "n2-time/sai-ni#ud8gc5": "とき also fits; only the formality differs.",
  // [地震|じしん] の ＿＿ は、 エレベーター を [使|つか]わないで ください。 ([際|さい] に)
  "n2-time/sai-ni#1wny30j": "とき also fits; only the formality differs.",
  // [先月|せんげつ] [大阪|おおさか] に [出張|しゅっちょう] した ＿＿、 [大学|だいがく] の [先輩|せんぱい] に [会|あ]いました。 ([際|さい] に)
  "n2-time/sai-ni#8rvmh8": "とき also fits; only the formality differs.",
  // [先月|せんげつ] [大阪|おおさか] に [出張|しゅっちょう] した ＿＿、 [大学|だいがく] の [先輩|せんぱい] に [会|あ]った。 ([際|さい] に)
  "n2-time/sai-ni#cw902e": "とき also fits; only the formality differs.",
  // [出発|しゅっぱつ] に＿＿、 [大切|たいせつ] な こと を [二|ふた]つ お[話|はな]し します。 ([際|さい]して)
  "n2-time/sai-ni#t62fa0": "[先立|さきだ]って also fits: ahead of our departure.",
  // [再来週|さらいしゅう] の [金曜日|きんようび] です。 お[返|かえ]し の ＿＿ も、 この カード を お[持|も]ち ください。 ([際|さい] に)
  "n2-time/sai-ni#dnlrtw": "とき also fits; only the formality differs.",
  // [会議|かいぎ] に＿＿、 [資料|しりょう] を メール で [送|おく]りました。 ([先立|さきだ]って)
  "n2-time/ni-atatte#1k6d6eb": "[向|む]けて also fits: working towards the event.",
  // [会議|かいぎ] に＿＿、 [資料|しりょう] を メール で [送|おく]った。 ([先立|さきだ]って)
  "n2-time/ni-atatte#14x64b": "[向|む]けて also fits: working towards the event.",
  // [順調|じゅんちょう] です。 [開会|かいかい] に＿＿、 [選手|せんしゅ] に ルール を [説明|せつめい] する [予定|よてい] です。 ([先立|さきだ]って)
  "n2-time/ni-atatte#4zj251": "[向|む]けて also fits: working towards the event.",
  // [日本|にほん] に [来|き]て ＿＿、 [毎日|まいにち] [日記|にっき] を [書|か]いて いる。 ([以来|いらい])
  "n2-time/irai-buri#8jcwo3": "から also fits: since.",
  // [日本|にほん] に [来|き]て ＿＿、 [毎日|まいにち] [日記|にっき] を [書|か]いて います。 ([以来|いらい])
  "n2-time/irai-buri#1l5ax1j": "から also fits: since.",
  // [大学|だいがく] を [卒業|そつぎょう] して ＿＿、 [彼|かれ] に は [一度|いちど] も [会|あ]って いません。 ([以来|いらい])
  "n2-time/irai-buri#q1c4nf": "から also fits: since.",
  // [大学|だいがく] を [卒業|そつぎょう] して ＿＿、 [彼|かれ] に は [一度|いちど] も [会|あ]って いない。 ([以来|いらい])
  "n2-time/irai-buri#11zly5r": "から also fits: since.",
  // [父|ちち] は [病気|びょうき] を して ＿＿、 お[酒|さけ] を [飲|の]まなく なった。 ([以来|いらい])
  "n2-time/irai-buri#1f30j03": "から also fits: since.",
  // [父|ちち] は [病気|びょうき] を して ＿＿、 お[酒|さけ] を [飲|の]まなく なりました。 ([以来|いらい])
  "n2-time/irai-buri#heikvv": "から also fits: since.",
  // [去年|きょねん] の [冬|ふゆ] ＿＿、 [一度|いちど] も スキー に [行|い]って いない。 ([以来|いらい])
  "n2-time/irai-buri#1jzlg2t": "から also fits: since.",
  // [去年|きょねん] の [冬|ふゆ] ＿＿、 [一度|いちど] も スキー に [行|い]って いません。 ([以来|いらい])
  "n2-time/irai-buri#17cl9bx": "から also fits: since.",
  // [一年|いちねん] ＿＿ [髪|かみ] を [切|き]った。 ([前|まえ] に)
  "n2-time/irai-buri#19ysh5y": "The pair's other side: まえに belongs to another lesson.",
  // [家|いえ] に [着|つ]いた ＿＿、 [電話|でんわ] が [鳴|な]った。 (とたん)
  "n2-time/shidai#jzcmsv": "The pair's other side: たとたん belongs to another lesson, and ら and とき also fit.",
  // [空|そら] が [暗|くら]く なった ＿＿、 [大雨|おおあめ] に なった。 (か と [思|おも]ったら)
  "n2-time/ka-nai-ka#e8uup8": "とたん and けど also fit; only the surprise differs.",
  // [空|そら] が [暗|くら]く なった ＿＿、 [大雨|おおあめ] に なりました。 (か と [思|おも]ったら)
  "n2-time/ka-nai-ka#14klg00": "とたん and けど also fit; only the surprise differs.",
  // [娘|むすめ] は [泣|な]いて いた ＿＿、 もう [笑|わら]って いる。 (か と [思|おも]ったら)
  "n2-time/ka-nai-ka#17cwdi7": "けど and のに also fit; only the quick turn differs.",
  // [娘|むすめ] は [泣|な]いて いた ＿＿、 もう [笑|わら]って います。 (か と [思|おも]ったら)
  "n2-time/ka-nai-ka#1yg97wj": "けど and のに also fit; only the quick turn differs.",
  // [息子|むすこ] は [帰|かえ]って きた ＿＿、 すぐ [遊|あそ]び に [行|い]って しまいました。 (か と [思|おも]う と)
  "n2-time/ka-nai-ka#192mmsg": "とたん and けど also fit; only the surprise differs.",
  // [息子|むすこ] は [帰|かえ]って きた ＿＿、 すぐ [遊|あそ]び に [行|い]って しまった。 (か と [思|おも]う と)
  "n2-time/ka-nai-ka#1y4ir02": "とたん and けど also fit; only the surprise differs.",
  // やっと [静|しず]か に なった ＿＿、 また [工事|こうじ] の [音|おと] が [始|はじ]まった。 (か と [思|おも]えば)
  "n2-time/ka-nai-ka#1fj297a": "けど and のに also fit; only the quick turn differs.",
  // やっと [静|しず]か に なった ＿＿、 また [工事|こうじ] の [音|おと] が [始|はじ]まりました。 (か と [思|おも]えば)
  "n2-time/ka-nai-ka#57j7ay": "けど and のに also fit; only the quick turn differs.",
  // [駅|えき] に [着|つ]いた ＿＿、 [電車|でんしゃ] が [来|き]た。 (とたん)
  "n2-time/ka-nai-ka#9jw9p0": "The pair's other side: たとたん belongs to another lesson, and ら and とき also fit.",
  // うん。 でも、 [起|お]きた ＿＿、 もう ソファー で [寝|ね]てる。 (か と [思|おも]ったら)
  "n2-time/ka-nai-ka#1swxbk4": "けど and のに also fit; only the quick turn differs.",
  // [出|で]かけよう と した ＿＿、 [友達|ともだち] が [来|き]た。 (ところ に)
  "n2-time/tokoro-ni#ypju01": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [出|で]かけよう と した ＿＿、 [友達|ともだち] が [来|き]ました。 (ところ に)
  "n2-time/tokoro-ni#1x97482": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [道|みち] が [分|わ]からなくて [困|こま]って いた ＿＿、 [駅員|えきいん] が [来|き]て くれました。 (ところ に)
  "n2-time/tokoro-ni#jrw068": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [道|みち] が [分|わ]からなくて [困|こま]って いた ＿＿、 [駅員|えきいん] が [来|き]て くれた。 (ところ に)
  "n2-time/tokoro-ni#4oitvz": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [昼|ひる]ご[飯|はん] を [食|た]べ[始|はじ]めた ＿＿、 [社長|しゃちょう] から [電話|でんわ] が かかって きた。 (ところ に)
  "n2-time/tokoro-ni#1nbhmev": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [昼|ひる]ご[飯|はん] を [食|た]べ[始|はじ]めた ＿＿、 [社長|しゃちょう] から [電話|でんわ] が かかって きました。 (ところ に)
  "n2-time/tokoro-ni#1p52r88": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // ちょうど いい ＿＿ [来|き]た ね。 [今|いま] ケーキ を [切|き]る よ。 (ところ に)
  "n2-time/tokoro-ni#li18w2": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // ちょうど いい ＿＿ [来|き]ました ね。 [今|いま] ケーキ を [切|き]ります よ。 (ところ に)
  "n2-time/tokoro-ni#1soykq1": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [晩|ばん]ご[飯|はん] を [作|つく]って いる ＿＿、 [夫|おっと] が [帰|かえ]って きた。 (ところ へ)
  "n2-time/tokoro-ni#1rvn16y": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [晩|ばん]ご[飯|はん] を [作|つく]って いる ＿＿、 [夫|おっと] が [帰|かえ]って きました。 (ところ へ)
  "n2-time/tokoro-ni#1jysnol": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [駅|えき] に [着|つ]いた ＿＿、 ちょうど [急行|きゅうこう] が [入|はい]って きました。 (ところ へ)
  "n2-time/tokoro-ni#u1hjbt": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [駅|えき] に [着|つ]いた ＿＿、 ちょうど [急行|きゅうこう] が [入|はい]って きた。 (ところ へ)
  "n2-time/tokoro-ni#f0w8da": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // やっと [仕事|しごと] が [終|お]わった ＿＿、 また [新|あたら]しい [仕事|しごと] が [来|き]た。 (ところ へ)
  "n2-time/tokoro-ni#1fmcfl5": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // やっと [仕事|しごと] が [終|お]わった ＿＿、 また [新|あたら]しい [仕事|しごと] が [来|き]ました。 (ところ へ)
  "n2-time/tokoro-ni#zumed6": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // みんな で [彼|かれ] の [話|はなし] を して いる ＿＿、 [彼|かれ] が [部屋|へや] に [入|はい]って きた。 (ところ へ)
  "n2-time/tokoro-ni#rgtoi5": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // みんな で [彼|かれ] の [話|はなし] を して いる ＿＿、 [彼|かれ] が [部屋|へや] に [入|はい]って きました。 (ところ へ)
  "n2-time/tokoro-ni#byyrem": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [家|いえ] を [出|で]よう と した ＿＿、 [忘|わす]れ[物|もの] に [気|き]づいた。 (とき)
  "n2-time/tokoro-ni#kw23o8": "The pair's other side: とき belongs to another lesson, and ところ and ら also fit.",
  // [家|いえ] を [出|で]よう と した ＿＿、 [母|はは] から [電話|でんわ] が あった。 (ところ に)
  "n2-time/tokoro-ni#o3ohys": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // あ、 [健太|けんた]-くん。 いい ＿＿ [来|き]た！ (ところ に)
  "n2-time/tokoro-ni#t45lbq": "とき and ときに also fit; only the feeling of someone turning up differs.",
  // [会社|かいしゃ] の [帰|かえ]り＿＿、 スーパー に [寄|よ]った。 (がけ に)
  "n2-time/tochuu-de#17ur8vb": "に alone also fits: [帰|かえ]りに, [行|い]きに.",
  // [会社|かいしゃ] の [帰|かえ]り＿＿、 スーパー に [寄|よ]りました。 (がけ に)
  "n2-time/tochuu-de#hftgzz": "に alone also fits: [帰|かえ]りに, [行|い]きに.",
  // [出|で]＿＿ [電話|でんわ] が かかって きて、 バス に [遅|おく]れて しまいました。 (がけ に)
  "n2-time/tochuu-de#9cnal7": "る ときに also fits after the kanji.",
  // [出|で]＿＿ [電話|でんわ] が かかって きて、 バス に [遅|おく]れて しまった。 (がけ に)
  "n2-time/tochuu-de#3fy0td": "る ときに also fits after the kanji.",
  // [通|とお]り＿＿ [店|みせ] の [中|なか] を [見|み]たら、 [友達|ともだち] が [働|はたら]いて いた。 (がけ に)
  "n2-time/tochuu-de#1dyig9o": "ながら and がかりに also fit: in passing.",
  // [通|とお]り＿＿ [店|みせ] の [中|なか] を [見|み]たら、 [友達|ともだち] が [働|はたら]いて いました。 (がけ に)
  "n2-time/tochuu-de#hjp1uv": "ながら and がかりに also fit: in passing.",
  // [行|い]き＿＿、 この [手紙|てがみ] を [出|だ]して くれない？ (がけ に)
  "n2-time/tochuu-de#17hfcw2": "に alone also fits: [帰|かえ]りに, [行|い]きに.",
  // [行|い]き＿＿、 この [手紙|てがみ] を [出|だ]して くれません か？ (がけ に)
  "n2-time/tochuu-de#8zln2l": "に alone also fits: [帰|かえ]りに, [行|い]きに.",
  // そっち に [行|い]く ＿＿ だ よ。 ([途中|とちゅう])
  "n2-time/tochuu-de#15xcmn1": "ところ also fits: about to come.",
  // じゃあ、 [来|き]＿＿ [牛乳|ぎゅうにゅう] を [買|か]って きて くれない？ (がけ に)
  "n2-time/tochuu-de#ufqut8": "る ときに also fits after the kanji.",
  // この [部屋|へや] は [狭|せま]い ＿＿、 とても [明|あか]るい。 (ながら も)
  "n2-time/tsutsu#1c9doum": "けど, が or のに (after a noun, だけど or なのに) also fits; only the style differs.",
  // この [部屋|へや] は [狭|せま]い ＿＿、 とても [明|あか]るい です。 (ながら も)
  "n2-time/tsutsu#1i9s0fe": "けど, が or のに (after a noun, だけど or なのに) also fits; only the style differs.",
  // [残念|ざんねん] ＿＿、 [明日|あした] の パーティー に は [行|い]けません。 (ながら)
  "n2-time/tsutsu#edk0w6": "だけど and ですが also fit.",
  // [残念|ざんねん] ＿＿、 [明日|あした] の パーティー に は [行|い]けない。 (ながら)
  "n2-time/tsutsu#nrm1ic": "だけど and ですが also fit.",
  // [火|ひ] が [消|き]えて ＿＿。 (いる)
  "n2-time/tsutsu#1ef6xo2": "The pair's other side: ている belongs to another lesson.",
  // [残念|ざんねん] ＿＿、 [明日|あした] は [雨|あめ] だ よ。 (ながら)
  "n2-time/tsutsu#w0y7ct": "だけど and ですが also fit.",
  // [社会|しゃかい] の [変化|へんか] に＿＿、 [言葉|ことば] も [変|か]わって いく。 (したがって)
  "n2-time/ni-shitagatte#bo0pyx": "[合|あ]わせて also fits: in step with the change.",
  // [社会|しゃかい] の [変化|へんか] に＿＿、 [言葉|ことば] も [変|か]わって いきます。 (したがって)
  "n2-time/ni-shitagatte#gm2n74": "[合|あ]わせて also fits: in step with the change.",
  // [医者|いしゃ] の [指示|しじ] に ＿＿、 [毎朝|まいあさ] [薬|くすり] を [飲|の]んで います。 ([従|したが]って)
  "n2-time/ni-shitagatte#h0y0da": "より and [基|もと]づいて also fit: on the basis of.",
  // [医者|いしゃ] の [指示|しじ] に ＿＿、 [毎朝|まいあさ] [薬|くすり] を [飲|の]んで いる。 ([従|したが]って)
  "n2-time/ni-shitagatte#1q73ijc": "より and [基|もと]づいて also fit: on the basis of.",
  // [会社|かいしゃ] の ルール に ＿＿、 [全員|ぜんいん] が ヘルメット を かぶって いる。 ([従|したが]って)
  "n2-time/ni-shitagatte#1y36qz9": "より and [基|もと]づいて also fit: on the basis of.",
  // [会社|かいしゃ] の ルール に ＿＿、 [全員|ぜんいん] が ヘルメット を かぶって います。 ([従|したが]って)
  "n2-time/ni-shitagatte#1v0epr1": "より and [基|もと]づいて also fit: on the basis of.",
  // [人口|じんこう] の [増加|ぞうか] に＿＿、 [新|あたら]しい [家|いえ] が たくさん [建|た]てられた。 ([伴|ともな]って)
  "n2-time/ni-shitagatte#bpvze5": "より and よって also fit: because of.",
  // [人口|じんこう] の [増加|ぞうか] に＿＿、 [新|あたら]しい [家|いえ] が たくさん [建|た]てられました。 ([伴|ともな]って)
  "n2-time/ni-shitagatte#2irzq6": "より and よって also fit: because of.",
  // [引|ひ]っ[越|こ]し に＿＿、 [電話|でんわ] [番号|ばんごう] が [変|か]わりました。 ([伴|ともな]って)
  "n2-time/ni-shitagatte#12j27wi": "より and よって also fit: because of.",
  // [引|ひ]っ[越|こ]し に＿＿、 [電話|でんわ] [番号|ばんごう] が [変|か]わった。 ([伴|ともな]って)
  "n2-time/ni-shitagatte#15kqb3y": "より and よって also fit: because of.",
  // [工事|こうじ] に＿＿、 [駅|えき] の [北|きた] [改札|かいさつ] は [使|つか]えません。 ([伴|ともな]い)
  "n2-time/ni-shitagatte#1ez0wcg": "より and よって also fit: because of.",
  // [客|きゃく] が [増|ふ]える に＿＿、 [店|みせ] を [大|おお]きく して いった。 (したがって)
  "n2-time/ni-shitagatte#2nh0cr": "つれて is hard to rule out; only the intention differs.",
  // この [歌|うた] を [聞|き]く ＿＿、 [一緒|いっしょ] に [歌|うた]う。 (たび に)
  "n2-time/ni-tsuke#1w37bbg": "と also fits, and たびに belongs to another lesson.",
  // [留学|りゅうがく] に＿＿、 [両親|りょうしん] から [時計|とけい] を もらった。 ([際|さい]して)
  "n2-time/sai-ni#3brbab": "[先立|さきだ]って also fits.",
  // [留学|りゅうがく] に＿＿、 [両親|りょうしん] から [時計|とけい] を もらいました。 ([際|さい]して)
  "n2-time/sai-ni#qka38p": "[先立|さきだ]って also fits.",
  // [計画|けいかく] を [変|か]える に＿＿、 みんな の [意見|いけん] を [聞|き]いた。 ([際|さい]して)
  "n2-time/sai-ni#use379": "[先立|さきだ]って also fits.",
  // [計画|けいかく] を [変|か]える に＿＿、 みんな の [意見|いけん] を [聞|き]きました。 ([際|さい]して)
  "n2-time/sai-ni#1g0e5sd": "[先立|さきだ]って also fits.",
  // [新|あたら]しい [店|みせ] を [始|はじ]める に＿＿、 [銀行|ぎんこう] から お[金|かね] を [借|か]りました。 ([際|さい]して)
  "n2-time/sai-ni#1ksr5vx": "[先立|さきだ]って also fits.",
  // [新|あたら]しい [店|みせ] を [始|はじ]める に＿＿、 [銀行|ぎんこう] から お[金|かね] を [借|か]りた。 ([際|さい]して)
  "n2-time/sai-ni#1655z0i": "[先立|さきだ]って also fits.",
  // [新|あたら]しい [仕事|しごと] を [始|はじ]める に＿＿、 スーツ を [買|か]いました。 (あたって)
  "n2-time/ni-atatte#epyir2": "[先立|さきだ]って also fits.",
  // [新|あたら]しい [仕事|しごと] を [始|はじ]める に＿＿、 スーツ を [買|か]った。 (あたって)
  "n2-time/ni-atatte#13mjdhg": "[先立|さきだ]って also fits.",
  // [家|いえ] を [建|た]てる に＿＿、 [家族|かぞく] で [何度|なんど] も [話|はな]し[合|あ]った。 (あたって)
  "n2-time/ni-atatte#184trp7": "[先立|さきだ]って also fits.",
  // [家|いえ] を [建|た]てる に＿＿、 [家族|かぞく] で [何度|なんど] も [話|はな]し[合|あ]いました。 (あたって)
  "n2-time/ni-atatte#1mu4mp": "[先立|さきだ]って also fits.",
  // [試験|しけん] を [受|う]ける に＿＿、 [次|つぎ] の こと に [注意|ちゅうい] して ください。 (あたって)
  "n2-time/ni-atatte#1qshnix": "[先立|さきだ]って also fits.",
  // [留学|りゅうがく] に＿＿、 [必要|ひつよう] な [物|もの] を [全部|ぜんぶ] メモ に [書|か]いた。 (あたって)
  "n2-time/ni-atatte#4xaubs": "[先立|さきだ]って also fits.",
  // [留学|りゅうがく] に＿＿、 [必要|ひつよう] な [物|もの] を [全部|ぜんぶ] メモ に [書|か]きました。 (あたって)
  "n2-time/ni-atatte#19jv7zg": "[先立|さきだ]って also fits.",
  // [開会|かいかい] に＿＿、 [一言|ひとこと] ご[挨拶|あいさつ] [申|もう]し[上|あ]げます。 (あたり)
  "n2-time/ni-atatte#9ttp0q": "[先立|さきだ]って also fits.",
  // [工事|こうじ] に＿＿、 [近所|きんじょ] の [人|ひと]たち に [説明|せつめい] が [行|おこな]われた。 ([先立|さきだ]って)
  "n2-time/ni-atatte#imiduc": "あたって and [際|さい]して also fit.",
  // [工事|こうじ] に＿＿、 [近所|きんじょ] の [人|ひと]たち に [説明|せつめい] が [行|おこな]われました。 ([先立|さきだ]って)
  "n2-time/ni-atatte#176smof": "あたって and [際|さい]して also fit.",
  // [試合|しあい] に＿＿、 [選手|せんしゅ] の [代表|だいひょう] が [挨拶|あいさつ] を しました。 ([先立|さきだ]ち)
  "n2-time/ni-atatte#h9hj3": "あたって and [際|さい]して also fit.",
  // [試合|しあい] に＿＿、 [選手|せんしゅ] の [代表|だいひょう] が [挨拶|あいさつ] を した。 ([先立|さきだ]ち)
  "n2-time/ni-atatte#pa5fyc": "あたって and [際|さい]して also fit.",
  // [新|あたら]しい [計画|けいかく] を [発表|はっぴょう] する に＿＿、 [社長|しゃちょう] の [意見|いけん] を [聞|き]いた。 ([先立|さきだ]って)
  "n2-time/ni-atatte#26floo": "あたって and [際|さい]して also fit.",
  // [新|あたら]しい [計画|けいかく] を [発表|はっぴょう] する に＿＿、 [社長|しゃちょう] の [意見|いけん] を [聞|き]きました。 ([先立|さきだ]って)
  "n2-time/ni-atatte#1recvqk": "あたって and [際|さい]して also fit.",
  // [火|ひ] が [消|き]え ＿＿。 (つつ ある)
  "n2-time/tsutsu#dj51a4": "The pair's other side: ている also fits, with another meaning.",
  // [一年|いちねん]＿＿ [髪|かみ] を [切|き]った。 (ぶり に)
  "n2-time/irai-buri#10ccyp5": "The pair's other side: [前|まえ] に also fits.",
  // わあ、 [高校|こうこう] を [卒業|そつぎょう] して ＿＿ だ ね。 ([以来|いらい])
  "n2-time/irai-buri#z14i2y": "から also fits: since.",
  // [準備|じゅんび] が でき ＿＿、 [出発|しゅっぱつ] しましょう。 ([次第|しだい])
  "n2-time/shidai#9xeyfx": "たら also fits after this stem.",
  // [準備|じゅんび] が でき ＿＿、 [出発|しゅっぱつ] しよう。 ([次第|しだい])
  "n2-time/shidai#1wzvwnt": "たら also fits after this stem.",
  // [今|いま]、 [作|つく]って いる ところ です。 でき ＿＿、 お[送|おく]り します。 ([次第|しだい])
  "n2-time/shidai#1in372o": "たら also fits after this stem.",
  // [健康|けんこう] に [気|き] を つけ ＿＿、 [楽|たの]しく お[酒|さけ] を [飲|の]みたい。 (つつ)
  "n2-time/tsutsu#6dx2jp": "て also fits after this stem.",
  // [健康|けんこう] に [気|き] を つけ ＿＿、 [楽|たの]しく お[酒|さけ] を [飲|の]みたい です。 (つつ)
  "n2-time/tsutsu#184zcoj": "て also fits after this stem.",
  // [古|ふる]い [写真|しゃしん] を [見|み] ＿＿、 [祖母|そぼ] の こと を [思|おも]い[出|だ]した。 (つつ)
  "n2-time/tsutsu#11x010s": "て also fits after this stem.",
  // [古|ふる]い [写真|しゃしん] を [見|み] ＿＿、 [祖母|そぼ] の こと を [思|おも]い[出|だ]しました。 (つつ)
  "n2-time/tsutsu#1d5s1h3": "て also fits after this stem.",
  // [将来|しょうらい] の こと を [考|かんが]え ＿＿、 [毎日|まいにち] [働|はたら]いて いる。 (つつ)
  "n2-time/tsutsu#1bk5vfw": "て also fits after this stem.",
  // [将来|しょうらい] の こと を [考|かんが]え ＿＿、 [毎日|まいにち] [働|はたら]いて います。 (つつ)
  "n2-time/tsutsu#1qv84b6": "て also fits after this stem.",
  // [緊張|きんちょう] し ＿＿、 [最後|さいご] まで [上手|じょうず] に [話|はな]せました。 (ながら も)
  "n2-time/tsutsu#1be7c39": "たけど and たが also fit after this stem.",
  // [緊張|きんちょう] し ＿＿、 [最後|さいご] まで [上手|じょうず] に [話|はな]せた。 (ながら も)
  "n2-time/tsutsu#bj5n4q": "たけど and たが also fit after this stem.",
  // [島|しま] の [古|ふる]い [文化|ぶんか] が [消|き]え ＿＿。 (つつ ある)
  "n2-time/tsutsu#16y7fkh": "ていく also fits.",
  // [島|しま] の [古|ふる]い [文化|ぶんか] が [消|き]え ＿＿。 (つつ あります)
  "n2-time/tsutsu#1glt7er": "ていく also fits.",
  // [映画|えいが] の ＿＿、 [眠|ねむ]って しまった。 ([途中|とちゅう] で)
  "n2-time/tochuu-de#1hermdm": "[最中|さいちゅう] に also fits; only the degree differs.",
  // [映画|えいが] の ＿＿、 [眠|ねむ]って しまいました。 ([途中|とちゅう] で)
  "n2-time/tochuu-de#ns5e2w": "[最中|さいちゅう] に also fits; only the degree differs.",
  // [不便|ふべん] ＿＿、 [田舎|いなか] の [生活|せいかつ] は [楽|たの]しい。 (ながら も)
  "n2-time/tsutsu#1mj43zl": "けど, が or のに (after a な-adjective, だけど or なのに) also fits; only the style differs.",
  // [不便|ふべん] ＿＿、 [田舎|いなか] の [生活|せいかつ] は [楽|たの]しい です。 (ながら も)
  "n2-time/tsutsu#8tr5en": "けど, が or のに (after a な-adjective, だけど or なのに) also fits; only the style differs.",
};

/**
 * Other answers that count, reviewed by hand: a particle the lesson says also fits, and the digits a keyboard
 * offers for a number (as the lesson quizzes list them). Written as typed.
 */
export const CLOZE_ALSO: Record<string, string[]> = {
  // [日曜日|にちようび] ＿＿、 [道|みち] が [混|こ]んで います ね。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#1qs86dj": ["の [割|わり] に"],
  // [日曜日|にちようび] ＿＿、 [道|みち] が [混|こ]んでる ね。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#pux2ol": ["の [割|わり] に"],
  // [十月|じゅうがつ] ＿＿、 [今日|きょう] は [暑|あつ]い です ね。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#1h3ltoh": ["の [割|わり] に"],
  // [十月|じゅうがつ] ＿＿、 [今日|きょう] は [暑|あつ]い ね。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#19xz32t": ["の [割|わり] に"],
  // [小学生|しょうがくせい] ＿＿、 [難|むずか]しい [言葉|ことば] を よく [知|し]って いる。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#ce1xrj": ["の [割|わり] に"],
  // [小学生|しょうがくせい] ＿＿、 [難|むずか]しい [言葉|ことば] を よく [知|し]って います。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#1and3hv": ["の [割|わり] に"],
  // [日本|にほん] に [来|き]て [一年|いちねん] ＿＿、 [日本語|にほんご] が [上手|じょうず] です ね。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#e1hp04": ["の [割|わり] に"],
  // [日本|にほん] に [来|き]て [一年|いちねん] ＿＿、 [日本語|にほんご] が [上手|じょうず] だ ね。 (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#1ukemuu": ["の [割|わり] に"],
  // [初|はじ]めて ＿＿、 すごく おいしい よ！ (に して は; の割に is taught beside it)
  "n3-relations/ni-shite-wa#yyga0e": ["の [割|わり] に"],
  // [学校|がっこう] ＿＿ [行|い]く。 (に)
  "particles/ni-target#dfhvgm": ["へ"],
  // はい、 [京都|きょうと] ＿＿ [行|い]きました。 (に)
  "particles/ni-target#o4rdlq": ["へ"],
  // [北|きた] ＿＿ [向|む]かう。 (へ): the lesson says both mark direction.
  "particles/e-vs-ni#qg11ya": ["に"],
  // [空港|くうこう] ＿＿ [急|いそ]ぐ。 (へ)
  "particles/e-vs-ni#bym6xw": ["に"],
  // [本|ほん] ＿＿ [雑誌|ざっし] を [読|よ]む。 (や): the lesson teaches とか too.
  "particles/to-ya#10z33pn": ["とか"],
  // [暑|あつ]い ＿＿、 [窓|まど] を [開|あ]けて。 (から)
  "particles/kara-made#1mf4v1l": ["ので"],
  // ＿＿？ すごい ね！ ([本当|ほんとう]): casual, and the quiz accepts え、ほんと？
  "culture/aizuchi#1h78sko": ["ほんと"],
  // りんご を ＿＿ ください。 ([三|みっ]つ), and the other counting lines
  "grammar/numbers-counting#xyzfbn": ["3つ"],
  "grammar/numbers-counting#x2pemp": ["5枚"],
  "grammar/numbers-counting#1h6d5ks": ["2本"],
  "grammar/numbers-counting#1pqgp07": ["2人"],
  // [猫|ねこ] が ＿＿ いる。 ([三匹|さんびき])
  "suffixes/tachi-plural#uny2gr": ["3匹"],
  // [毎日|まいにち] [薬|くすり] を [飲|の]ま＿＿ なりません。 (なければ), and the other なければ gaps before
  // なりません, ならない or いけません: the lesson teaches なくては beside it.
  "n5-essentials/nakereba#wvn967": ["なくては"],
  "n5-essentials/nakereba#1pv2234": ["なくては"],
  "n5-essentials/nakereba#1bwni0i": ["なくては"],
  "n5-essentials/nakereba#t7iw08": ["なくては"],
  "n5-essentials/nakereba#10h2c8e": ["なくては"],
  "n5-essentials/nakereba#x9z8l4": ["なくては"],
  // [明日|あした] は [六時|ろくじ] に [起|お]き＿＿ いけません。 (なくて は), and its casual line
  "n5-essentials/nakereba#11o0uz8": ["なければ"],
  "n5-essentials/nakereba#1fl2cfq": ["なければ"],
  // [今日|きょう] は [銀行|ぎんこう] に [行|い]か＿＿ いけません。 (なくて は), and the other new なくては gaps
  "n5-essentials/nakereba#cq9w5a": ["なければ"],
  "n5-essentials/nakereba#a44sc": ["なければ"],
  "n5-essentials/nakereba#19ladi3": ["なければ"],
  "n5-essentials/nakereba#zjr00i": ["なければ"],
  "n5-essentials/nakereba#1cf71u0": ["なければ"],
  // [明日|あした] テスト です から、 [勉強|べんきょう] し＿＿ いけません。 (ない と), and そろそろ [寝|ね]＿＿ いけません。
  "n5-essentials/nakereba#1skcuu": ["なければ", "なくては"],
  "n5-essentials/nakereba#ju4ijm": ["なければ", "なくては"],
  "n5-essentials/nakereba#15fius7": ["なければ", "なくては"],
  "n5-essentials/nakereba#fkztao": ["なければ", "なくては"],
  "n5-essentials/nakereba#1pp85oq": ["なければ", "なくては"],
  // そろそろ [寝|ね]＿＿。 (ない と): the casual short forms fit as well.
  "n5-essentials/nakereba#1vxwbht": ["なきゃ", "なくちゃ"],
  "n5-essentials/nakereba#1nwspdi": ["なきゃ", "なくちゃ"],
  // もう [九時|くじ] だ。 [行|い]か＿＿。 (なきゃ), and the other casual must gaps that end the line
  "n5-essentials/nakereba#1nbamvi": ["なくちゃ", "ないと"],
  "n5-essentials/nakereba#1bjxqmm": ["なくちゃ", "ないと"],
  "n5-essentials/nakereba#vtkjy2": ["なきゃ", "ないと"],
  // [田中|たなか]-さん に [電話|でんわ] し＿＿ いけない。 (なきゃ)
  "n5-essentials/nakereba#3yq0e1": ["なくちゃ", "なければ", "なくては", "ないと"],
  // [明日|あした] は [来|こ]＿＿ です よ。 (なくて も いい), and every なくてもいい gap: the lesson says casual
  // speech drops the も.
  "n5-essentials/nakute-mo-ii#5fbv2w": ["なくていい"],
  "n5-essentials/nakute-mo-ii#1mgvbno": ["なくていい"],
  "n5-essentials/nakute-mo-ii#4tj7pk": ["なくていい"],
  "n5-essentials/nakute-mo-ii#fr6u1w": ["なくていい"],
  "n5-essentials/nakute-mo-ii#1ki7y0": ["なくていい"],
  "n5-essentials/nakute-mo-ii#ar3l9e": ["なくていい"],
  "n5-essentials/nakute-mo-ii#1w7jbg0": ["なくていい"],
  "n5-essentials/nakute-mo-ii#1irx085": ["なくていい"],
  "n5-essentials/nakute-mo-ii#yngl2n": ["なくていい"],
  "n5-essentials/nakute-mo-ii#1j63bjd": ["なくていい"],
  // [私|わたし] は [絵|え] を [描|か]く ＿＿ が [好|す]き です。 (の), and the other のが好き and のは gaps: the
  // lesson says こと fits there too.
  "n5-essentials/no-nominaliser#prz2xz": ["こと"],
  "n5-essentials/no-nominaliser#160evfd": ["こと"],
  "n5-essentials/no-nominaliser#1nxcab9": ["こと"],
  "n5-essentials/no-nominaliser#57wvvo": ["こと"],
  "n5-essentials/no-nominaliser#9bwygm": ["ことが"],
  "n5-essentials/no-nominaliser#kxmq9i": ["こと"],
  "n5-essentials/no-nominaliser#1tgr62q": ["こと"],
  "n5-essentials/no-nominaliser#1c3zrke": ["こと"],
  // [肉|にく] と [魚|さかな] と、 ＿＿ が [好|す]き です か？ (どちら), and the other which-of-two gaps: どちら and
  // どっち both fit (the quiz accepts either). Not the shop assistant's どちら, which wouldn't be どっち to a customer.
  "n5-essentials/comparing#dcrbpr": ["どっち"],
  "n5-essentials/comparing#1spka3h": ["どっち"],
  "n5-essentials/comparing#wer1ku": ["どっち"],
  "n5-essentials/comparing#1kgh4": ["どっち"],
  "n5-essentials/comparing#p89dzo": ["どちら"],
  "n5-essentials/comparing#1mrc5yq": ["どちら"],
  // [毎日|まいにち] [二時間|にじかん] ＿＿ [勉強|べんきょう] して います。 (ぐらい), and every くらい/ぐらい gap: the lesson says
  // they mean the same.
  "n5-essentials/gurai-goro#lj2tmu": ["くらい"],
  "n5-essentials/gurai-goro#1wcdk42": ["くらい"],
  "n5-essentials/gurai-goro#wdi2x1": ["くらい"],
  "n5-essentials/gurai-goro#1yry58h": ["くらい"],
  "n5-essentials/gurai-goro#16e4hf9": ["くらい"],
  "n5-essentials/gurai-goro#1mkqrzd": ["くらい"],
  "n5-essentials/gurai-goro#auoyko": ["くらい"],
  "n5-essentials/gurai-goro#1ledxdc": ["くらい"],
  "n5-essentials/gurai-goro#1r4qded": ["ぐらい"],
  "n5-essentials/gurai-goro#r3b649": ["ぐらい"],
  // [天気|てんき] が ＿＿、 [山|やま] に [登|のぼ]ります。 (よければ), and the お金があれば lines: after a state ば leads
  // into a plan, and so does たら (the lesson's pair says so); と doesn't, so the card still tests the “if”.
  "n4-conditions/ba#1v2jro7": ["よかったら"],
  "n4-conditions/ba#yshh31": ["よかったら"],
  "n4-conditions/ba#1ok1wfj": ["あったら"],
  "n4-conditions/ba#j8j3iy": ["あったら"],
  // コーヒー ＿＿、 [私|わたし] が [作|つく]ります よ。 (なら), and the other なら gaps after a noun or な-adjective
  "n4-conditions/nara#2jy8gc": ["だったら"],
  "n4-conditions/nara#84v6n6": ["だったら"],
  "n4-conditions/nara#1you382": ["だったら"],
  "n4-conditions/nara#1dbinix": ["だったら"],
  "n4-conditions/conditionals-compared#1jrea4g": ["だったら"],
  // カメラ を [買|か]う ＿＿、 この [店|みせ] が [安|やす]い です よ。 (なら), and the other なら gaps after a verb or
  // い-adjective: the quizzes accept んなら and のなら.
  "n4-conditions/nara#1td4p6s": ["ん なら", "の なら"],
  "n4-conditions/nara#xklhcw": ["ん なら", "の なら"],
  "n4-conditions/nara#nzclvf": ["ん なら", "の なら"],
  "n4-conditions/nara#1ns9i7z": ["ん なら", "の なら"],
  "n4-conditions/nara#goxho2": ["ん なら", "の なら"],
  "n4-conditions/nara#37gece": ["ん なら", "の なら"],
  "n4-conditions/conditionals-compared#kc9pba": ["ん なら", "の なら"],
  "n4-conditions/conditionals-compared#18adqx6": ["ん なら", "の なら"],
  "n4-conditions/conditionals-compared#1xypcrd": ["ん なら", "の なら"],
  // この [料理|りょうり] は [高|たか]い ＿＿、 おいしい。 (けど), and every “but” gap: the lesson teaches けど, けれど,
  // けれども and が as the same “but”, が as the formal one (not in casual lines).
  "n4-conditions/kedo#ivuy7r": ["けれど", "けれども"],
  // [行|い]きたい ＿＿、 [時間|じかん] が ない。 (けど): のに fits too, with frustration.
  "n4-conditions/kedo#shngg5": ["けれど", "けれども", "のに"],
  "n4-conditions/kedo#12zkm86": ["けれど", "けれども"],
  "n4-conditions/kedo#77869i": ["けれど", "けれども"],
  // [先生|せんせい]、 [宿題|しゅくだい] を [忘|わす]れた ん です ＿＿… (けど), and [明日|あした] の [会議|かいぎ] の こと なん です ＿＿…
  "n4-conditions/kedo#29y9de": ["けれど", "けれども", "が"],
  "n4-conditions/kedo#222tzh": ["けれど", "けれども", "が"],
  "n4-conditions/kedo#16gp5s3": ["けれど", "けれども", "が"],
  "n4-conditions/kedo#ar4j4z": ["けれど", "けれども", "が"],
  "n4-conditions/kedo#1ns3x4f": ["けど", "けれど", "けれども"],
  "n4-conditions/kedo#10otdad": ["けど", "けれど", "が"],
  "n4-conditions/kedo#7j0afw": ["けれど", "けれども", "が"],
  "n4-conditions/kedo#15i291u": ["けれど", "けれども", "が"],
  "n4-conditions/kedo#myjztt": ["けれど", "けれども", "が"],
  // [少|すこ]し [散歩|さんぽ] し＿＿？ (たら どう), and [窓|まど] を [開|あ]け＿＿？: the lesson says casual speech stops at
  // たら, and the polite たらどうですか has the same English.
  "n4-conditions/advice#1busxv9": ["たら", "たら どう です か"],
  "n4-conditions/advice#1yq3lsd": ["たら", "たら どう です か"],
  // どこ で [降|お]り＿＿ です か？ (たら いい), and its casual line: the lesson teaches ばいい beside it.
  "n4-conditions/advice#bqmwn7": ["れば いい"],
  "n4-conditions/advice#1hlry7q": ["れば いい"],
  // [会社|かいしゃ] まで [行|い]く ＿＿ [一時間|いちじかん] かかります。 (のに), and the other purpose のに gaps: the lesson
  // teaches のには beside it.
  "n4-plans/noni-purpose#gwxsn8": ["のに は"],
  "n4-plans/noni-purpose#b4xgai": ["のに は"],
  "n4-plans/noni-purpose#1675dks": ["のに は"],
  "n4-plans/noni-purpose#19m1v40": ["のに は"],
  "n4-plans/noni-purpose#1w6cknc": ["のに は"],
  "n4-plans/noni-purpose#18jui4c": ["のに は"],
  "n4-plans/noni-purpose#su2365": ["のに は"],
  // [毎晩|まいばん] [十二時|じゅうにじ] まで に [寝|ね]る ＿＿ ん だ。 (よう に してる), and the other casual てる gaps: the
  // full ている is casual too.
  "n4-plans/you-ni-suru-naru#vixhbl": ["よう に して いる"],
  "n4-plans/you-to-omou#s72kfv": ["よう と [思|おも]って いる"],
  "n4-plans/you-to-omou#znoeor": ["よう と [思|おも]って いる"],
  "n4-plans/you-to-omou#1malqwi": ["おう と [思|おも]って いる"],
  "n4-plans/you-to-omou#vgtjxh": ["ろう と [思|おも]って いる"],
  // [残念|ざんねん] です が、 [明日|あした] は [行|い]く ＿＿。 (こと が できません): the lesson's quiz accepts こと は.
  "n4-plans/koto-ga-dekiru#12izca7": ["こと は できません"],
  // [明日|あした] は [十時|じゅうじ] に [東京|とうきょう] に [着|つ]く ＿＿。 ([予定|よてい] だ): a casual noun ends bare too.
  "n4-plans/you-to-omou#1arz5rj": ["[予定|よてい]"],
  // ご[飯|はん] を [作|つく]っ＿＿ ね。 (とく), and the other とく gaps: the full ておく is casual too.
  "n4-plans/te-oku#1nmmqxk": ["て おく"],
  "n4-plans/te-oku#1nwqt87": ["て おいて"],
  "n4-plans/te-oku#1lmhow7": ["て おく"],
  // カーテン が [閉|し]まって ＿＿。 (います): the ています contraction.
  "n4-plans/te-aru#1o9mknx": ["ます"],
  // [朝|あさ] は [電車|でんしゃ] が [遅|おく]れる ＿＿。 (こと が あります), and the other “sometimes” gaps: the lesson
  // teaches こともある beside ことがある.
  "n4-plans/koto-ga-aru#1gkurie": ["こと も あります"],
  "n4-plans/koto-ga-aru#gbbg18": ["こと も ある"],
  "n4-plans/koto-ga-aru#1enqt60": ["こと も ある"],
  "n4-plans/koto-ga-aru#1lkf1tm": ["こと も あります"],
  "n4-plans/koto-ga-aru#6qdsro": ["こと も あります"],
  "n4-plans/koto-ga-aru#1jwb0d3": ["こと も ある"],
  "n4-plans/koto-ga-aru#jzp1jh": ["こと も あります"],
  "n4-plans/koto-ga-aru#4odgl6": ["こと も あります"],
  "n4-plans/koto-ga-aru#1g0ux4b": ["こと も ある"],
  "n4-plans/koto-ga-aru#hszhb5": ["こと が ある"],
  "n4-plans/koto-ga-aru#10v5aoj": ["こと が あります"],
  "n4-plans/koto-ga-aru#5ih6ym": ["こと が ある"],
  "n4-plans/koto-ga-aru#sifefy": ["こと も ある"],
  // [金曜日|きんようび] ＿＿ レポート を … (まで に), and the other までに gaps: までには fits too (the quiz accepts it).
  "n4-plans/made-ni-aida#13a417e": ["まで に は"],
  "n4-plans/made-ni-aida#14i7cm5": ["まで に は"],
  "n4-plans/made-ni-aida#18aslqq": ["まで に は"],
  "n4-plans/made-ni-aida#ttdl1y": ["まで に は"],
  "n4-plans/made-ni-aida#13m9q86": ["まで に は"],
  // [七時|しちじ] ＿＿ [帰|かえ]る よ。 (まで に), and its polite line: 前に fits (the lesson excludes 暗くなる＿＿ for it).
  "n4-plans/made-ni-aida#bmizcg": ["前 に", "まで に は"],
  "n4-plans/made-ni-aida#1rhnd2u": ["前 に", "まで に は"],
  // [今朝|けさ] は [朝|あさ]ご[飯|はん] を [食|た]べ＿＿ [家|いえ] を [出|で]ました。 (ないで), and the other gaps right after
  // the stem: the lesson mentions ずに (written and formal), so it counts. Not [電話|でんわ] し＿＿ (せずに).
  "n4-plans/naide-zuni#pt2dg7": ["ず に"],
  "n4-plans/naide-zuni#1ae0gss": ["ず に"],
  "n4-plans/naide-zuni#o3on32": ["ず に"],
  "n4-plans/naide-zuni#17hs77o": ["ず に"],
  "n4-plans/naide-zuni#a7xq20": ["ず に"],
  "n4-plans/naide-zuni#1962977": ["ず に"],
  "n4-plans/naide-zuni#px64yf": ["ず に"],
  "n4-plans/naide-zuni#1f9uxy3": ["ず に"],
  "n4-plans/naide-zuni#1hngalh": ["ず に"],
  "n4-plans/naide-zuni#5lfcrx": ["ず に"],
  "n4-plans/naide-zuni#1azlyvh": ["ず に"],
  "n4-plans/naide-zuni#xx4r5g": ["ず に"],
  "n4-plans/naide-zuni#1oa9ltl": ["ず に"],
  "n4-plans/naide-zuni#1m1qds1": ["ず に"],
  "n4-plans/naide-zuni#1726skb": ["ず に"],
  "n4-plans/naide-zuni#14m9701": ["ず に"],
  "n4-plans/naide-zuni#1mrjyff": ["ず に"],
  // n4-giving-voice/requests: every request form the lesson teaches fits, so the casual gaps take each casual one and the polite gaps each polite one.
  // n4-giving-voice/causative-passive: the lesson teaches the long form beside the short one.
  // ちょっと [手伝|てつだ]って ＿＿？ (くれない)
  "n4-giving-voice/requests#12my6op": ["くれる", "もらえる", "もらえない"],
  // ちょっと [手伝|てつだ]って ＿＿？ (くれません か)
  "n4-giving-voice/requests#umhh1k": ["くれます か", "もらえません か", "もらえます か", "いただけません か", "いただけます か"],
  // その [塩|しお]、 [取|と]って ＿＿？ (くれる)
  "n4-giving-voice/requests#i2iix7": ["くれない", "もらえる", "もらえない"],
  // その [塩|しお] を [取|と]って ＿＿？ (くれます か)
  "n4-giving-voice/requests#1al7nzn": ["くれません か", "もらえません か", "もらえます か", "いただけません か", "いただけます か"],
  // [帰|かえ]り に [牛乳|ぎゅうにゅう] を [買|か]って きて ＿＿？ (もらえる)
  "n4-giving-voice/requests#1j1ehfp": ["くれる", "くれない", "もらえない"],
  // [帰|かえ]り に [牛乳|ぎゅうにゅう] を [買|か]って きて ＿＿？ (もらえます か)
  "n4-giving-voice/requests#13sxat8": ["くれません か", "くれます か", "もらえません か", "いただけません か", "いただけます か"],
  // [駅|えき] に [着|つ]いたら、 [電話|でんわ] して ＿＿？ (もらえない)
  "n4-giving-voice/requests#s0doo9": ["くれる", "くれない", "もらえる"],
  // [駅|えき] に [着|つ]いたら、 [電話|でんわ] して ＿＿？ (もらえません か)
  "n4-giving-voice/requests#1r2fc48": ["くれません か", "くれます か", "もらえます か", "いただけません か", "いただけます か"],
  // すみません、 [写真|しゃしん] を [撮|と]って ＿＿？ (もらえません か)
  "n4-giving-voice/requests#y0re12": ["くれません か", "くれます か", "もらえます か", "いただけません か", "いただけます か"],
  // もう [少|すこ]し ゆっくり [話|はな]して ＿＿？ (くれません か)
  "n4-giving-voice/requests#tu4nn9": ["くれます か", "もらえません か", "もらえます か", "いただけません か", "いただけます か"],
  // もう [少|すこ]し ゆっくり [話|はな]して ＿＿？ (くれない)
  "n4-giving-voice/requests#1nu007i": ["くれる", "もらえる", "もらえない"],
  // すみません、 [駅|えき] まで の [道|みち] を [教|おし]えて ＿＿？ (いただけません か)
  "n4-giving-voice/requests#1pyumhs": ["くれません か", "くれます か", "もらえません か", "もらえます か", "いただけます か"],
  // [申|もう]し[訳|わけ] ありません が、 [少|すこ]し [待|ま]って ＿＿？ (いただけません か)
  "n4-giving-voice/requests#wuw9nl": ["くれません か", "くれます か", "もらえません か", "もらえます か", "いただけます か"],
  // [窓|まど] を [開|あ]けて ＿＿？ (もらえません か)
  "n4-giving-voice/requests#jgn24k": ["くれません か", "くれます か", "もらえます か", "いただけません か", "いただけます か"],
  // [佐藤|さとう]-さん、 この メール を [英語|えいご] に [直|なお]して ＿＿？ (いただけません か)
  "n4-giving-voice/requests#3dya2k": ["くれません か", "くれます か", "もらえません か", "もらえます か", "いただけます か"],
  // [子供|こども] の とき、 [毎日|まいにち] [牛乳|ぎゅうにゅう] を ＿＿。 ([飲|の]まされました)
  "n4-giving-voice/causative-passive#9kn49f": ["[飲|の]ませられました"],
  // [子供|こども] の とき、 [毎日|まいにち] [牛乳|ぎゅうにゅう] を ＿＿。 ([飲|の]まされた)
  "n4-giving-voice/causative-passive#h23a8y": ["[飲|の]ませられた"],
  // [先輩|せんぱい] に [重|おも]い [荷物|にもつ] を ＿＿。 ([運|はこ]ばされた)
  "n4-giving-voice/causative-passive#205jeh": ["[運|はこ]ばせられた"],
  // [先輩|せんぱい] に [重|おも]い [荷物|にもつ] を ＿＿。 ([運|はこ]ばされました)
  "n4-giving-voice/causative-passive#ct82e4": ["[運|はこ]ばせられました"],
  // [駅|えき] で [一時間|いちじかん] も ＿＿。 ([待|ま]たされました)
  "n4-giving-voice/causative-passive#1lrwevj": ["[待|ま]たせられました"],
  // [駅|えき] で [一時間|いちじかん] も ＿＿。 ([待|ま]たされた)
  "n4-giving-voice/causative-passive#f07rgu": ["[待|ま]たせられた"],
  // [楽|たの]しかった けど、 カラオケ で [何度|なんど] も ＿＿ よ。 ([歌|うた]わされた)
  "n4-giving-voice/causative-passive#i9bi0j": ["[歌|うた]わせられた"],
  // n4-giving-voice/te-ageru-kureru-morau: to a manager or a teacher the honorific and humble forms fit as well.
  "n4-giving-voice/te-ageru-kureru-morau#10j4hz5": ["いただきました"],
  "n4-giving-voice/te-ageru-kureru-morau#k256f1": ["くださって", "いただいて"],
  "n4-giving-voice/te-ageru-kureru-morau#ydiiki": ["くださって", "いただいて"],
  // n4-giving-voice/sasete-kudasai: the lesson teaches ください, もらえませんか and いただけませんか as alternatives.
  "n4-giving-voice/sasete-kudasai#v7t62n": ["させて もらえません か", "させて いただけません か", "させて もらえます か", "させて いただけます か"],
  "n4-giving-voice/sasete-kudasai#mvebea": ["せて ください", "せて いただけません か", "せて もらえます か", "せて いただけます か"],
  "n4-giving-voice/sasete-kudasai#1yif3ee": ["せて ください", "せて もらえません か", "せて もらえます か", "せて いただけます か"],
  "n4-giving-voice/sasete-kudasai#ooo7h3": ["せて ください", "せて もらえません か", "せて もらえます か", "せて いただけます か"],
  // n4-seeming/you-mitai: the lesson teaches ようだ and みたいだ for the same “seems” and “like”.
  "n4-seeming/you-mitai#1r3d2d9": ["みたい です"],
  "n4-seeming/you-mitai#1fsqiax": ["みたい だ", "よう だ"],
  "n4-seeming/you-mitai#fxs3i5": ["みたい です"],
  "n4-seeming/you-mitai#94va6v": ["みたい だ", "の よう だ"],
  "n4-seeming/you-mitai#1v1kja9": ["みたい です"],
  "n4-seeming/you-mitai#1h5071r": ["みたい だ", "な よう だ"],
  "n4-seeming/you-mitai#1c4jj7e": ["みたい です"],
  "n4-seeming/you-mitai#1cq3wbu": ["よう"],
  "n4-seeming/you-mitai#g7xarc": ["よう"],
  "n4-seeming/you-mitai#5arzn": ["みたい だ", "よう だ"],
  "n4-seeming/you-mitai#1g347cx": ["よう"],
  "n4-seeming/you-mitai#1rmbviq": ["みたい だ", "な よう だ"],
  "n4-seeming/you-mitai#1rs3kjy": ["な よう"],
  "n4-seeming/you-mitai#1vmgdaa": ["よう"],
  "n4-seeming/you-mitai#1eseq4k": ["みたい だ", "よう だ"],
  "n4-seeming/you-mitai#704z6e": ["みたい に"],
  "n4-seeming/you-mitai#18dni76": ["の よう に"],
  "n4-seeming/you-mitai#xoimbv": ["の よう に"],
  "n4-seeming/you-mitai#ff0npb": ["みたい に"],
  "n4-seeming/you-mitai#yptttv": ["の よう な"],
  "n4-seeming/you-mitai#18o93zf": ["みたい な"],
  "n4-seeming/you-mitai#nf5424": ["の よう"],
  "n4-seeming/you-mitai#1tw3pzl": ["みたい だ", "の よう だ"],
  "n4-seeming/you-mitai#14d7847": ["の よう に"],
  "n4-seeming/you-mitai#87lil1": ["の よう に"],
  "n4-seeming/you-mitai#8u609w": ["よう"],
  "n4-seeming/you-mitai#oxong6": ["みたい だ", "の よう だ"],
  // n4-seeming/hazu: casual speech often drops the が of はずがない, as the lesson says.
  "n4-seeming/hazu#i5a89v": ["はず ない"],
  "n4-seeming/hazu#m67ujq": ["はず ない"],
  "n4-seeming/hazu#ta8231": ["はず ない"],
  "n4-seeming/hazu#47va5m": ["はず ない"],
  // n4-seeming/kamoshirenai: in casual speech かも and かもしれない both fit.
  "n4-seeming/kamoshirenai#1b7zkwa": ["かも"],
  "n4-seeming/kamoshirenai#1uj10gk": ["かも"],
  "n4-seeming/kamoshirenai#1kakabd": ["かも"],
  "n4-seeming/kamoshirenai#3ee2o": ["かも"],
  "n4-seeming/kamoshirenai#105k0at": ["かも"],
  "n4-seeming/kamoshirenai#1ccnmy3": ["かも しれない"],
  "n4-seeming/kamoshirenai#1efo52d": ["かも しれない"],
  "n4-seeming/kamoshirenai#etqo31": ["かも しれない"],
  "n4-seeming/kamoshirenai#1bzma9d": ["かも しれない"],
  "n4-seeming/kamoshirenai#1jcz6f1": ["かも しれない"],
  "n4-seeming/kamoshirenai#3t1ppk": ["かも しれない"],
  // n4-seeming/to-iu: the lesson says speech often uses って for と.
  "n4-seeming/to-iu#rdmcn3": ["って [言|い]いました", "と [言|い]って いました", "って [言|い]って いました"],
  "n4-seeming/to-iu#15abewp": ["って [言|い]った", "と [言|い]って いた", "って [言|い]って いた"],
  "n4-seeming/to-iu#iql21": ["って [言|い]って いました", "と [言|い]いました", "って [言|い]いました"],
  "n4-seeming/to-iu#15942zd": ["と [言|い]って いた", "と [言|い]った", "って [言|い]った", "って [言|い]って いた"],
  "n4-seeming/to-iu#1shsmui": ["って [言|い]って いた", "と [言|い]った", "って [言|い]った"],
  "n4-seeming/to-iu#kadaiz": ["って [言|い]って いました", "と [言|い]いました", "って [言|い]いました"],
  "n4-seeming/to-iu#1k6wavy": ["って [言|い]った", "と [言|い]って いた", "って [言|い]って いた"],
  "n4-seeming/to-iu#o1gpz0": ["って [言|い]いました", "と [言|い]って いました", "って [言|い]って いました"],
  "n4-seeming/to-iu#1k0ecy9": ["って [言|い]います"],
  "n4-seeming/to-iu#113we19": ["って いう"],
  "n4-seeming/to-iu#15twbiu": ["と いう"],
  "n4-seeming/to-iu#1ng73fj": ["って いう"],
  "n4-seeming/to-iu#v9h1gs": ["と いう"],
  "n4-seeming/to-iu#1iuo9jb": ["って いう"],
  "n4-seeming/to-iu#1ubbxzt": ["と いう"],
  "n4-seeming/to-iu#plkhsy": ["って いう"],
  "n4-seeming/to-iu#1t34aba": ["と いう"],
  "n4-seeming/to-iu#lz81cr": ["と いう こと", "って いう こと"],
  "n4-seeming/to-iu#n3mbqj": ["って こと", "って いう こと"],
  "n4-seeming/to-iu#1ik2tsu": ["って いう"],
  "n4-seeming/to-iu#gy8zpt": ["と [言|い]って いた", "と [言|い]った", "って [言|い]った", "って [言|い]って いた"],
  // Question word … ＿＿ (か): のか is the lesson's emphatic variant
  "n4-seeming/ka-dou-ka#wxsflt": ["の か"],
  "n4-seeming/ka-dou-ka#2svdvv": ["の か"],
  "n4-seeming/ka-dou-ka#dscxmv": ["の か"],
  "n4-seeming/ka-dou-ka#g3hykw": ["の か"],
  "n4-seeming/ka-dou-ka#y156a1": ["の か"],
  "n4-seeming/ka-dou-ka#4aymmy": ["の か"],
  "n4-seeming/ka-dou-ka#1j86gme": ["の か"],
  "n4-seeming/ka-dou-ka#17340w4": ["の か"],
  "n4-seeming/ka-dou-ka#1r43o9w": ["の か"],
  "n4-seeming/ka-dou-ka#hetqt1": ["の か"],
  "n4-seeming/ka-dou-ka#1somgoa": ["の か"],
  // … ＿＿。 (ん です): the lesson gives のです as the written form
  "n4-seeming/n-desu#ovcmn3": ["の です"],
  "n4-seeming/n-desu#690o8d": ["の です"],
  "n4-seeming/n-desu#19vhzur": ["の です"],
  // … ＿＿？ (ん です か)
  "n4-seeming/n-desu#5qufj7": ["の です か"],
  "n4-seeming/n-desu#2ct9i4": ["の です か"],
  "n4-seeming/n-desu#gfv0b8": ["の です か"],
  "n4-seeming/n-desu#lx37ce": ["の です か"],
  "n4-seeming/n-desu#1rsqjxh": ["の です か"],
  // … ＿＿。 (なん です)
  "n4-seeming/n-desu#1p2fdgn": ["な の です"],
  "n4-seeming/n-desu#1y091vs": ["な の です"],
  // … ＿＿。 (かな): かしら, the lesson's other “I wonder”
  "n4-seeming/kana#f8jjb2": ["かしら"],
  "n4-seeming/kana#q42oam": ["かしら"],
  "n4-seeming/kana#racdfo": ["かしら"],
  "n4-seeming/kana#1j2b0i3": ["かしら"],
  "n4-seeming/kana#1qlijfh": ["かしら"],
  "n4-seeming/kana#92mo9i": ["かしら"],
  "n4-seeming/kana#bbppca": ["かしら"],
  // … ＿＿。 (かしら): かな
  "n4-seeming/kana#1eqg0dj": ["かな"],
  "n4-seeming/kana#e5h5s7": ["かな"],
  "n4-seeming/kana#1veuo04": ["かな"],
  "n4-seeming/kana#aec3jv": ["かな"],
  // [正|ただ]しい もの を ＿＿。 ([選|えら]べ): exam instructions also use なさい
  "n4-seeming/commands#1gzpjdg": ["[選|えら]びなさい"],
  // hazu: the polite はずがありません also takes はずがないです (ない です is the engine's polite variant).
  "n4-seeming/hazu#17h5ib5": ["はず が ない です"],
  "n4-seeming/hazu#1odfyty": ["はず が ない です"],
  "n4-seeming/hazu#1nx55b": ["はず が ない です"],
  "n4-seeming/hazu#13vyo7e": ["はず が ない です"],
  // ka-dou-ka: a bare か is grammatical for a yes-or-no question; the lesson says so.
  "n4-seeming/ka-dou-ka#1a4y2be": ["か"],
  "n4-seeming/ka-dou-ka#ylsyds": ["か"],
  "n4-seeming/ka-dou-ka#w4iirm": ["か"],
  "n4-seeming/ka-dou-ka#1my1dw7": ["か"],
  "n4-seeming/ka-dou-ka#zjpf2v": ["か"],
  "n4-seeming/ka-dou-ka#7z8kq6": ["か"],
  "n4-seeming/ka-dou-ka#1rohk4s": ["か"],
  "n4-seeming/ka-dou-ka#3v1vn6": ["か"],
  "n4-seeming/ka-dou-ka#keykea": ["か"],
  "n4-seeming/ka-dou-ka#1u8wjq": ["か"],
  "n4-seeming/ka-dou-ka#1jveqch": ["か"],
  // n-desu: the casual statement is んだ or の; the casual question の？ is also んだ after どうした.
  "n4-seeming/n-desu#1srj0zz": ["の"],
  "n4-seeming/n-desu#162em97": ["の"],
  "n4-seeming/n-desu#q3teuk": ["な の"],
  "n4-seeming/n-desu#19x0kie": ["な の"],
  "n4-seeming/n-desu#6c19nb": ["の"],
  "n4-seeming/n-desu#15mtzvx": ["ん だ"],
  "n4-seeming/n-desu#120ofsn": ["ん だ"],
  "n4-seeming/n-desu#b6caxf": ["の"],
  "n4-seeming/n-desu#1lq5lex": ["の"],
  // kana: かしら, the lesson's other “I wonder”, after the volitional and the negative.
  "n4-seeming/kana#2yhut1": ["かしら"],
  "n4-seeming/kana#o3607q": ["かしら"],
  "n4-seeming/kana#1abk98": ["かしら"],
  "n4-seeming/kana#1fd0594": ["かしら"],
  "n4-seeming/kana#1gsns5f": ["かしら"],
  "n4-seeming/kana#1owug6i": ["かしら"],
  // yasui-nikui: づらい is as common as にくい, though the unit doesn't teach it.
  "n4-seeming/yasui-nikui#1mfbqcd": ["づらい"],
  "n4-seeming/yasui-nikui#1fmxmnd": ["づらい"],
  "n4-seeming/yasui-nikui#3iikke": ["づらい"],
  "n4-seeming/yasui-nikui#dpgyd6": ["づらい"],
  "n4-seeming/yasui-nikui#bwa8ej": ["づらい"],
  "n4-seeming/yasui-nikui#wrykyc": ["づらい"],
  "n4-seeming/yasui-nikui#q8tfba": ["づらい"],
  "n4-seeming/yasui-nikui#1ba2ehy": ["づらかった"],
  // ga-suru: 聞こえる is as right as する for a sound you can hear; ような気がする follows a clause.
  "n4-seeming/ga-suru#mutzii": ["が [聞|き]こえる"],
  "n4-seeming/ga-suru#1h9tad0": ["が [聞|き]こえます"],
  "n4-seeming/ga-suru#1brnr7v": ["が [聞|き]こえます"],
  "n4-seeming/ga-suru#woe1d7": ["が [聞|き]こえる"],
  "n4-seeming/ga-suru#aexr6p": ["よう な [気|き] が する"],
  "n4-seeming/ga-suru#1wm4zpt": ["よう な [気|き] が します"],
  "n4-seeming/ga-suru#cmnavr": ["よう な [気|き] が します"],
  "n4-seeming/ga-suru#9n46xr": ["よう な [気|き] が する"],
  "n4-seeming/ga-suru#1ldbl9i": ["よう な [気|き] が する"],
  "n4-seeming/ga-suru#1n2xeyw": ["よう な [気|き] が します"],
  "n4-seeming/ga-suru#1ct31ox": ["よう な [気|き] が します"],
  "n4-seeming/ga-suru#1wfud0h": ["よう な [気|き] が する"],
  "n4-seeming/ga-suru#1068fok": ["が [聞|き]こえません"],
  "n4-seeming/ga-suru#nenfgk": ["が [聞|き]こえます"],
  // Purpose, cause and reasons (unit 十四)
  // n3-reasons/tame-ni: the lesson says the に is often dropped.
  "n3-reasons/tame-ni#1p8sagk": ["ため"],
  "n3-reasons/tame-ni#zddgae": ["ため"],
  "n3-reasons/tame-ni#fbxzac": ["ため"],
  "n3-reasons/tame-ni#ib43nq": ["ため"],
  "n3-reasons/tame-ni#1mxu11j": ["ため"],
  "n3-reasons/tame-ni#1kwa7mo": ["ため"],
  "n3-reasons/tame-ni#i3wbgr": ["ため"],
  "n3-reasons/tame-ni#1m13ycz": ["ため"],
  "n3-reasons/tame-ni#1a3exdo": ["ため"],
  "n3-reasons/tame-ni#6yt3tu": ["ため"],
  // n3-reasons/tame-ni: and the other way round.
  "n3-reasons/tame-ni#1aszshg": ["ため に"],
  // n3-reasons/tame-ni: そのため and そのために, as the lesson shows.
  "n3-reasons/tame-ni#14iptdb": ["その ため"],
  // n3-reasons/wake-dewa-nai: the lesson teaches casual わけじゃない.
  "n3-reasons/wake-dewa-nai#1x1idz8": ["わけ じゃ ない"],
  "n3-reasons/wake-dewa-nai#8t4mbw": ["わけ じゃ ない"],
  // n3-reasons/wake-dewa-nai: and its polite forms.
  "n3-reasons/wake-dewa-nai#orbl6u": ["わけ じゃ ありません", "わけ で は ない です", "わけ じゃ ない です"],
  "n3-reasons/wake-dewa-nai#puz24c": ["わけ じゃ ありません", "わけ で は ない です", "わけ じゃ ない です"],
  "n3-reasons/wake-dewa-nai#186ni8": ["わけ じゃ ありません", "わけ で は ない です", "わけ じゃ ない です"],
  // n3-reasons/wake-ni-wa-ikanai: the lesson says casual speech sometimes drops the は.
  "n3-reasons/wake-ni-wa-ikanai#x9o40p": ["わけ に いかない"],
  "n3-reasons/wake-ni-wa-ikanai#1ykqa5g": ["わけ に いかない"],
  "n3-reasons/wake-ni-wa-ikanai#1u5xs4w": ["わけ に いかない"],
  "n3-reasons/wake-ni-wa-ikanai#1jpsbwx": ["わけ に いかない"],
  "n3-reasons/wake-ni-wa-ikanai#foq5to": ["わけ に いかない"],
  "n3-reasons/wake-ni-wa-ikanai#14mgwaz": ["わけ に いかない"],
  // n3-reasons/wake-ni-wa-ikanai: and politely.
  "n3-reasons/wake-ni-wa-ikanai#13z90y5": ["わけ に いきません", "わけ に は いかない です"],
  "n3-reasons/wake-ni-wa-ikanai#e85wh": ["わけ に いきません", "わけ に は いかない です"],
  "n3-reasons/wake-ni-wa-ikanai#13n7lvm": ["わけ に いきません", "わけ に は いかない です"],
  "n3-reasons/wake-ni-wa-ikanai#ip62j3": ["わけ に いきません", "わけ に は いかない です"],
  "n3-reasons/wake-ni-wa-ikanai#1gwqmpx": ["わけ に いきません", "わけ に は いかない です"],
  // n3-reasons/tame-ni: the second そのために line, with the に dropped too.
  "n3-reasons/tame-ni#w29bxg": ["その ため"],
  // n3-reasons/wake-dewa-nai: the lesson says casual speech drops the が, and the dialogue line (怒る わけ ない) takes it.
  "n3-reasons/wake-dewa-nai#1p1n2ko": ["わけ ない"],
  "n3-reasons/wake-dewa-nai#wscaba": ["わけ ない"],
  // n3-reasons/wake-ni-wa-ikanai: ないわけにはいかない lines (the gap is わけ に は); the は can drop here too.
  "n3-reasons/wake-ni-wa-ikanai#iwqw64": ["わけ に"],
  "n3-reasons/wake-ni-wa-ikanai#1lf0pb4": ["わけ に"],
  "n3-reasons/wake-ni-wa-ikanai#12eah23": ["わけ に"],
  "n3-reasons/wake-ni-wa-ikanai#14xickf": ["わけ に"],
  "n3-reasons/wake-ni-wa-ikanai#ddje75": ["わけ に"],
  "n3-reasons/wake-ni-wa-ikanai#13bh4xx": ["わけ に"],
  // Time and change (unit 十五)
  // n3-time/ta-totan: the lesson says the に is often dropped, and it may be added.
  "n3-time/ta-totan#1vzxeje": ["とたん"],
  "n3-time/ta-totan#1aun8tx": ["とたん"],
  "n3-time/ta-totan#nkzd0x": ["とたん に"],
  "n3-time/ta-totan#u0wcx7": ["とたん に"],
  "n3-time/ta-totan#17zc8kd": ["とたん に"],
  "n3-time/ta-totan#1s7olou": ["とたん に"],
  "n3-time/ta-totan#u77sbb": ["とたん に"],
  "n3-time/ta-totan#drwxak": ["とたん に"],
  "n3-time/ta-totan#161work": ["とたん"],
  "n3-time/ta-totan#1j5wpff": ["とたん"],
  "n3-time/ta-totan#169nfsy": ["とたん"],
  "n3-time/ta-totan#17y1sp": ["とたん"],
  // n3-time/tabi-ni: the lesson says the に may drop.
  "n3-time/tabi-ni#16dizx1": ["たび"],
  "n3-time/tabi-ni#nzfbhg": ["たび"],
  "n3-time/tabi-ni#1i2dj7l": ["たび"],
  "n3-time/tabi-ni#1nvxexl": ["たび"],
  "n3-time/tabi-ni#1hxdr0w": ["たび"],
  "n3-time/tabi-ni#8aco30": ["たび"],
  "n3-time/tabi-ni#8vdg7s": ["たび"],
  "n3-time/tabi-ni#s0axsu": ["たび"],
  "n3-time/tabi-ni#16ofea3": ["たび"],
  // n3-time/goto-oki-ni: with minutes and hours, the lesson says ごとに and おきに mean the same.
  "n3-time/goto-oki-ni#1obf4sq": ["おき に"],
  "n3-time/goto-oki-ni#mwpo1m": ["おき に"],
  "n3-time/goto-oki-ni#d55421": ["おき に"],
  "n3-time/goto-oki-ni#xhuhc2": ["おき に"],
  "n3-time/goto-oki-ni#a8sen2": ["おき に"],
  // n3-time/goto-oki-ni: and the other way round.
  "n3-time/goto-oki-ni#1scbg4f": ["ごと に"],
  "n3-time/goto-oki-ni#1d58d9": ["ごと に"],
  // n3-time/ippou-da: ばかりだ fits a trend for the worse (all of these are), and [一方|いっぽう]だ any one-way trend; the lesson teaches both.
  "n3-time/ippou-da#x4gfq2": ["ばかり だ"],
  "n3-time/ippou-da#fyvs8c": ["ばかり です"],
  "n3-time/ippou-da#m96vpk": ["ばかり です"],
  "n3-time/ippou-da#eurbiu": ["ばかり だ"],
  "n3-time/ippou-da#127cf4b": ["ばかり です"],
  "n3-time/ippou-da#5stolb": ["ばかり だ"],
  "n3-time/ippou-da#1be8fkl": ["ばかり だった"],
  "n3-time/ippou-da#1uug7e0": ["ばかり でした"],
  "n3-time/ippou-da#1wkkirp": ["[一方|いっぽう] だ"],
  "n3-time/ippou-da#1a89vsp": ["[一方|いっぽう] です"],
  "n3-time/ippou-da#1y4iui4": ["[一方|いっぽう] です"],
  "n3-time/ippou-da#9ssd0a": ["[一方|いっぽう] だ"],
  "n3-time/ippou-da#bttn7r": ["[一方|いっぽう] だ"],
  "n3-time/ippou-da#5ag52r": ["[一方|いっぽう] です"],
  "n3-time/ippou-da#183jdkf": ["[一方|いっぽう] でした"],
  "n3-time/ippou-da#ix7mmu": ["[一方|いっぽう] だった"],
  "n3-time/ippou-da#kc1mst": ["ばかり です"],
  "n3-time/ippou-da#1pjbzp5": ["ばかり です"],
  "n3-time/ippou-da#1rg3ez": ["[一方|いっぽう] です"],
  // n3-time/ni-tsurete: the lesson says writing drops the て. (とともに and と also fit most of these lines; the cards stay,
  // because とともに isn't taught in this unit and the lesson only names it.)
  "n3-time/ni-tsurete#p6pxp6": ["につれ"],
  "n3-time/ni-tsurete#lglzta": ["につれ"],
  "n3-time/ni-tsurete#16qp48d": ["につれ"],
  "n3-time/ni-tsurete#mmyzqa": ["につれ"],
  "n3-time/ni-tsurete#32mpfk": ["につれ"],
  "n3-time/ni-tsurete#1b3w57f": ["につれ"],
  "n3-time/ni-tsurete#1ud18d8": ["につれ"],
  "n3-time/ni-tsurete#oskrfd": ["につれ"],
  "n3-time/ni-tsurete#110k6j4": ["につれ"],
  "n3-time/ni-tsurete#1ctmep9": ["につれ"],
  "n3-time/ni-tsurete#1t9b65y": ["につれ"],
  // Relations, viewpoint and what's said (unit 十六)
  // n3-relations: cards narrowed to one word (に {比べて}, と {いえば}, {と いう の} は) accept the other form the lesson teaches.
  "n3-relations/ni-tsuite#qnt466": ["に[関|かん]して"],
  "n3-relations/ni-tsuite#146mct": ["に[関|かん]して"],
  "n3-relations/ni-tsuite#1ta4ce5": ["に[関|かん]する","に[関|かん]して の"],
  "n3-relations/ni-tsuite#1x11wxh": ["に[関|かん]する","に[関|かん]して の"],
  "n3-relations/ni-tsuite#1jprh2g": ["について"],
  "n3-relations/ni-tsuite#13pj4g0": ["について"],
  "n3-relations/ni-tsuite#fnkp0y": ["について の"],
  "n3-relations/ni-tsuite#19nih8": ["について の"],
  "n3-relations/ni-tsuite#jazaj4": ["について の"],
  "n3-relations/ni-tsuite#1ejjhqx": ["について の"],
  "n3-relations/ni-tsuite#xo5y1q": ["に[関|かん]して","に[関|かん]して は"],
  "n3-relations/ni-taishite#136qd54": ["に"],
  "n3-relations/ni-taishite#2e16y4": ["に"],
  "n3-relations/ni-taishite#1667vn1": ["に"],
  "n3-relations/ni-taishite#oi8mjv": ["に"],
  "n3-relations/ni-taishite#1en2jne": ["に"],
  "n3-relations/ni-taishite#legjh6": ["に"],
  "n3-relations/ni-totte#9c47t7": ["に は","にとって は"],
  "n3-relations/ni-totte#1gaf75h": ["に は","にとって は"],
  "n3-relations/ni-totte#1lhujsz": ["に は","にとって は"],
  "n3-relations/ni-totte#5nvoij": ["に は","にとって は"],
  "n3-relations/ni-totte#148g0y0": ["に は","にとって は"],
  "n3-relations/ni-totte#57917y": ["に は","にとって は"],
  "n3-relations/ni-totte#86g6vf": ["に は","にとって は"],
  "n3-relations/ni-totte#z5ralt": ["に は","にとって は"],
  "n3-relations/ni-totte#9c95md": ["に は","にとって は"],
  "n3-relations/ni-totte#1ptp6be": ["に は","にとって は"],
  "n3-relations/ni-totte#116q6u2": ["に"],
  "n3-relations/ni-kurabete#1905ttj": ["[比|くら]べる と","[比|くら]べ"],
  "n3-relations/ni-kurabete#1vrj6vn": ["[比|くら]べる と","[比|くら]べ"],
  "n3-relations/ni-kurabete#1dkx0vo": ["[比|くら]べて","[比|くら]べ"],
  "n3-relations/ni-kurabete#1yffkzs": ["[比|くら]べて","[比|くら]べ"],
  "n3-relations/ni-kurabete#1ifde6g": ["[比|くら]べる と","[比|くら]べ"],
  "n3-relations/ni-kurabete#pzy4e8": ["[比|くら]べる と","[比|くら]べ"],
  "n3-relations/ni-kurabete#5z63p1": ["[比|くら]べる と","[比|くら]べ"],
  "n3-relations/ni-kurabete#193t2j3": ["[比|くら]べる と","[比|くら]べ"],
  "n3-relations/ni-kurabete#1um0uka": ["[比|くら]べて","[比|くら]べ"],
  "n3-relations/ni-kurabete#g0p9g6": ["[比|くら]べて","[比|くら]べ"],
  "n3-relations/ni-kurabete#1b9ic8x": ["[比|くら]べる と","[比|くら]べ"],
  "n3-relations/ni-kurabete#19cixy4": ["[比|くら]べて","[比|くら]べ"],
  "n3-relations/wo-hajime#pfobwm": ["をはじめ として"],
  "n3-relations/wo-hajime#e05j39": ["をはじめ として"],
  "n3-relations/wo-hajime#825drr": ["をはじめ として"],
  "n3-relations/wo-hajime#19xqdct": ["をはじめ として"],
  "n3-relations/wo-hajime#gm3jo4": ["をはじめ"],
  "n3-relations/wo-hajime#1y2mya2": ["をはじめ"],
  "n3-relations/wo-hajime#yzqo3m": ["をはじめ として"],
  "n3-relations/wo-hajime#1pob4f4": ["をはじめ として"],
  "n3-relations/wo-hajime#kkfzw8": ["をはじめ として"],
  "n3-relations/wo-hajime#9vmxg5": ["をはじめ として"],
  "n3-relations/kawari-ni#moqs6h": ["[代|か]わり に"],
  "n3-relations/kawari-ni#79e2zb": ["[代|か]わり に"],
  "n3-relations/kawari-ni#gudfso": ["の [代|か]わり に"],
  "n3-relations/kawari-ni#1yvucpn": ["の [代|か]わり に"],
  "n3-relations/kawari-ni#amd49j": ["の [代|か]わり に"],
  "n3-relations/kawari-ni#ghi0r7": ["の [代|か]わり に"],
  "n3-relations/kawari-ni#19vodk1": ["の [代|か]わり に"],
  "n3-relations/kawari-ni#ro3soi": ["の [代|か]わり に"],
  "n3-relations/kawari-ni#1gtxe03": ["[代|か]わり に"],
  "n3-relations/tte#14vlutg": ["って [言|い]って いた","と [言|い]って いた","って","って [言|い]った","と [言|い]った"],
  "n3-relations/tte#8r8ac0": ["って [言|い]って いた","と [言|い]って いた","って","って [言|い]った","と [言|い]った"],
  "n3-relations/to-iu-no-wa#1rp7cxm": ["って いう の"],
  "n3-relations/to-iu-no-wa#20176t": ["と いう の"],
  "n3-relations/to-iu-no-wa#1pjp230": ["って いう の"],
  "n3-relations/to-iu-no-wa#zryii1": ["と いう の"],
  "n3-relations/to-iu-no-wa#11tilro": ["って いう の"],
  "n3-relations/to-iu-no-wa#1v8wmmf": ["と いう の"],
  "n3-relations/to-iu-no-wa#1g1o3q9": ["って いう の"],
  "n3-relations/to-iu-no-wa#rjjn09": ["と いう の も","なぜなら"],
  "n3-relations/to-iu-no-wa#1eov13n": ["と いう の も","なぜなら"],
  "n3-relations/to-iu-no-wa#4v7hf1": ["と いう の も","なぜなら"],
  "n3-relations/to-iu-no-wa#1wt7q6d": ["と いう の も","なぜなら"],
  "n3-relations/to-iu-no-wa#1t11yi2": ["と いう こと"],
  "n3-relations/to-iu-no-wa#84odau": ["って いう の"],
  "n3-relations/to-ieba#1yde880": ["いう と"],
  "n3-relations/to-ieba#jz6rri": ["いう と"],
  "n3-relations/to-ieba#106v55b": ["いう と"],
  "n3-relations/to-ieba#7cdu4l": ["いう と"],
  "n3-relations/to-ieba#sa625e": ["いう と"],
  "n3-relations/to-ieba#1faiaps": ["いう と"],
  "n3-relations/to-ieba#16f9e6j": ["いう と"],
  "n3-relations/to-ieba#1exd8pa": ["いう と"],
  "n3-relations/to-ieba#2csz8e": ["いえば"],
  "n3-relations/to-ieba#gylols": ["いえば"],
  "n3-relations/to-ieba#erkdj1": ["いえば"],
  "n3-relations/to-ieba#xuav5t": ["いえば"],
  "n3-relations/to-ieba#dyntlr": ["いう と"],
  "n3-relations/to-ieba#lxdypv": ["いう と"],
  "n3-relations/to-iu-yori#6d6p3u": ["と いう より も"],
  "n3-relations/to-iu-yori#12hmfum": ["と いう より も"],
  "n3-relations/to-iu-yori#1q85tw": ["と いう より も"],
  "n3-relations/to-iu-yori#rytspu": ["と いう より も"],
  "n3-relations/to-iu-yori#1fr5i4x": ["と いう より も"],
  "n3-relations/to-iu-yori#4vytaq": ["と いう より も"],
  "n3-relations/to-iu-yori#bme8mw": ["と いう より も"],
  "n3-relations/to-iu-yori#j4lto4": ["と いう より も"],
  "n3-relations/to-iu-yori#8y6516": ["と いう より も"],
  "n3-relations/to-iu-yori#18061p3": ["と いう より も"],
  "n3-relations/to-iu-yori#5disky": ["と いう より も"],
  // Degree, limits and emphasis (unit 十七)
  // n3-degree/hodo: for a degree, the lesson teaches くらい (ぐらい) as the everyday ほど.
  // [泣|な]きたい ＿＿ [悲|かな]しかった。 (ほど)
  "n3-degree/hodo#13qpdol": ["くらい","ぐらい"],
  // [泣|な]きたい ＿＿ [悲|かな]しかった です。 (ほど)
  "n3-degree/hodo#z9a8er": ["くらい","ぐらい"],
  // [足|あし] が [痛|いた]くて、 [歩|ある]けない ＿＿ でした。 (ほど)
  "n3-degree/hodo#1121zy3": ["くらい","ぐらい"],
  // [足|あし] が [痛|いた]くて、 [歩|ある]けない ＿＿ だった。 (ほど)
  "n3-degree/hodo#bxlfvk": ["くらい","ぐらい"],
  // [今日|きょう] は [死|し]ぬ ＿＿ [疲|つか]れた。 (ほど)
  "n3-degree/hodo#149i1dl": ["くらい","ぐらい"],
  // [信|しん]じられない ＿＿ [安|やす]い です ね。 (ほど)
  "n3-degree/hodo#1br786s": ["くらい","ぐらい"],
  // [信|しん]じられない ＿＿ [安|やす]い ね。 (ほど)
  "n3-degree/hodo#p9ukym": ["くらい","ぐらい"],
  // すごかった。 [前|まえ] が [見|み]えない ＿＿ [降|ふ]った [日|ひ] も あった よ。 (ほど)
  "n3-degree/hodo#184kos3": ["くらい","ぐらい"],
  // n3-degree/kurai-extent: and the other way round; くらい and ぐらい are one word.
  // [今日|きょう] は [外|そと] に [出|で]たくない ＿＿ [寒|さむ]い。 (くらい)
  "n3-degree/kurai-extent#zqgpgt": ["ぐらい","ほど"],
  // [今日|きょう] は [外|そと] に [出|で]たくない ＿＿ [寒|さむ]い です。 (くらい)
  "n3-degree/kurai-extent#sqxemz": ["ぐらい","ほど"],
  // [涙|なみだ] が [出|で]る ＿＿ [笑|わら]った。 (くらい)
  "n3-degree/kurai-extent#d2wphe": ["ぐらい","ほど"],
  // [涙|なみだ] が [出|で]る ＿＿ [笑|わら]いました。 (くらい)
  "n3-degree/kurai-extent#1rhxxyo": ["ぐらい","ほど"],
  // その ニュース を [聞|き]いて、 [声|こえ] も [出|で]ない ＿＿ [驚|おどろ]いた。 (くらい)
  "n3-degree/kurai-extent#jfdp3y": ["ぐらい","ほど"],
  // その ニュース を [聞|き]いて、 [声|こえ] も [出|で]ない ＿＿ [驚|おどろ]きました。 (くらい)
  "n3-degree/kurai-extent#1p35goy": ["ぐらい","ほど"],
  // [見|み]た！ [声|こえ] が [出|で]なく なる ＿＿ [応援|おうえん] した よ。 (くらい)
  "n3-degree/kurai-extent#mzvqa6": ["ぐらい","ほど"],
  // n3-degree/kurai-extent: くらい and ぐらい are one word.
  // [彼女|かのじょ] は プロ と [同|おな]じ ＿＿ [歌|うた] が [上手|じょうず] です。 (くらい)
  "n3-degree/kurai-extent#7cmehe": ["ぐらい"],
  // [彼女|かのじょ] は プロ と [同|おな]じ ＿＿ [歌|うた] が [上手|じょうず] だ よ。 (くらい)
  "n3-degree/kurai-extent#m9y73y": ["ぐらい"],
  // こんな [時間|じかん] に [電話|でんわ] して くる の は [母|はは] ＿＿ です。 (くらい)
  "n3-degree/kurai-extent#1jur5wj": ["ぐらい"],
  // こんな [時間|じかん] に [電話|でんわ] して くる の は [母|はは] ＿＿ だ。 (くらい)
  "n3-degree/kurai-extent#1fdx3ql": ["ぐらい"],
  // この [町|まち] で [遅|おそ]く まで [開|あ]いて いる の は コンビニ ＿＿ だ。 (くらい)
  "n3-degree/kurai-extent#apswtd": ["ぐらい"],
  // この [町|まち] で [遅|おそ]く まで [開|あ]いて いる の は コンビニ ＿＿ です。 (くらい)
  "n3-degree/kurai-extent#1eh20qf": ["ぐらい"],
  // クラス で その [漢字|かんじ] が [読|よ]めた の は [私|わたし] ＿＿ だった。 (くらい)
  "n3-degree/kurai-extent#vx47p": ["ぐらい"],
  // クラス で その [漢字|かんじ] が [読|よ]めた の は [私|わたし] ＿＿ でした。 (くらい)
  "n3-degree/kurai-extent#m6xczy": ["ぐらい"],
  // [冷蔵庫|れいぞうこ] に ある の は [卵|たまご] ＿＿ です。 (くらい)
  "n3-degree/kurai-extent#11jmvkq": ["ぐらい"],
  // [冷蔵庫|れいぞうこ] に ある の は [卵|たまご] ＿＿ だ よ。 (くらい)
  "n3-degree/kurai-extent#1nc7lcm": ["ぐらい"],
  // n3-degree/dake-de-naku: だけでなく, its spoken forms and the written ばかりでなく say the same.
  // [田中|たなか]-さん は [英語|えいご] ＿＿、 [中国語|ちゅうごくご] も [話|はな]せます。 (だけ で なく)
  "n3-degree/dake-de-naku#5evt20": ["だけ で なくて","だけ じゃ なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // この [店|みせ] は [安|やす]い ＿＿、 [味|あじ] も いい。 (だけ で なく)
  "n3-degree/dake-de-naku#10piiov": ["だけ で なくて","だけ じゃ なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // この [店|みせ] は [安|やす]い ＿＿、 [味|あじ] も いい です。 (だけ で なく)
  "n3-degree/dake-de-naku#15nu41p": ["だけ で なくて","だけ じゃ なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [雨|あめ] ＿＿、 [風|かぜ] も [強|つよ]く なって きました。 (だけ で なく)
  "n3-degree/dake-de-naku#17ww5hd": ["だけ で なくて","だけ じゃ なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [子供|こども] ＿＿、 [大人|おとな] も [楽|たの]しめる [映画|えいが] です。 (だけ で なく)
  "n3-degree/dake-de-naku#1g32njx": ["だけ で なくて","だけ じゃ なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [話|はな]す こと ＿＿、 [読|よ]む こと に も [慣|な]れて きました。 (だけ で なく)
  "n3-degree/dake-de-naku#1kqg0oq": ["だけ で なくて","だけ じゃ なくて","だけ じゃ なく","ばかり で なく"],
  // [田中|たなか]-さん は [英語|えいご] ＿＿、 [中国語|ちゅうごくご] も [話|はな]せる よ。 (だけ じゃ なくて)
  "n3-degree/dake-de-naku#siuoi4": ["だけ で なく","だけ で なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [雨|あめ] ＿＿、 [風|かぜ] も [強|つよ]く なって きた。 (だけ じゃ なくて)
  "n3-degree/dake-de-naku#1a2aud8": ["だけ で なく","だけ で なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [彼|かれ] は [勉強|べんきょう] ＿＿、 スポーツ も [得意|とくい] だ よ。 (だけ じゃ なくて)
  "n3-degree/dake-de-naku#2z0h24": ["だけ で なく","だけ で なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [彼|かれ] は [勉強|べんきょう] ＿＿、 スポーツ も [得意|とくい] です よ。 (だけ じゃ なくて)
  "n3-degree/dake-de-naku#fmg0xs": ["だけ で なく","だけ で なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [子供|こども] ＿＿、 [大人|おとな] も [楽|たの]しめる [映画|えいが] だ よ。 (だけ じゃ なくて)
  "n3-degree/dake-de-naku#10dje4d": ["だけ で なく","だけ で なくて","だけ じゃ なく","ばかり で なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // この [町|まち] は [旅行|りょこう] で [来|く]る [人|ひと] ＿＿、 [住|す]む [人|ひと] に も [人気|にんき] が あります。 (ばかり で なく)
  "n3-degree/dake-de-naku#x19fuf": ["だけ で なく","だけ で なくて","だけ じゃ なくて","だけ じゃ なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [彼女|かのじょ] は [歌|うた] が [上手|じょうず] な ＿＿、 [曲|きょく] も [作|つく]れる。 (ばかり で なく)
  "n3-degree/dake-de-naku#1w7qx27": ["だけ で なく","だけ で なくて","だけ じゃ なくて","だけ じゃ なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [彼女|かのじょ] は [歌|うた] が [上手|じょうず] な ＿＿、 [曲|きょく] も [作|つく]れます。 (ばかり で なく)
  "n3-degree/dake-de-naku#7txr5v": ["だけ で なく","だけ で なくて","だけ じゃ なくて","だけ じゃ なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [運動|うんどう] は [体|からだ] ＿＿、 [心|こころ] に も いい そう です。 (ばかり で なく)
  "n3-degree/dake-de-naku#k5y219": ["だけ で なく","だけ で なくて","だけ じゃ なくて","だけ じゃ なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [運動|うんどう] は [体|からだ] ＿＿、 [心|こころ] に も いい そう だ。 (ばかり で なく)
  "n3-degree/dake-de-naku#1g1ozxz": ["だけ で なく","だけ で なくて","だけ じゃ なくて","だけ じゃ なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [台風|たいふう] で、 [電車|でんしゃ] ＿＿ [飛行機|ひこうき] も [止|と]まった。 (ばかり で なく)
  "n3-degree/dake-de-naku#12pjom1": ["だけ で なく","だけ で なくて","だけ じゃ なくて","だけ じゃ なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // [台風|たいふう] で、 [電車|でんしゃ] ＿＿ [飛行機|ひこうき] も [止|と]まりました。 (ばかり で なく)
  "n3-degree/dake-de-naku#sditrl": ["だけ で なく","だけ で なくて","だけ じゃ なくて","だけ じゃ なく","だけ で は なく","だけ で は なくて","ばかり で は なく","ばかり で なくて"],
  // n3-degree/nanka-nante: after a noun, なんか and なんて are taught as one (など where it's neutral).
  // [私|わたし] ＿＿、 まだ まだ です。 (なんか)
  "n3-degree/nanka-nante#18p6m5o": ["なんて"],
  // [私|わたし] ＿＿、 まだ まだ だ よ。 (なんか)
  "n3-degree/nanka-nante#m0l968": ["なんて"],
  // [忙|いそが]しくて、 テレビ ＿＿ [見|み]る [時間|じかん] が ない。 (なんか)
  "n3-degree/nanka-nante#1v943gv": ["なんて","など"],
  // [忙|いそが]しくて、 テレビ ＿＿ [見|み]る [時間|じかん] が ありません。 (なんか)
  "n3-degree/nanka-nante#13h712b": ["なんて","など"],
  // n3-degree/tatoe-temo: どんなに and いくら are taught as one (no matter how).
  // ＿＿ [忙|いそが]しくて も、 [家族|かぞく] と の [時間|じかん] は [大切|たいせつ] に したい。 (どんなに)
  "n3-degree/tatoe-temo#4n93ej": ["いくら"],
  // ＿＿ [忙|いそが]しくて も、 [家族|かぞく] と の [時間|じかん] は [大切|たいせつ] に したい です。 (どんなに)
  "n3-degree/tatoe-temo#1qmcfmx": ["いくら"],
  // ＿＿ [頑張|がんば]って も、 [彼|かれ] に は [勝|か]てなかった。 (どんなに)
  "n3-degree/tatoe-temo#1bbxcyb": ["いくら"],
  // ＿＿ [頑張|がんば]って も、 [彼|かれ] に は [勝|か]てません でした。 (どんなに)
  "n3-degree/tatoe-temo#xrhya1": ["いくら"],
  // ＿＿ [高|たか]くて も、 この [絵|え] が [欲|ほ]しい。 (どんなに)
  "n3-degree/tatoe-temo#2ss0t8": ["いくら"],
  // ＿＿ [高|たか]くて も、 この [絵|え] が [欲|ほ]しい です。 (どんなに)
  "n3-degree/tatoe-temo#1942ic0": ["いくら"],
  // はい。 ＿＿ [疲|つか]れて も、 [走|はし]り[続|つづ]けます。 (どんなに)
  "n3-degree/tatoe-temo#1t4h4ny": ["いくら"],
  // ＿＿ [食|た]べて も [太|ふと]らない [人|ひと] が [羨|うらや]ましい。 (いくら)
  "n3-degree/tatoe-temo#1a08o0m": ["どんなに"],
  // ＿＿ [食|た]べて も [太|ふと]らない [人|ひと] が [羨|うらや]ましい です。 (いくら)
  "n3-degree/tatoe-temo#1nn9zrm": ["どんなに"],
  // ＿＿ [電話|でんわ] して も、 [彼女|かのじょ] は [出|で]ません でした。 (いくら)
  "n3-degree/tatoe-temo#1m403fy": ["どんなに","[何度|なんど]"],
  // ＿＿ [電話|でんわ] して も、 [彼女|かのじょ] は [出|で]なかった。 (いくら)
  "n3-degree/tatoe-temo#3v6gi6": ["どんなに","[何度|なんど]"],
  // ＿＿ [考|かんが]えて も、 [答|こた]え が [分|わ]からない。 (いくら)
  "n3-degree/tatoe-temo#1t5fgbs": ["どんなに"],
  // ＿＿ [考|かんが]えて も、 [答|こた]え が [分|わ]かりません。 (いくら)
  "n3-degree/tatoe-temo#d2hfjb": ["どんなに"],
  // ＿＿ [安|やす]くて も、 [使|つか]わない もの は [買|か]いません。 (いくら)
  "n3-degree/tatoe-temo#1soxgkj": ["どんなに"],
  // ＿＿ [安|やす]くて も、 [使|つか]わない もの は [買|か]わない。 (いくら)
  "n3-degree/tatoe-temo#16yfb8k": ["どんなに"],
  // ＿＿ [遠|とお]くて も、 [会|あ]い に [行|い]きます。 (どんなに)
  "n3-degree/tatoe-temo#12jq7zl": ["いくら"],
  // ＿＿ [遠|とお]くて も、 [会|あ]い に [行|い]く よ。 (どんなに)
  "n3-degree/tatoe-temo#igorec": ["いくら"],
  // n3-degree: a word that says the same (an everyday synonym, or a form the lesson teaches) is accepted; a different pattern that fits is excluded above.
  // [一時間|いちじかん] ＿＿ [待|ま]ちました。 (ほど)
  "n3-degree/hodo#1iun4p7": ["くらい","ぐらい"],
  // [一時間|いちじかん] ＿＿ [待|ま]った。 (ほど)
  "n3-degree/hodo#1ndwqmq": ["くらい","ぐらい"],
  // [五分|ごふん] ＿＿ [歩|ある]けば、 [駅|えき] です。 (ほど)
  "n3-degree/hodo#1j43t69": ["くらい","ぐらい"],
  // [五分|ごふん] ＿＿ [歩|ある]けば、 [駅|えき] だ。 (ほど)
  "n3-degree/hodo#w768y3": ["くらい","ぐらい"],
  // この ゲーム は ＿＿ [簡単|かんたん]すぎて、 [面白|おもしろ]くない。 (あまりに)
  "n3-degree/amari#1e0j41t": ["あまりに も"],
  // この ゲーム は ＿＿ [簡単|かんたん]すぎて、 [面白|おもしろ]くない です。 (あまりに)
  "n3-degree/amari#z9n2b3": ["あまりに も"],
  // [最近|さいきん]、 [雨|あめ] ＿＿ です ね。 (ばかり)
  "n3-degree/bakari#kd3ch5": ["ばっかり"],
  // [最近|さいきん]、 [雨|あめ] ＿＿ だ ね。 (ばかり)
  "n3-degree/bakari#14ich9": ["ばっかり"],
  // [弟|おとうと] は [毎日|まいにち] ゲーム を して ＿＿ いる。 (ばかり)
  "n3-degree/bakari#ef4j1t": ["ばっかり"],
  // [弟|おとうと] は [毎日|まいにち] ゲーム を して ＿＿ います。 (ばかり)
  "n3-degree/bakari#qdp8q1": ["ばっかり"],
  // [寝|ね]て ＿＿ いないで、 [少|すこ]し は [手伝|てつだ]って よ。 (ばかり)
  "n3-degree/bakari#myspjg": ["ばっかり"],
  // [寝|ね]て ＿＿ いないで、 [少|すこ]し は [手伝|てつだ]って ください。 (ばかり)
  "n3-degree/bakari#1n651ua": ["ばっかり"],
  // [休|やす]み の [日|ひ] は [食|た]べて ＿＿ いました。 (ばかり)
  "n3-degree/bakari#odtng4": ["ばっかり"],
  // [休|やす]み の [日|ひ] は [食|た]べて ＿＿ いた。 (ばかり)
  "n3-degree/bakari#1hmle9v": ["ばっかり"],
  // [彼女|かのじょ] は [昨日|きのう] から [泣|な]いて ＿＿ いる。 (ばかり)
  "n3-degree/bakari#yv0ciw": ["ばっかり"],
  // [彼女|かのじょ] は [昨日|きのう] から [泣|な]いて ＿＿ います。 (ばかり)
  "n3-degree/bakari#1rmtcr2": ["ばっかり"],
  // [遊|あそ]んで ＿＿ いる と、 [試験|しけん] に [落|お]ちます よ。 (ばかり)
  "n3-degree/bakari#15e5ipv": ["ばっかり"],
  // [遊|あそ]んで ＿＿ いる と、 [試験|しけん] に [落|お]ちる よ。 (ばかり)
  "n3-degree/bakari#1s35vkf": ["ばっかり"],
  // [最近|さいきん]、 [食|た]べて ＿＿ います。 (ばかり)
  "n3-degree/bakari#cwoxhp": ["ばっかり"],
  // [健太|けんた]、 また スマホ を [見|み]て ＿＿ いる ね。 (ばかり)
  "n3-degree/bakari#u4gpo4": ["ばっかり"],
  // [今度|こんど] ＿＿ [試験|しけん] に [合格|ごうかく] したい。 (こそ)
  "n3-degree/koso#bdfajd": ["こそ は"],
  // [今度|こんど] ＿＿ [試験|しけん] に [合格|ごうかく] したい です。 (こそ)
  "n3-degree/koso#4nmrs7": ["こそ は"],
  // [今年|ことし] ＿＿ たばこ を やめます。 (こそ)
  "n3-degree/koso#p0movf": ["こそ は"],
  // [今年|ことし] ＿＿ たばこ を やめる。 (こそ)
  "n3-degree/koso#1k081fr": ["こそ は"],
  // これ ＿＿ [私|わたし] が [探|さが]して いた [本|ほん] です。 (こそ)
  "n3-degree/koso#16a8qhb": ["こそ が"],
  // これ ＿＿ [私|わたし] が [探|さが]して いた [本|ほん] だ。 (こそ)
  "n3-degree/koso#159d0rd": ["こそ が"],
  // [今日|きょう] の こと は ＿＿ [忘|わす]れません。 (けっして)
  "n3-degree/negative-adverbs#25l1ad": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [今日|きょう] の こと は ＿＿ [忘|わす]れない よ。 (けっして)
  "n3-degree/negative-adverbs#y6vr0t": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [危|あぶ]ない から、 ＿＿ [一人|ひとり] で [海|うみ] に [入|はい]らないで ください。 (けっして)
  "n3-degree/negative-adverbs#cx8xim": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [危|あぶ]ない から、 ＿＿ [一人|ひとり] で [海|うみ] に [入|はい]らないで ね。 (けっして)
  "n3-degree/negative-adverbs#2pp6fd": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [母|はは] は ＿＿ うそ を つかない。 (けっして)
  "n3-degree/negative-adverbs#opn8xs": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [母|はは] は ＿＿ うそ を つきません。 (けっして)
  "n3-degree/negative-adverbs#gfrldw": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // こんな に たくさん、 [一日|いちにち] で は ＿＿ [終|お]わらない。 (とても)
  "n3-degree/negative-adverbs#2r0w6x": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // こんな に たくさん、 [一日|いちにち] で は ＿＿ [終|お]わりません。 (とても)
  "n3-degree/negative-adverbs#1hnlmk8": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // あんな [難|むずか]しい [曲|きょく]、 [私|わたし] に は ＿＿ [弾|ひ]けない よ。 (とても)
  "n3-degree/negative-adverbs#ikzrzc": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // あんな [難|むずか]しい [曲|きょく]、 [私|わたし] に は ＿＿ [弾|ひ]けません よ。 (とても)
  "n3-degree/negative-adverbs#ls4lmq": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // この [荷物|にもつ] は、 [一人|ひとり] で は ＿＿ [運|はこ]べません。 (とても)
  "n3-degree/negative-adverbs#997buh": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // この [荷物|にもつ] は、 [一人|ひとり] で は ＿＿ [運|はこ]べない。 (とても)
  "n3-degree/negative-adverbs#17dgge1": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [恥|は]ずかしくて、 ＿＿ [言|い]えない。 (とても)
  "n3-degree/negative-adverbs#xz5ut3": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [恥|は]ずかしくて、 ＿＿ [言|い]えません。 (とても)
  "n3-degree/negative-adverbs#ukvxv": ["[絶対|ぜったい] に","[絶対|ぜったい]"],
  // [父|ちち] は [忙|いそが]しくて、 [家|いえ] に ＿＿ いません。 (めったに)
  "n3-degree/negative-adverbs#1obtbcy": ["ほとんど"],
  // [父|ちち] は [忙|いそが]しくて、 [家|いえ] に ＿＿ いない。 (めったに)
  "n3-degree/negative-adverbs#9arfvc": ["ほとんど"],
  // この [辺|へん] で は、 [雪|ゆき] は ＿＿ [降|ふ]らない。 (めったに)
  "n3-degree/negative-adverbs#1d7wvzd": ["ほとんど"],
  // この [辺|へん] で は、 [雪|ゆき] は ＿＿ [降|ふ]りません。 (めったに)
  "n3-degree/negative-adverbs#yqxzxk": ["ほとんど"],
  // [兄|あに] は ＿＿ [怒|おこ]らない けど、 [怒|おこ]る と [怖|こわ]い。 (めったに)
  "n3-degree/negative-adverbs#1812wqm": ["ほとんど"],
  // [兄|あに] は ＿＿ [怒|おこ]らない けど、 [怒|おこ]る と [怖|こわ]い です。 (めったに)
  "n3-degree/negative-adverbs#4q2key": ["ほとんど"],
  // [映画|えいが] は ＿＿ [見|み]ません。 (めったに)
  "n3-degree/negative-adverbs#17gzpmn": ["ほとんど"],
  // [映画|えいが] は ＿＿ [見|み]ない。 (めったに)
  "n3-degree/negative-adverbs#1jpv6ez": ["ほとんど"],
  // ううん。 [仕事|しごと] が [忙|いそが]しい みたい で、 ＿＿ [会|あ]わない ん だ。 (めったに)
  "n3-degree/negative-adverbs#1e0pbl6": ["ほとんど"],
  // もう [電車|でんしゃ] が ない から、 タクシー で [帰|かえ]る ＿＿。 (しか ありません)
  "n3-degree/shika-nai#50mswj": ["しか ない です"],
  // [誰|だれ] も [手伝|てつだ]って くれない なら、 [一人|ひとり] で やる ＿＿。 (しか ありません)
  "n3-degree/shika-nai#1awu9wz": ["しか ない です"],
  // [壊|こわ]れて しまった から、 [新|あたら]しい の を [買|か]う ＿＿。 (しか ありません)
  "n3-degree/shika-nai#1uwetbm": ["しか ない です"],
  // もう [決|き]まった こと です から、 やる ＿＿ よ。 (しか ありません)
  "n3-degree/shika-nai#ok1tjv": ["しか ない です"],
  // [道|みち] が [分|わ]からない ので、 [誰|だれ]か に [聞|き]く ＿＿ ね。 (しか ありません)
  "n3-degree/shika-nai#1d1dovy": ["しか ない です"],
  // [田中|たなか]-さん が [会社|かいしゃ] を [辞|や]める ＿＿、 [信|しん]じられない。 (なんて)
  "n3-degree/nanka-nante#y87u5a": ["と は"],
  // [田中|たなか]-さん が [会社|かいしゃ] を [辞|や]める ＿＿、 [信|しん]じられません。 (なんて)
  "n3-degree/nanka-nante#s57cn0": ["と は"],
  // [一人|ひとり] で [山|やま] に [登|のぼ]った ＿＿、 すごい ね。 (なんて)
  "n3-degree/nanka-nante#1h8kcyv": ["と は"],
  // [一人|ひとり] で [山|やま] に [登|のぼ]った ＿＿、 すごい です ね。 (なんて)
  "n3-degree/nanka-nante#teajqj": ["と は"],
  // え、 [佐藤|さとう]-さん が [結婚|けっこん] する ＿＿！ [全然|ぜんぜん] [知|し]らなかった。 (なんて)
  "n3-degree/nanka-nante#1e7r6i4": ["と は"],
  // [昨日|きのう] の [試験|しけん] は ＿＿ [分|わ]からなかった。 (まったく)
  "n3-degree/negative-adverbs#fcrqvr": ["[全然|ぜんぜん]"],
  // [昨日|きのう] の [試験|しけん] は ＿＿ [分|わ]かりません でした。 (まったく)
  "n3-degree/negative-adverbs#1w1xt3w": ["[全然|ぜんぜん]"],
  // この [町|まち] は [昔|むかし] と ＿＿ [変|か]わって いません。 (まったく)
  "n3-degree/negative-adverbs#1tulsmn": ["[全然|ぜんぜん]"],
  // この [町|まち] は [昔|むかし] と ＿＿ [変|か]わって いない。 (まったく)
  "n3-degree/negative-adverbs#3i1eaz": ["[全然|ぜんぜん]"],
  // [私|わたし] は [料理|りょうり] が ＿＿ できません。 (まったく)
  "n3-degree/negative-adverbs#y096xr": ["[全然|ぜんぜん]"],
  // [私|わたし] は [料理|りょうり] が ＿＿ できない。 (まったく)
  "n3-degree/negative-adverbs#izeo63": ["[全然|ぜんぜん]"],
  // [彼|かれ] の [言|い]う こと は ＿＿ [信|しん]じられない。 (まったく)
  "n3-degree/negative-adverbs#14wh3c7": ["[全然|ぜんぜん]"],
  // [彼|かれ] の [言|い]う こと は ＿＿ [信|しん]じられません。 (まったく)
  "n3-degree/negative-adverbs#l63r37": ["[全然|ぜんぜん]"],
  // [学生|がくせい] が [三十人|さんじゅうにん] ＿＿ [来|き]た。 (ほど)
  "n3-degree/hodo#t3n818": ["くらい","ぐらい"],
  // [学生|がくせい] が [三十人|さんじゅうにん] ＿＿ [来|き]ました。 (ほど)
  "n3-degree/hodo#19ws3p3": ["くらい","ぐらい"],
  // [来月|らいげつ]、 [一週間|いっしゅうかん] ＿＿ [休|やす]みます。 (ほど)
  "n3-degree/hodo#tt2yhj": ["くらい","ぐらい"],
  // [来月|らいげつ]、 [一週間|いっしゅうかん] ＿＿ [休|やす]む。 (ほど)
  "n3-degree/hodo#1hity4j": ["くらい","ぐらい"],
  // [昨日|きのう] は [電気|でんき] を つけた ＿＿ [寝|ね]て しまいました。 (まま)
  "n3-states/mama#x44w9u": ["まま で"],
  // [昨日|きのう] は [電気|でんき] を つけた ＿＿ [寝|ね]て しまった。 (まま)
  "n3-states/mama#1mfgiv4": ["まま で"],
  // [時間|じかん] が なくて、 [立|た]った ＿＿ [昼|ひる]ご[飯|はん] を [食|た]べた。 (まま)
  "n3-states/mama#158a09q": ["まま で"],
  // [時間|じかん] が なくて、 [立|た]った ＿＿ [昼|ひる]ご[飯|はん] を [食|た]べました。 (まま)
  "n3-states/mama#8vf0d5": ["まま で"],
  // [祖母|そぼ] は テレビ の [前|まえ] で、 [座|すわ]った ＿＿ [眠|ねむ]って います。 (まま)
  "n3-states/mama#4bvvcu": ["まま で"],
  // [祖母|そぼ] は テレビ の [前|まえ] で、 [座|すわ]った ＿＿ [眠|ねむ]って いる。 (まま)
  "n3-states/mama#1f24uk8": ["まま で"],
  // この [魚|さかな] は [生|なま] の ＿＿ [食|た]べられます。 (まま)
  "n3-states/mama#1dkfrmv": ["まま で"],
  // この [魚|さかな] は [生|なま] の ＿＿ [食|た]べられる よ。 (まま)
  "n3-states/mama#76l2pv": ["まま で"],
  // あ、 [窓|まど] を [開|あ]けた ＿＿ [出|で]て きちゃった！ (まま)
  "n3-states/mama#1o2vpjo": ["まま で"],
  // [片付|かたづ]けなくて いい です よ。 ＿＿ で [大丈夫|だいじょうぶ] です。 (その まま)
  "n3-states/mama#urp2v2": ["この まま"],
  // [片付|かたづ]けなくて いい よ。 ＿＿ で [大丈夫|だいじょうぶ]。 (その まま)
  "n3-states/mama#qw372s": ["この まま"],
  // うん。 ＿＿ だ と、 [部屋|へや] が ぬれちゃう よ。 (その まま)
  "n3-states/mama#1piihvd": ["この まま"],
  // よく [分|わ]からなかった ので、 [説明|せつめい] を [読|よ]み＿＿。 ([直|なお]しました)
  "n3-states/stem-naosu#j7gt": ["[返|かえ]しました"],
  // よく [分|わ]からなかった から、 [説明|せつめい] を [読|よ]み＿＿。 ([直|なお]した)
  "n3-states/stem-naosu#1y3mc6h": ["[返|かえ]した"],
  // [電話|でんわ] に [出|で]られなかった ので、 すぐ かけ＿＿。 ([直|なお]した)
  "n3-states/stem-naosu#qhxz1": ["[返|かえ]した"],
  // [電話|でんわ] に [出|で]られなかった ので、 すぐ かけ＿＿。 ([直|なお]しました)
  "n3-states/stem-naosu#h38dww": ["[返|かえ]しました"],
  // [引|ひ]っ[越|こ]し の [後|あと]、 みんな [疲|つか]れ＿＿ いました。 ([切|き]って)
  "n3-states/stem-kiru#psdg9a": ["[果|は]てて"],
  // [引|ひ]っ[越|こ]し の [後|あと]、 みんな [疲|つか]れ＿＿ いた。 ([切|き]って)
  "n3-states/stem-kiru#najrx9": ["[果|は]てて"],
  // [二人|ふたり] は [手紙|てがみ] を ＿＿。 ([送|おく]りました)
  "n3-states/stem-au#8bkewl": ["[出|だ]しました"],
  // [妹|いもうと] は [一人|ひとり] で [着物|きもの] を [着|き]＿＿。 (よう と してる)
  "n3-attitude/you-to-suru#1wurwen": ["よう と して いる"],
  // [息子|むすこ] は [野菜|やさい] を [食|た]べ＿＿。 (よう と しません)
  "n3-attitude/you-to-suru#naj120": ["よう と しない です", "よう と も しません", "よう と も しない です"],
  // うち の [犬|いぬ] は、 [雨|あめ] の [日|ひ] は [外|そと] に [出|で]＿＿。 (よう と しません)
  "n3-attitude/you-to-suru#4tl1xf": ["よう と しない です", "よう と も しません", "よう と も しない です"],
  // [試験|しけん] の [前|まえ] な のに、 [娘|むすめ] は [勉強|べんきょう] し＿＿。 (よう と しません)
  "n3-attitude/you-to-suru#gb1rgj": ["よう と しない です", "よう と も しません", "よう と も しない です"],
  // さっき から [開|あ]け＿＿ ん だ けど、 だめ なん だ。 (よう と してる)
  "n3-attitude/you-to-suru#18811s6": ["よう と して いる"],
  // [母|はは] が [部屋|へや] に [入|はい]って きた ので、 [寝|ね]て いる ＿＿。 (ふり を した)
  "n3-attitude/furi-wo-suru#810em9": ["ふり した", "ふり を して いた", "ふり して いた"],
  // [母|はは] が [部屋|へや] に [入|はい]って きた ので、 [寝|ね]て いる ＿＿。 (ふり を しました)
  "n3-attitude/furi-wo-suru#1jzr7bo": ["ふり しました", "ふり を して いました", "ふり して いました"],
  // [彼|かれ] は [私|わたし] を [見|み]て、 [気|き]づかない ＿＿。 (ふり を しました)
  "n3-attitude/furi-wo-suru#1eybwss": ["ふり しました"],
  // [彼|かれ] は [私|わたし] を [見|み]て、 [気|き]づかない ＿＿。 (ふり を した)
  "n3-attitude/furi-wo-suru#e3zvs9": ["ふり した"],
  // [意味|いみ] が [分|わ]からない のに、 [分|わ]かった ＿＿ しまった。 (ふり を して)
  "n3-attitude/furi-wo-suru#13073xs": ["ふり して"],
  // [意味|いみ] が [分|わ]からない のに、 [分|わ]かった ＿＿ しまいました。 (ふり を して)
  "n3-attitude/furi-wo-suru#179lij6": ["ふり して"],
  // [聞|き]こえなかった ＿＿ ください。 (ふり を しないで)
  "n3-attitude/furi-wo-suru#1cgbsgn": ["ふり しないで", "ふり は しないで"],
  // [聞|き]こえなかった ＿＿。 (ふり を しないで)
  "n3-attitude/furi-wo-suru#zcaqzf": ["ふり しないで", "ふり は しないで"],
  // [弟|おとうと] は [学校|がっこう] を [休|やす]みたくて、 [病気|びょうき] の ＿＿。 (ふり を した)
  "n3-attitude/furi-wo-suru#jpsfxi": ["ふり した", "ふり を して いた", "ふり して いた"],
  // [弟|おとうと] は [学校|がっこう] を [休|やす]みたくて、 [病気|びょうき] の ＿＿。 (ふり を しました)
  "n3-attitude/furi-wo-suru#1idpvp3": ["ふり しました", "ふり を して いました", "ふり して いました"],
  // [大丈夫|だいじょうぶ] な ＿＿ が、 [本当|ほんとう] は とても [寂|さび]しかった です。 (ふり を して いました)
  "n3-attitude/furi-wo-suru#b7uus1": ["ふり して いました"],
  // [大丈夫|だいじょうぶ] な ＿＿ けど、 [本当|ほんとう] は とても [寂|さび]しかった。 (ふり を して いた)
  "n3-attitude/furi-wo-suru#1g848i2": ["ふり して いた"],
  // [忙|いそが]しい ＿＿ の は やめて ください。 (ふり を する)
  "n3-attitude/furi-wo-suru#125583n": ["ふり する"],
  // [忙|いそが]しい ＿＿ の は やめて。 (ふり を する)
  "n3-attitude/furi-wo-suru#1c4aw6f": ["ふり する"],
  // [電話|でんわ] で、 [彼女|かのじょ] は [母|はは] の ＿＿。 (ふり を した)
  "n3-attitude/furi-wo-suru#1ny1f2a": ["ふり した", "ふり を して いた", "ふり して いた"],
  // [電話|でんわ] で、 [彼女|かのじょ] は [母|はは] の ＿＿。 (ふり を しました)
  "n3-attitude/furi-wo-suru#dnby7n": ["ふり しました", "ふり を して いました", "ふり して いました"],
  // ほんと？ [聞|き]こえない ＿＿ でしょ？ (ふり を して いた)
  "n3-attitude/furi-wo-suru#ipow19": ["ふり して いた", "ふり を した", "ふり した"],
  // [部屋|へや] から [声|こえ] が [聞|き]こえる。 [誰|だれ]か いる に ＿＿。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#1a8d451": ["[決|き]まって いる"],
  // [部屋|へや] から [声|こえ] が [聞|き]こえます。 [誰|だれ]か いる に ＿＿。 ([違|ちが]い ありません)
  "n3-attitude/ni-chigainai#mpnar5": ["[違|ちが]い ない です", "[決|き]まって います"],
  // [彼女|かのじょ] が [電話|でんわ] に [出|で]ません。 [何|なに]か あった に ＿＿。 ([違|ちが]い ありません)
  "n3-attitude/ni-chigainai#1vty6sh": ["[違|ちが]い ない です", "[決|き]まって います"],
  // [彼女|かのじょ] が [電話|でんわ] に [出|で]ない。 [何|なに]か あった に ＿＿。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#1wrb2k3": ["[決|き]まって いる"],
  // [駅|えき] の すぐ [前|まえ] だ から、 [家賃|やちん] は [高|たか]い に ＿＿。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#urqnw7": ["[決|き]まって いる"],
  // [駅|えき] の すぐ [前|まえ] です から、 [家賃|やちん] は [高|たか]い に ＿＿。 ([違|ちが]い ありません)
  "n3-attitude/ni-chigainai#1nt4kgb": ["[違|ちが]い ない です", "[決|き]まって います"],
  // みんな に [褒|ほ]められて、 [息子|むすこ] は うれしかった に ＿＿。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#14d4i63": ["[決|き]まって いる"],
  // みんな に [褒|ほ]められて、 [息子|むすこ] は うれしかった に ＿＿。 ([違|ちが]い ありません)
  "n3-attitude/ni-chigainai#2996d5": ["[違|ちが]い ない です", "[決|き]まって います"],
  // [毎朝|まいあさ] [四時|よじ] に [起|お]きる [仕事|しごと] は、 [大変|たいへん] に ＿＿。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#3foxp0": ["[決|き]まって いる"],
  // [毎朝|まいあさ] [四時|よじ] に [起|お]きる [仕事|しごと] は、 [大変|たいへん] に ＿＿。 ([違|ちが]い ありません)
  "n3-attitude/ni-chigainai#j8qe1k": ["[違|ちが]い ない です", "[決|き]まって います"],
  // [顔|かお] が [同|おな]じ だ から、 あの [人|ひと] は [田中|たなか]-さん の お[兄|にい]さん に ＿＿。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#1xaofdy": ["[決|き]まって いる"],
  // [顔|かお] が [同|おな]じ です から、 あの [人|ひと] は [田中|たなか]-さん の お[兄|にい]さん に ＿＿。 ([違|ちが]い ありません)
  "n3-attitude/ni-chigainai#yqeiwy": ["[違|ちが]い ない です", "[決|き]まって います"],
  // こんな [絵|え] が [描|か]ける [人|ひと] は、 プロ に ＿＿。 ([違|ちが]い ありません)
  "n3-attitude/ni-chigainai#1pluihh": ["[違|ちが]い ない です", "[決|き]まって います"],
  // こんな [絵|え] が [描|か]ける [人|ひと] は、 プロ に ＿＿。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#j77zgv": ["[決|き]まって いる"],
  // うん。 おいしい に ＿＿ よ。 ([違|ちが]い ない)
  "n3-attitude/ni-chigainai#12z5rtg": ["[決|き]まって いる"],
  // [彼|かれ] に お[金|かね] を [貸|か]す ＿＿ と [思|おも]う。 (べき じゃ ない)
  "n3-attitude/beki#sxht5i": ["べき で は ない"],
  // [彼|かれ] に お[金|かね] を [貸|か]す ＿＿ と [思|おも]います。 (べき で は ない)
  "n3-attitude/beki#laqoby": ["べき じゃ ない"],
  // [人|ひと] の [心|こころ] は [変|か]わる ＿＿。 (もの です)
  "n3-attitude/mono-da#1088cfe": ["もん です"],
  // [人|ひと] の [心|こころ] は [変|か]わる ＿＿。 (もの だ)
  "n3-attitude/mono-da#1rcngfk": ["もん だ"],
  // [子供|こども] は すぐ [大|おお]きく なる ＿＿ ね。 (もの だ)
  "n3-attitude/mono-da#1odxzvt": ["もん だ"],
  // [子供|こども] は すぐ [大|おお]きく なる ＿＿ ね。 (もの です)
  "n3-attitude/mono-da#uj2aij": ["もん です"],
  // [新|あたら]しい [言葉|ことば] は、 すぐ に は [覚|おぼ]えられない ＿＿。 (もの です)
  "n3-attitude/mono-da#1f4z9v8": ["もん です"],
  // [新|あたら]しい [言葉|ことば] は、 すぐ に は [覚|おぼ]えられない ＿＿。 (もの だ)
  "n3-attitude/mono-da#orko3m": ["もん だ"],
  // [初|はじ]めて の [仕事|しごと] は [大変|たいへん] な ＿＿ よ。 (もの だ)
  "n3-attitude/mono-da#1gqtwh4": ["もん だ"],
  // [初|はじ]めて の [仕事|しごと] は [大変|たいへん] な ＿＿ よ。 (もの です)
  "n3-attitude/mono-da#b3ccpe": ["もん です"],
  // [子供|こども] の とき は、 よく この [川|かわ] で [泳|およ]いだ ＿＿。 (もの です)
  "n3-attitude/mono-da#ghcl3y": ["もん です"],
  // [子供|こども] の とき は、 よく この [川|かわ] で [泳|およ]いだ ＿＿。 (もの だ)
  "n3-attitude/mono-da#40tzo": ["もん だ"],
  // [昔|むかし] は、 [父|ちち] と よく [山|やま] に [登|のぼ]った ＿＿。 (もの だ)
  "n3-attitude/mono-da#3hn6uz": ["もん だ"],
  // [昔|むかし] は、 [父|ちち] と よく [山|やま] に [登|のぼ]った ＿＿。 (もの です)
  "n3-attitude/mono-da#w54q5j": ["もん です"],
  // [大学|だいがく] の とき は、 [友達|ともだち] と [朝|あさ] まで [話|はな]した ＿＿ よ。 (もの だ)
  "n3-attitude/mono-da#6x54mr": ["もん だ"],
  // [大学|だいがく] の とき は、 [友達|ともだち] と [朝|あさ] まで [話|はな]した ＿＿ よ。 (もの です)
  "n3-attitude/mono-da#19su4dr": ["もん です"],
  // [冬|ふゆ] に なる と、 [祖母|そぼ] が [手袋|てぶくろ] を [編|あ]んで くれた ＿＿。 (もの です)
  "n3-attitude/mono-da#1g9qrzl": ["もん です"],
  // [冬|ふゆ] に なる と、 [祖母|そぼ] が [手袋|てぶくろ] を [編|あ]んで くれた ＿＿。 (もの だ)
  "n3-attitude/mono-da#d8q2fx": ["もん だ"],
  // ええ。 [昔|むかし] は ここ で よく [友達|ともだち] と [遊|あそ]んだ ＿＿。 (もの です)
  "n3-attitude/mono-da#1qro7c4": ["もん です"],
  // [町|まち] は [変|か]わる ＿＿ から。 (もの です)
  "n3-attitude/mono-da#ux4xmf": ["もん です"],
  // [心配|しんぱい] する ＿＿ よ。 みんな [初|はじ]めて なん だ から。 (こと は ない)
  "n3-attitude/koto-da#ia657a": ["こと ない", "[必要|ひつよう] は ない", "[必要|ひつよう] ない"],
  // [心配|しんぱい] する ＿＿ よ。 みんな [初|はじ]めて なん です から。 (こと は ありません)
  "n3-attitude/koto-da#1gimdee": ["こと は ない です", "こと ありません", "こと ない です", "[必要|ひつよう] は ありません", "[必要|ひつよう] は ない です", "[必要|ひつよう] ありません", "[必要|ひつよう] ない です"],
  // [時間|じかん] は まだ あります から、 [急|いそ]ぐ ＿＿。 (こと は ありません)
  "n3-attitude/koto-da#lldfyl": ["こと は ない です", "こと ありません", "こと ない です", "[必要|ひつよう] は ありません", "[必要|ひつよう] は ない です", "[必要|ひつよう] ありません", "[必要|ひつよう] ない です"],
  // [時間|じかん] は まだ ある から、 [急|いそ]ぐ ＿＿。 (こと は ない)
  "n3-attitude/koto-da#1pzaopt": ["こと ない", "[必要|ひつよう] は ない", "[必要|ひつよう] ない"],
  // [一度|いちど] [失敗|しっぱい] した だけ で、 [諦|あきら]める ＿＿ よ。 (こと は ない)
  "n3-attitude/koto-da#6l9e7v": ["こと ない", "[必要|ひつよう] は ない", "[必要|ひつよう] ない"],
  // [一度|いちど] [失敗|しっぱい] した だけ で、 [諦|あきら]める ＿＿ よ。 (こと は ありません)
  "n3-attitude/koto-da#1yfqgeh": ["こと は ない です", "こと ありません", "こと ない です", "[必要|ひつよう] は ありません", "[必要|ひつよう] は ない です", "[必要|ひつよう] ありません", "[必要|ひつよう] ない です"],
  // わざわざ [会社|かいしゃ] まで [行|い]く ＿＿。 [電話|でんわ] で [大丈夫|だいじょうぶ] です。 (こと は ありません)
  "n3-attitude/koto-da#1l7shzz": ["こと は ない です", "こと ありません", "こと ない です", "[必要|ひつよう] は ありません", "[必要|ひつよう] は ない です", "[必要|ひつよう] ありません", "[必要|ひつよう] ない です"],
  // わざわざ [会社|かいしゃ] まで [行|い]く ＿＿。 [電話|でんわ] で [大丈夫|だいじょうぶ] だ よ。 (こと は ない)
  "n3-attitude/koto-da#1bj2cr5": ["こと ない", "[必要|ひつよう] は ない", "[必要|ひつよう] ない"],
  // そんな に [怒|おこ]る ＿＿ でしょう？ (こと は ない)
  "n3-attitude/koto-da#47zpai": ["こと ない", "[必要|ひつよう] は ない", "[必要|ひつよう] ない"],
  // そんな に [怒|おこ]る ＿＿ でしょ？ (こと ない)
  "n3-attitude/koto-da#11zj8gp": ["こと は ない", "[必要|ひつよう] は ない", "[必要|ひつよう] ない"],
  // そんな に [緊張|きんちょう] する ＿＿ よ。 たくさん [練習|れんしゅう] した でしょ？ (こと は ない)
  "n3-attitude/koto-da#1ehg0io": ["こと ない", "[必要|ひつよう] は ない", "[必要|ひつよう] ない"],
  // [疲|つか]れて いた ので、 [何|なに] も [食|た]べ＿＿ [寝|ね]ました。 (ずに)
  "n3-attitude/zuni#147vai9": ["ないで"],
  // [疲|つか]れて いた から、 [何|なに] も [食|た]べ＿＿ [寝|ね]た。 (ずに)
  "n3-attitude/zuni#1oduevv": ["ないで"],
  // [彼|かれ] は [何|なに] も [言|い]わ＿＿ [帰|かえ]った。 (ずに)
  "n3-attitude/zuni#1pur6z4": ["ないで"],
  // [彼|かれ] は [何|なに] も [言|い]わ＿＿ [帰|かえ]りました。 (ずに)
  "n3-attitude/zuni#z27ic4": ["ないで"],
  // [値段|ねだん] を [見|み]＿＿ [買|か]って しまった。 (ずに)
  "n3-attitude/zuni#kakqcj": ["ないで"],
  // [値段|ねだん] を [見|み]＿＿ [買|か]って しまいました。 (ずに)
  "n3-attitude/zuni#14nd9wp": ["ないで"],
  // ノック も ＿＿ [部屋|へや] に [入|はい]らないで ください。 (せずに)
  "n3-attitude/zuni#djx5kl": ["しないで"],
  // ノック も ＿＿ [部屋|へや] に [入|はい]らないで。 (せずに)
  "n3-attitude/zuni#1pkvk3l": ["しないで"],
  // [今日|きょう] は [車|くるま] を [使|つか]わ＿＿、 [歩|ある]いて [行|い]きました。 (ずに)
  "n3-attitude/zuni#15pskmv": ["ないで"],
  // [今日|きょう] は [車|くるま] を [使|つか]わ＿＿、 [歩|ある]いて [行|い]った。 (ずに)
  "n3-attitude/zuni#ae5e9e": ["ないで"],
  // [彼|かれ] の [顔|かお] を [見|み]て、 [笑|わら]わ＿＿。 (ずに は いられなかった)
  "n3-attitude/zuni#1tufz34": ["ないで は いられなかった", "ずに いられなかった", "ないで いられなかった"],
  // [彼|かれ] の [顔|かお] を [見|み]て、 [笑|わら]わ＿＿。 (ずに は いられません でした)
  "n3-attitude/zuni#1ajktlm": ["ないで は いられません でした", "ずに いられません でした", "ないで いられません でした", "ずに は いられなかった です", "ないで は いられなかった です", "ずに いられなかった です", "ないで いられなかった です"],
  // [悲|かな]しい [映画|えいが] を [見|み]る と、 [泣|な]か＿＿。 (ずに は いられません)
  "n3-attitude/zuni#g08jbf": ["ないで は いられません", "ずに いられません", "ないで いられません", "ずに は いられない です", "ないで は いられない です", "ずに いられない です", "ないで いられない です"],
  // [悲|かな]しい [映画|えいが] を [見|み]る と、 [泣|な]か＿＿。 (ずに は いられない)
  "n3-attitude/zuni#1jaa3w5": ["ないで は いられない", "ずに いられない", "ないで いられない"],
  // おいしすぎて、 もう [一|ひと]つ [食|た]べ＿＿。 (ずに は いられなかった)
  "n3-attitude/zuni#19a18hz": ["ないで は いられなかった", "ずに いられなかった", "ないで いられなかった"],
  // おいしすぎて、 もう [一|ひと]つ [食|た]べ＿＿。 (ずに は いられません でした)
  "n3-attitude/zuni#7nqm1z": ["ないで は いられません でした", "ずに いられません でした", "ないで いられません でした", "ずに は いられなかった です", "ないで は いられなかった です", "ずに いられなかった です", "ないで いられなかった です"],
  // [娘|むすめ] の [帰|かえ]り が [遅|おそ]い と、 [心配|しんぱい] ＿＿。 (せずに は いられない)
  "n3-attitude/zuni#1mnxwk": ["しないで は いられない", "せずに いられない", "しないで いられない"],
  // [娘|むすめ] の [帰|かえ]り が [遅|おそ]い と、 [心配|しんぱい] ＿＿。 (せずに は いられません)
  "n3-attitude/zuni#oi9mts": ["しないで は いられません", "せずに いられません", "しないで いられません", "せずに は いられない です", "しないで は いられない です", "せずに いられない です", "しないで いられない です"],
  // [母|はは] は、 [困|こま]って いる [人|ひと] を [見|み]る と、 [助|たす]け＿＿ [人|ひと] です。 (ずに は いられない)
  "n3-attitude/zuni#1f1pt0e": ["ないで は いられない", "ずに いられない", "ないで いられない"],
  // [母|はは] は、 [困|こま]って いる [人|ひと] を [見|み]る と、 [助|たす]け＿＿ [人|ひと] だ。 (ずに は いられない)
  "n3-attitude/zuni#ropxz6": ["ないで は いられない", "ずに いられない", "ないで いられない"],
  // ごめん。 [少|すこ]し [食|た]べたら、 [全部|ぜんぶ] [食|た]べ＿＿。 (ずに は いられなかった)
  "n3-attitude/zuni#17qqjy5": ["ないで は いられなかった", "ずに いられなかった", "ないで いられなかった"],
  // [私|わたし] に [聞|き]か＿＿？ ひどい！ (ずに)
  "n3-attitude/zuni#sxfm1a": ["ないで"],
  // [頭|あたま] が [痛|いた]かった ので、 [部長|ぶちょう] に [会議|かいぎ] を [休|やす]ま＿＿。 (せて もらいました)
  "n3-attitude/sasete-morau#1bbdqrb": ["せて もらえました", "せて いただきました"],
  // [頭|あたま] が [痛|いた]かった ので、 [部長|ぶちょう] に [会議|かいぎ] を [休|やす]ま＿＿。 (せて もらった)
  "n3-attitude/sasete-morau#1kd7ych": ["せて もらえた", "せて いただいた"],
  // [友達|ともだち] に ピアノ を [弾|ひ]か＿＿。 (せて もらった)
  "n3-attitude/sasete-morau#suhuh9": ["せて もらえた"],
  // [友達|ともだち] に ピアノ を [弾|ひ]か＿＿。 (せて もらいました)
  "n3-attitude/sasete-morau#aqlvuj": ["せて もらえました"],
  // [店|みせ] の [人|ひと] に [頼|たの]んで、 トイレ を [使|つか]わ＿＿。 (せて もらいました)
  "n3-attitude/sasete-morau#nu3gai": ["せて もらえました", "せて いただきました"],
  // [店|みせ] の [人|ひと] に [頼|たの]んで、 トイレ を [使|つか]わ＿＿。 (せて もらった)
  "n3-attitude/sasete-morau#1iqf0og": ["せて もらえた", "せて いただいた"],
  // [先生|せんせい] に、 [授業|じゅぎょう] で [発表|はっぴょう] ＿＿。 (させて もらった)
  "n3-attitude/sasete-morau#wkgsa3": ["させて もらえた", "させて いただいた"],
  // [先生|せんせい] に、 [授業|じゅぎょう] で [発表|はっぴょう] ＿＿。 (させて もらいました)
  "n3-attitude/sasete-morau#5mh30t": ["させて もらえました", "させて いただきました"],
  // [先生|せんせい] の [本|ほん] を [読|よ]ま＿＿。 (せて いただきました)
  "n3-attitude/sasete-morau#tw7rj": ["せて もらいました"],
  // お[寺|てら] の [中|なか]。 [特別|とくべつ] に [撮|と]ら＿＿ ん だ。 (せて もらった)
  "n3-attitude/sasete-morau#lww6xp": ["せて もらえた", "せて いただいた"],
  // [辛|から]い もの は [食|た]べられない ＿＿ けど、 あまり [好|す]き じゃ ない。 (こと は ない)
  "n3-attitude/nai-koto-wa-nai#j5rmz6": ["こと も ない", "こと ない", "わけ で は ない", "わけ じゃ ない"],
  // [辛|から]い もの は [食|た]べられない ＿＿ けど、 あまり [好|す]き じゃ ありません。 (こと は ありません)
  "n3-attitude/nai-koto-wa-nai#i5ol82": ["こと は ない です", "こと も ありません", "こと も ない です", "こと ありません", "こと ない です", "わけ で は ありません", "わけ で は ない です", "わけ じゃ ありません", "わけ じゃ ない です"],
  // [今|いま] から [急|いそ]げば、 [間|ま]に[合|あ]わない ＿＿。 (こと は ありません)
  "n3-attitude/nai-koto-wa-nai#1ft0fxn": ["こと は ない です", "こと も ありません", "こと も ない です", "こと ありません", "こと ない です"],
  // [今|いま] から [急|いそ]げば、 [間|ま]に[合|あ]わない ＿＿。 (こと は ない)
  "n3-attitude/nai-koto-wa-nai#11b11m9": ["こと も ない", "こと ない"],
  // この [漢字|かんじ] は、 [読|よ]めない ＿＿ けど、 [書|か]けない。 (こと は ない)
  "n3-attitude/nai-koto-wa-nai#1pu457k": ["こと も ない", "こと ない", "わけ で は ない", "わけ じゃ ない"],
  // この [漢字|かんじ] は、 [読|よ]めない ＿＿ けど、 [書|か]けません。 (こと は ありません)
  "n3-attitude/nai-koto-wa-nai#xt9smg": ["こと は ない です", "こと も ありません", "こと も ない です", "こと ありません", "こと ない です", "わけ で は ありません", "わけ で は ない です", "わけ じゃ ありません", "わけ じゃ ない です"],
  // [痛|いた]くない ＿＿ けど、 [心配|しんぱい] しないで。 (こと は ない)
  "n3-attitude/nai-koto-wa-nai#1jfehfo": ["こと も ない", "こと ない", "わけ で は ない", "わけ じゃ ない"],
  // [痛|いた]くない ＿＿ です けど、 [心配|しんぱい] しないで ください。 (こと は ない)
  "n3-attitude/nai-koto-wa-nai#4gdxra": ["こと も ない", "こと ない", "わけ で は ない", "わけ じゃ ない"],
  // この [色|いろ] は [好|す]き じゃ ない ＿＿ けど、 さっき の ほう が いい な。 (こと は ない)
  "n3-attitude/nai-koto-wa-nai#1v9rikh": ["こと も ない", "こと ない", "わけ で は ない", "わけ じゃ ない"],
  // [有名|ゆうめい] な [店|みせ] が おいしい と は ＿＿。 ([限|かぎ]らない)
  "n3-attitude/nai-koto-wa-nai#1986hyl": ["[言|い]えない"],
  // [有名|ゆうめい] な [店|みせ] が おいしい と は ＿＿。 ([限|かぎ]りません)
  "n3-attitude/nai-koto-wa-nai#h4at90": ["[言|い]えません", "[言|い]えない です"],
  // [強|つよ]い チーム が いつも [勝|か]つ と は ＿＿。 ([限|かぎ]りません)
  "n3-attitude/nai-koto-wa-nai#tcd3nd": ["[言|い]えません", "[言|い]えない です"],
  // [強|つよ]い チーム が いつも [勝|か]つ と は ＿＿。 ([限|かぎ]らない)
  "n3-attitude/nai-koto-wa-nai#pai0da": ["[言|い]えない"],
  // ネット の [話|はなし] が [全部|ぜんぶ] [本当|ほんとう] だ と は ＿＿ よ。 ([限|かぎ]らない)
  "n3-attitude/nai-koto-wa-nai#jlfmqn": ["[言|い]えない"],
  // ネット の [話|はなし] が [全部|ぜんぶ] [本当|ほんとう] だ と は ＿＿ よ。 ([限|かぎ]りません)
  "n3-attitude/nai-koto-wa-nai#1lr0nme": ["[言|い]えません", "[言|い]えない です"],
  // [給料|きゅうりょう] が いい [仕事|しごと] が、 [大変|たいへん] だ と は ＿＿。 ([限|かぎ]らない)
  "n3-attitude/nai-koto-wa-nai#1p7bp9g": ["[言|い]えない"],
  // [給料|きゅうりょう] が いい [仕事|しごと] が、 [大変|たいへん] だ と は ＿＿。 ([限|かぎ]りません)
  "n3-attitude/nai-koto-wa-nai#111a3zj": ["[言|い]えません", "[言|い]えない です"],
  // [失敗|しっぱい] しない と は ＿＿ から、 よく [準備|じゅんび] しよう。 ([限|かぎ]らない)
  "n3-attitude/nai-koto-wa-nai#1e51ocz": ["[言|い]えない"],
  // [失敗|しっぱい] しない と は ＿＿ から、 よく [準備|じゅんび] しましょう。 ([限|かぎ]らない)
  "n3-attitude/nai-koto-wa-nai#1sy269n": ["[言|い]えない"],
  // [大|おお]きい [会社|かいしゃ] が ＿＿ いい [会社|かいしゃ] だ と は [限|かぎ]らない。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#1ou9h20": ["[必|かなら]ず"],
  // [大|おお]きい [会社|かいしゃ] が ＿＿ いい [会社|かいしゃ] だ と は [限|かぎ]りません。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#ervnx3": ["[必|かなら]ず"],
  // お[金|かね] が ある [人|ひと] が ＿＿ [幸|しあわ]せ な わけ で は ありません。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#qolwmw": ["[必|かなら]ず"],
  // お[金|かね] が ある [人|ひと] が ＿＿ [幸|しあわ]せ な わけ じゃ ない。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#ev7r13": ["[必|かなら]ず"],
  // [親|おや] の [意見|いけん] が ＿＿ [正|ただ]しい と は [限|かぎ]りません。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#1amdac2": ["[必|かなら]ず"],
  // [親|おや] の [意見|いけん] が ＿＿ [正|ただ]しい と は [限|かぎ]らない。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#1ya2cdf": ["[必|かなら]ず"],
  // [英語|えいご] の [先生|せんせい] が ＿＿ アメリカ[人|じん] と は [限|かぎ]らない。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#1mxhcmo": ["[必|かなら]ず"],
  // [英語|えいご] の [先生|せんせい] が ＿＿ アメリカ[人|じん] と は [限|かぎ]りません。 ([必|かなら]ずしも)
  "n3-attitude/nai-koto-wa-nai#jhiuq7": ["[必|かなら]ず"],
  // できない ＿＿ けど、 [子供|こども] の とき に [一度|いちど] やった だけ。 (こと は ない)
  "n3-attitude/nai-koto-wa-nai#sngmts": ["こと も ない", "こと ない", "わけ で は ない", "わけ じゃ ない"],
  // いい けど、 [上手|じょうず] に できる と は ＿＿ よ。 ([限|かぎ]らない)
  "n3-attitude/nai-koto-wa-nai#2iozk1": ["[言|い]えない"],
  // [雪|ゆき] の [町|まち] は、 ＿＿ [絵|え] の よう です。 (まるで)
  "n3-attitude/marude#10hn1ne": ["ちょうど"],
  // [雪|ゆき] の [町|まち] は、 ＿＿ [絵|え] の よう だ。 (まるで)
  "n3-attitude/marude#15ndb9a": ["ちょうど"],
  // [今日|きょう] は [暖|あたた]かくて、 ＿＿ [春|はる] が [来|き]た みたい だ。 (まるで)
  "n3-attitude/marude#1gt0srg": ["ちょうど"],
  // [今日|きょう] は [暖|あたた]かくて、 ＿＿ [春|はる] が [来|き]た みたい です。 (まるで)
  "n3-attitude/marude#1jbsx8g": ["ちょうど"],
  // まるで [映画|えいが] ＿＿ [話|はなし] です ね。 (の よう な)
  "n3-attitude/marude#1cgg8im": ["みたい な"],
  // まるで [映画|えいが] ＿＿ [話|はなし] だ ね。 (みたい な)
  "n3-attitude/marude#sz6idg": ["の よう な"],
  // まるで [子供|こども] ＿＿ こと を [言|い]う ね。 (みたい な)
  "n3-attitude/marude#1wp72cw": ["の よう な"],
  // まるで [子供|こども] ＿＿ こと を [言|い]います ね。 (みたい な)
  "n3-attitude/marude#13rpxdt": ["の よう な"],
  // まるで [今|いま] [起|お]きた ＿＿ [顔|かお] だ ね。 (よう な)
  "n3-attitude/marude#1fpv1yw": ["みたい な", "か の よう な"],
  // まるで [今|いま] [起|お]きた ＿＿ [顔|かお] です ね。 (よう な)
  "n3-attitude/marude#1vozl8u": ["みたい な", "か の よう な"],
  // [京都|きょうと] で の [一週間|いっしゅうかん] は、 まるで [夢|ゆめ] ＿＿ [時間|じかん] でした。 (の よう な)
  "n3-attitude/marude#6kbax7": ["みたい な"],
  // [京都|きょうと] で の [一週間|いっしゅうかん] は、 まるで [夢|ゆめ] ＿＿ [時間|じかん] だった。 (みたい な)
  "n3-attitude/marude#1ay6luy": ["の よう な"],
  // [二人|ふたり] は、 まるで [兄弟|きょうだい] ＿＿ [似|に]て いる。 (の よう に)
  "n3-attitude/marude#18oqjn9": ["みたい に"],
  // [二人|ふたり] は、 まるで [兄弟|きょうだい] ＿＿ [似|に]て います。 (の よう に)
  "n3-attitude/marude#1loe7jx": ["みたい に"],
  // [彼|かれ] は、 まるで [何|なに] も なかった ＿＿ [笑|わら]って いました。 (よう に)
  "n3-attitude/marude#girkt6": ["みたい に", "か の よう に"],
  // [彼|かれ] は、 まるで [何|なに] も なかった ＿＿ [笑|わら]って いた。 (みたい に)
  "n3-attitude/marude#15npjvh": ["よう に", "か の よう に"],
  // [彼女|かのじょ] は、 まるで [全部|ぜんぶ] [見|み]て いた ＿＿ [話|はな]す ね。 (みたい に)
  "n3-attitude/marude#ksji35": ["よう に", "か の よう に"],
  // [彼女|かのじょ] は、 まるで [全部|ぜんぶ] [見|み]て いた ＿＿ [話|はな]します ね。 (よう に)
  "n3-attitude/marude#1jw1uga": ["みたい に", "か の よう に"],
  // [夜|よる] な のに、 [外|そと] は まるで [昼|ひる] ＿＿ [明|あか]るい。 (みたい に)
  "n3-attitude/marude#sbwy96": ["の よう に"],
  // [夜|よる] な のに、 [外|そと] は まるで [昼|ひる] ＿＿ [明|あか]るい です。 (の よう に)
  "n3-attitude/marude#g6fqo8": ["みたい に"],
  // うん。 まるで [星|ほし] が [落|お]ちて くる ＿＿ よ。 (みたい だった)
  "n3-attitude/marude#15y2aev": ["よう だった", "か の よう だった"],
  // この [町|まち] に は、 [前|まえ] に [来|き]た こと が ある よう な ＿＿。 ([気|き] が する)
  "n3-attitude/you-ni-mieru#151scxx": ["[感|かん]じ が する"],
  // この [町|まち] に は、 [前|まえ] に [来|き]た こと が ある よう な ＿＿。 ([気|き] が します)
  "n3-attitude/you-ni-mieru#143gk0d": ["[感|かん]じ が します"],
  // [昨日|きのう] より [少|すこ]し [暖|あたた]かい よう な ＿＿。 ([気|き] が します)
  "n3-attitude/you-ni-mieru#zo1uha": ["[感|かん]じ が します"],
  // [昨日|きのう] より [少|すこ]し [暖|あたた]かい よう な ＿＿。 ([気|き] が する)
  "n3-attitude/you-ni-mieru#q8sixg": ["[感|かん]じ が する"],
  // この [漢字|かんじ]、 ちょっと [変|へん] な よう な ＿＿。 ([気|き] が する)
  "n3-attitude/you-ni-mieru#vt6wh1": ["[感|かん]じ が する"],
  // この [漢字|かんじ]、 ちょっと [変|へん] な よう な ＿＿。 ([気|き] が します)
  "n3-attitude/you-ni-mieru#2umeul": ["[感|かん]じ が します"],
  // [彼|かれ] の [話|はなし] は、 うそ の よう な ＿＿。 ([気|き] が しました)
  "n3-attitude/you-ni-mieru#1towx29": ["[感|かん]じ が しました"],
  // [彼|かれ] の [話|はなし] は、 うそ の よう な ＿＿。 ([気|き] が した)
  "n3-attitude/you-ni-mieru#uq50c8": ["[感|かん]じ が した"],
  // でも、 [前|まえ] に [写真|しゃしん] で [見|み]た よう な ＿＿。 ([気|き] が する)
  "n3-attitude/you-ni-mieru#b0zcqx": ["[感|かん]じ が する"],
  // [大人|おとな] の ＿＿、 [野菜|やさい] が [食|た]べられない の？ (くせ に)
  "n3-attitude/kuse-ni#70v1x8": ["くせ して"],
  // [大人|おとな] の ＿＿、 [野菜|やさい] が [食|た]べられない ん です か？ (くせ に)
  "n3-attitude/kuse-ni#e52p5m": ["くせ して"],
  // [兄|あに] は [学生|がくせい] の ＿＿、 [全然|ぜんぜん] [勉強|べんきょう] しない。 (くせ に)
  "n3-attitude/kuse-ni#1rvx48x": ["くせ して"],
  // [兄|あに] は [学生|がくせい] の ＿＿、 [全然|ぜんぜん] [勉強|べんきょう] しません。 (くせ に)
  "n3-attitude/kuse-ni#j4z9up": ["くせ して"],
  // [彼|かれ] は [医者|いしゃ] の ＿＿、 [毎日|まいにち] お[酒|さけ] を [飲|の]みすぎて います。 (くせ に)
  "n3-attitude/kuse-ni#1x1ou49": ["くせ して"],
  // [彼|かれ] は [医者|いしゃ] の ＿＿、 [毎日|まいにち] お[酒|さけ] を [飲|の]みすぎて いる。 (くせ に)
  "n3-attitude/kuse-ni#esmmu9": ["くせ して"],
  // [妹|いもうと] の ＿＿、 いつも [私|わたし] に [命令|めいれい] する。 (くせ に)
  "n3-attitude/kuse-ni#8bzx6r": ["くせ して"],
  // [妹|いもうと] の ＿＿、 いつも [私|わたし] に [命令|めいれい] します。 (くせ に)
  "n3-attitude/kuse-ni#9a38m9": ["くせ して"],
  // [学生|がくせい] で も [学生|がくせい] ＿＿、 この [図書館|としょかん] を [使|つか]えます。 (じゃ なくて も)
  "n3-attitude/temo-kamawanai#1r3kvhq": ["で は なくて も", "で なくて も"],
  // [学生|がくせい] で も [学生|がくせい] ＿＿、 この [図書館|としょかん] を [使|つか]える よ。 (じゃ なくて も)
  "n3-attitude/temo-kamawanai#2g2sls": ["で は なくて も", "で なくて も"],
  // [息子|むすこ] は [野菜|やさい] を [食|た]べ＿＿。 (よう と しない)
  "n3-attitude/you-to-suru#1mqnocs": ["よう と も しない"],
  // うち の [犬|いぬ] は、 [雨|あめ] の [日|ひ] は [外|そと] に [出|で]＿＿。 (よう と しない)
  "n3-attitude/you-to-suru#j635t9": ["よう と も しない"],
  // [試験|しけん] の [前|まえ] な のに、 [娘|むすめ] は [勉強|べんきょう] し＿＿。 (よう と しない)
  "n3-attitude/you-to-suru#1wu8ru5": ["よう と も しない"],
  // [何度|なんど] [聞|き]いて も、 [彼|かれ] は [本当|ほんとう] の こと を [話|はな]＿＿。 (そう と しなかった)
  "n3-attitude/you-to-suru#y4fojh": ["そう と も しなかった"],
  // [何度|なんど] [聞|き]いて も、 [彼|かれ] は [本当|ほんとう] の こと を [話|はな]＿＿ でした。 (そう と しません)
  "n3-attitude/you-to-suru#m4nhk3": ["そう と も しません"],
  // お[年寄|としよ]り が [乗|の]って きて も、 [誰|だれ] も [立|た]＿＿。 (とう と しなかった)
  "n3-attitude/you-to-suru#1qhbbow": ["とう と も しなかった"],
  // お[年寄|としよ]り が [乗|の]って きて も、 [誰|だれ] も [立|た]＿＿ でした。 (とう と しません)
  "n3-attitude/you-to-suru#1cd93ec": ["とう と も しません"],
  // この [部屋|へや]、 ＿＿ ホテル みたい だ ね。 (まるで)
  "n3-attitude/marude#q7vu1v": ["ちょうど"],
  // この [部屋|へや]、 ＿＿ ホテル みたい です ね。 (まるで)
  "n3-attitude/marude#17ct1t3": ["ちょうど"],
  // [彼女|かのじょ] の [歌|うた] は、 ＿＿ プロ の よう だった。 (まるで)
  "n3-attitude/marude#1bighh9": ["ちょうど"],
  // [彼女|かのじょ] の [歌|うた] は、 ＿＿ プロ の よう でした。 (まるで)
  "n3-attitude/marude#b9g906": ["ちょうど"],
  // More N3 (unit 二十)
  // [朝|あさ]、 カーテン を [開|あ]けた。 ＿＿、 [外|そと] は [雪|ゆき] だった。 (すると)
  "n3-more/connectors-then#1c2kwup": ["そう したら", "そしたら"],
  // [朝|あさ]、 カーテン を [開|あ]けました。 ＿＿、 [外|そと] は [雪|ゆき] でした。 (すると)
  "n3-more/connectors-then#14u015p": ["そう したら", "そしたら"],
  // [古|ふる]い [箱|はこ] を [開|あ]けました。 ＿＿、 [中|なか] に [祖母|そぼ] の [写真|しゃしん] が ありました。 (すると)
  "n3-more/connectors-then#1z11qyg": ["そう したら", "そしたら"],
  // [古|ふる]い [箱|はこ] を [開|あ]けた。 ＿＿、 [中|なか] に [祖母|そぼ] の [写真|しゃしん] が あった。 (すると)
  "n3-more/connectors-then#33q4ql": ["そう したら", "そしたら"],
  // [電気|でんき] を [消|け]した。 ＿＿、 [隣|となり] の [部屋|へや] から [変|へん] な [音|おと] が [聞|き]こえて きた。 (すると)
  "n3-more/connectors-then#llq549": ["そう したら", "そしたら"],
  // [電気|でんき] を [消|け]しました。 ＿＿、 [隣|となり] の [部屋|へや] から [変|へん] な [音|おと] が [聞|き]こえて きました。 (すると)
  "n3-more/connectors-then#15vpmhz": ["そう したら", "そしたら"],
  // [毎日|まいにち] [一時間|いちじかん] [歩|ある]いて ください。 ＿＿、 [夜|よる] よく [眠|ねむ]れます よ。 (そうすると)
  "n3-more/connectors-then#xifwp6": ["そう すれば", "そう したら", "そしたら", "すると"],
  // [毎日|まいにち] [一時間|いちじかん] [歩|ある]いて。 ＿＿、 [夜|よる] よく [眠|ねむ]れる よ。 (そうすると)
  "n3-more/connectors-then#vv1kwu": ["そう すれば", "そう したら", "そしたら", "すると"],
  // [次|つぎ] の [角|かど] を [右|みぎ] に [曲|ま]がって ください。 ＿＿、 [橋|はし] が [見|み]えます よ。 (そうすると)
  "n3-more/connectors-then#1lra6y4": ["そう すれば", "そう したら", "そしたら", "すると"],
  // [次|つぎ] の [角|かど] を [右|みぎ] に [曲|ま]がって。 ＿＿、 [橋|はし] が [見|み]える よ。 (そうすると)
  "n3-more/connectors-then#rauhw8": ["そう すれば", "そう したら", "そしたら", "すると"],
  // [今日|きょう] は [寒|さむ]い です ね。 ＿＿、 [冬休|ふゆやす]み は どこ か に [行|い]きます か？ (ところで)
  "n3-more/connectors-but#1ot62m8": ["そう いえば"],
  // [今日|きょう] は [寒|さむ]い ね。 ＿＿、 [冬休|ふゆやす]み は どこ か に [行|い]く？ (ところで)
  "n3-more/connectors-but#1q86m8u": ["そう いえば"],
  // この ケーキ、 おいしい ね。 ＿＿、 [新|あたら]しい [仕事|しごと] は どう？ (ところで)
  "n3-more/connectors-but#1te4izs": ["そう いえば"],
  // この ケーキ、 おいしい です ね。 ＿＿、 [新|あたら]しい [仕事|しごと] は どう です か？ (ところで)
  "n3-more/connectors-but#xulvl9": ["そう いえば"],
  // [会議|かいぎ] の [準備|じゅんび] は [終|お]わりました よ。 ＿＿、 [山田|やまだ]-さん は [今日|きょう] お[休|やす]み です か？ (ところで)
  "n3-more/connectors-but#1f4mx0f": ["そう いえば"],
  // [会議|かいぎ] の [準備|じゅんび] は [終|お]わった よ。 ＿＿、 [山田|やまだ]-さん は [今日|きょう] お[休|やす]み？ (ところで)
  "n3-more/connectors-but#70h6ri": ["そう いえば"],
  // レポート、 [読|よ]んだ よ。 よく できて いた。 ＿＿、 [来週|らいしゅう] の [金曜日|きんようび] は [暇|ひま]？ (ところで)
  "n3-more/connectors-but#1edgnva": ["そう いえば"],
  // レポート、 [読|よ]みました よ。 よく できて いました。 ＿＿、 [来週|らいしゅう] の [金曜日|きんようび] は [暇|ひま] です か？ (ところで)
  "n3-more/connectors-but#comxb0": ["そう いえば"],
  // [私|わたし] は この [町|まち] が [好|す]き です。 ＿＿、 [人|ひと] が みんな [優|やさ]しい から です。 (なぜなら)
  "n3-more/connectors-but#bek1ch": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も"],
  // [私|わたし] は この [町|まち] が [好|す]き だ。 ＿＿、 [人|ひと] が みんな [優|やさ]しい から だ。 (なぜなら)
  "n3-more/connectors-but#1yzbli5": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も", "だって"],
  // [今年|ことし] は [旅行|りょこう] に [行|い]かない。 ＿＿、 [貯金|ちょきん] を [始|はじ]めた から だ。 (なぜなら)
  "n3-more/connectors-but#10xi0fz": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も", "だって"],
  // [今年|ことし] は [旅行|りょこう] に [行|い]きません。 ＿＿、 [貯金|ちょきん] を [始|はじ]めた から です。 (なぜなら)
  "n3-more/connectors-but#u8gmrv": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も"],
  // [外国|がいこく] の [言葉|ことば] を [習|なら]う の は [大切|たいせつ] だ。 ＿＿、 [違|ちが]う [考|かんが]え[方|かた] が [分|わ]かる から だ。 (なぜなら)
  "n3-more/connectors-but#1tsk8n5": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も", "だって"],
  // [外国|がいこく] の [言葉|ことば] を [習|なら]う の は [大切|たいせつ] です。 ＿＿、 [違|ちが]う [考|かんが]え[方|かた] が [分|わ]かる から です。 (なぜなら)
  "n3-more/connectors-but#1pug4oj": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も"],
  // [彼|かれ] の [話|はなし] は [信|しん]じられません。 ＿＿、 [前|まえ] に も うそ を [言|い]った から です。 (なぜなら)
  "n3-more/connectors-but#hcobd7": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も"],
  // [彼|かれ] の [話|はなし] は [信|しん]じられない。 ＿＿、 [前|まえ] に も うそ を [言|い]った から だ。 (なぜなら)
  "n3-more/connectors-but#1repe1v": ["なぜなら ば", "なぜか と いう と", "と いう の は", "と いう の も", "だって"],
  // [新|あたら]しい スマホ を [買|か]った ん だ。 ＿＿、 [明日|あした]、 [暇|ひま]？ (ところで)
  "n3-more/connectors-but#11m0gb5": ["そう いえば"],
  // それ は [残念|ざんねん] だった ね。 ＿＿、 [宿題|しゅくだい] は もう [出|だ]した？ (ところで)
  "n3-more/connectors-but#3c7nv": ["そう いえば"],
  // [約束|やくそく]＿＿、 [父|ちち] は [日曜日|にちようび] に [公園|こうえん] に [連|つ]れて いって くれた。 (どおり)
  "n3-more/toori#n95aln": ["どおり に", "の とおり", "の とおり に"],
  // [約束|やくそく]＿＿、 [父|ちち] は [日曜日|にちようび] に [公園|こうえん] に [連|つ]れて いって くれました。 (どおり)
  "n3-more/toori#1ckgl0s": ["どおり に", "の とおり", "の とおり に"],
  // [会議|かいぎ] は [予定|よてい]＿＿ [三時|さんじ] に [始|はじ]まります。 (どおり)
  "n3-more/toori#y1ldnh": ["どおり に", "の とおり", "の とおり に"],
  // [会議|かいぎ] は [予定|よてい]＿＿ [三時|さんじ] に [始|はじ]まる。 (どおり)
  "n3-more/toori#1sw9047": ["どおり に", "の とおり", "の とおり に"],
  // ここ に お[名前|なまえ] と ご[住所|じゅうしょ] を [書|か]き＿＿ ください。 ([込|こ]んで)
  "n3-more/stem-komu#c0xcmd": ["[入|い]れて"],
  // この [部屋|へや] は [広|ひろ]い と は [言|い]い＿＿ です。 (がたい)
  "n3-more/stem-gatai#10wpqse": ["にくい"],
  // この [部屋|へや] は [広|ひろ]い と は [言|い]い＿＿。 (がたい)
  "n3-more/stem-gatai#1yp9c6a": ["にくい"],
  // [今|いま] の [計画|けいかく] は、 [十分|じゅうぶん] だ と は [言|い]い＿＿。 (がたい)
  "n3-more/stem-gatai#1eridhu": ["にくい"],
  // [今|いま] の [計画|けいかく] は、 [十分|じゅうぶん] だ と は [言|い]い＿＿ です。 (がたい)
  "n3-more/stem-gatai#h059hq": ["にくい"],
  // [彼|かれ] の [説明|せつめい] は [分|わ]かり＿＿。 (にくい)
  "n3-more/stem-gatai#1h7j1ip": ["づらい"],
  // [電車|でんしゃ] が [混|こ]んで いて、 [大阪|おおさか] まで [立|た]ち＿＿ でした。 (っぱなし)
  "n3-more/ppanashi#5cu9y2": ["[続|つづ]け"],
  // [電車|でんしゃ] が [混|こ]んで いて、 [大阪|おおさか] まで [立|た]ち＿＿ だった。 (っぱなし)
  "n3-more/ppanashi#1ijzp8h": ["[続|つづ]け"],
  // [今日|きょう] は [朝|あさ] から [電話|でんわ] が [鳴|な]り＿＿ だ。 (っぱなし)
  "n3-more/ppanashi#1wbcqh": ["[続|つづ]け"],
  // [今日|きょう] は [朝|あさ] から [電話|でんわ] が [鳴|な]り＿＿ です。 (っぱなし)
  "n3-more/ppanashi#rweijz": ["[続|つづ]け"],
  // [先輩|せんぱい] と は、 [去年|きょねん] の [夏|なつ] に [会|あ]った ＿＿ だ。 (きり)
  "n3-more/ppanashi#bkwpcp": ["っきり"],
  // [先輩|せんぱい] と は、 [去年|きょねん] の [夏|なつ] に [会|あ]った ＿＿ です。 (きり)
  "n3-more/ppanashi#w1h6j3": ["っきり"],
  // あの [喫茶店|きっさてん] に は、 [学生|がくせい] の とき に [行|い]った ＿＿ です。 (きり)
  "n3-more/ppanashi#af22qk": ["っきり"],
  // あの [喫茶店|きっさてん] に は、 [学生|がくせい] の とき に [行|い]った ＿＿ だ。 (きり)
  "n3-more/ppanashi#15r52zc": ["っきり"],
  // [雨|あめ] の [中|なか] で サッカー を して、 [靴|くつ] が [泥|どろ]＿＿ に なりました。 (だらけ)
  "n3-more/darake#a267kn": ["まみれ"],
  // [雨|あめ] の [中|なか] で サッカー を して、 [靴|くつ] が [泥|どろ]＿＿ に なった。 (だらけ)
  "n3-more/darake#192kzdb": ["まみれ"],
  // このごろ [掃除|そうじ] を して いない ので、 [本|ほん] が ほこり＿＿ です。 (だらけ)
  "n3-more/darake#1vqj27a": ["まみれ"],
  // このごろ [掃除|そうじ] を して いない から、 [本|ほん] が ほこり＿＿ だ。 (だらけ)
  "n3-more/darake#1csz5g5": ["まみれ"],
  // どう した の？ [服|ふく] が [泥|どろ]＿＿ だ よ。 (だらけ)
  "n3-more/darake#1c38tdh": ["まみれ"],
  // その まま [入|はい]らないで。 [廊下|ろうか] も [泥|どろ]＿＿ に なっちゃう。 (だらけ)
  "n3-more/darake#o78zgo": ["まみれ"],
  // しわ＿＿ の シャツ を [着|き]て、 [会社|かいしゃ] に [行|い]って しまった。 (だらけ)
  "n3-more/darake#tqm3h5": ["くちゃ"],
  // しわ＿＿ の シャツ を [着|き]て、 [会社|かいしゃ] に [行|い]って しまいました。 (だらけ)
  "n3-more/darake#ykrftv": ["くちゃ"],
  // [料理|りょうり] が できる ＿＿、 カレー と ラーメン だけ です。 (と いっても)
  "n3-more/to-ittemo#1qos54b": ["と は いっても", "って いっても"],
  // [料理|りょうり] が できる ＿＿、 カレー と ラーメン だけ だ よ。 (と いっても)
  "n3-more/to-ittemo#1hzqikl": ["と は いっても", "って いっても"],
  // [庭|にわ] が ある ＿＿、 [花|はな] が [少|すこ]し ある だけ だ。 (と いっても)
  "n3-more/to-ittemo#6e296p": ["と は いっても", "って いっても"],
  // [庭|にわ] が ある ＿＿、 [花|はな] が [少|すこ]し ある だけ です。 (と いっても)
  "n3-more/to-ittemo#1g1n4k7": ["と は いっても", "って いっても"],
  // [休|やす]み ＿＿、 [今日|きょう] は [家|いえ] で [仕事|しごと] を します。 (と いっても)
  "n3-more/to-ittemo#7z7ygc": ["と は いっても", "って いっても"],
  // [休|やす]み ＿＿、 [今日|きょう] は [家|いえ] で [仕事|しごと] を する。 (と いっても)
  "n3-more/to-ittemo#1ajc7rg": ["と は いっても", "って いっても"],
  // [安|やす]い ＿＿、 [三万円|さんまんえん] は する よ。 (と いっても)
  "n3-more/to-ittemo#1o3rvfa": ["と は いっても", "って いっても"],
  // [安|やす]い ＿＿、 [三万円|さんまんえん] は します よ。 (と いっても)
  "n3-more/to-ittemo#1x3vq32": ["と は いっても", "って いっても"],
  // [韓国|かんこく] に [住|す]んで いた ＿＿、 [三週間|さんしゅうかん] だけ なん です。 (と いっても)
  "n3-more/to-ittemo#1dnlure": ["と は いっても", "って いっても"],
  // [春|はる] に [会社|かいしゃ] を [作|つく]りました。 ＿＿、 [働|はたら]いて いる の は [私|わたし] [一人|ひとり] です。 (と いっても)
  "n3-more/to-ittemo#1vx3obr": ["と は いっても", "って いっても"],
  // [春|はる] に [会社|かいしゃ] を [作|つく]った。 ＿＿、 [働|はたら]いて いる の は [私|わたし] [一人|ひとり] だ。 (と いっても)
  "n3-more/to-ittemo#ttdb6h": ["と は いっても", "って いっても"],
  // ピアノ が [弾|ひ]ける よ。 ＿＿、 [簡単|かんたん] な [曲|きょく] だけ だ けど。 (と いっても)
  "n3-more/to-ittemo#w98e0w": ["と は いっても", "って いっても"],
  // ピアノ が [弾|ひ]けます よ。 ＿＿、 [簡単|かんたん] な [曲|きょく] だけ です けど。 (と いっても)
  "n3-more/to-ittemo#1vbsl3g": ["と は いっても", "って いっても"],
  // [来週|らいしゅう] から [旅行|りょこう] です。 ＿＿、 [隣|となり] の [町|まち] に [一晩|ひとばん] [泊|と]まる だけ です。 (と いっても)
  "n3-more/to-ittemo#8wqpmy": ["と は いっても", "って いっても"],
  // [来週|らいしゅう] から [旅行|りょこう] なん だ。 ＿＿、 [隣|となり] の [町|まち] に [一晩|ひとばん] [泊|と]まる だけ だ よ。 (と いっても)
  "n3-more/to-ittemo#1y7behh": ["と は いっても", "って いっても"],
  // [毎日|まいにち] [日記|にっき] を [書|か]いて いる。 ＿＿、 [短|みじか]い メモ だ。 (と いっても)
  "n3-more/to-ittemo#kiloy6": ["と は いっても", "って いっても"],
  // [毎日|まいにち] [日記|にっき] を [書|か]いて います。 ＿＿、 [短|みじか]い メモ です。 (と いっても)
  "n3-more/to-ittemo#1pmpcdo": ["と は いっても", "って いっても"],
  // [引|ひ]っ[越|こ]した ＿＿、 [前|まえ] の [家|いえ] の [隣|となり] だ けど ね。 (と いっても)
  "n3-more/to-ittemo#ug8csv": ["と は いっても", "って いっても"],
  // [彼|かれ] は [家族|かぞく] ＿＿ [北海道|ほっかいどう] に [引|ひ]っ[越|こ]しました。 (とともに)
  "n3-more/to-tomo-ni#sq4pdh": ["と [一緒|いっしょ] に"],
  // [彼|かれ] は [家族|かぞく] ＿＿ [北海道|ほっかいどう] に [引|ひ]っ[越|こ]した。 (とともに)
  "n3-more/to-tomo-ni#86lh3u": ["と [一緒|いっしょ] に"],
  // [音楽|おんがく] ＿＿ [花火|はなび] が [上|あ]がった。 (とともに)
  "n3-more/to-tomo-ni#14irkak": ["と [一緒|いっしょ] に", "と [同時|どうじ] に"],
  // [音楽|おんがく] ＿＿ [花火|はなび] が [上|あ]がりました。 (とともに)
  "n3-more/to-tomo-ni#1qr8ez4": ["と [一緒|いっしょ] に", "と [同時|どうじ] に"],
  // この [写真|しゃしん] は、 [昔|むかし] の [手紙|てがみ] ＿＿ [箱|はこ] に [入|はい]って いました。 (とともに)
  "n3-more/to-tomo-ni#1jio92f": ["と [一緒|いっしょ] に"],
  // この [写真|しゃしん] は、 [昔|むかし] の [手紙|てがみ] ＿＿ [箱|はこ] に [入|はい]って いた。 (とともに)
  "n3-more/to-tomo-ni#1ttk464": ["と [一緒|いっしょ] に"],
  // ええ。 [今|いま] は、 [季節|きせつ] ＿＿ [生活|せいかつ] して います。 (とともに)
  "n3-more/to-tomo-ni#1ssc8n1": ["と [一緒|いっしょ] に"],
  // [姉|あね] は [結婚|けっこん] ＿＿ [仕事|しごと] を [辞|や]めました。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#1m1ddtk": ["とともに"],
  // [姉|あね] は [結婚|けっこん] ＿＿ [仕事|しごと] を [辞|や]めた。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#1ymnlnb": ["とともに"],
  // [父|ちち] は [私|わたし] の [先生|せんせい] で ある ＿＿、 [一番|いちばん] の [友達|ともだち] で も ある。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#11lyxwp": ["とともに"],
  // [父|ちち] は [私|わたし] の [先生|せんせい] で ある ＿＿、 [一番|いちばん] の [友達|ともだち] で も あります。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#1du8m1n": ["とともに"],
  // [外国|がいこく] で の [生活|せいかつ] は、 [大変|たいへん] で ある ＿＿、 とても [楽|たの]しい です。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#1hq5tr": ["とともに"],
  // [外国|がいこく] で の [生活|せいかつ] は、 [大変|たいへん] で ある ＿＿、 とても [楽|たの]しい。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#ov3pht": ["とともに"],
  // [会社|かいしゃ] を [辞|や]める ＿＿、 こちら に [来|き]ました。 (と [同時|どうじ] に)
  "n3-more/to-tomo-ni#nbor51": ["とともに"],
  // [彼女|かのじょ] は [医者|いしゃ] で ある ＿＿、 [研究者|けんきゅうしゃ] で も あります。 (とともに)
  "n3-more/to-tomo-ni#1iln9aq": ["と [同時|どうじ] に"],
  // [彼女|かのじょ] は [医者|いしゃ] で ある ＿＿、 [研究者|けんきゅうしゃ] で も ある。 (とともに)
  "n3-more/to-tomo-ni#1g3rhi4": ["と [同時|どうじ] に"],
  // [電車|でんしゃ] は [時間|じかん]＿＿ に [着|つ]きました。 (どおり)
  "n3-more/toori#1fyw8s9": ["ちょうど"],
  // [電車|でんしゃ] は [時間|じかん]＿＿ に [着|つ]いた。 (どおり)
  "n3-more/toori#1y31rfl": ["ちょうど"],
  // [猫|ねこ] が [傷|きず]＿＿ で [帰|かえ]って きた。 (だらけ)
  "n3-more/darake#xep53h": ["まみれ"],
  // [猫|ねこ] が [傷|きず]＿＿ で [帰|かえ]って きました。 (だらけ)
  "n3-more/darake#uoyz9a": ["まみれ"],
  // [座|すわ]り＿＿ の [仕事|しごと] は、 [体|からだ] に よくない です よ。 (っぱなし)
  "n3-more/ppanashi#ort2fl": ["[続|つづ]け"],
  // [座|すわ]り＿＿ の [仕事|しごと] は、 [体|からだ] に よくない よ。 (っぱなし)
  "n3-more/ppanashi#2bv4hf": ["[続|つづ]け"],
  // Reasons, triggers and results (unit 二十一)
  // [約束|やくそく] した ＿＿ は、 [守|まも]らなければ ならない。 (から に)
  "n2-reasons/kara-ni-wa#dl4w9v": ["[以上|いじょう]", "[上|うえ]"],
  // [約束|やくそく] した ＿＿ は、 [守|まも]らなければ なりません。 (から に)
  "n2-reasons/kara-ni-wa#1x6nioi": ["[以上|いじょう]", "[上|うえ]"],
  // [試合|しあい] に [出|で]る ＿＿ は、 [必|かなら]ず [勝|か]ちたい です。 (から に)
  "n2-reasons/kara-ni-wa#enmcqz": ["[以上|いじょう]"],
  // [試合|しあい] に [出|で]る ＿＿ は、 [必|かなら]ず [勝|か]ちたい。 (から に)
  "n2-reasons/kara-ni-wa#a9usf1": ["[以上|いじょう]"],
  // [北海道|ほっかいどう] に [来|き]た ＿＿ は、 おいしい [魚|さかな] を [食|た]べない と いけません ね。 (から に)
  "n2-reasons/kara-ni-wa#5psa1j": ["[以上|いじょう]", "[上|うえ]"],
  // [北海道|ほっかいどう] に [来|き]た ＿＿ は、 おいしい [魚|さかな] を [食|た]べない と いけない ね。 (から に)
  "n2-reasons/kara-ni-wa#b2qonh": ["[以上|いじょう]", "[上|うえ]"],
  // やる と [言|い]った ＿＿ は、 [最後|さいご] まで やります。 (から に)
  "n2-reasons/kara-ni-wa#15o4oay": ["[以上|いじょう]", "[上|うえ]"],
  // やる と [言|い]った ＿＿ は、 [最後|さいご] まで やる よ。 (から に)
  "n2-reasons/kara-ni-wa#d6xr7g": ["[以上|いじょう]", "[上|うえ]"],
  // [学生|がくせい] で ある ＿＿ は、 [勉強|べんきょう] を [一番|いちばん] に [考|かんが]える べき だ。 (から に)
  "n2-reasons/kara-ni-wa#1b15zg6": ["[以上|いじょう]"],
  // [学生|がくせい] で ある ＿＿ は、 [勉強|べんきょう] を [一番|いちばん] に [考|かんが]える べき です。 (から に)
  "n2-reasons/kara-ni-wa#1ns6sfm": ["[以上|いじょう]"],
  // [会社|かいしゃ] の お[金|かね] を [使|つか]う ＿＿ は、 レポート を [出|だ]さなければ なりません。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#n6qeni": ["から に"],
  // [会社|かいしゃ] の お[金|かね] を [使|つか]う ＿＿ は、 レポート を [出|だ]さなければ ならない。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#2v74d3": ["から に"],
  // [二人|ふたり] で [決|き]めた ＿＿ は、 もう [文句|もんく] は [言|い]えない。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#10xku48": ["から に", "[上|うえ]"],
  // [二人|ふたり] で [決|き]めた ＿＿ は、 もう [文句|もんく] は [言|い]えません。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#198fe5e": ["から に", "[上|うえ]"],
  // みなさん の [意見|いけん] を [聞|き]いた ＿＿ は、 [計画|けいかく] を [変|か]える つもり です。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#8s9hb1": ["から に", "[上|うえ]"],
  // みんな の [意見|いけん] を [聞|き]いた ＿＿ は、 [計画|けいかく] を [変|か]える つもり だ。 ([以上|いじょう])
  "n2-reasons/kara-ni-wa#ld11ka": ["から に", "[上|うえ]"],
  // こう なった ＿＿ は、 みんな で [頑張|がんば]る しか ない。 ([上|うえ])
  "n2-reasons/kara-ni-wa#1c6kdo5": ["から に", "[以上|いじょう]"],
  // こう なった ＿＿ は、 みんな で [頑張|がんば]る しか ありません。 ([上|うえ])
  "n2-reasons/kara-ni-wa#awii51": ["から に", "[以上|いじょう]"],
  // [社長|しゃちょう] が [決|き]めた ＿＿ は、 すぐ に [準備|じゅんび] を [始|はじ]めなければ なりません。 ([上|うえ])
  "n2-reasons/kara-ni-wa#1xlsjr3": ["から に", "[以上|いじょう]"],
  // [社長|しゃちょう] が [決|き]めた ＿＿ は、 すぐ に [準備|じゅんび] を [始|はじ]めなければ ならない。 ([上|うえ])
  "n2-reasons/kara-ni-wa#9oqwps": ["から に", "[以上|いじょう]"],
  // [本当|ほんとう] の こと を [知|し]られた ＿＿ は、 [全部|ぜんぶ] [話|はな]します。 ([上|うえ])
  "n2-reasons/kara-ni-wa#1fhhqzw": ["から に", "[以上|いじょう]"],
  // [本当|ほんとう] の こと を [知|し]られた ＿＿ は、 [全部|ぜんぶ] [話|はな]す。 ([上|うえ])
  "n2-reasons/kara-ni-wa#67udtd": ["から に", "[以上|いじょう]"],
  // [代表|だいひょう] に [選|えら]ばれた ＿＿ は、 [必|かなら]ず いい [結果|けっか] を [出|だ]します。 ([上|うえ])
  "n2-reasons/kara-ni-wa#7ygdxy": ["から に", "[以上|いじょう]"],
  // [日本|にほん] に [来|き]た ＿＿ は、 [日本語|にほんご] が [上手|じょうず] に なりたい。 (から に)
  "n2-reasons/kara-ni-wa#eu2nya": ["[以上|いじょう]", "[上|うえ]"],
  // うん。 もう [申|もう]し[込|こ]んだ ＿＿ は、 [走|はし]る しか ない よ。 (から に)
  "n2-reasons/kara-ni-wa#1mbjgh0": ["[以上|いじょう]", "[上|うえ]"],
  // [父|ちち] の ＿＿、 また [傘|かさ] を [忘|わす]れた ん だろう。 (こと だ から)
  "n2-reasons/koto-dakara#q2ayqp": ["こと な ので"],
  // [父|ちち] の ＿＿、 また [傘|かさ] を [忘|わす]れた ん でしょう。 (こと です から)
  "n2-reasons/koto-dakara#5kl4mf": ["こと だ から", "こと な ので"],
  // [真面目|まじめ] な [彼女|かのじょ] の ＿＿、 きっと もう [終|お]わって いる でしょう。 (こと です から)
  "n2-reasons/koto-dakara#jp24f6": ["こと だ から", "こと な ので"],
  // [真面目|まじめ] な [彼女|かのじょ] の ＿＿、 きっと もう [終|お]わって いる だろう。 (こと だ から)
  "n2-reasons/koto-dakara#1bwx080": ["こと な ので"],
  // [優|やさ]しい [森|もり]-[先生|せんせい] の ＿＿、 [許|ゆる]して くれる と [思|おも]う よ。 (こと だ から)
  "n2-reasons/koto-dakara#1urqsak": ["こと な ので"],
  // [優|やさ]しい [森|もり]-[先生|せんせい] の ＿＿、 [許|ゆる]して くれる と [思|おも]います よ。 (こと です から)
  "n2-reasons/koto-dakara#1uamh31": ["こと だ から", "こと な ので"],
  // あの [二人|ふたり] の ＿＿、 [今|いま] も どこ か で [話|はな]して いる でしょう。 (こと です から)
  "n2-reasons/koto-dakara#1r6tg06": ["こと だ から", "こと な ので"],
  // あの [二人|ふたり] の ＿＿、 [今|いま] も どこ か で [話|はな]して いる だろう。 (こと だ から)
  "n2-reasons/koto-dakara#a62hei": ["こと な ので"],
  // いつも [混|こ]んで いる あの [店|みせ] の ＿＿、 [予約|よやく] した ほう が いい よ。 (こと だ から)
  "n2-reasons/koto-dakara#puymdp": ["こと な ので"],
  // いつも [混|こ]んで いる あの [店|みせ] の ＿＿、 [予約|よやく] した ほう が いい です よ。 (こと です から)
  "n2-reasons/koto-dakara#18o68hl": ["こと だ から", "こと な ので"],
  // あの [強|つよ]い チーム の ＿＿、 [今年|ことし] も [勝|か]つ に [違|ちが]い ない。 (こと だ から)
  "n2-reasons/koto-dakara#oe52ds": ["こと な ので"],
  // あの [強|つよ]い チーム の ＿＿、 [今年|ことし] も [勝|か]つ に [違|ちが]い ありません。 (こと です から)
  "n2-reasons/koto-dakara#pwpibo": ["こと だ から", "こと な ので"],
  // [彼|かれ] の ＿＿、 もう [駅|えき] に [着|つ]いて いる だろう。 (こと だ から)
  "n2-reasons/koto-dakara#hdxs51": ["こと な ので"],
  // [健太|けんた]-くん の ＿＿、 まだ [寝|ね]て いる ん じゃ ない？ (こと だ から)
  "n2-reasons/koto-dakara#1rwdxi": ["こと な ので"],
  // ＿＿ プロ です ね。 [歌|うた] が とても [上手|じょうず] です。 (さすが)
  "n2-reasons/dake-atte#ogbx3": ["さすが は", "やっぱり", "やはり"],
  // ＿＿ プロ だ ね。 [歌|うた] が とても [上手|じょうず] だ。 (さすが)
  "n2-reasons/dake-atte#pqxh2r": ["さすが は", "やっぱり", "やはり"],
  // [速|はや]い！ ＿＿ [日本|にほん] の [電車|でんしゃ] だ ね。 (さすが)
  "n2-reasons/dake-atte#gwavz8": ["さすが は", "やっぱり", "やはり"],
  // [速|はや]い です ね！ ＿＿ [日本|にほん] の [電車|でんしゃ] です ね。 (さすが)
  "n2-reasons/dake-atte#1gg92tb": ["さすが は", "やっぱり", "やはり"],
  // [十時間|じゅうじかん] も [歩|ある]いて、 ＿＿ [疲|つか]れました。 (さすが に)
  "n2-reasons/dake-atte#3zwvt7": ["やっぱり", "やはり"],
  // [十時間|じゅうじかん] も [歩|ある]いて、 ＿＿ [疲|つか]れた。 (さすが に)
  "n2-reasons/dake-atte#1o4vf00": ["やっぱり", "やはり"],
  // さすが [高|たか]い ＿＿、 この かばん は [軽|かる]くて [使|つか]いやすい です。 (だけ あって)
  "n2-reasons/dake-atte#owaiol": ["だけ に", "だけ の こと は あって"],
  // さすが [高|たか]い ＿＿、 この かばん は [軽|かる]くて [使|つか]いやすい。 (だけ あって)
  "n2-reasons/dake-atte#jp9xcn": ["だけ に", "だけ の こと は あって"],
  // さすが [十年|じゅうねん] も [日本|にほん] に [住|す]んで いた ＿＿、 [彼|かれ] は [日本語|にほんご] が [上手|じょうず] だ。 (だけ あって)
  "n2-reasons/dake-atte#uy2dtk": ["だけ に", "だけ の こと は あって"],
  // さすが [十年|じゅうねん] も [日本|にほん] に [住|す]んで いた ＿＿、 [彼|かれ] は [日本語|にほんご] が [上手|じょうず] です。 (だけ あって)
  "n2-reasons/dake-atte#19odt4s": ["だけ に", "だけ の こと は あって"],
  // さすが [電車|でんしゃ] が [好|す]き な ＿＿、 [弟|おとうと] は [駅|えき] の [名前|なまえ] を [全部|ぜんぶ] [覚|おぼ]えて いる。 (だけ あって)
  "n2-reasons/dake-atte#5dwv2w": ["だけ に", "だけ の こと は あって"],
  // さすが [電車|でんしゃ] が [好|す]き な ＿＿、 [弟|おとうと] は [駅|えき] の [名前|なまえ] を [全部|ぜんぶ] [覚|おぼ]えて います。 (だけ あって)
  "n2-reasons/dake-atte#1d8lh26": ["だけ に", "だけ の こと は あって"],
  // きれい な [写真|しゃしん] です ね。 さすが プロ ＿＿。 (だけ の こと は あります)
  "n2-reasons/dake-atte#1xsnxcr": ["だけ あります", "だけ は あります"],
  // きれい な [写真|しゃしん] だ ね。 さすが プロ ＿＿。 (だけ の こと は ある)
  "n2-reasons/dake-atte#10cu411": ["だけ ある", "だけ は ある"],
  // さすが [医者|いしゃ] ＿＿、 [森|もり]-さん は [薬|くすり] の [名前|なまえ] を よく [知|し]って います。 (だけ に)
  "n2-reasons/dake-atte#1s0j8tb": ["だけ あって", "だけ の こと は あって"],
  // さすが [医者|いしゃ] ＿＿、 [森|もり]-さん は [薬|くすり] の [名前|なまえ] を よく [知|し]って いる。 (だけ に)
  "n2-reasons/dake-atte#11azri3": ["だけ あって", "だけ の こと は あって"],
  // さすが [冬|ふゆ] の [北海道|ほっかいどう] ＿＿、 [朝|あさ] は とても [寒|さむ]い。 (だけ に)
  "n2-reasons/dake-atte#60yy4s": ["だけ あって", "だけ の こと は あって"],
  // さすが [冬|ふゆ] の [北海道|ほっかいどう] ＿＿、 [朝|あさ] は とても [寒|さむ]い です。 (だけ に)
  "n2-reasons/dake-atte#kbk6m8": ["だけ あって", "だけ の こと は あって"],
  // ＿＿ [東京|とうきょう] で [一番|いちばん] [高|たか]い [店|みせ] だ ね。 (さすが)
  "n2-reasons/dake-atte#156aac5": ["さすが は", "やっぱり", "やはり"],
  // [昨日|きのう] [飲|の]みすぎた ＿＿ か、 [頭|あたま] が [痛|いた]い です。 (せい)
  "n2-reasons/bakari-ni#i1gnjh": ["から", "ため", "の"],
  // [昨日|きのう] [飲|の]みすぎた ＿＿ か、 [頭|あたま] が [痛|いた]い。 (せい)
  "n2-reasons/bakari-ni#4fe7db": ["から", "ため", "の"],
  // [雨|あめ] の ＿＿ か、 [今日|きょう] は お[客|きゃく]さん が [少|すく]ない。 (せい)
  "n2-reasons/bakari-ni#17mt84j": ["ため", "[影響|えいきょう]"],
  // [雨|あめ] の ＿＿ か、 [今日|きょう] は お[客|きゃく]さん が [少|すく]ない です。 (せい)
  "n2-reasons/bakari-ni#m6tvg1": ["ため", "[影響|えいきょう]"],
  // [暑|あつ]い ＿＿ か、 [犬|いぬ] が ご[飯|はん] を [食|た]べない ん です。 (せい)
  "n2-reasons/bakari-ni#bhv5ao": ["から", "ため", "の"],
  // [暑|あつ]い ＿＿ か、 [犬|いぬ] が ご[飯|はん] を [食|た]べない ん だ。 (せい)
  "n2-reasons/bakari-ni#5uv7n0": ["から", "ため", "の"],
  // [最近|さいきん] [急|きゅう] に [寒|さむ]く なった ＿＿ か、 [風邪|かぜ] の [人|ひと] が [多|おお]い ね。 (せい)
  "n2-reasons/bakari-ni#rxlbdw": ["から", "ため", "の"],
  // [京都|きょうと] [旅行|りょこう] を ＿＿ に、 [日本語|にほんご] の [勉強|べんきょう] を [始|はじ]めました。 (きっかけ)
  "n2-reasons/kikkake#v1xcce": ["[契機|けいき]", "[機|き]"],
  // [京都|きょうと] [旅行|りょこう] を ＿＿ に、 [日本語|にほんご] の [勉強|べんきょう] を [始|はじ]めた。 (きっかけ)
  "n2-reasons/kikkake#kki6kt": ["[契機|けいき]", "[機|き]"],
  // [子供|こども] が [生|う]まれた の を ＿＿ に、 タバコ を やめた。 (きっかけ)
  "n2-reasons/kikkake#1krlcaa": ["[契機|けいき]", "[機|き]"],
  // [子供|こども] が [生|う]まれた の を ＿＿ に、 タバコ を やめました。 (きっかけ)
  "n2-reasons/kikkake#fpldfh": ["[契機|けいき]", "[機|き]"],
  // [地震|じしん] を ＿＿ に、 [建物|たてもの] に[関|かん]する [法律|ほうりつ] が [厳|きび]しく なった。 ([契機|けいき])
  "n2-reasons/kikkake#smwd13": ["きっかけ", "[機|き]"],
  // [地震|じしん] を ＿＿ に、 [建物|たてもの] に[関|かん]する [法律|ほうりつ] が [厳|きび]しく なりました。 ([契機|けいき])
  "n2-reasons/kikkake#16o959b": ["きっかけ", "[機|き]"],
  // [駅|えき] が できた の を ＿＿ に、 この [町|まち] は [大|おお]きく [変|か]わりました。 ([契機|けいき])
  "n2-reasons/kikkake#1889pv5": ["きっかけ", "[機|き]"],
  // [駅|えき] が できた の を ＿＿ に、 この [町|まち] は [大|おお]きく [変|か]わった。 ([契機|けいき])
  "n2-reasons/kikkake#161s6zd": ["きっかけ", "[機|き]"],
  // [結婚|けっこん] を ＿＿ に、 [彼|かれ] は [会社|かいしゃ] を [辞|や]めて [店|みせ] を [始|はじ]めた。 ([契機|けいき])
  "n2-reasons/kikkake#jw89y4": ["きっかけ", "[機|き]"],
  // [結婚|けっこん] を ＿＿ に、 [彼|かれ] は [会社|かいしゃ] を [辞|や]めて [店|みせ] を [始|はじ]めました。 ([契機|けいき])
  "n2-reasons/kikkake#173fpyf": ["きっかけ", "[機|き]"],
  // [事故|じこ] を ＿＿ として、 [会社|かいしゃ] は [運転|うんてん] の ルール を [変|か]えました。 ([契機|けいき])
  "n2-reasons/kikkake#87m0or": ["きっかけ", "[機|き]"],
  // [事故|じこ] を ＿＿ として、 [会社|かいしゃ] は [運転|うんてん] の ルール を [変|か]えた。 ([契機|けいき])
  "n2-reasons/kikkake#xu07fk": ["きっかけ", "[機|き]"],
  // [雪|ゆき] の [事故|じこ] を ＿＿ に、 [車|くるま] に [乗|の]らなく なった。 (きっかけ)
  "n2-reasons/kikkake#122sbe9": ["[契機|けいき]", "[機|き]"],
  // [高|たか]い ＿＿、 おいしい と は [限|かぎ]らない。 (からといって)
  "n2-reasons/kara-to-itte#eb9y4d": ["から って"],
  // [高|たか]い ＿＿、 おいしい と は [限|かぎ]りません。 (からといって)
  "n2-reasons/kara-to-itte#1h6mr38": ["から って"],
  // [日本人|にほんじん] だ ＿＿、 みんな [敬語|けいご] が [得意|とくい] な わけ で は ありません。 (からといって)
  "n2-reasons/kara-to-itte#19e7a9c": ["から って"],
  // [日本人|にほんじん] だ ＿＿、 みんな [敬語|けいご] が [得意|とくい] な わけ じゃ ない。 (からといって)
  "n2-reasons/kara-to-itte#109a9rj": ["から って"],
  // [忙|いそが]しい ＿＿、 [朝|あさ]ご[飯|はん] を [食|た]べない の は よくない よ。 (からといって)
  "n2-reasons/kara-to-itte#kip236": ["から って"],
  // [忙|いそが]しい ＿＿、 [朝|あさ]ご[飯|はん] を [食|た]べない の は よくない です よ。 (からといって)
  "n2-reasons/kara-to-itte#e2lnke": ["から って"],
  // [友達|ともだち] だ ＿＿、 [何|なん] でも [言|い]って いい わけ じゃ ない。 (から って)
  "n2-reasons/kara-to-itte#19u88us": ["からといって"],
  // [友達|ともだち] だ ＿＿、 [何|なん] でも [言|い]って いい わけ で は ありません。 (からといって)
  "n2-reasons/kara-to-itte#wof5mn": ["から って"],
  // [一度|いちど] [聞|き]いた だけ で は、 [分|わ]かった こと ＿＿。 (に は ならない)
  "n2-reasons/kara-to-itte#wk1tqz": ["に ならない"],
  // [一度|いちど] [聞|き]いた だけ で は、 [分|わ]かった こと ＿＿。 (に は なりません)
  "n2-reasons/kara-to-itte#ui0uoi": ["に なりません", "に は ならない です", "に ならない です"],
  // [謝|あやま]った からといって、 [許|ゆる]された こと ＿＿。 (に は なりません)
  "n2-reasons/kara-to-itte#me853n": ["に なりません", "に は ならない です", "に ならない です"],
  // [謝|あやま]った からといって、 [許|ゆる]された こと ＿＿。 (に は ならない)
  "n2-reasons/kara-to-itte#10oaods": ["に ならない"],
  // [机|つくえ] の [前|まえ] に [座|すわ]って いる だけ で は、 [勉強|べんきょう] した こと ＿＿ よ。 (に は なりません)
  "n2-reasons/kara-to-itte#de3tsa": ["に なりません", "に は ならない です", "に ならない です"],
  // [机|つくえ] の [前|まえ] に [座|すわ]って いる だけ で は、 [勉強|べんきょう] した こと ＿＿ よ。 (に は ならない)
  "n2-reasons/kara-to-itte#1a1idij": ["に ならない"],
  // [誰|だれ] も [見|み]て いなくて も、 ここ に [車|くるま] を [止|と]めて いい と いう こと ＿＿。 (に は ならない)
  "n2-reasons/kara-to-itte#1bxjarz": ["に ならない"],
  // [誰|だれ] も [見|み]て いなくて も、 ここ に [車|くるま] を [止|と]めて いい と いう こと ＿＿。 (に は なりません)
  "n2-reasons/kara-to-itte#13ucuse": ["に なりません", "に は ならない です", "に ならない です"],
  // [安|やす]い ＿＿、 [買|か]う わけ で は ない。 (からといって)
  "n2-reasons/kara-to-itte#dung07": ["から って"],
  // [日曜日|にちようび] だ ＿＿、 [昼|ひる] まで [寝|ね]て いて は だめ だ よ。 (からといって)
  "n2-reasons/kara-to-itte#z7a0ay": ["から って"],
  // [教科書|きょうかしょ] を [見|み]て いた だけ で は、 [勉強|べんきょう] した こと ＿＿ よ。 (に は ならない)
  "n2-reasons/kara-to-itte#1vwlm3t": ["に ならない"],
  // [一時間|いちじかん] [待|ま]った ＿＿ が ありました。 ここ の ラーメン は [最高|さいこう] です。 (かい)
  "n2-reasons/kai-ga-aru#ycm2z7": ["[価値|かち]", "[意味|いみ]"],
  // [一時間|いちじかん] [待|ま]った ＿＿ が あった。 ここ の ラーメン は [最高|さいこう] だ。 (かい)
  "n2-reasons/kai-ga-aru#14674cl": ["[価値|かち]", "[意味|いみ]"],
  // ここ まで [登|のぼ]って きた ＿＿ が ある [景色|けしき] だ ね。 (かい)
  "n2-reasons/kai-ga-aru#evfiep": ["[価値|かち]", "[意味|いみ]"],
  // ここ まで [登|のぼ]って きた ＿＿ が ある [景色|けしき] です ね。 (かい)
  "n2-reasons/kai-ga-aru#vwkqb1": ["[価値|かち]", "[意味|いみ]"],
  // [誰|だれ] も [食|た]べて くれない なら、 [作|つく]った ＿＿ が ない よ。 (かい)
  "n2-reasons/kai-ga-aru#1p7g5eh": ["[意味|いみ]"],
  // [誰|だれ] も [食|た]べて くれない なら、 [作|つく]った ＿＿ が ありません よ。 (かい)
  "n2-reasons/kai-ga-aru#zwg5mp": ["[意味|いみ]"],
  // ほんと だ。 [頑張|がんば]った ＿＿ が あった ね。 (かい)
  "n2-reasons/kai-ga-aru#14uyohy": ["[価値|かち]", "[意味|いみ]"],
  // いろいろ [言|い]いました が、 ＿＿、 お[金|かね] が [足|た]りない の です。 ([要|よう]するに)
  "n2-reasons/connectors-so#q0kcy6": ["つまり", "[結局|けっきょく]"],
  // いろいろ [言|い]った けど、 ＿＿、 お[金|かね] が [足|た]りない ん だ。 ([要|よう]するに)
  "n2-reasons/connectors-so#1105r7x": ["つまり", "[結局|けっきょく]"],
  // [忙|いそが]しい とか [遠|とお]い とか [言|い]って いる けど、 ＿＿、 [行|い]きたくない ん だ ね。 ([要|よう]するに)
  "n2-reasons/connectors-so#w99ms7": ["つまり", "[結局|けっきょく]"],
  // [忙|いそが]しい とか [遠|とお]い とか [言|い]って います けど、 ＿＿、 [行|い]きたくない ん です ね。 ([要|よう]するに)
  "n2-reasons/connectors-so#18uc2lh": ["つまり", "[結局|けっきょく]"],
  // [駅|えき] に [近|ちか]い し、 [広|ひろ]い し、 [家賃|やちん] も [安|やす]い。 ＿＿、 とても いい [部屋|へや] だ。 ([要|よう]するに)
  "n2-reasons/connectors-so#6ofce4": ["つまり"],
  // [駅|えき] に [近|ちか]い し、 [広|ひろ]い し、 [家賃|やちん] も [安|やす]い です。 ＿＿、 とても いい [部屋|へや] です。 ([要|よう]するに)
  "n2-reasons/connectors-so#4k6b0c": ["つまり"],
  // [話|はなし] は [長|なが]かった が、 ＿＿、 [彼|かれ] は [仕事|しごと] を [辞|や]めたい の だ。 ([要|よう]するに)
  "n2-reasons/connectors-so#1fxgb6": ["つまり", "[結局|けっきょく]"],
  // [話|はなし] は [長|なが]かった です が、 ＿＿、 [彼|かれ] は [仕事|しごと] を [辞|や]めたい の です。 ([要|よう]するに)
  "n2-reasons/connectors-so#1aesd0o": ["つまり", "[結局|けっきょく]"],
  // [車|くるま] が あります ね。 ＿＿、 お[父|とう]さん は もう [帰|かえ]って いる ん です ね。 (と いう こと は)
  "n2-reasons/connectors-so#7fc2ma": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // [車|くるま] が ある ね。 ＿＿、 お[父|とう]さん は もう [帰|かえ]って いる ん だ ね。 (と いう こと は)
  "n2-reasons/connectors-so#1kcb7b2": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // [今日|きょう] は [十日|とおか] です。 ＿＿、 [試験|しけん] は もう [来週|らいしゅう] です ね。 (と いう こと は)
  "n2-reasons/connectors-so#l2jfrc": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // [今日|きょう] は [十日|とおか] だ。 ＿＿、 [試験|しけん] は もう [来週|らいしゅう] だ ね。 (と いう こと は)
  "n2-reasons/connectors-so#95ud6e": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // [兄|あに] も [姉|あね] も [来|こ]られない。 ＿＿、 [私|わたし]たち [二人|ふたり] だけ だ ね。 (と いう こと は)
  "n2-reasons/connectors-so#hngm30": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // [兄|あに] も [姉|あね] も [来|こ]られません。 ＿＿、 [私|わたし]たち [二人|ふたり] だけ です ね。 (と いう こと は)
  "n2-reasons/connectors-so#1tmq6fi": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // この [時計|とけい] は [五分|ごふん] [遅|おく]れて いる。 ＿＿、 バス は もう [出|で]た ん だ。 (と いう こと は)
  "n2-reasons/connectors-so#19mfwsz": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // この [時計|とけい] は [五分|ごふん] [遅|おく]れて います。 ＿＿、 バス は もう [出|で]た ん です。 (と いう こと は)
  "n2-reasons/connectors-so#1h9ruut": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // ＿＿、 [会議|かいぎ] は まだ [始|はじ]まらない の？ (と いう こと は)
  "n2-reasons/connectors-so#1mw6mx2": ["って こと は", "つまり", "そう する と", "と する と", "と なる と", "じゃあ", "それ なら", "じゃ", "では", "それ じゃ", "それ では", "なら"],
  // ＿＿、 コーヒー を [飲|の]む [時間|じかん] が ある って こと だ ね。 ([要|よう]するに)
  "n2-reasons/connectors-so#3bz3kq": ["つまり", "[結局|けっきょく]"],
  // [毎日|まいにち] [練習|れんしゅう] した ＿＿ が あって、 [大会|たいかい] で [勝|か]てた。 (かい)
  "n2-reasons/kai-ga-aru#ux3gov": ["[成果|せいか]"],
  // [毎日|まいにち] [練習|れんしゅう] した ＿＿ が あって、 [大会|たいかい] で [勝|か]てました。 (かい)
  "n2-reasons/kai-ga-aru#ok1zww": ["[成果|せいか]"],
  // [努力|どりょく] の ＿＿ が あって、 [夢|ゆめ] だった [会社|かいしゃ] に [入|はい]れました。 (かい)
  "n2-reasons/kai-ga-aru#rlbblt": ["[成果|せいか]"],
  // [努力|どりょく] の ＿＿ が あって、 [夢|ゆめ] だった [会社|かいしゃ] に [入|はい]れた。 (かい)
  "n2-reasons/kai-ga-aru#s9grpy": ["[成果|せいか]"],
  // [夜|よる] [遅|おそ]く まで [勉強|べんきょう] した ＿＿ が あって、 [合格|ごうかく] できた。 (かい)
  "n2-reasons/kai-ga-aru#i42qh6": ["[成果|せいか]"],
  // [薬|くすり] を [飲|の]んだ ＿＿ も なく、 [熱|ねつ] が [下|さ]がりません でした。 (かい)
  "n2-reasons/kai-ga-aru#17ucwme": ["[効果|こうか]"],
  // [薬|くすり] を [飲|の]んだ ＿＿ も なく、 [熱|ねつ] が [下|さ]がらなかった。 (かい)
  "n2-reasons/kai-ga-aru#httacp": ["[効果|こうか]"],
  // ＿＿ [田中|たなか]-さん、 よく [知|し]って います ね。 (さすが)
  "n2-reasons/dake-atte#1n3ci74": ["さすが は", "やっぱり", "やはり"],
  // ＿＿ [田中|たなか]-さん、 よく [知|し]って いる ね。 (さすが)
  "n2-reasons/dake-atte#t421q0": ["さすが は", "やっぱり", "やはり"],
  // Occasions, order and change (unit 二十二)
  // [昨日|きのう]、 [五年|ごねん]＿＿ [兄|あに] に [会|あ]った。 (ぶり に)
  "n2-time/irai-buri#18x1wtd": ["ぶり で"],
  // [昨日|きのう]、 [五年|ごねん]＿＿ [兄|あに] に [会|あ]いました。 (ぶり に)
  "n2-time/irai-buri#1dekavv": ["ぶり で"],
  // [三日|みっか]＿＿ [晴|は]れて、 [洗濯物|せんたくもの] が よく [乾|かわ]いた。 (ぶり に)
  "n2-time/irai-buri#gaa266": ["ぶり で"],
  // [三日|みっか]＿＿ [晴|は]れて、 [洗濯物|せんたくもの] が よく [乾|かわ]きました。 (ぶり に)
  "n2-time/irai-buri#774mua": ["ぶり で"],
  // [週末|しゅうまつ] は、 ＿＿ [家族|かぞく] みんな で ご[飯|はん] を [食|た]べました。 ([久|ひさ]しぶり に)
  "n2-time/irai-buri#18mgvqr": ["[久々|ひさびさ] に"],
  // [週末|しゅうまつ] は、 ＿＿ [家族|かぞく] みんな で ご[飯|はん] を [食|た]べた。 ([久|ひさ]しぶり に)
  "n2-time/irai-buri#1qlp1c8": ["[久々|ひさびさ] に"],
  // [十年|じゅうねん]＿＿ [北海道|ほっかいどう] へ [帰|かえ]ったら、 [町|まち] が [全然|ぜんぜん] [違|ちが]って いた。 (ぶり に)
  "n2-time/irai-buri#msgn6t": ["ぶり で"],
  // [十年|じゅうねん]＿＿ [北海道|ほっかいどう] へ [帰|かえ]ったら、 [町|まち] が [全然|ぜんぜん] [違|ちが]って いました。 (ぶり に)
  "n2-time/irai-buri#z0x5mu": ["ぶり で"],
  // [健太|けんた]-くん！ ＿＿！ ([久|ひさ]しぶり)
  "n2-time/irai-buri#zq8bi9": ["お[久|ひさ]しぶり", "[久々|ひさびさ]"],
  // ベル が [鳴|な]る か [鳴|な]らない ＿＿、 [学生|がくせい]たち は [教室|きょうしつ] を [出|で]て いった。 (か の うち に)
  "n2-time/ka-nai-ka#16jrmrr": ["うち に"],
  // ベル が [鳴|な]る か [鳴|な]らない ＿＿、 [学生|がくせい]たち は [教室|きょうしつ] を [出|で]て いきました。 (か の うち に)
  "n2-time/ka-nai-ka#behvpa": ["うち に"],
  // 「いただきます」 と [言|い]う か [言|い]わない ＿＿、 [子供|こども]たち は [食|た]べ[始|はじ]めました。 (か の うち に)
  "n2-time/ka-nai-ka#1ab7157": ["うち に"],
  // 「いただきます」 と [言|い]う か [言|い]わない ＿＿、 [子供|こども]たち は [食|た]べ[始|はじ]めた。 (か の うち に)
  "n2-time/ka-nai-ka#pjh4xc": ["うち に"],
  // [映画|えいが] が [終|お]わる か [終|お]わらない ＿＿、 [前|まえ] の [人|ひと] が [立|た]った。 (か の うち に)
  "n2-time/ka-nai-ka#1er9g0e": ["うち に"],
  // [映画|えいが] が [終|お]わる か [終|お]わらない ＿＿、 [前|まえ] の [人|ひと] が [立|た]ちました。 (か の うち に)
  "n2-time/ka-nai-ka#13g3ek7": ["うち に"],
  // [電話|でんわ] を [切|き]った か [切|き]らない ＿＿、 また [電話|でんわ] が かかって きた。 (か の うち に)
  "n2-time/ka-nai-ka#7fm4xl": ["うち に"],
  // [電話|でんわ] を [切|き]った か [切|き]らない ＿＿、 また [電話|でんわ] が かかって きました。 (か の うち に)
  "n2-time/ka-nai-ka#18kmdje": ["うち に"],
  // [駅|えき] に [着|つ]く か [着|つ]かない ＿＿、 [電車|でんしゃ] が [来|き]た。 (か の うち に)
  "n2-time/ka-nai-ka#120v4a7": ["うち に"],
  // [学校|がっこう] に [行|い]く ＿＿、 [雨|あめ] が [降|ふ]って きた。 ([途中|とちゅう] で)
  "n2-time/tochuu-de#19ca21p": ["[途中|とちゅう] に", "[道|みち] で"],
  // [学校|がっこう] に [行|い]く ＿＿、 [雨|あめ] が [降|ふ]って きました。 ([途中|とちゅう] で)
  "n2-time/tochuu-de#11dcyfi": ["[途中|とちゅう] に", "[道|みち] で"],
  // [駅|えき] へ [向|む]かう ＿＿、 [忘|わす]れ[物|もの] に [気|き]づきました。 ([途中|とちゅう] で)
  "n2-time/tochuu-de#1tb7bbw": ["[途中|とちゅう] に", "[道|みち] で"],
  // [駅|えき] へ [向|む]かう ＿＿、 [忘|わす]れ[物|もの] に [気|き]づいた。 ([途中|とちゅう] で)
  "n2-time/tochuu-de#psy9dk": ["[途中|とちゅう] に", "[道|みち] で"],
  // [家|いえ] に [帰|かえ]る ＿＿、 [新|あたら]しい [喫茶店|きっさてん] が ある。 ([途中|とちゅう] に)
  "n2-time/tochuu-de#m6yq3l": ["[道|みち] に"],
  // [家|いえ] に [帰|かえ]る ＿＿、 [新|あたら]しい [喫茶店|きっさてん] が あります。 ([途中|とちゅう] に)
  "n2-time/tochuu-de#j3472r": ["[道|みち] に"],
  // みなさん の [意見|いけん] を [聞|き]き ＿＿、 [計画|けいかく] を [進|すす]めます。 (つつ)
  "n2-time/tsutsu#1l6gaaj": ["ながら"],
  // みんな の [意見|いけん] を [聞|き]き ＿＿、 [計画|けいかく] を [進|すす]める。 (つつ)
  "n2-time/tsutsu#1ff7xu8": ["ながら"],
  // [体|からだ] に [悪|わる]い と [知|し]り ＿＿、 [毎晩|まいばん] ラーメン を [食|た]べて しまう。 (つつ も)
  "n2-time/tsutsu#1vmw2nr": ["つつ", "ながら も", "ながら"],
  // [体|からだ] に [悪|わる]い と [知|し]り ＿＿、 [毎晩|まいばん] ラーメン を [食|た]べて しまいます。 (つつ も)
  "n2-time/tsutsu#jf3age": ["つつ", "ながら も", "ながら"],
  // [悪|わる]い と [思|おも]い ＿＿、 [妹|いもうと] の [日記|にっき] を [読|よ]んで しまいました。 (つつ も)
  "n2-time/tsutsu#1r9zlhm": ["つつ", "ながら も", "ながら"],
  // [悪|わる]い と [思|おも]い ＿＿、 [妹|いもうと] の [日記|にっき] を [読|よ]んで しまった。 (つつ も)
  "n2-time/tsutsu#ku0ac8": ["つつ", "ながら も", "ながら"],
  // [早|はや]く [寝|ね]よう と [思|おも]い ＿＿、 [三時|さんじ] まで [映画|えいが] を [見|み]て しまった。 (つつ)
  "n2-time/tsutsu#fq7kwy": ["つつ も", "ながら も", "ながら"],
  // [早|はや]く [寝|ね]よう と [思|おも]い ＿＿、 [三時|さんじ] まで [映画|えいが] を [見|み]て しまいました。 (つつ)
  "n2-time/tsutsu#188ww9c": ["つつ も", "ながら も", "ながら"],
  // [大変|たいへん] だ と [言|い]い ＿＿、 [彼女|かのじょ] は [楽|たの]しそう だ。 (つつ も)
  "n2-time/tsutsu#eyu54g": ["つつ", "ながら も", "ながら"],
  // [大変|たいへん] だ と [言|い]い ＿＿、 [彼女|かのじょ] は [楽|たの]しそう です。 (つつ も)
  "n2-time/tsutsu#1542g7o": ["つつ", "ながら も", "ながら"],
  // [弟|おとうと] は [文句|もんく] を [言|い]い ＿＿、 [手伝|てつだ]って くれた。 (ながら も)
  "n2-time/tsutsu#tn15c2": ["ながら", "つつ も", "つつ"],
  // [弟|おとうと] は [文句|もんく] を [言|い]い ＿＿、 [手伝|てつだ]って くれました。 (ながら も)
  "n2-time/tsutsu#gedphp": ["ながら", "つつ も", "つつ"],
  // [運動|うんどう] しない と いけない と [思|おも]い ＿＿、 [今日|きょう] も [何|なに] も しなかった よ。 (つつ)
  "n2-time/tsutsu#6rufm": ["つつ も", "ながら も", "ながら"],
  // [暖|あたた]かく なる に＿＿、 [花見|はなみ] の [客|きゃく] が [増|ふ]えて きた。 (したがって)
  "n2-time/ni-shitagatte#x4pg9i": ["したがい", "つれて", "つれ", "[伴|ともな]って", "[伴|ともな]い"],
  // [暖|あたた]かく なる に＿＿、 [花見|はなみ] の [客|きゃく] が [増|ふ]えて きました。 (したがって)
  "n2-time/ni-shitagatte#4l4eyp": ["したがい", "つれて", "つれ", "[伴|ともな]って", "[伴|ともな]い"],
  // [仕事|しごと] が [増|ふ]える に＿＿、 [休|やす]み が [少|すく]なく なりました。 (したがって)
  "n2-time/ni-shitagatte#o6mdzp": ["したがい", "つれて", "つれ", "[伴|ともな]って", "[伴|ともな]い"],
  // [仕事|しごと] が [増|ふ]える に＿＿、 [休|やす]み が [少|すく]なく なった。 (したがって)
  "n2-time/ni-shitagatte#i0u7el": ["したがい", "つれて", "つれ", "[伴|ともな]って", "[伴|ともな]い"],
  // [北|きた] へ [行|い]く に＿＿、 [雪|ゆき] が [深|ふか]く なる。 (したがって)
  "n2-time/ni-shitagatte#1qotnge": ["したがい", "つれて", "つれ"],
  // [北|きた] へ [行|い]く に＿＿、 [雪|ゆき] が [深|ふか]く なります。 (したがって)
  "n2-time/ni-shitagatte#p4xui8": ["したがい", "つれて", "つれ"],
  // [説明書|せつめいしょ] に ＿＿、 テーブル を [作|つく]った。 ([従|したが]って)
  "n2-time/ni-shitagatte#bwqgrh": ["[従|したが]い", "[沿|そ]って"],
  // [説明書|せつめいしょ] に ＿＿、 テーブル を [作|つく]りました。 ([従|したが]って)
  "n2-time/ni-shitagatte#1xd1np1": ["[従|したが]い", "[沿|そ]って"],
  // [生活|せいかつ] が [便利|べんり] に なる に＿＿、 [歩|ある]く [人|ひと] が [減|へ]った。 ([伴|ともな]って)
  "n2-time/ni-shitagatte#3o7mq2": ["[伴|ともな]い", "つれて", "つれ", "したがって", "したがい"],
  // [生活|せいかつ] が [便利|べんり] に なる に＿＿、 [歩|ある]く [人|ひと] が [減|へ]りました。 ([伴|ともな]って)
  "n2-time/ni-shitagatte#12mmx8e": ["[伴|ともな]い", "つれて", "つれ", "したがって", "したがい"],
  // [客|きゃく] が [増|ふ]える に＿＿、 [店|みせ] が にぎやか に なった。 (つれて)
  "n2-time/ni-shitagatte#1tbwes3": ["つれ", "したがって", "したがい", "[伴|ともな]って", "[伴|ともな]い"],
  // うん。 [説明書|せつめいしょ] に ＿＿ [作|つく]った よ。 ([従|したが]って)
  "n2-time/ni-shitagatte#16rmwr2": ["[従|したが]い", "[沿|そ]って"],
  // この [写真|しゃしん] を [見|み]る に＿＿、 [楽|たの]しかった [旅行|りょこう] を [思|おも]い[出|だ]す。 (つけ)
  "n2-time/ni-tsuke#asvlgb": ["つけて"],
  // この [写真|しゃしん] を [見|み]る に＿＿、 [楽|たの]しかった [旅行|りょこう] を [思|おも]い[出|だ]します。 (つけ)
  "n2-time/ni-tsuke#1ygj2lq": ["つけて"],
  // [彼女|かのじょ] の [歌|うた] を [聞|き]く に＿＿、 [素晴|すば]らしい [歌手|かしゅ] だ と [思|おも]う。 (つけ)
  "n2-time/ni-tsuke#1tbe8": ["つけて"],
  // [彼女|かのじょ] の [歌|うた] を [聞|き]く に＿＿、 [素晴|すば]らしい [歌手|かしゅ] だ と [思|おも]います。 (つけ)
  "n2-time/ni-tsuke#1yvalql": ["つけて"],
  // [母|はは] の [手紙|てがみ] を [読|よ]む に＿＿、 [早|はや]く [国|くに] に [帰|かえ]りたく なります。 (つけ)
  "n2-time/ni-tsuke#9eeyfo": ["つけて"],
  // [母|はは] の [手紙|てがみ] を [読|よ]む に＿＿、 [早|はや]く [国|くに] に [帰|かえ]りたく なる。 (つけ)
  "n2-time/ni-tsuke#1rkzwqy": ["つけて"],
  // [将来|しょうらい] の こと を [考|かんが]える に＿＿、 [不安|ふあん] に なる。 (つけ)
  "n2-time/ni-tsuke#1150dz3": ["つけて"],
  // [将来|しょうらい] の こと を [考|かんが]える に＿＿、 [不安|ふあん] に なります。 (つけ)
  "n2-time/ni-tsuke#1da9091": ["つけて"],
  // [祖母|そぼ] は [何|なに]か に＿＿ [電話|でんわ] を くれる。 (つけ)
  "n2-time/ni-tsuke#1t6lv5y": ["つけて"],
  // [祖母|そぼ] は [何|なに]か に＿＿ [電話|でんわ] を くれます。 (つけ)
  "n2-time/ni-tsuke#eo9yxs": ["つけて"],
  // [先輩|せんぱい] は [何|なに]か に＿＿ [私|わたし] を [助|たす]けて くれました。 (つけて)
  "n2-time/ni-tsuke#1lt2xiy": ["つけ"],
  // [先輩|せんぱい] は [何|なに]か に＿＿ [私|わたし] を [助|たす]けて くれた。 (つけて)
  "n2-time/ni-tsuke#1005bd": ["つけ"],
  // [隣|となり] の [人|ひと] は [何|なに]か に＿＿ [文句|もんく] を [言|い]って くる。 (つけて)
  "n2-time/ni-tsuke#1jnw1n": ["つけ"],
  // [隣|となり] の [人|ひと] は [何|なに]か に＿＿ [文句|もんく] を [言|い]って きます。 (つけて)
  "n2-time/ni-tsuke#iqgh0t": ["つけ"],
  // この [歌|うた] を [聞|き]く に＿＿、 [父|ちち] を [思|おも]い[出|だ]す。 (つけ)
  "n2-time/ni-tsuke#1yroklw": ["つけて"],
  // うん。 [何|なに]か に＿＿ [野菜|やさい] を [送|おく]って くれる ん だ。 (つけて)
  "n2-time/ni-tsuke#mryzyc": ["つけ"],
};
