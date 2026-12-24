import { jlpt } from "@/content/jlpt";
import type { Lesson } from "@/content/types";

export const n3More: Lesson[] = [
  {
    slug: "connectors-then",
    title: "And then, and so: すると, そうすると and そこで",
    mark: "すると・そこで",
    summary: "Open a second sentence with what happened next, what follows from it, or what someone did about it.",
    source: "Bunpro, “すると”, “そうすると” and “そこで”; JLPT Sensei, “そうすると”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei has no entry for すると or そこで, and lists そうすると at N2."),
    blocks: [
      {
        type: "idea",
        text: "These words open a second sentence: **すると** says what happened next, **そうすると** says what follows (“do that and …”, “in that case …”), and **そこで** says what someone did about the situation.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Connector", "What comes after it", "Example"],
        rows: [
          ["すると", "Something that happened, or that you found", "ドア を [開|あ]けた。 すると、 [猫|ねこ] が いた。"],
          ["そうすると", "The result, or your conclusion", "ここ を [押|お]します。 そうすると、 [開|あ]きます。"],
          ["そこで", "What someone decided to do", "お[金|かね] が なかった。 そこで、 [働|はたら]いた。"],
        ],
      },
      {
        type: "text",
        text: "すると is the と of [押|お]すと[開|あ]く, moved to the start of its own sentence. In a story it brings in an event nobody in the first sentence was steering: a discovery, a reaction, something that starts by itself. It belongs mostly to stories and writing; people chatting say そうしたら or そしたら, or join the two halves with たら.",
      },
      {
        type: "text",
        text: "そうすると can look ahead, so it goes well with advice and instructions; そうすれば and そうしたら work there too. It also draws a conclusion from what you've just heard: “so that means …”. そこで needs a situation and a deliberate step taken because of it. For a plain result nobody chose (it rained, so it got cold), use だから.",
      },
      { type: "link", href: "/learn/n4-conditions/to-natural", label: "〜と", text: "The と inside すると: whenever A, B." },
      { type: "heading", text: "すると: and then, what happened" },
      {
        type: "examples",
        items: [
          {
            jp: "[朝|あさ]、 カーテン を [開|あ]けた。 {すると}、 [外|そと] は [雪|ゆき] だった。",
            en: "In the morning I opened the curtains, and there was snow outside.",
            alt: "[朝|あさ]、 カーテン を [開|あ]けました。 {すると}、 [外|そと] は [雪|ゆき] でした。",
          },
          {
            jp: "[古|ふる]い [箱|はこ] を [開|あ]けました。 {すると}、 [中|なか] に [祖母|そぼ] の [写真|しゃしん] が ありました。",
            en: "I opened an old box, and inside I found a photo of my grandmother.",
            alt: "[古|ふる]い [箱|はこ] を [開|あ]けた。 {すると}、 [中|なか] に [祖母|そぼ] の [写真|しゃしん] が あった。",
          },
          {
            jp: "[電気|でんき] を [消|け]した。 {すると}、 [隣|となり] の [部屋|へや] から [変|へん] な [音|おと] が [聞|き]こえて きた。",
            en: "I turned off the light, and just then a strange noise came from the next room.",
            alt: "[電気|でんき] を [消|け]しました。 {すると}、 [隣|となり] の [部屋|へや] から [変|へん] な [音|おと] が [聞|き]こえて きました。",
          },
          {
            jp: "[猫|ねこ] の [名前|なまえ] を [呼|よ]びました。 {すると}、 [猫|ねこ] は すぐ に [走|はし]って きました。",
            en: "I called the cat's name, and it came running at once.",
            alt: "[猫|ねこ] の [名前|なまえ] を [呼|よ]んだ。 {すると}、 [猫|ねこ] は すぐ に [走|はし]って きた。",
          },
        ],
      },
      { type: "heading", text: "そうすると: do that and, in that case" },
      {
        type: "examples",
        items: [
          {
            jp: "[毎日|まいにち] [一時間|いちじかん] [歩|ある]いて ください。 {そうすると}、 [夜|よる] よく [眠|ねむ]れます よ。",
            en: "Walk for an hour a day. Do that and you'll sleep well at night.",
            alt: "[毎日|まいにち] [一時間|いちじかん] [歩|ある]いて。 {そうすると}、 [夜|よる] よく [眠|ねむ]れる よ。",
          },
          {
            jp: "[次|つぎ] の [角|かど] を [右|みぎ] に [曲|ま]がって ください。 {そうすると}、 [橋|はし] が [見|み]えます よ。",
            en: "Turn right at the next corner. When you do, you'll see a bridge.",
            alt: "[次|つぎ] の [角|かど] を [右|みぎ] に [曲|ま]がって。 {そうすると}、 [橋|はし] が [見|み]える よ。",
          },
          {
            jp: "[会議|かいぎ] は [三時|さんじ] に [終|お]わります。 {そうすると}、 [四時|よじ] の [電車|でんしゃ] に [乗|の]れます ね。",
            en: "The meeting finishes at three. So that means we can catch the four o'clock train.",
            alt: "[会議|かいぎ] は [三時|さんじ] に [終|お]わる。 {そうすると}、 [四時|よじ] の [電車|でんしゃ] に [乗|の]れる ね。",
          },
          {
            jp: "[明日|あした] は [兄|あに] も [来|く]る。 {そうすると}、 [全部|ぜんぶ] で [六人|ろくにん] だ ね。",
            en: "My brother's coming tomorrow as well. So that makes six of us altogether.",
            alt: "[明日|あした] は [兄|あに] も [来|き]ます。 {そうすると}、 [全部|ぜんぶ] で [六人|ろくにん] です ね。",
          },
        ],
      },
      { type: "heading", text: "そこで: so, what someone did about it" },
      {
        type: "examples",
        items: [
          {
            jp: "[道|みち] が [分|わ]からなく なった。 {そこで}、 [近|ちか]く の [店|みせ] で [聞|き]いて みた。",
            en: "I lost my way. So I tried asking at a nearby shop.",
            alt: "[道|みち] が [分|わ]からなく なりました。 {そこで}、 [近|ちか]く の [店|みせ] で [聞|き]いて みました。",
          },
          {
            jp: "[雪|ゆき] で [電車|でんしゃ] が [止|と]まって しまいました。 {そこで}、 タクシー で [会社|かいしゃ] に [向|む]かいました。",
            en: "The trains stopped because of the snow. So I set off for work by taxi.",
            alt: "[雪|ゆき] で [電車|でんしゃ] が [止|と]まって しまった。 {そこで}、 タクシー で [会社|かいしゃ] に [向|む]かった。",
          },
          {
            jp: "お[客|きゃく]さん が [減|へ]って いた。 {そこで}、 [店長|てんちょう] は [新|あたら]しい メニュー を [考|かんが]えた。",
            en: "The number of customers was falling. So the manager came up with a new menu.",
            alt: "お[客|きゃく]さん が [減|へ]って いました。 {そこで}、 [店長|てんちょう] は [新|あたら]しい メニュー を [考|かんが]えました。",
          },
          {
            jp: "[来月|らいげつ]、 [町|まち] の お[祭|まつ]り が あります。 {そこで}、 みなさん に お[願|ねが]い が あります。",
            en: "Next month we have the town festival. And that brings me to a favour I'd like to ask of you all.",
            note: "In speeches and announcements, そこで leads from the situation to a request or a question.",
          },
        ],
      },
      {
        type: "pair",
        title: "It happened, or you did it",
        a: { jp: "[妹|いもうと] が [泣|な]き[出|だ]した。 {すると}、 [犬|いぬ] が [来|き]た。", en: "My little sister burst into tears. And then the dog came over." },
        b: { jp: "[妹|いもうと] が [泣|な]き[出|だ]した。 {そこで}、 [犬|いぬ] を [連|つ]れて きた。", en: "My little sister burst into tears. So I fetched the dog." },
        diff: "すると reports what happened next: the dog came by itself. そこで reports a decision: someone saw the tears and did something about them. The second sentence changes to fit.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Your own decision isn't すると",
        text: "✗ お[金|かね]がなかった。すると、[私|わたし]はアルバイトを[始|はじ]めた (meaning “so I decided to get a job”) ✓ お[金|かね]がなかった。そこで、[私|わたし]はアルバイトを[始|はじ]めた. A step you took on purpose takes そこで (or だから). すると is for what happens without your deciding it.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "[明日|あした] の バス、 [何時|なんじ] に [出|で]る の？", en: "What time does the bus leave tomorrow?" },
          { speaker: "Tom", jp: "[八時|はちじ] だ よ。 [駅|えき] まで [一時間|いちじかん] かかる ね。", en: "At eight. It takes an hour to get to the station." },
          { speaker: "Mika", jp: "{そうすると}、 [七時|しちじ] に は [家|いえ] を [出|で]ない と。", en: "So that means we'll have to leave the house by seven." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "すると or そこで? “I looked behind me, and my father was standing there”: [後|うし]ろを[見|み]た。＿、[父|ちち]が[立|た]っていた。",
            answers: ["すると"],
            explanation: "You found him there; you didn't decide it. That's すると.",
          },
          {
            prompt: "すると or そこで? “There was nothing in the fridge. So I went shopping”: [冷蔵庫|れいぞうこ]に[何|なに]もなかった。＿、[買|か]い[物|もの]に[行|い]った。",
            answers: ["そこで"],
            explanation: "A situation, then what you did about it: そこで.",
          },
          {
            prompt: "そこで or そうすると? “Please press this button. When you do, the light comes on”: このボタンを[押|お]してください。＿、[電気|でんき]がつきます。",
            answers: ["そうすると"],
            explanation: "The result of doing what you're told: そうすると.",
          },
          {
            prompt: "そこで or そうすると? “The shop closes at six. So that means we've only got an hour”: [店|みせ]は[六時|ろくじ]に[閉|し]まります。＿、[一時間|いちじかん]しかありませんね。",
            answers: ["そうすると"],
            explanation: "You're working out what it means, not saying what you did: そうすると.",
          },
          {
            prompt: "Fix it, using そこで (you decided to do it): [宿題|しゅくだい]が[難|むずか]しかった。すると、[私|わたし]は[先生|せんせい]に[聞|き]くことにした。",
            answers: ["[宿題|しゅくだい] が [難|むずか]しかった。 そこで、 [私|わたし] は [先生|せんせい] に [聞|き]く こと に した。"],
            explanation: "[聞|き]くことにした is your own decision, so it follows そこで.",
          },
        ],
      },
    ],
  },
  {
    slug: "connectors-but",
    title: "But then, by the way, and the reason is: ところが, ところで and なぜなら",
    mark: "ところが・ところで",
    summary: "Turn a story against what was expected, change the subject, or give your reason in a sentence of its own.",
    source: "Bunpro, “ところが”, “ところで” and “なぜなら〜から”; JLPT Sensei, “ところが”, “ところで” and “なぜなら”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "Three words that open a sentence: **ところが** (“but then …”) brings a fact that goes against what you'd expect, **ところで** (“by the way”) changes the subject, and **なぜなら** (“the reason is …”) gives a reason and closes it with **から**.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Connector", "What comes after it", "Example"],
        rows: [
          ["ところが", "A fact you didn't expect", "[薬|くすり] を [飲|の]んだ。 ところが、 [熱|ねつ] が [上|あ]がった。"],
          ["ところで", "A new subject, often a question", "ところで、 お[兄|にい]さん は お[元気|げんき] です か？"],
          ["なぜなら", "A reason that ends in から", "なぜなら、 [安|やす]い から だ。"],
        ],
      },
      {
        type: "text",
        text: "ところが is stronger than でも: it says “you'd think so, and yet”. What follows is a fact, usually something that has happened, never your wish, request or plan. So “it's expensive, but I want to go again” takes でも: [高|たか]い。でも、また[行|い]きたい.",
      },
      {
        type: "text",
        text: "なぜなら belongs to writing, speeches and careful explanations. The sentence it opens should close its reason with からだ or からです (んです is heard too). In conversation, people say だって, or というのは, or just give the reason with から.",
      },
      { type: "link", href: "/learn/n4-conditions/kedo", label: "けど", text: "The everyday but." },
      { type: "link", href: "/learn/n3-relations/to-iu-no-wa", label: "というのは", text: "That's because …, a little softer." },
      { type: "heading", text: "ところが: but then" },
      {
        type: "examples",
        items: [
          {
            jp: "[天気予報|てんきよほう] は [晴|は]れ と [言|い]って いた。 {ところが}、 [朝|あさ] から ずっと [雨|あめ] だった。",
            en: "The forecast said sunshine. But no, it rained all day from the morning on.",
            alt: "[天気予報|てんきよほう] は [晴|は]れ と [言|い]って いました。 {ところが}、 [朝|あさ] から ずっと [雨|あめ] でした。",
          },
          {
            jp: "いつも より [早|はや]く [家|いえ] を [出|で]ました。 {ところが}、 バス が [来|こ]なくて、 [会議|かいぎ] に [遅|おく]れて しまいました。",
            en: "I left home earlier than usual. And yet the bus didn't come, and I ended up late for the meeting.",
            alt: "いつも より [早|はや]く [家|いえ] を [出|で]た。 {ところが}、 バス が [来|こ]なくて、 [会議|かいぎ] に [遅|おく]れて しまった。",
          },
          {
            jp: "[有名|ゆうめい] な [店|みせ] だ から、 [楽|たの]しみ に して いた。 {ところが}、 [全然|ぜんぜん] おいしくなかった。",
            en: "It's a famous place, so I was looking forward to it. But the food turned out not to be good at all.",
            alt: "[有名|ゆうめい] な [店|みせ] だ から、 [楽|たの]しみ に して いました。 {ところが}、 [全然|ぜんぜん] おいしくなかった です。",
          },
          {
            jp: "みんな [青|あお] チーム が [勝|か]つ と [思|おも]って いた。 {ところが}、 [最後|さいご] に [負|ま]けて しまった。",
            en: "Everyone thought the blue team would win. And then, right at the end, they lost.",
            alt: "みんな [青|あお] チーム が [勝|か]つ と [思|おも]って いました。 {ところが}、 [最後|さいご] に [負|ま]けて しまいました。",
          },
        ],
      },
      { type: "heading", text: "ところで: by the way" },
      {
        type: "examples",
        items: [
          {
            jp: "[今日|きょう] は [寒|さむ]い です ね。 {ところで}、 [冬休|ふゆやす]み は どこ か に [行|い]きます か？",
            en: "It's cold today, isn't it? By the way, are you going anywhere over the winter holidays?",
            alt: "[今日|きょう] は [寒|さむ]い ね。 {ところで}、 [冬休|ふゆやす]み は どこ か に [行|い]く？",
          },
          {
            jp: "この ケーキ、 おいしい ね。 {ところで}、 [新|あたら]しい [仕事|しごと] は どう？",
            en: "This cake's good. By the way, how's the new job?",
            alt: "この ケーキ、 おいしい です ね。 {ところで}、 [新|あたら]しい [仕事|しごと] は どう です か？",
          },
          {
            jp: "[会議|かいぎ] の [準備|じゅんび] は [終|お]わりました よ。 {ところで}、 [山田|やまだ]-さん は [今日|きょう] お[休|やす]み です か？",
            en: "Everything's ready for the meeting. By the way, is Yamada-san off today?",
            alt: "[会議|かいぎ] の [準備|じゅんび] は [終|お]わった よ。 {ところで}、 [山田|やまだ]-さん は [今日|きょう] お[休|やす]み？",
          },
          {
            jp: "レポート、 [読|よ]んだ よ。 よく できて いた。 {ところで}、 [来週|らいしゅう] の [金曜日|きんようび] は [暇|ひま]？",
            en: "I read your report. It was good. By the way, are you free next Friday?",
            alt: "レポート、 [読|よ]みました よ。 よく できて いました。 {ところで}、 [来週|らいしゅう] の [金曜日|きんようび] は [暇|ひま] です か？",
          },
        ],
      },
      { type: "heading", text: "なぜなら: the reason is" },
      {
        type: "examples",
        items: [
          {
            jp: "[私|わたし] は この [町|まち] が [好|す]き です。 {なぜなら}、 [人|ひと] が みんな [優|やさ]しい から です。",
            en: "I like this town. The reason is that everyone here is kind.",
            alt: "[私|わたし] は この [町|まち] が [好|す]き だ。 {なぜなら}、 [人|ひと] が みんな [優|やさ]しい から だ。",
          },
          {
            jp: "[今年|ことし] は [旅行|りょこう] に [行|い]かない。 {なぜなら}、 [貯金|ちょきん] を [始|はじ]めた から だ。",
            en: "I'm not going on any trips this year. That's because I've started saving.",
            alt: "[今年|ことし] は [旅行|りょこう] に [行|い]きません。 {なぜなら}、 [貯金|ちょきん] を [始|はじ]めた から です。",
          },
          {
            jp: "[外国|がいこく] の [言葉|ことば] を [習|なら]う の は [大切|たいせつ] だ。 {なぜなら}、 [違|ちが]う [考|かんが]え[方|かた] が [分|わ]かる から だ。",
            en: "Learning a foreign language matters. The reason is that you come to understand other ways of thinking.",
            alt: "[外国|がいこく] の [言葉|ことば] を [習|なら]う の は [大切|たいせつ] です。 {なぜなら}、 [違|ちが]う [考|かんが]え[方|かた] が [分|わ]かる から です。",
          },
          {
            jp: "[彼|かれ] の [話|はなし] は [信|しん]じられません。 {なぜなら}、 [前|まえ] に も うそ を [言|い]った から です。",
            en: "I can't believe what he says. The reason is that he's lied before.",
            alt: "[彼|かれ] の [話|はなし] は [信|しん]じられない。 {なぜなら}、 [前|まえ] に も うそ を [言|い]った から だ。",
          },
        ],
      },
      {
        type: "pair",
        title: "One kana apart",
        a: { jp: "[新|あたら]しい スマホ を [買|か]った ん だ。 {ところが}、 すぐ [壊|こわ]れちゃった。", en: "I bought a new phone. And would you believe it, it broke straight away." },
        b: { jp: "[新|あたら]しい スマホ を [買|か]った ん だ。 {ところで}、 [明日|あした]、 [暇|ひま]？", en: "I bought a new phone. By the way, are you free tomorrow?" },
        diff: "The second sentence differs on purpose, to show the two jobs. ところが stays on the subject and turns it round; ところで drops the subject and starts another.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Only facts after ところが, and から after なぜなら",
        text: "✗ この[本|ほん]は[長|なが]いです。ところが、[読|よ]んでみてください ✓ この[本|ほん]は[長|なが]いです。でも、[読|よ]んでみてください. A request, a wish or a plan can't follow ところが. And close a reason you open: なぜなら、[忙|いそが]しいからです, not just なぜなら、[忙|いそが]しいです.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "[昨日|きのう] の [試合|しあい]、 どう だった？", en: "How was yesterday's match?" },
          { speaker: "Kenta", jp: "[最初|さいしょ] は [勝|か]って いた ん だ。 {ところが}、 [雨|あめ] で [中止|ちゅうし] に なっちゃった。", en: "We were winning at first. But then it got called off because of the rain." },
          { speaker: "Aya", jp: "それ は [残念|ざんねん] だった ね。 {ところで}、 [宿題|しゅくだい] は もう [出|だ]した？", en: "That's a shame. By the way, have you handed in your homework yet?" },
          { speaker: "Kenta", jp: "あ…", en: "Oh…" },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "ところが or ところで? “Nice café, isn't it? By the way, did you read my email?”: いいカフェですね。＿、メールは[読|よ]みましたか？",
            answers: ["ところで"],
            explanation: "A new subject: ところで.",
          },
          {
            prompt: "ところが or ところで? “I went to the library to study. But it was closed”: [勉強|べんきょう]しに[図書館|としょかん]に[行|い]った。＿、[休|やす]みだった。",
            answers: ["ところが"],
            explanation: "The same subject, with a fact you didn't expect: ところが.",
          },
          {
            prompt: "In an essay, with the connector that ends in なら: “I don't take taxis. The reason is that they're expensive”: タクシーには[乗|の]らない。＿、[高|たか]いからだ。",
            answers: ["なぜなら"],
            explanation: "なぜなら opens the reason, and からだ closes it.",
          },
          {
            prompt: "Finish the reason, polite, ending in から + です (use [痛|いた]い): “I'm not going out today. That's because my head hurts”: [今日|きょう]は[出|で]かけません。なぜなら、[頭|あたま]が＿。",
            answers: ["[痛|いた]い から です"],
            explanation: "なぜなら… is closed with からです.",
          },
          {
            prompt: "Fix it, with でも: [仕事|しごと]は[大変|たいへん]です。ところが、[続|つづ]けたいです。",
            answers: ["[仕事|しごと] は [大変|たいへん] です。 でも、 [続|つづ]けたい です。"],
            explanation: "[続|つづ]けたい is a wish, and ところが only brings facts. でも takes both.",
          },
        ],
      },
    ],
  },
  {
    slug: "toori",
    title: "Exactly as: とおり and どおり",
    mark: "〜とおり",
    summary: "Say something is done just as you were told, or turns out just as you thought or planned.",
    source: "Bunpro, “とおり”; JLPT Sensei, “とおりに”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "X + **とおり(に)** says that something matches X exactly (“just as you said”, “the way I showed you”); joined straight onto a noun it becomes **どおり**: [予定|よてい]どおり, “as planned”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain non-past", "[私|わたし] が する とおり に"],
          ["Verb た form", "[習|なら]った とおり に"],
          ["Noun + の", "[説明|せつめい] の とおり に"],
          ["Noun, joined on: どおり", "[計画|けいかく]どおり に"],
          ["その, この, or [次|つぎ]の (“the following”)", "その とおり です"],
        ],
      },
      {
        type: "text",
        text: "とおり is a noun, so it behaves like one: とおりに before what you do, とおりの before another noun, とおりだ at the end. The に is often dropped before a comma. The verb in front is usually one of saying, showing, thinking or knowing: [言|い]う, [教|おし]える, [書|か]く, [見|み]る, [思|おも]う.",
      },
      {
        type: "text",
        text: "どおり goes with nouns that set something out in advance: [予定|よてい] (schedule), [約束|やくそく] (promise), [計画|けいかく] (plan), [時間|じかん] (time), and also いつも. Both [予定|よてい]どおりに and [予定|よてい]のとおりに are right, and the first is shorter and more common.",
      },
      { type: "link", href: "/learn/n4-seeming/you-mitai", label: "よう", text: "Like, in the same way as: a looser match." },
      { type: "heading", text: "After a verb: とおり" },
      {
        type: "examples",
        items: [
          {
            jp: "[母|はは] が [教|おし]えて くれた {とおり に} [作|つく]ったら、 おいしく できた。",
            en: "I made it exactly the way my mum had taught me, and it came out well.",
            alt: "[母|はは] が [教|おし]えて くれた {とおり に} [作|つく]ったら、 おいしく できました。",
          },
          {
            jp: "[私|わたし] が [言|い]う {とおり に} [書|か]いて ください。",
            en: "Please write exactly what I say.",
            alt: "[私|わたし] が [言|い]う {とおり に} [書|か]いて。",
          },
          {
            jp: "[思|おも]った {とおり}、 あの [映画|えいが] は [面白|おもしろ]くなかった。",
            en: "Just as I'd thought, that film was no good.",
            alt: "[思|おも]った {とおり}、 あの [映画|えいが] は [面白|おもしろ]くなかった です。",
          },
          {
            jp: "[初|はじ]めて [会|あ]った けど、 [彼女|かのじょ] は [思|おも]って いた {とおり} の [人|ひと] だった。",
            en: "It was the first time we'd met, but she was exactly the person I'd imagined.",
            alt: "[初|はじ]めて [会|あ]いました が、 [彼女|かのじょ] は [思|おも]って いた {とおり} の [人|ひと] でした。",
          },
        ],
      },
      { type: "heading", text: "After の, その and [次|つぎ]の" },
      {
        type: "examples",
        items: [
          {
            jp: "[地図|ちず] の {とおり に} [歩|ある]いた のに、 [道|みち] に [迷|まよ]って しまった。",
            en: "I went exactly the way the map said, and still got lost.",
            alt: "[地図|ちず] の {とおり に} [歩|ある]いた のに、 [道|みち] に [迷|まよ]って しまいました。",
          },
          {
            jp: "[説明書|せつめいしょ] の {とおり に} ボタン を [押|お]しました が、 [音|おと] が [出|で]ません。",
            en: "I pressed the buttons just as the manual says, but there's no sound.",
            alt: "[説明書|せつめいしょ] の {とおり に} ボタン を [押|お]した けど、 [音|おと] が [出|で]ない。",
          },
          {
            jp: "はい、 その {とおり} です。 [店|みせ] は [九時|くじ] から です。",
            en: "Yes, that's exactly right. The shop opens at nine.",
            alt: "うん、 その {とおり} だ よ。 [店|みせ] は [九時|くじ] から だ。",
          },
          {
            jp: "[明日|あした] の [予定|よてい] は [次|つぎ] の {とおり} です。",
            en: "Tomorrow's schedule is as follows.",
            note: "Common in notices and emails, before a list.",
          },
        ],
      },
      { type: "heading", text: "Joined to a noun: どおり" },
      {
        type: "examples",
        items: [
          {
            jp: "[電車|でんしゃ] は [時間|じかん]{どおり} に [着|つ]きました。",
            en: "The train arrived right on time.",
            alt: "[電車|でんしゃ] は [時間|じかん]{どおり} に [着|つ]いた。",
          },
          {
            jp: "[約束|やくそく]{どおり}、 [父|ちち] は [日曜日|にちようび] に [公園|こうえん] に [連|つ]れて いって くれた。",
            en: "Just as he'd promised, my dad took me to the park on Sunday.",
            alt: "[約束|やくそく]{どおり}、 [父|ちち] は [日曜日|にちようび] に [公園|こうえん] に [連|つ]れて いって くれました。",
          },
          {
            jp: "[会議|かいぎ] は [予定|よてい]{どおり} [三時|さんじ] に [始|はじ]まります。",
            en: "The meeting will start at three as planned.",
            alt: "[会議|かいぎ] は [予定|よてい]{どおり} [三時|さんじ] に [始|はじ]まる。",
          },
          {
            jp: "[休|やす]み の [日|ひ] も、 いつも{どおり} [七時|しちじ] に [起|お]きる。",
            en: "Even on my days off I get up at seven, the same as ever.",
            alt: "[休|やす]み の [日|ひ] も、 いつも{どおり} [七時|しちじ] に [起|お]きます。",
          },
        ],
      },
      {
        type: "pair",
        title: "Exactly, or like",
        a: { jp: "この [写真|しゃしん] の {とおり に} [描|か]いて ください。", en: "Please draw it exactly as it is in this photo." },
        b: { jp: "この [写真|しゃしん] の {よう に} [描|か]いて ください。", en: "Please draw it like this photo." },
        diff: "とおりに asks for a match: the same things in the same places. ように is looser: in that style, or something like it.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "どおり on a noun, とおり after a verb",
        text: "✗ [予定|よてい]とおりに[着|つ]いた ✓ [予定|よてい]どおりに[着|つ]いた (or [予定|よてい]のとおりに). ✗ [先生|せんせい]が[言|い]ったどおりに ✓ [先生|せんせい]が[言|い]ったとおりに. The と turns to ど only when a noun sits directly in front of it.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "この カレー、 おいしい！ どう やって [作|つく]った の？", en: "This curry's delicious! How did you make it?" },
          { speaker: "Kenta", jp: "[箱|はこ] に [書|か]いて ある {とおり に} [作|つく]った だけ だ よ。", en: "I just made it the way it says on the box." },
          { speaker: "Aya", jp: "ほんと？ [私|わたし] が [作|つく]る と、 いつも まずく なる ん だ けど。", en: "Really? When I make it, it always turns out awful." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With とおり (use [聞|き]く): “It was just as I'd heard: a beautiful town”: ＿、きれいな[町|まち]でした。",
            answers: ["[聞|き]いた とおり", "[聞|き]いた とおり の", "[聞|き]いて いた とおり", "[聞|き]いて いた とおり の"],
            explanation: "The た form + とおり: [聞|き]いたとおり, “just as I heard”.",
          },
          {
            prompt: "Joined straight onto the noun (use [命令|めいれい], an order): “He did as he was ordered”: [彼|かれ]は＿やった。",
            answers: ["[命令|めいれい]どおり に", "[命令|めいれい]どおり"],
            explanation: "Straight after a noun, とおり becomes どおり: [命令|めいれい]どおりに.",
          },
          {
            prompt: "With とおり (use [見|み]せる): “Please do it exactly as I showed you”: [私|わたし]が＿やってください。",
            answers: ["[見|み]せた とおり に", "[見|み]せた とおり"],
            explanation: "[見|み]せる → [見|み]せた + とおりに.",
          },
          {
            prompt: "Polite, agreeing completely: “Yes, that's exactly right”: ええ、その＿。",
            answers: ["とおり です"],
            explanation: "そのとおりです, a set reply for “you're quite right”.",
          },
          {
            prompt: "Fix it: [仕事|しごと]は[計画|けいかく]とおりに[終|お]わった。",
            answers: [
              "[仕事|しごと] は [計画|けいかく]どおり に [終|お]わった。",
              "[仕事|しごと] は [計画|けいかく]どおり [終|お]わった。",
              "[仕事|しごと] は [計画|けいかく] の とおり に [終|お]わった。",
              "[仕事|しごと] は [計画|けいかく] の とおり [終|お]わった。",
              "[仕事|しごと] は [計画|けいかく] した とおり に [終|お]わった。",
              "[仕事|しごと] は [計画|けいかく] した とおり [終|お]わった。",
            ],
            explanation: "Directly on a noun it's どおり: [計画|けいかく]どおりに. With の in between it stays とおり.",
          },
        ],
      },
    ],
  },
  {
    slug: "kke",
    title: "What was it again?: っけ",
    mark: "〜っけ",
    summary: "Ask about something you knew and can't quite remember, out loud or to yourself.",
    source: "Bunpro, “っけ”; JLPT Sensei, “っけ”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**っけ** ends a question about something you once knew and are trying to remember, like “again” in “What was your name again?”",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Casual", "Polite"],
        rows: [
          ["Noun, な-adjective or question word", "[何|なん] だ っけ · [何|なん] だった っけ", "[何|なん] でした っけ"],
          ["Verb た form", "[言|い]った っけ", "[言|い]いました っけ"],
          ["い-adjective, past", "[高|たか]かった っけ", "[高|たか]かった です っけ"],
          ["Verb non-past + んだ", "[行|い]く ん だ っけ", "[行|い]く ん でした っけ"],
        ],
      },
      {
        type: "text",
        text: "っけ is spoken Japanese. It often follows a past form even when the fact is still true: [今日|きょう]は[何日|なんにち]だったっけ asks about today. The past is your memory (“what was it that I knew?”). You can say it to a friend, or mutter it to yourself.",
      },
      {
        type: "text",
        text: "It says you had the information once, so don't use it to ask something for the first time. でしたっけ and ましたっけ are fine with colleagues and people you know a little (ですっけ is heard too), but the tone stays relaxed: in a formal setting, ask a full question instead.",
      },
      { type: "link", href: "/learn/n4-seeming/kana", label: "かな", text: "I wonder: a guess, not a memory." },
      { type: "heading", text: "だっけ, でしたっけ: what was it?" },
      {
        type: "examples",
        items: [
          {
            jp: "あの [歌手|かしゅ] の [名前|なまえ]、 [何|なん] だ {っけ}？",
            en: "What's that singer's name again?",
            alt: "あの [歌手|かしゅ] の [名前|なまえ]、 [何|なん] でした {っけ}？",
          },
          {
            jp: "[次|つぎ] の テスト は いつ だ {っけ}？",
            en: "When's the next test again?",
            alt: "[次|つぎ] の テスト は いつ でした {っけ}？",
          },
          {
            jp: "[会議|かいぎ] は [何時|なんじ] から でした {っけ}？",
            en: "What time did you say the meeting starts?",
            alt: "[会議|かいぎ] は [何時|なんじ] から だ {っけ}？",
          },
          {
            jp: "[田中|たなか]-さん の [家|いえ] は どこ だ {っけ}？",
            en: "Where does Tanaka-san live again?",
            alt: "[田中|たなか]-さん の [家|いえ] は どこ でした {っけ}？",
          },
        ],
      },
      { type: "heading", text: "After a past form: did I …?" },
      {
        type: "examples",
        items: [
          {
            jp: "[部屋|へや] の [鍵|かぎ]、 かけた {っけ}？",
            en: "Did I lock the door to the room? I can't remember.",
            alt: "[部屋|へや] の [鍵|かぎ]、 かけました {っけ}？",
          },
          {
            jp: "[昨日|きのう] の [晩|ばん]ご[飯|はん]、 [何|なに] を [食|た]べた {っけ}？",
            en: "What did we have for dinner last night again?",
            alt: "[昨日|きのう] の [晩|ばん]ご[飯|はん]、 [何|なに] を [食|た]べました {っけ}？",
          },
          {
            jp: "[前|まえ] に どこ か で [会|あ]いました {っけ}？",
            en: "Have we met somewhere before? I'm trying to remember.",
            alt: "[前|まえ] に どこ か で [会|あ]った {っけ}？",
          },
          {
            jp: "この [店|みせ]、 こんなに [高|たか]かった {っけ}？",
            en: "Was this place always this expensive? I don't remember it like that.",
          },
        ],
      },
      { type: "heading", text: "んだっけ: what was the plan?" },
      {
        type: "examples",
        items: [
          {
            jp: "この [漢字|かんじ]、 どう [読|よ]む ん だ {っけ}？",
            en: "How do you read this kanji again?",
            alt: "この [漢字|かんじ]、 どう [読|よ]む ん でした {っけ}？",
          },
          {
            jp: "[明日|あした] は [誰|だれ] が [来|く]る ん だ {っけ}？",
            en: "Who was it that's coming tomorrow?",
            alt: "[明日|あした] は [誰|だれ] が [来|く]る ん でした {っけ}？",
          },
          {
            jp: "[次|つぎ] の [駅|えき] で [降|お]りる ん でした {っけ}？",
            en: "Was it the next station we're getting off at?",
            alt: "[次|つぎ] の [駅|えき] で [降|お]りる ん だ {っけ}？",
          },
          {
            jp: "[彼|かれ] は [納豆|なっとう] が [嫌|きら]い なん だ {っけ}？",
            en: "He doesn't like natto, was that it?",
            alt: "[彼|かれ] は [納豆|なっとう] が [嫌|きら]い なん でした {っけ}？",
            note: "After a noun or な-adjective, なんだっけ works too.",
          },
        ],
      },
      {
        type: "pair",
        title: "New to you, or forgotten",
        a: { jp: "お[誕生日|たんじょうび] は いつ {です か}？", en: "When's your birthday? (I don't know it.)" },
        b: { jp: "お[誕生日|たんじょうび] は いつ {でした っけ}？", en: "When was your birthday again? (You've told me before.)" },
        diff: "ですか simply asks. でしたっけ admits that you've been told and have forgotten, which is often the more considerate thing to say.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "んだ after a non-past verb",
        text: "✗ [来週|らいしゅう]、どこに[行|い]くっけ？ ✓ [来週|らいしゅう]、どこに[行|い]くんだっけ？ A plan that lies ahead takes んだ before っけ. A past verb takes っけ directly: どこに[行|い]ったっけ？ (“where did we go again?”). The everyday exception is ある and いる: テストあるっけ？ is common.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "ねえ、 [明日|あした] の [飲|の]み[会|かい]、 [何時|なんじ] から だ {っけ}？", en: "Hey, what time does tomorrow's do start again?" },
          { speaker: "Aya", jp: "[七時|しちじ] だ よ。 さっき も [言|い]った でしょ。", en: "Seven. I told you just now." },
          { speaker: "Kenta", jp: "ごめん、 ごめん。 で、 [店|みせ] は どこ だ {っけ}？", en: "Sorry, sorry. And where was the place again?" },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        text: "In stories and songs, っけ after a past form can also look back fondly rather than ask: よく[一緒|いっしょ]に[遊|あそ]んだっけ, “how we used to play together …”.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Casual, with っけ: “What was the name of that film again?”: あの[映画|えいが]の[名前|なまえ]は[何|なん]＿？",
            answers: ["だ っけ", "だった っけ", "て いう ん だ っけ", "と いう ん だ っけ"],
            explanation: "[何|なん] + だっけ (or だったっけ): you knew it once.",
          },
          {
            prompt: "Polite, with っけ: “How much was the ticket again?”: チケットはいくら＿？",
            answers: ["でした っけ", "です っけ", "しました っけ"],
            explanation: "The polite form is でしたっけ (ですっけ is heard too, and いくらしましたっけ works as well).",
            needsReview: "Whether ですっけ is common enough to accept beside でしたっけ.",
          },
          {
            prompt: "Casual, with っけ (use [置|お]く): “Where did I put my wallet again?”: [財布|さいふ]、どこに＿？",
            answers: ["[置|お]いた っけ", "[置|お]いた ん だ っけ", "[置|お]いた ん だった っけ"],
            explanation: "A past verb takes っけ directly: [置|お]いたっけ.",
          },
          {
            prompt: "Casual, with っけ (use [曲|ま]がる): “Which corner is it that we turn at again?”: どの[角|かど]を＿？",
            answers: ["[曲|ま]がる ん だ っけ", "[曲|ま]がる ん だった っけ"],
            explanation: "A non-past verb needs んだ first: [曲|ま]がるんだっけ.",
          },
          {
            prompt: "Fix it, with んだ (about a plan): [来月|らいげつ]、[誰|だれ]が[結婚|けっこん]するっけ？",
            answers: ["[来月|らいげつ]、 [誰|だれ] が [結婚|けっこん] する ん だ っけ？", "[来月|らいげつ]、 [誰|だれ] が [結婚|けっこん] する ん だった っけ？"],
            explanation: "する is non-past, so んだ goes in between: [結婚|けっこん]するんだっけ.",
          },
        ],
      },
    ],
  },
  {
    slug: "tsuide-ni",
    title: "While you're at it: ついでに",
    mark: "〜ついでに",
    summary: "Use one errand as the chance to do another.",
    source: "Bunpro, “ついでに”; JLPT Sensei, “ついでに”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A + **ついでに** + B: you're doing A anyway, and you use the chance to do B as well (“while I'm at it”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain non-past", "[出|で]かける ついで に"],
          ["Verb た form", "[出|で]かけた ついで に"],
          ["Noun of an activity + の", "[掃除|そうじ] の ついで に"],
          ["Nothing: a new clause or sentence", "ついで に、 これ も お[願|ねが]い します"],
        ],
      },
      {
        type: "text",
        text: "A is the main thing, and it would happen without B. B is the extra, and it's something you choose to do. With the non-past, you haven't done A yet ([行|い]くついでに, “when you go”); with the た form, A is done or you're already there ([行|い]ったついでに, “having gone”). In casual speech the の sometimes drops after an activity noun: [散歩|さんぽ]ついでに.",
      },
      {
        type: "text",
        text: "ながら is different: with ながら two things happen at the same moment, while with ついでに one trip or one effort covers both jobs, usually one after the other.",
      },
      { type: "link", href: "/learn/n4-plans/nagara", label: "ながら", text: "Two things at the same moment." },
      { type: "heading", text: "After a verb" },
      {
        type: "examples",
        items: [
          {
            jp: "コンビニ に [行|い]く {ついで に}、 この [手紙|てがみ] を [出|だ]して くれます か？",
            en: "Since you're going to the convenience store anyway, could you post this letter while you're at it?",
            alt: "コンビニ に [行|い]く {ついで に}、 この [手紙|てがみ] を [出|だ]して くれる？",
          },
          {
            jp: "[出張|しゅっちょう] で [京都|きょうと] に [行|い]った {ついで に}、 [有名|ゆうめい] な お[寺|てら] を [見|み]て きた。",
            en: "I was in Kyoto on business, so I took the chance to see a famous temple while I was at it.",
            alt: "[出張|しゅっちょう] で [京都|きょうと] に [行|い]った {ついで に}、 [有名|ゆうめい] な お[寺|てら] を [見|み]て きました。",
          },
          {
            jp: "お[茶|ちゃ] を [入|い]れる {ついで に}、 [私|わたし] の も [入|い]れて。",
            en: "If you're making yourself some tea, make me one while you're at it.",
            alt: "お[茶|ちゃ] を [入|い]れる {ついで に}、 [私|わたし] の も [入|い]れて ください。",
          },
          {
            jp: "[台所|だいどころ] を [掃除|そうじ] した {ついで に}、 [冷蔵庫|れいぞうこ] の [中|なか] も [片付|かたづ]けました。",
            en: "I was cleaning the kitchen, so I tidied up inside the fridge while I was at it.",
            alt: "[台所|だいどころ] を [掃除|そうじ] した {ついで に}、 [冷蔵庫|れいぞうこ] の [中|なか] も [片付|かたづ]けた。",
          },
        ],
      },
      { type: "heading", text: "After a noun + の" },
      {
        type: "examples",
        items: [
          {
            jp: "[買|か]い[物|もの] の {ついで に}、 [図書館|としょかん] で [本|ほん] を [借|か]りて きました。",
            en: "I was out shopping, so I borrowed some books from the library while I was at it.",
            alt: "[買|か]い[物|もの] の {ついで に}、 [図書館|としょかん] で [本|ほん] を [借|か]りて きた。",
          },
          {
            jp: "[散歩|さんぽ] の {ついで に}、 ごみ を [出|だ]して きて。",
            en: "You're going for a walk anyway, so put the rubbish out while you're at it.",
            alt: "[散歩|さんぽ] の {ついで に}、 ごみ を [出|だ]して きて ください。",
          },
          {
            jp: "[仕事|しごと] の {ついで に} [寄|よ]った だけ だ から、 すぐ [帰|かえ]る よ。",
            en: "I only dropped in because work brought me this way, so I won't stay long.",
            alt: "[仕事|しごと] の {ついで に} [寄|よ]った だけ です から、 すぐ [帰|かえ]ります よ。",
          },
          {
            jp: "[旅行|りょこう] の {ついで に}、 [大学|だいがく] の [友達|ともだち] に [会|あ]って きた。",
            en: "The trip was a chance to see a friend from university too, so I did.",
            alt: "[旅行|りょこう] の {ついで に}、 [大学|だいがく] の [友達|ともだち] に [会|あ]って きました。",
          },
        ],
      },
      { type: "heading", text: "On its own" },
      {
        type: "examples",
        items: [
          {
            jp: "スーパー に [行|い]く なら、 {ついで に} [牛乳|ぎゅうにゅう] も [買|か]って きて。",
            en: "If you're going to the supermarket, get some milk while you're at it.",
            alt: "スーパー に [行|い]く なら、 {ついで に} [牛乳|ぎゅうにゅう] も [買|か]って きて ください。",
          },
          {
            jp: "[窓|まど] を [洗|あら]った。 {ついで に}、 [車|くるま] も [洗|あら]った。",
            en: "I washed the windows. And while I was at it, I washed the car too.",
            alt: "[窓|まど] を [洗|あら]いました。 {ついで に}、 [車|くるま] も [洗|あら]いました。",
          },
          {
            jp: "ここ に お[名前|なまえ] を [書|か]いて ください。 {ついで に}、 [住所|じゅうしょ] も お[願|ねが]い します。",
            en: "Please write your name here. And your address too, while you're at it.",
          },
          {
            jp: "[駅前|えきまえ] で [昼|ひる]ご[飯|はん] を [食|た]べて、 {ついで に} [来週|らいしゅう] の [切符|きっぷ] も [買|か]って おいた。",
            en: "I had lunch by the station, and while I was there I got next week's tickets too.",
            alt: "[駅前|えきまえ] で [昼|ひる]ご[飯|はん] を [食|た]べて、 {ついで に} [来週|らいしゅう] の [切符|きっぷ] も [買|か]って おきました。",
          },
        ],
      },
      {
        type: "pair",
        title: "At the same moment, or on the same trip",
        a: { jp: "[買|か]い[物|もの] を し {ながら}、 [母|はは] に [電話|でんわ] した。", en: "I rang my mum while I was doing the shopping (phone in one hand)." },
        b: { jp: "[買|か]い[物|もの] の {ついで に}、 [母|はは] の [家|いえ] に [寄|よ]った。", en: "I was out shopping, so I dropped in at my mum's too." },
        diff: "Two different sentences on purpose, to show the two jobs. ながら: both at the same moment. ついでに: the shopping was the reason to go out, and the visit was the extra.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The extra is something you choose",
        text: "✗ [駅|えき]に[行|い]くついでに、[財布|さいふ]をなくした ✓ [駅|えき]に[行|い]くとき、[財布|さいふ]をなくした. Losing a wallet isn't an extra job you decided to do. ついでに needs a B you do on purpose; for something that just happened, use とき.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "ちょっと コンビニ に [行|い]って くる ね。", en: "I'm just popping to the convenience store." },
          { speaker: "Tom", jp: "じゃあ、 {ついで に} アイス [買|か]って きて。", en: "Get me an ice cream while you're there, then." },
          { speaker: "Mika", jp: "いい よ。 [何|なに] が いい？", en: "Sure. Which one do you want?" },
          { speaker: "Tom", jp: "チョコレート の。 あ、 パン も お[願|ねが]い！", en: "Chocolate. Oh, and some bread, please!" },
        ],
      },
      {
        type: "callout",
        kind: "culture",
        text: "ついでに tells people they're the extra. [近|ちか]くまで[来|き]たついでに[寄|よ]りました is fine to a friend, but someone you should have visited specially may not enjoy hearing it.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With ついでに (use [行|い]く): “When you go to the post office, get some stamps while you're at it”: [郵便局|ゆうびんきょく]に＿、[切手|きって]を[買|か]ってきて。",
            answers: ["[行|い]く ついで に", "[行|い]った ついで に", "[行|い]ったら ついで に", "[行|い]く なら ついで に"],
            explanation: "A verb goes straight before ついでに: [行|い]くついでに ([行|い]ったついでに, “once you're there”, works too).",
          },
          {
            prompt: "With ついでに, straight from the noun (use [洗濯|せんたく]): “I was doing the washing, so I washed the curtains too”: ＿、カーテンも[洗|あら]った。",
            answers: ["[洗濯|せんたく] の ついで に", "[洗濯|せんたく] ついで に"],
            explanation: "An activity noun takes の: [洗濯|せんたく]のついでに.",
          },
          {
            prompt: "ながら or ついでに? (use [聞|き]く): “I do my homework with music on”: [音楽|おんがく]を＿、[宿題|しゅくだい]をする。",
            answers: ["[聞|き]き ながら"],
            explanation: "Two things at the same moment: [聞|き]きながら.",
          },
          {
            prompt: "One word for “while you're at it”: “Could you open the window? And the door too, while you're at it”: [窓|まど]を[開|あ]けてください。＿、ドアもお[願|ねが]いします。",
            answers: ["ついで に"],
            explanation: "ついでに can stand on its own at the start of a sentence.",
          },
          {
            prompt: "Fix it (keeping ついでに): [犬|いぬ]の[散歩|さんぽ]ですついでに、パンを[買|か]った。",
            answers: [
              "[犬|いぬ] の [散歩|さんぽ] の ついで に、 パン を [買|か]った。",
              "[犬|いぬ] の [散歩|さんぽ] ついで に、 パン を [買|か]った。",
              "[犬|いぬ] の [散歩|さんぽ] を した ついで に、 パン を [買|か]った。",
              "[犬|いぬ] の [散歩|さんぽ] を する ついで に、 パン を [買|か]った。",
            ],
            explanation: "No です in between: a noun takes の, [散歩|さんぽ]のついでに.",
          },
        ],
      },
    ],
  },
  {
    slug: "ni-kakete",
    title: "From A through to B: から〜にかけて",
    mark: "〜にかけて",
    summary: "Mark a stretch of time or space without fixing exactly where it ends.",
    source: "Bunpro, “にかけて”; JLPT Sensei, “から〜にかけて” and “にかけて”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A **から** B **にかけて** covers a stretch of time or space that runs from A to somewhere around B: “from A through to B”, “between A and B”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Use", "Example"],
        rows: [
          ["Time から time にかけて", "[朝|あさ] から [昼|ひる] にかけて"],
          ["Place から place にかけて", "[九州|きゅうしゅう] から [大阪|おおさか] にかけて"],
          ["One time, leading into it", "[週末|しゅうまつ] にかけて"],
          ["Before a noun: にかけての", "[春|はる] から [夏|なつ] にかけて の [天気|てんき]"],
        ],
      },
      {
        type: "text",
        text: "まで names the end point: the shop is open until five, and then it isn't. にかけて leaves the edges soft, and what follows spreads over the stretch or comes up somewhere within it: rain, crowds, a season, something growing. So it suits weather reports, news and descriptions, and it's rare for opening hours and timetables.",
      },
      {
        type: "text",
        text: "Don't mix it up with にかけては (“when it comes to …”, praising someone's skill), a separate pattern.",
      },
      { type: "link", href: "/learn/particles/kara-made", label: "から〜まで", text: "From … to …, with an exact end." },
      { type: "heading", text: "Time" },
      {
        type: "examples",
        items: [
          {
            jp: "[今夜|こんや] から [明日|あした] の [朝|あさ] に{かけて}、 [強|つよ]い [雨|あめ] が [降|ふ]る でしょう。",
            en: "Heavy rain is expected from tonight through to tomorrow morning.",
            note: "でしょう is the forecaster's ending.",
          },
          {
            jp: "この [道|みち] は、 [夕方|ゆうがた] から [夜|よる] に{かけて} とても [混|こ]む。",
            en: "This road gets very busy from early evening on into the night.",
            alt: "この [道|みち] は、 [夕方|ゆうがた] から [夜|よる] に{かけて} とても [混|こ]みます。",
          },
          {
            jp: "[三月|さんがつ] の [終|お]わり から [四月|しがつ] に{かけて}、 [桜|さくら] が とても きれい です。",
            en: "From the end of March on into April, the cherry blossom is beautiful.",
            alt: "[三月|さんがつ] の [終|お]わり から [四月|しがつ] に{かけて}、 [桜|さくら] が とても きれい だ。",
          },
          {
            jp: "[週末|しゅうまつ] に{かけて}、 もっと [寒|さむ]く なる らしい よ。",
            en: "I hear it's going to get colder going into the weekend.",
          },
          {
            jp: "[夏|なつ] から [秋|あき] に{かけて} の [台風|たいふう] に [注意|ちゅうい] して ください。",
            en: "Please watch out for the typhoons that come between summer and autumn.",
          },
        ],
      },
      { type: "heading", text: "Space" },
      {
        type: "examples",
        items: [
          {
            jp: "[今|いま]、 [東京|とうきょう] から [大阪|おおさか] に{かけて}、 [雪|ゆき] が [降|ふ]って います。",
            en: "It's snowing at the moment all the way from Tokyo to Osaka.",
            alt: "[今|いま]、 [東京|とうきょう] から [大阪|おおさか] に{かけて}、 [雪|ゆき] が [降|ふ]って いる。",
          },
          {
            jp: "[駅|えき] から [公園|こうえん] に{かけて}、 [新|あたら]しい [店|みせ] が [増|ふ]えて きた。",
            en: "New shops have been springing up all along the way from the station to the park.",
            alt: "[駅|えき] から [公園|こうえん] に{かけて}、 [新|あたら]しい [店|みせ] が [増|ふ]えて きました。",
          },
          {
            jp: "[北海道|ほっかいどう] から [東北|とうほく] に{かけて}、 [今週|こんしゅう] は とても [寒|さむ]く なりそう です。",
            en: "It looks like being a very cold week from Hokkaido down into Tohoku.",
            alt: "[北海道|ほっかいどう] から [東北|とうほく] に{かけて}、 [今週|こんしゅう] は とても [寒|さむ]く なりそう だ。",
          },
          {
            jp: "この [山|やま] から [海|うみ] に{かけて}、 [昔|むかし] は [緑|みどり] が [多|おお]かった です。",
            en: "The whole stretch from this mountain down to the sea used to be full of greenery.",
            alt: "この [山|やま] から [海|うみ] に{かけて}、 [昔|むかし] は [緑|みどり] が [多|おお]かった。",
          },
        ],
      },
      {
        type: "pair",
        title: "Up to that point, or somewhere in that stretch",
        a: { jp: "[昨日|きのう] の [夜|よる] から [今朝|けさ] {まで}、 [雨|あめ] が [降|ふ]った。", en: "It rained from last night until this morning (and then it stopped)." },
        b: { jp: "[昨日|きのう] の [夜|よる] から [今朝|けさ] {にかけて}、 [雨|あめ] が [降|ふ]った。", en: "It rained between last night and this morning (at some point, or on and off)." },
        diff: "まで says the rain kept on up to its end point. にかけて only places it in that stretch of time, without saying exactly when it started or stopped.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Exact limits take まで",
        text: "✗ [銀行|ぎんこう]は[九時|くじ]から[三時|さんじ]にかけて[開|あ]いています ✓ [銀行|ぎんこう]は[九時|くじ]から[三時|さんじ]まで[開|あ]いています. Opening hours stop at a fixed time, so they need まで.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Forecaster", jp: "[今夜|こんや] から [明日|あした] に{かけて}、 [大雪|おおゆき] に なる でしょう。", en: "There will be heavy snow from tonight into tomorrow." },
          { speaker: "Mika", jp: "え、 [明日|あした] から [旅行|りょこう] な のに！", en: "What? But our trip starts tomorrow!" },
          { speaker: "Tom", jp: "[朝|あさ] の [電車|でんしゃ]、 [止|と]まる かも しれない ね。", en: "The morning trains might stop running." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "まで or にかけて? The whole stretch, with no exact end: “It's hottest from July on into August”: [七月|しちがつ]から[八月|はちがつ]＿、[一番|いちばん][暑|あつ]いです。",
            answers: ["にかけて"],
            explanation: "A season with soft edges: にかけて.",
          },
          {
            prompt: "まで or にかけて? “The library is open from ten to eight”: [図書館|としょかん]は[十時|じゅうじ]から[八時|はちじ]＿[開|あ]いています。",
            answers: ["まで"],
            explanation: "Opening hours have an exact end: まで.",
          },
          {
            prompt: "With にかけて (use [土曜日|どようび]): “The wind will get stronger from Friday into Saturday”: [金曜日|きんようび]＿、[風|かぜ]が[強|つよ]くなるでしょう。",
            answers: ["から [土曜日|どようび] にかけて"],
            explanation: "から + the far end + にかけて.",
          },
          {
            prompt: "With にかけて, before a noun: “These are photos from autumn through to winter”: これは[秋|あき]から[冬|ふゆ]＿[写真|しゃしん]です。",
            answers: ["にかけて の"],
            explanation: "Before a noun it takes の: にかけての[写真|しゃしん].",
          },
          {
            prompt: "Fix it (a timetable): [授業|じゅぎょう]は[一時|いちじ]から[二時|にじ]にかけてです。",
            answers: ["[授業|じゅぎょう] は [一時|いちじ] から [二時|にじ] まで です。", "[授業|じゅぎょう] は [一時|いちじ] から [二時|にじ] です。"],
            explanation: "A class ends at a fixed time, so it's まで.",
          },
        ],
      },
    ],
  },
  {
    slug: "ni-oite",
    title: "In, at and on, formally: において and における",
    mark: "において",
    summary: "Read and write the formal version of で: where or when something takes place, or in what area.",
    source: "Bunpro, “において・における”; JLPT Sensei, “において / における”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "Noun + **において** is a formal, mostly written “in, at, on”, for the place, time or area in which something happens or is true; before another noun it becomes **における**.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Use", "Example"],
        rows: [
          ["Noun + において", "[京都|きょうと] において [行|おこな]う"],
          ["Noun + における + noun", "[京都|きょうと] における [生活|せいかつ]"],
          ["With は or も", "[京都|きょうと] において は · [京都|きょうと] において も"],
        ],
      },
      {
        type: "text",
        text: "You'll meet it in news reports, notices, essays and speeches. In conversation the same job is done by で: [大阪|おおさか]で[行|おこな]われる. It fits events (a meeting, a tournament), periods (in any age) and areas (at work, in society), and it sounds out of place with everyday things: buying milk or meeting a friend takes で.",
      },
      {
        type: "text",
        text: "Before a noun, use における, or においての, which is less common. The everyday version is simply の: [日本|にほん]における[生活|せいかつ] is [日本|にほん]での[生活|せいかつ], or [日本|にほん]の[生活|せいかつ]. The area can be abstract, but for “about, concerning” a topic it's について or に[関|かん]して.",
      },
      { type: "link", href: "/learn/particles/de-place-means", label: "で", text: "The everyday word for where something happens." },
      { type: "link", href: "/learn/n3-relations/ni-tsuite", label: "について", text: "About a topic." },
      { type: "heading", text: "において: where, when, in what" },
      {
        type: "examples",
        items: [
          {
            jp: "[来年|らいねん] の [大会|たいかい] は [大阪|おおさか] に{おいて} [行|おこな]われます。",
            en: "Next year's tournament will be held in Osaka.",
          },
          {
            jp: "いつ の [時代|じだい] に{おいて} も、 [健康|けんこう] は [大切|たいせつ] な もの だ。",
            en: "In any age, good health is a precious thing.",
          },
          {
            jp: "[仕事|しごと] に{おいて} [一番|いちばん] [重要|じゅうよう] な の は、 [約束|やくそく] を [守|まも]る こと です。",
            en: "At work, what matters most is keeping your promises.",
          },
          {
            jp: "[今|いま] の [社会|しゃかい] に{おいて}、 ネット は [必要|ひつよう] な もの だ。",
            en: "In today's society, the internet is a necessity.",
          },
          {
            jp: "この [作家|さっか] は、 [外国|がいこく] に{おいて} も [有名|ゆうめい] です。",
            en: "This writer is famous abroad as well.",
          },
        ],
      },
      { type: "heading", text: "における: before a noun" },
      {
        type: "examples",
        items: [
          {
            jp: "これ は [日本|にほん] に{おける} [最初|さいしょ] の [地下鉄|ちかてつ] です。",
            en: "This is the first underground railway in Japan.",
          },
          {
            jp: "[会社|かいしゃ] に{おける} [敬語|けいご] の [使|つか]い[方|かた] を [習|なら]った。",
            en: "I learned how to use polite language in the workplace.",
          },
          {
            jp: "[北海道|ほっかいどう] に{おける} [冬|ふゆ] の [生活|せいかつ] について [発表|はっぴょう] しました。",
            en: "I gave a presentation on winter life in Hokkaido.",
          },
          {
            jp: "[人口|じんこう] が [減|へ]って いる こと は、 [現在|げんざい] の [日本|にほん] に{おける} [大|おお]きな [問題|もんだい] だ。",
            en: "The shrinking population is a major problem in present-day Japan.",
          },
        ],
      },
      {
        type: "pair",
        title: "To a friend, or on the notice",
        a: { jp: "[結婚式|けっこんしき] は [東京|とうきょう] の ホテル {で} [行|おこな]います。", en: "The wedding's at a hotel in Tokyo." },
        b: { jp: "[結婚式|けっこんしき] は [東京|とうきょう] の ホテル {において} [行|おこな]います。", en: "The wedding ceremony will be held at a hotel in Tokyo." },
        diff: "The facts are the same. で is what you'd say to anyone; において is the wording of an invitation or an announcement.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Before a noun, における",
        text: "✗ [日本|にほん]において[文化|ぶんか] (meaning “culture in Japan”) ✓ [日本|にほん]における[文化|ぶんか]. において leads to what happens or what is so; to describe a noun, change it to における. And keep both out of small talk: スーパーにおいて[牛乳|ぎゅうにゅう]を[買|か]った sounds like a police report.",
      },
      {
        type: "callout",
        kind: "culture",
        title: "Where you'll meet it",
        text: "Tournament posters, wedding invitations and official notices often name the place with において. You won't need to say it much, but you'll read it at school or at work, and in JLPT reading texts.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Formal, for で, with the word that turns into における before a noun: “The meeting will be held in Kyoto”: [会議|かいぎ]は[京都|きょうと]＿[行|おこな]われます。",
            answers: ["において"],
            explanation: "The formal で for the place of an event: において.",
          },
          {
            prompt: "Formal, with において as it goes before a noun: “the history of sport in Japan”: [日本|にほん]＿スポーツの[歴史|れきし]",
            answers: ["における", "において の"],
            explanation: "Before a noun: における (においての is possible too).",
          },
          {
            prompt: "で or において? To a friend: “Let's have lunch at that café”: あのカフェ＿[昼|ひる]ご[飯|はん]を[食|た]べよう。",
            answers: ["で"],
            explanation: "Everyday talk takes で. において would sound absurdly formal here.",
          },
          {
            prompt: "Formal, with において and も: “Good manners matter in sport as well”: スポーツ＿、マナーは[大切|たいせつ]だ。",
            answers: ["において も"],
            explanation: "も follows において: においても, “in … as well”.",
          },
          {
            prompt: "Fix it, in the same formal style (an essay title, “Marriage in present-day society”): [現在|げんざい]の[社会|しゃかい]において[結婚|けっこん]",
            answers: ["[現在|げんざい] の [社会|しゃかい] における [結婚|けっこん]", "[現在|げんざい] の [社会|しゃかい] において の [結婚|けっこん]"],
            explanation: "It describes the noun [結婚|けっこん], so it's における.",
          },
        ],
      },
    ],
  },
  {
    slug: "de-aru",
    title: "Written style: である and joining with the stem",
    mark: "である",
    summary: "Read essays, reports and stories: である for だ, and a bare verb stem where speech uses the て form.",
    source: "Bunpro, “である” and “連用形”",
    register: "plain",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei has no entry for である or for joining clauses with the stem."),
    blocks: [
      {
        type: "idea",
        text: "In essays, reports and books, **である** takes the place of だ and です, and clauses are often joined with the bare verb stem ([読|よ]み、) instead of the て form ([読|よ]んで、).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Spoken: noun or な-adjective +", "Written"],
        rows: [
          ["だ · です", "で ある"],
          ["だった · でした", "で あった"],
          ["だろう · でしょう", "で あろう"],
          ["じゃ ない", "で は ない"],
          ["で", "で あり"],
        ],
      },
      {
        type: "text",
        text: "である is で + ある, so it changes like ある. It goes after a noun or a な-adjective. Verbs and い-adjectives need nothing: written style just uses their plain forms ([行|い]く, [高|たか]い), though であろう can follow them, as だろう does. One thing だ can't do: である stands before a noun, as in [医者|いしゃ]である[父|ちち], “my father, who is a doctor”.",
      },
      {
        type: "text",
        text: "A text keeps one style from start to finish: です・ます, or だ・である. People hardly ever say である in conversation, though you may hear it in a lecture or a speech. This lesson is mainly for reading.",
      },
      { type: "link", href: "/learn/start/polite-and-casual", label: "です・だ", text: "The two spoken styles." },
      { type: "heading", text: "である, であった" },
      {
        type: "examples",
        items: [
          {
            jp: "[東京|とうきょう] は [日本|にほん] の [首都|しゅと] で {ある}。",
            en: "Tokyo is the capital of Japan.",
            note: "Spoken: [首都|しゅと]です, or [首都|しゅと]だよ.",
          },
          {
            jp: "[水|みず] は [人間|にんげん] にとって [必要|ひつよう] な もの で {ある}。",
            en: "Water is something human beings need.",
            note: "Spoken: [必要|ひつよう]なものです.",
          },
          {
            jp: "[昔|むかし]、 ここ は [小|ちい]さな [島|しま] で {あった}。",
            en: "Long ago, this was a small island.",
            note: "Spoken: [島|しま]でした, or [島|しま]だった.",
          },
          {
            jp: "この [町|まち] の [一番|いちばん] の [問題|もんだい] は、 [人口|じんこう] が [減|へ]って いる こと で {ある}。",
            en: "This town's biggest problem is that its population is shrinking.",
            note: "Spoken: [減|へ]っていることです.",
          },
        ],
      },
      { type: "heading", text: "であろう, and である before a noun" },
      {
        type: "examples",
        items: [
          {
            jp: "[来年|らいねん] も [厳|きび]しい [年|とし] に なる で {あろう}。",
            en: "Next year will probably be a hard one too.",
            note: "Spoken: なるでしょう, or なるだろう.",
          },
          {
            jp: "この [計画|けいかく] を [続|つづ]ける の は [無理|むり] で {あろう}。",
            en: "It is probably impossible to go on with this plan.",
            note: "Spoken: [無理|むり]でしょう.",
          },
          {
            jp: "[医者|いしゃ] で {ある} [父|ちち] は、 [休|やす]み の [日|ひ] も [忙|いそが]しい。",
            en: "My father, who is a doctor, is busy even on his days off.",
            note: "だ can't stand here. In speech it's [医者|いしゃ]の[父|ちち].",
          },
          {
            jp: "[留学生|りゅうがくせい] で {ある} [彼女|かのじょ] にとって、 [漢字|かんじ] は [大|おお]きな [問題|もんだい] だった。",
            en: "For her, as an international student, kanji were a big problem.",
          },
        ],
      },
      { type: "heading", text: "Joining with the stem" },
      {
        type: "text",
        text: "Take ます off the verb and put a comma: [起|お]きます → [起|お]き、. It means the same as the て form in a list or a sequence, and the last verb still carries the tense. い-adjectives use く ([寒|さむ]く、 for [寒|さむ]くて、), and である uses であり. する becomes し. Two more to recognise: ないで or なくて becomes 〜ず ([食|た]べず、), and ていて becomes 〜ており (negative 〜ておらず), since the い of いる is too short to stand alone.",
      },
      {
        type: "examples",
        items: [
          {
            jp: "[朝|あさ] [六時|ろくじ] に {[起|お]き}、 [駅|えき] まで [歩|ある]いた。",
            en: "I got up at six in the morning and walked to the station.",
            note: "Spoken: [起|お]きて.",
          },
          {
            jp: "[町|まち] の [人口|じんこう] は {[減|へ]り}、 [店|みせ] も [少|すく]なく なった。",
            en: "The town's population fell, and there were fewer shops too.",
            note: "Spoken: [減|へ]って.",
          },
          {
            jp: "[学生|がくせい] は この [本|ほん] を {[読|よ]み}、 レポート を [書|か]く。",
            en: "The students read this book and write a report.",
            note: "Spoken: [読|よ]んで.",
          },
          {
            jp: "この [島|しま] は、 [冬|ふゆ] は {[寒|さむ]く}、 [夏|なつ] は とても [暑|あつ]い。",
            en: "This island is cold in winter and very hot in summer.",
            note: "An い-adjective: [寒|さむ]くて in speech.",
          },
          {
            jp: "[彼女|かのじょ] は [医者|いしゃ] で {あり}、 [有名|ゆうめい] な [作家|さっか] で も ある。",
            en: "She is a doctor, and also a well-known writer.",
            note: "Spoken: [医者|いしゃ]で.",
          },
        ],
      },
      {
        type: "pair",
        title: "Said, or written",
        a: { jp: "これ は とても [大切|たいせつ] な [問題|もんだい] {だ よ}。", en: "This is a really important issue. (said to a friend)" },
        b: { jp: "これ は とても [大切|たいせつ] な [問題|もんだい] {で ある}。", en: "This is a very important issue. (in an essay)" },
        diff: "The meaning is the same. だよ speaks to a listener, as です does in polite speech; である states it on paper, to no one in particular.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not after an い-adjective or a verb",
        text: "✗ この[問題|もんだい]は[難|むずか]しいである ✓ この[問題|もんだい]は[難|むずか]しい. ✗ [人口|じんこう]が[増|ふ]えるである ✓ [人口|じんこう]が[増|ふ]える. They're already in plain style. (のである, the written のだ, can follow them: [難|むずか]しいのである, “the fact is, it's difficult”.)",
      },
      {
        type: "callout",
        kind: "culture",
        title: "The cat who said である",
        text: "Natsume Sōseki's novel of 1905–06, *I Am a Cat*, is called 『わがはいは[猫|ねこ]である』 in Japanese. The joke is in the style: わがはい is a pompous old “I”, and である belongs in learned writing, so a stray cat introduces itself like a professor.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Put です into である style: [彼|かれ]は[有名|ゆうめい]な[歌手|かしゅ]です。 → [彼|かれ]は[有名|ゆうめい]な[歌手|かしゅ]＿。",
            answers: ["で ある"],
            explanation: "です or だ after a noun becomes である.",
          },
          {
            prompt: "である style, past: “Long ago, this school was a hospital”: [昔|むかし]、この[学校|がっこう]は[病院|びょういん]＿。",
            answers: ["で あった"],
            explanation: "だった becomes であった.",
          },
          {
            prompt: "Written style, joined with the stem (use [開|あ]ける): “I opened the window and looked outside”: [窓|まど]を＿、[外|そと]を[見|み]た。",
            answers: ["[開|あ]け"],
            explanation: "[開|あ]けます without ます: [開|あ]け、 for [開|あ]けて、.",
          },
          {
            prompt: "Written style, joined with the stem (use [飲|の]む): “I drank some coffee and went to work”: コーヒーを＿、[会社|かいしゃ]に[行|い]った。",
            answers: ["[飲|の]み"],
            explanation: "[飲|の]みます without ます: [飲|の]み、 for [飲|の]んで、.",
          },
          {
            prompt: "Fix it (plain written style): この[仕事|しごと]は[忙|いそが]しいである。",
            answers: ["この [仕事|しごと] は [忙|いそが]しい。", "この [仕事|しごと] は [忙|いそが]しい の で ある。"],
            explanation: "An い-adjective is already plain, so it needs no である: [忙|いそが]しい. (With の it's possible: [忙|いそが]しいのである.)",
          },
        ],
      },
    ],
  },
  {
    slug: "stem-komu",
    title: "Into, and deep into: stem + こむ",
    mark: "〜[込|こ]む",
    summary: "Read and use a family of compound verbs: jump in, write in, be deep in thought, sign up, be convinced, feel down.",
    source: "Bunpro, “込む ①” and “込む ②”; JLPT Sensei, “込む”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A verb stem + **[込|こ]む** makes a new verb: either the action goes **into** something ([飛|と]び[込|こ]む, jump in), or someone gets **deep into** it and stays there ([考|かんが]え[込|こ]む, be lost in thought).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Verb stem +", "Meaning", "Example"],
        rows: [
          ["[込|こ]む: into", "go in, or put something in", "[書|か]き[込|こ]む"],
          ["[込|こ]む: deep into", "do it so deeply or so long that you don't come out of it", "[話|はな]し[込|こ]む"],
        ],
      },
      {
        type: "text",
        text: "The result is a う-verb: [飛|と]び[込|こ]みます, [飛|と]び[込|こ]んで, [飛|と]び[込|こ]んだ. The place you end up in takes に: [川|かわ]に[飛|と]び[込|こ]む.",
      },
      {
        type: "text",
        text: "Only certain verbs take [込|こ]む, so treat it as a clue for reading and learn each compound as a word. With verbs of moving, putting and writing it usually means “into”. With thinking, talking, believing and sitting it usually means “deep into”.",
      },
      { type: "heading", text: "Into" },
      {
        type: "examples",
        items: [
          {
            jp: "[暑|あつ]かった ので、 みんな で [川|かわ] に [飛|と]び{[込|こ]みました}。",
            en: "It was hot, so we all jumped into the river.",
            alt: "[暑|あつ]かった から、 みんな で [川|かわ] に [飛|と]び{[込|こ]んだ}。",
          },
          {
            jp: "ここ に お[名前|なまえ] と ご[住所|じゅうしょ] を [書|か]き{[込|こ]んで} ください。",
            en: "Please fill in your name and address here.",
          },
          {
            jp: "ドア が [閉|し]まる [前|まえ] に、 [急|いそ]いで [電車|でんしゃ] に [乗|の]り{[込|こ]んだ}。",
            en: "I hurried and got myself onto the train before the doors closed.",
            alt: "ドア が [閉|し]まる [前|まえ] に、 [急|いそ]いで [電車|でんしゃ] に [乗|の]り{[込|こ]みました}。",
          },
          {
            jp: "この [図書館|としょかん] に は、 [食|た]べ[物|もの] を [持|も]ち{[込|こ]めません}。",
            en: "You can't bring food into this library.",
            alt: "この [図書館|としょかん] に は、 [食|た]べ[物|もの] を [持|も]ち{[込|こ]めない} よ。",
          },
        ],
      },
      { type: "heading", text: "Deep into" },
      {
        type: "examples",
        items: [
          {
            jp: "[駅|えき] で [昔|むかし] の [友達|ともだち] に [会|あ]って、 [二時間|にじかん] も [話|はな]し{[込|こ]んで} しまいました。",
            en: "I met an old friend at the station, and we got so deep in conversation that two hours went by.",
            alt: "[駅|えき] で [昔|むかし] の [友達|ともだち] に [会|あ]って、 [二時間|にじかん] も [話|はな]し{[込|こ]んで} しまった。",
          },
          {
            jp: "[彼|かれ] は [窓|まど] の [前|まえ] で [何|なに]か [考|かんが]え{[込|こ]んで} いる。",
            en: "He's standing at the window, lost in thought about something.",
            alt: "[彼|かれ] は [窓|まど] の [前|まえ] で [何|なに]か [考|かんが]え{[込|こ]んで} います。",
          },
          {
            jp: "[祖母|そぼ] は その うそ を [本当|ほんとう] だ と [信|しん]じ{[込|こ]んで} います。",
            en: "My grandmother completely believes that lie: there's no talking her out of it.",
            alt: "[祖母|そぼ] は その うそ を [本当|ほんとう] だ と [信|しん]じ{[込|こ]んで} いる。",
          },
          {
            jp: "[疲|つか]れて、 [階段|かいだん] に [座|すわ]り{[込|こ]んで} しまった。",
            en: "I was so tired that I sank down on the stairs and stayed there.",
            alt: "[疲|つか]れて、 [階段|かいだん] に [座|すわ]り{[込|こ]んで} しまいました。",
          },
        ],
      },
      { type: "heading", text: "Three to learn as words" },
      {
        type: "text",
        text: "In these common verbs you can't work out the meaning from the parts: [申|もう]し[込|こ]む (apply, sign up), [思|おも]い[込|こ]む (be convinced, usually wrongly) and [落|お]ち[込|こ]む (feel down).",
      },
      {
        type: "examples",
        items: [
          {
            jp: "[夏|なつ] の キャンプ に [申|もう]し{[込|こ]みました}。",
            en: "I've signed up for the summer camp.",
            alt: "[夏|なつ] の キャンプ に [申|もう]し{[込|こ]んだ}。",
          },
          {
            jp: "[試験|しけん] に [落|お]ちて、 [弟|おとうと] は とても [落|お]ち{[込|こ]んで} いる。",
            en: "My brother failed the exam, and he's really down about it.",
            alt: "[試験|しけん] に [落|お]ちて、 [弟|おとうと] は とても [落|お]ち{[込|こ]んで} います。",
          },
          {
            jp: "[会議|かいぎ] は [三時|さんじ] から だ と [思|おも]い{[込|こ]んで} いました。",
            en: "I was convinced the meeting was at three (but I'd got it wrong).",
            alt: "[会議|かいぎ] は [三時|さんじ] から だ と [思|おも]い{[込|こ]んで} いた。",
          },
        ],
      },
      { type: "link", href: "/learn/n3-states/stem-kiru", label: "[切|き]る and [上|あ]げる after a stem", text: "Other verbs that join a stem: all the way, and finished." },
      {
        type: "pair",
        title: "Thinking, or convinced",
        a: { jp: "[今日|きょう] は [日曜日|にちようび] だ と {[思|おも]って} いた。", en: "I thought it was Sunday today." },
        b: { jp: "[今日|きょう] は [日曜日|にちようび] だ と {[思|おも]い[込|こ]んで} いた。", en: "I'd got it into my head that it was Sunday today." },
        diff: "[思|おも]う is simply what you thought. [思|おも]い[込|こ]む says you never doubted it, and it usually turns out to be wrong.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The stem, and only some verbs",
        text: "✗ プールに[飛|と]ぶ[込|こ]む ✓ プールに[飛|と]び[込|こ]む. [込|こ]む follows the stem. And it isn't a free “into”: “walk into the room” is [部屋|へや]に[歩|ある]いて[入|はい]る, not [部屋|へや]に[歩|ある]き[込|こ]む ([歩|ある]き[込|こ]む means putting in a lot of walking, as in training). If you haven't met a compound, look it up before you use it.",
      },
      {
        type: "callout",
        kind: "tip",
        text: "On its own, こむ usually means “get crowded”, and is mostly written [混|こ]む: [電車|でんしゃ]が[混|こ]んでいる. In these compounds the kanji is always [込|こ].",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "[元気|げんき] が ない ね。 どう した の？", en: "You don't seem your usual self. What's wrong?" },
          { speaker: "Kenta", jp: "[昨日|きのう] の [試合|しあい] で [負|ま]けて、 [落|お]ち{[込|こ]んで} いる ん だ。", en: "We lost yesterday's match, and I'm feeling low about it." },
          { speaker: "Aya", jp: "そっか。 でも、 [来月|らいげつ] も [大会|たいかい] が ある よ ね？", en: "I see. But there's another tournament next month, isn't there?" },
          { speaker: "Kenta", jp: "うん。 もう [申|もう]し{[込|こ]んだ}。", en: "Yeah. I've already signed up." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Casual past, with [込|こ]む (use [運|はこ]ぶ): “We carried the new desks into the classroom”: [新|あたら]しい[机|つくえ]を[教室|きょうしつ]に＿。",
            answers: ["[運|はこ]び[込|こ]んだ"],
            explanation: "The stem [運|はこ]び + [込|こ]んだ: carried in.",
          },
          {
            prompt: "With [込|こ]む, て form (use [眠|ねむ]る): “I was so tired that I fell fast asleep on the bus”: [疲|つか]れて、バスの[中|なか]で＿しまった。",
            answers: ["[眠|ねむ]り[込|こ]んで"],
            explanation: "The stem [眠|ねむ]り + [込|こ]んで: deep into sleep.",
          },
          {
            prompt: "Polite past, with the [込|こ]む verb for “apply, sign up”: “I've signed up for a cookery class”: [料理|りょうり][教室|きょうしつ]に＿。",
            answers: ["[申|もう]し[込|こ]みました"],
            explanation: "[申|もう]し[込|こ]む is one to learn as a word. What you sign up for takes に.",
          },
          {
            prompt: "With [込|こ]む, て form (use [思|おも]う): “I'd convinced myself the shop was closed, but it was open”: [店|みせ]は[休|やす]みだと＿いたが、[開|あ]いていた。",
            answers: ["[思|おも]い[込|こ]んで"],
            explanation: "[思|おも]い[込|こ]んでいた: you were sure, and you were wrong.",
          },
          {
            prompt: "Fix it (“It started raining, so I dived into a nearby café”): [雨|あめ]が[降|ふ]ってきたので、[近|ちか]くの[喫茶店|きっさてん]に[飛|と]ぶ[込|こ]んだ。",
            answers: ["[雨|あめ] が [降|ふ]って きた ので、 [近|ちか]く の [喫茶店|きっさてん] に [飛|と]び[込|こ]んだ。"],
            explanation: "[込|こ]む follows the stem: [飛|と]び[込|こ]んだ.",
          },
        ],
      },
    ],
  },
  {
    slug: "stem-gatai",
    title: "Hard to believe, hard to forgive: stem + がたい",
    mark: "〜がたい",
    summary: "Say, rather formally, that you can hardly bring yourself to believe, forgive, forget or accept something.",
    source: "Bunpro, “がたい”; JLPT Sensei, “がたい”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A verb stem + **がたい** says something is next to impossible for you to do in your mind or heart: hard to believe, hard to forgive, hard to forget.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb stem", "[信|しん]じがたい"],
          ["する noun + し", "[理解|りかい] しがたい"],
          ["Before a noun", "[信|しん]じがたい [話|はなし]"],
          ["と は + [言|い]う", "[簡単|かんたん] だ と は [言|い]いがたい"],
        ],
      },
      {
        type: "text",
        text: "がたい ends in い and behaves like an い-adjective, though you'll mostly meet it before a noun or at the end of a sentence. It keeps to a small group of verbs: believing, understanding, imagining, accepting, forgiving, forgetting, saying, giving something up.",
      },
      {
        type: "text",
        text: "It's a fairly formal word, at home in writing, news and speeches. In conversation people usually say [信|しん]じられない, [許|ゆる]せない or [忘|わす]れられない instead. とは[言|い]いがたい is a careful way to disagree (“you could hardly call it …”), and とは[言|い]いにくい is a softer way to say the same.",
      },
      { type: "link", href: "/learn/n4-seeming/yasui-nikui", label: "やすい and にくい", text: "Easy and hard to do, in everyday life." },
      { type: "heading", text: "がたい: you can hardly bring yourself to" },
      {
        type: "examples",
        items: [
          {
            jp: "それ は [信|しん]じ{がたい} [話|はなし] です。",
            en: "That's a story I find very hard to believe.",
            alt: "それ は [信|しん]じ{がたい} [話|はなし] だ。",
          },
          {
            jp: "[人|ひと] の お[金|かね] を [盗|ぬす]む の は、 [許|ゆる]し{がたい} こと だ。",
            en: "Stealing other people's money is unforgivable.",
            alt: "[人|ひと] の お[金|かね] を [盗|ぬす]む の は、 [許|ゆる]し{がたい} こと です。",
          },
          {
            jp: "あの [夏|なつ] の [旅行|りょこう] は、 [忘|わす]れ{がたい} [思|おも]い[出|で] に なりました。",
            en: "That summer trip has become a memory I'll find it hard ever to forget.",
            alt: "あの [夏|なつ] の [旅行|りょこう] は、 [忘|わす]れ{がたい} [思|おも]い[出|で] に なった。",
          },
          {
            jp: "[電気|でんき] の ない [生活|せいかつ] は、 [想像|そうぞう] し{がたい}。",
            en: "Life without electricity is hard to imagine.",
            alt: "[電気|でんき] の ない [生活|せいかつ] は、 [想像|そうぞう] し{がたい} です。",
          },
          {
            jp: "[古|ふる]い [時計|とけい] だ が、 [祖母|そぼ] に もらった [物|もの] な ので [捨|す]て{がたい}。",
            en: "It's an old watch, but my grandmother gave it to me, so I can't bring myself to throw it away.",
          },
        ],
      },
      { type: "heading", text: "とは[言|い]いがたい: you could hardly call it" },
      {
        type: "examples",
        items: [
          {
            jp: "この [部屋|へや] は [広|ひろ]い と は [言|い]い{がたい} です。",
            en: "You could hardly call this room spacious.",
            alt: "この [部屋|へや] は [広|ひろ]い と は [言|い]い{がたい}。",
          },
          {
            jp: "[今|いま] の [計画|けいかく] は、 [十分|じゅうぶん] だ と は [言|い]い{がたい}。",
            en: "The plan as it stands can hardly be called good enough.",
            alt: "[今|いま] の [計画|けいかく] は、 [十分|じゅうぶん] だ と は [言|い]い{がたい} です。",
          },
        ],
      },
      {
        type: "pair",
        title: "にくい or がたい",
        a: { jp: "[彼|かれ] の [説明|せつめい] は [分|わ]かり{にくい}。", en: "His explanation's hard to follow (it's badly put)." },
        b: { jp: "[彼|かれ] の [説明|せつめい] は [理解|りかい] し{がたい}。", en: "I find his explanation very hard to understand (I can't see how anyone could think that)." },
        diff: "The verb changes too, because each ending has its usual partners. にくい is about the thing: something about it makes the job hard. がたい is about you: your mind won't go there.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for hands and feet",
        text: "✗ この[靴|くつ]は[歩|ある]きがたい ✓ この[靴|くつ]は[歩|ある]きにくい. When it's a practical difficulty (walking, eating, reading small print), use にくい. And がたい follows the stem: ✗ [信|しん]じるがたい.",
      },
      {
        type: "callout",
        kind: "culture",
        title: "Where ありがとう comes from",
        text: "ありがたい (grateful, welcome) is ある + がたい: “hard to exist”, so rare and precious. Its old adverb form became ありがとう.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With がたい (use [受|う]け[入|い]れる, accept): “It was a result he could hardly accept”: [彼|かれ]には＿[結果|けっか]だった。",
            answers: ["[受|う]け[入|い]れがたい"],
            explanation: "The stem [受|う]け[入|い]れ + がたい, straight before the noun.",
          },
          {
            prompt: "With がたい (use [説明|せつめい]する): “It was a strange feeling, one that's hard to explain”: ＿[変|へん]な[気分|きぶん]だった。",
            answers: ["[説明|せつめい] しがたい"],
            explanation: "する becomes its stem し: [説明|せつめい]しがたい.",
          },
          {
            prompt: "Casual, with にくい or がたい (use [食|た]べる): “This fish has lots of bones and is hard to eat”: この[魚|さかな]は[骨|ほね]が[多|おお]くて、＿。",
            answers: ["[食|た]べにくい"],
            explanation: "Bones are a practical problem, so にくい.",
          },
          {
            prompt: "Plain, with がたい (use [言|い]う): “You could hardly say the test was easy”: テストは[易|やさ]しかったとは＿。",
            answers: ["[言|い]いがたい"],
            explanation: "とは + [言|い]いがたい: you can't quite bring yourself to say so.",
          },
          {
            prompt: "Fix it (“Her attitude is hard to understand”): [彼女|かのじょ]の[態度|たいど]は[理解|りかい]するがたいです。",
            answers: ["[彼女|かのじょ] の [態度|たいど] は [理解|りかい] しがたい です。"],
            explanation: "がたい follows the stem, and the stem of する is し: [理解|りかい]しがたい.",
          },
        ],
      },
    ],
  },
  {
    slug: "ppanashi",
    title: "Left that way, and never since: っぱなし and きり",
    mark: "っぱなし・きり",
    summary: "Complain that something was left as it was or won't stop, and say “just the two of us” or “not since”.",
    source: "Bunpro, “っぱなし” and “きり”; JLPT Sensei, “っぱなし” and “きり”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**っぱなし** says something was done and then left that way, or goes on and on without a break; **きり** draws a line: only this many, or only up to that time and nothing since.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Pattern", "Meaning", "Example"],
        rows: [
          ["Verb stem + っぱなし", "left that way; non-stop", "つけっぱなし"],
          ["Number of people or times, or これ + きり", "just, and no more", "[二人|ふたり]きり"],
          ["Verb た form + きり", "that was the last time; not since", "[会|あ]った きり"],
        ],
      },
      {
        type: "text",
        text: "っぱなし comes from はなす (let go): you do it and let go of it. It works like a noun: っぱなしだ at the end, っぱなしで before another action, っぱなしにする (leave it like that), and の before a noun.",
      },
      {
        type: "text",
        text: "In speech きり is often っきり: [二人|ふたり]っきり, これっきり. After a た form, what follows says that the next thing never came: still not back, not a word since.",
      },
      { type: "link", href: "/learn/n3-states/mama", label: "まま", text: "The state stays as it is, with no complaint in it." },
      { type: "heading", text: "っぱなし: done, and left like that" },
      {
        type: "examples",
        items: [
          {
            jp: "ドア を [開|あ]け{っぱなし} に しないで ください。",
            en: "Please don't leave the door open.",
            alt: "ドア を [開|あ]け{っぱなし} に しないで。",
          },
          {
            jp: "[昨日|きのう] は テレビ を つけ{っぱなし} で [寝|ね]て しまった。",
            en: "I went and fell asleep last night with the TV left on.",
            alt: "[昨日|きのう] は テレビ を つけ{っぱなし} で [寝|ね]て しまいました。",
          },
          {
            jp: "[弟|おとうと] は いつも [服|ふく] を [脱|ぬ]ぎ{っぱなし} に する。",
            en: "My little brother always leaves his clothes lying where he took them off.",
            alt: "[弟|おとうと] は いつも [服|ふく] を [脱|ぬ]ぎ{っぱなし} に します。",
          },
          {
            jp: "[借|か]り{っぱなし} だった [本|ほん] を、 やっと [返|かえ]しました。",
            en: "I've finally returned the book I'd borrowed and never given back.",
            alt: "[借|か]り{っぱなし} だった [本|ほん] を、 やっと [返|かえ]した。",
          },
        ],
      },
      { type: "heading", text: "っぱなし: on and on, without a break" },
      {
        type: "examples",
        items: [
          {
            jp: "[電車|でんしゃ] が [混|こ]んで いて、 [大阪|おおさか] まで [立|た]ち{っぱなし} でした。",
            en: "The train was packed, and I had to stand the whole way to Osaka.",
            alt: "[電車|でんしゃ] が [混|こ]んで いて、 [大阪|おおさか] まで [立|た]ち{っぱなし} だった。",
          },
          {
            jp: "[今日|きょう] は [朝|あさ] から [電話|でんわ] が [鳴|な]り{っぱなし} だ。",
            en: "The phone hasn't stopped ringing since this morning.",
            alt: "[今日|きょう] は [朝|あさ] から [電話|でんわ] が [鳴|な]り{っぱなし} です。",
          },
          {
            jp: "[座|すわ]り{っぱなし} の [仕事|しごと] は、 [体|からだ] に よくない です よ。",
            en: "A job where you sit all day isn't good for you, you know.",
            alt: "[座|すわ]り{っぱなし} の [仕事|しごと] は、 [体|からだ] に よくない よ。",
          },
          {
            jp: "うち の チーム は、 [今年|ことし] ずっと [負|ま]け{っぱなし} だ。",
            en: "Our team's done nothing but lose all year.",
            alt: "うち の チーム は、 [今年|ことし] ずっと [負|ま]け{っぱなし} です。",
          },
        ],
      },
      { type: "heading", text: "きり: just this many" },
      {
        type: "examples",
        items: [
          {
            jp: "[二人|ふたり]{きり} で [話|はな]したい こと が あります。",
            en: "There's something I'd like to talk to you about, just the two of us.",
            alt: "[二人|ふたり]{きり} で [話|はな]したい こと が ある ん だ。",
          },
          {
            jp: "[子供|こども]たち が [出|で]かけて、 [家|いえ] に [一人|ひとり]{きり} に なった。",
            en: "The children went out, and I was left all alone in the house.",
            alt: "[子供|こども]たち が [出|で]かけて、 [家|いえ] に [一人|ひとり]{きり} に なりました。",
          },
          {
            jp: "[彼|かれ] と [話|はな]した の は、 [一度|いちど]{きり} です。",
            en: "I've only ever spoken to him the once.",
            alt: "[彼|かれ] と [話|はな]した の は、 [一度|いちど]{きり} だ。",
          },
          {
            jp: "[残|のこ]って いる お[金|かね] は、 これ{きり} だ。",
            en: "This is all the money that's left: there's no more after this.",
            alt: "[残|のこ]って いる お[金|かね] は、 これ{きり} です。",
          },
        ],
      },
      { type: "heading", text: "た form + きり: not since" },
      {
        type: "examples",
        items: [
          {
            jp: "[兄|あに] は [朝|あさ] [出|で]かけた {きり}、 まだ [帰|かえ]って きません。",
            en: "My brother went out this morning, and we haven't seen him since.",
            alt: "[兄|あに] は [朝|あさ] [出|で]かけた {きり}、 まだ [帰|かえ]って こない。",
          },
          {
            jp: "[先輩|せんぱい] と は、 [去年|きょねん] の [夏|なつ] に [会|あ]った {きり} だ。",
            en: "I last saw my senior from school in the summer of last year, and not since.",
            alt: "[先輩|せんぱい] と は、 [去年|きょねん] の [夏|なつ] に [会|あ]った {きり} です。",
          },
          {
            jp: "あの [喫茶店|きっさてん] に は、 [学生|がくせい] の とき に [行|い]った {きり} です。",
            en: "I haven't been to that café since I was a student.",
            alt: "あの [喫茶店|きっさてん] に は、 [学生|がくせい] の とき に [行|い]った {きり} だ。",
          },
          {
            jp: "[彼女|かのじょ] は 「ごめん」 と [言|い]った {きり}、 [何|なに] も [話|はな]さなかった。",
            en: "She said “sorry”, and after that not another word.",
            alt: "[彼女|かのじょ] は 「ごめん」 と [言|い]った {きり}、 [何|なに] も [話|はな]しません でした。",
          },
        ],
      },
      {
        type: "pair",
        title: "まま or っぱなし",
        a: { jp: "[窓|まど] を {[開|あ]けた まま} [寝|ね]た。", en: "I slept with the window open." },
        b: { jp: "[窓|まど] を {[開|あ]けっぱなし で} [寝|ね]た。", en: "I went to sleep and left the window open (I should have shut it)." },
        diff: "まま only describes the state, and may be just what you wanted. っぱなし usually says someone should have seen to it and didn't.",
      },
      {
        type: "pair",
        title: "だけ or きり",
        a: { jp: "[昨日|きのう] は [二人|ふたり] {だけ} で [食事|しょくじ] を した。", en: "Only two of us had dinner yesterday." },
        b: { jp: "[昨日|きのう] は [二人|ふたり]{きり} で [食事|しょくじ] を した。", en: "The two of us had dinner alone together yesterday." },
        diff: "だけ limits the number: two, not more. きり adds that nobody else was there with you, so it sounds private, or lonely with [一人|ひとり]. だけ also works with far more words: [肉|にく]だけ, not [肉|にく]きり.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The stem for っぱなし, the た form for きり",
        text: "✗ つけたっぱなし ✓ つけっぱなし. ✗ [会|あ]うきり ✓ [会|あ]ったきり. And don't use っぱなし in a polite offer: “please stay seated” is [座|すわ]ったままでいいですよ, because [座|すわ]りっぱなし sounds like a complaint.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "[台所|だいどころ] の [電気|でんき]、 また つけ{っぱなし} だった よ。", en: "You left the kitchen light on again." },
          { speaker: "Kenta", jp: "ごめん。 [水|みず] を [飲|の]み に [行|い]って、 [忘|わす]れちゃった。", en: "Sorry. I went to get a drink of water and forgot." },
          { speaker: "Mika", jp: "[冷蔵庫|れいぞうこ] も [開|あ]け{っぱなし} だった し…", en: "And you'd left the fridge open too…" },
          { speaker: "Kenta", jp: "え、 [本当|ほんとう]？ [気|き] を つける よ。", en: "What, really? I'll be careful." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With っぱなし (use [置|お]く): “Someone's left an umbrella lying in the corridor”: [廊下|ろうか]に[傘|かさ]が＿になっている。",
            answers: ["[置|お]きっぱなし"],
            explanation: "The stem [置|お]き + っぱなし: put there and left.",
          },
          {
            prompt: "Polite past, with っぱなし (use [歩|ある]く): “I was walking non-stop all day today”: [今日|きょう]は[一日中|いちにちじゅう]＿。",
            answers: ["[歩|ある]きっぱなし でした"],
            explanation: "The stem [歩|ある]き + っぱなし: with no break.",
          },
          {
            prompt: "With きり (use [一人|ひとり]): “On my birthday I was all alone”: [誕生日|たんじょうび]は＿だった。",
            answers: ["[一人|ひとり]きり", "[一人|ひとり]っきり"],
            explanation: "[一人|ひとり]きり: one person, and nobody else around.",
          },
          {
            prompt: "With きり (use [食|た]べる): “I had some bread this morning and haven't eaten anything since”: [朝|あさ]、パンを＿、[何|なに]も[食|た]べていない。",
            answers: ["[食|た]べた きり", "[食|た]べたっきり", "[食|た]べた きり で", "[食|た]べたっきり で"],
            explanation: "The た form + きり: that was the last time.",
          },
          {
            prompt: "Fix it, keeping っぱなし (“I went out and left the air conditioner on”): エアコンをつけたっぱなしで[出|で]かけた。",
            answers: ["エアコン を つけっぱなし で [出|で]かけた。", "エアコン を つけっぱなし に して [出|で]かけた。"],
            explanation: "っぱなし follows the stem: つけっぱなし.",
          },
        ],
      },
    ],
  },
  {
    slug: "darake",
    title: "Covered in it, full of it: だらけ",
    mark: "だらけ",
    summary: "Say that something is covered in mud, full of mistakes or thick with dust: more than anyone wants.",
    source: "Bunpro, “だらけ”; JLPT Sensei, “だらけ”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A noun + **だらけ** says that thing is all over the place, covering it or filling it, and usually that you wish it weren't: covered in mud, full of mistakes.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Pattern", "Example"],
        rows: [
          ["Noun + だらけ + だ or です", "[靴|くつ] が [泥|どろ]だらけ だ"],
          ["Noun + だらけ + の + noun", "[泥|どろ]だらけ の [靴|くつ]"],
          ["Noun + だらけ + で", "[泥|どろ]だらけ で [帰|かえ]る"],
          ["Noun + だらけ + に なる", "[泥|どろ]だらけ に なる"],
        ],
      },
      {
        type: "text",
        text: "だらけ sticks straight onto the noun, and the result works like a noun itself. Common partners are things that make a mess of a surface ([泥|どろ], ほこり, [傷|きず], しわ) and things there are too many of ([間違|まちが]い, ごみ, うそ).",
      },
      {
        type: "text",
        text: "For something welcome, say 〜でいっぱい instead: [花|はな]でいっぱいの[庭|にわ]. っぽい is different again: [水|みず]っぽい is “watery”, a quality, while だらけ says how much of it you can see.",
      },
      { type: "heading", text: "Covered in it" },
      {
        type: "examples",
        items: [
          {
            jp: "[雨|あめ] の [中|なか] で サッカー を して、 [靴|くつ] が [泥|どろ]{だらけ} に なりました。",
            en: "I played football in the rain, and my shoes got covered in mud.",
            alt: "[雨|あめ] の [中|なか] で サッカー を して、 [靴|くつ] が [泥|どろ]{だらけ} に なった。",
          },
          {
            jp: "[猫|ねこ] が [傷|きず]{だらけ} で [帰|かえ]って きた。",
            en: "The cat came home covered in cuts and scratches.",
            alt: "[猫|ねこ] が [傷|きず]{だらけ} で [帰|かえ]って きました。",
          },
          {
            jp: "このごろ [掃除|そうじ] を して いない ので、 [本|ほん] が ほこり{だらけ} です。",
            en: "I haven't been cleaning lately, so my books are thick with dust.",
            alt: "このごろ [掃除|そうじ] を して いない から、 [本|ほん] が ほこり{だらけ} だ。",
          },
          {
            jp: "しわ{だらけ} の シャツ を [着|き]て、 [会社|かいしゃ] に [行|い]って しまった。",
            en: "I ended up going to work in a shirt that was all creases.",
            alt: "しわ{だらけ} の シャツ を [着|き]て、 [会社|かいしゃ] に [行|い]って しまいました。",
          },
        ],
      },
      { type: "heading", text: "Full of it, far too many" },
      {
        type: "examples",
        items: [
          {
            jp: "この レポート は [間違|まちが]い{だらけ} です。",
            en: "This report is riddled with mistakes.",
            alt: "この レポート は [間違|まちが]い{だらけ} だ。",
          },
          {
            jp: "[祭|まつ]り の [後|あと]、 [公園|こうえん] は ごみ{だらけ} だった。",
            en: "After the festival, the park was strewn with litter.",
            alt: "[祭|まつ]り の [後|あと]、 [公園|こうえん] は ごみ{だらけ} でした。",
          },
          {
            jp: "[彼|かれ] の [話|はなし] は うそ{だらけ} だ から、 [信|しん]じない ほう が いい よ。",
            en: "His stories are a pack of lies, so you'd better not believe them.",
          },
        ],
      },
      { type: "link", href: "/learn/n3-degree/bakari", label: "ばかり", text: "Nothing but: also for actions, and without the mess." },
      {
        type: "pair",
        title: "ばかり or だらけ",
        a: { jp: "[彼|かれ] の [部屋|へや] は [本|ほん] {ばかり} だ。", en: "There's nothing but books in his room." },
        b: { jp: "[彼|かれ] の [部屋|へや] は [本|ほん]{だらけ} だ。", en: "His room has books all over the place." },
        diff: "ばかり says books, and hardly anything else. だらけ pictures them lying everywhere, and hints that it's a mess.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Straight onto the noun, and の after it",
        text: "✗ [泥|どろ]がだらけの[靴|くつ] ✓ [泥|どろ]だらけの[靴|くつ]. No particle goes in front of だらけ, and before a noun it usually takes の (you may hear な in casual speech, but の is the standard one).",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "どう した の？ [服|ふく] が [泥|どろ]{だらけ} だ よ。", en: "What happened? Your clothes are covered in mud." },
          { speaker: "Kenta", jp: "[帰|かえ]り に [雨|あめ] が [降|ふ]って きた ん だ。", en: "It started raining on the way home." },
          { speaker: "Mika", jp: "その まま [入|はい]らないで。 [廊下|ろうか] も [泥|どろ]{だらけ} に なっちゃう。", en: "Don't come in like that. The hall will get covered in mud too." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With だらけ (use [砂|すな], sand): “We'd been to the sea, and the car ended up full of sand”: [海|うみ]に[行|い]ったら、[車|くるま]の[中|なか]が＿なった。",
            answers: ["[砂|すな]だらけ に"],
            explanation: "Noun + だらけ + になる: [砂|すな]だらけになった.",
          },
          {
            prompt: "With だらけ (use [骨|ほね]): “This fish is full of bones and hard to eat”: この[魚|さかな]は＿、[食|た]べにくい。",
            answers: ["[骨|ほね]だらけ で"],
            explanation: "で joins it to the next part, as after any noun: [骨|ほね]だらけで.",
          },
          {
            prompt: "With だらけ (use [傷|きず]): “He always wears a watch that's covered in scratches”: [彼|かれ]はいつも＿[時計|とけい]をしている。",
            answers: ["[傷|きず]だらけ の"],
            explanation: "の before the noun: [傷|きず]だらけの[時計|とけい].",
          },
          {
            prompt: "With だらけ or ばかり: “My brother does nothing but play games”: [兄|あに]はゲーム＿している。",
            answers: ["ばかり", "ばっかり", "ばかり を", "ばっかり を"],
            explanation: "Playing is something he does, so ばかり. だらけ describes what a place or thing is covered in or full of.",
          },
          {
            prompt: "Fix it (“I don't want to read a newspaper full of lies”): うそがだらけの[新聞|しんぶん]は[読|よ]みたくない。",
            answers: ["うそだらけ の [新聞|しんぶん] は [読|よ]みたくない。"],
            explanation: "No particle goes before だらけ: うそだらけの[新聞|しんぶん].",
          },
        ],
      },
    ],
  },
  {
    slug: "muki-muke",
    title: "Suited to, or made for: むき and むけ",
    mark: "[向|む]き・[向|む]け",
    summary: "Say something suits a person or purpose, was made for them, or faces a certain way.",
    source: "Bunpro, “向き” and “向け”; JLPT Sensei, “向き” and “向け”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A noun + **[向|む]き** says something happens to suit that person or purpose (or, with a direction, faces that way); a noun + **[向|む]け** says it was made or meant for them.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Pattern", "Meaning", "Example"],
        rows: [
          ["Person or purpose + [向|む]き", "suited to, right for", "[初心者|しょしんしゃ][向|む]き"],
          ["Direction + [向|む]き", "facing", "[南|みなみ][向|む]き"],
          ["Person or place + [向|む]け", "made for, aimed at", "[子供|こども][向|む]け"],
          ["Before a noun: + の", "", "[子供|こども][向|む]け の [本|ほん]"],
        ],
      },
      {
        type: "text",
        text: "[向|む]き comes from [向|む]く (face, turn towards): the thing leans that way by its own nature. [向|む]け comes from [向|む]ける (point something at): someone had those people in mind when they made it. Both work like nouns: です at the end, の before another noun, and [向|む]けに before a verb ([子供|こども][向|む]けに[書|か]く).",
      },
      {
        type: "text",
        text: "You can also use the verb: [初心者|しょしんしゃ]に[向|む]いている means the same as [初心者|しょしんしゃ][向|む]きだ, and is what people often say about a job and a person: この[仕事|しごと]は[私|わたし]に[向|む]いていない (I'm not cut out for this job).",
      },
      { type: "heading", text: "[向|む]き: it suits them" },
      {
        type: "examples",
        items: [
          {
            jp: "この ゲーム は ルール が [簡単|かんたん] で、 [初心者|しょしんしゃ]{[向|む]き} です。",
            en: "This game has simple rules, so it's a good one for beginners.",
            alt: "この ゲーム は ルール が [簡単|かんたん] で、 [初心者|しょしんしゃ]{[向|む]き} だ よ。",
          },
          {
            jp: "この かばん は [軽|かる]い から、 [旅行|りょこう]{[向|む]き} だ ね。",
            en: "This bag's light, so it's just right for travelling.",
            alt: "この かばん は [軽|かる]い から、 [旅行|りょこう]{[向|む]き} です ね。",
          },
          {
            jp: "[兄|あに] は [話|はなし] が [上手|じょうず] で、 [営業|えいぎょう]{[向|む]き} だ と [思|おも]います。",
            en: "My brother's a good talker: I think sales would suit him.",
            alt: "[兄|あに] は [話|はなし] が [上手|じょうず] で、 [営業|えいぎょう]{[向|む]き} だ と [思|おも]う。",
          },
          {
            jp: "もう [少|すこ]し [夏|なつ]{[向|む]き} の [服|ふく] は ありません か？",
            en: "Do you have anything a bit more suitable for summer?",
            alt: "もう [少|すこ]し [夏|なつ]{[向|む]き} の [服|ふく] は ない？",
          },
        ],
      },
      { type: "heading", text: "[向|む]き: facing" },
      {
        type: "examples",
        items: [
          {
            jp: "[私|わたし] の [部屋|へや] は [南|みなみ]{[向|む]き} で、 とても [明|あか]るい です。",
            en: "My room faces south and gets lots of light.",
            alt: "[私|わたし] の [部屋|へや] は [南|みなみ]{[向|む]き} で、 とても [明|あか]るい。",
          },
          {
            jp: "[台所|だいどころ] の [窓|まど] は [北|きた]{[向|む]き} だ から、 [夏|なつ] でも [涼|すず]しい。",
            en: "The kitchen window faces north, so it's cool even in summer.",
          },
          {
            jp: "[横|よこ]{[向|む]き} で [寝|ね]る と、 [少|すこ]し [楽|らく] に なります よ。",
            en: "If you sleep on your side, you'll feel a bit more comfortable.",
            alt: "[横|よこ]{[向|む]き} で [寝|ね]る と、 [少|すこ]し [楽|らく] に なる よ。",
          },
        ],
      },
      { type: "heading", text: "[向|む]け: made for them" },
      {
        type: "examples",
        items: [
          {
            jp: "これ は [小学生|しょうがくせい]{[向|む]け} の [辞書|じしょ] です。",
            en: "This is a dictionary made for primary school children.",
            alt: "これ は [小学生|しょうがくせい]{[向|む]け} の [辞書|じしょ] だ よ。",
          },
          {
            jp: "この [大学|だいがく] に は、 [留学生|りゅうがくせい]{[向|む]け} の クラス が たくさん ある。",
            en: "This university has lots of classes designed for international students.",
            alt: "この [大学|だいがく] に は、 [留学生|りゅうがくせい]{[向|む]け} の クラス が たくさん あります。",
          },
          {
            jp: "あの [会社|かいしゃ] は、 アメリカ{[向|む]け} の [車|くるま] を [作|つく]って います。",
            en: "That company makes cars for the American market.",
            alt: "あの [会社|かいしゃ] は、 アメリカ{[向|む]け} の [車|くるま] を [作|つく]って いる。",
          },
          {
            jp: "この [小説|しょうせつ] は、 [若|わか]い [人|ひと]{[向|む]け} に [書|か]かれた。",
            en: "This novel was written for young people.",
            alt: "この [小説|しょうせつ] は、 [若|わか]い [人|ひと]{[向|む]け} に [書|か]かれました。",
          },
          {
            jp: "この アニメ は、 [最初|さいしょ] から フランス{[向|む]け} に [作|つく]られました。",
            en: "This anime was made for the French market from the start.",
            alt: "この アニメ は、 [最初|さいしょ] から フランス{[向|む]け} に [作|つく]られた。",
          },
        ],
      },
      { type: "link", href: "/learn/n4-plans/noni-purpose", label: "のに and ために: for doing", text: "When the purpose is an action." },
      {
        type: "pair",
        a: { jp: "この [映画|えいが] は [子供|こども]{[向|む]け} です。", en: "This film is made for children." },
        b: { jp: "この [映画|えいが] は [子供|こども]{[向|む]き} です。", en: "This film is a good one for children." },
        diff: "[向|む]け is about the maker's plan: children are the audience. [向|む]き is a judgement: children would enjoy it, whoever it was made for.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "No に in between, and only [向|む]き for facing",
        text: "✗ [初心者|しょしんしゃ]に[向|む]きの[本|ほん] ✓ [初心者|しょしんしゃ][向|む]きの[本|ほん] (or [初心者|しょしんしゃ]に[向|む]いている[本|ほん]). ✗ [南|みなみ][向|む]けの[部屋|へや] ✓ [南|みなみ][向|む]きの[部屋|へや]. A room faces south by itself; nobody made it “for the south”.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Customer", jp: "すみません、 [子供|こども]{[向|む]け} の [自転車|じてんしゃ] は あります か？", en: "Excuse me, do you have any children's bicycles?" },
          { speaker: "Clerk", jp: "はい、 こちら です。", en: "Yes, they're over here." },
          { speaker: "Customer", jp: "[息子|むすこ] は [初|はじ]めて [乗|の]る ん です が、 どれ が いい です か？", en: "It'll be my son's first time riding. Which would be best?" },
          { speaker: "Clerk", jp: "これ は [軽|かる]くて [乗|の]りやすい ので、 [初|はじ]めて の [人|ひと]{[向|む]き} です よ。", en: "This one's light and easy to ride, so it's ideal for a first-timer." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With [向|む]き (use [左|ひだり]): “Please draw a fish facing left”: ＿の[魚|さかな]を[描|か]いてください。",
            answers: ["[左|ひだり][向|む]き"],
            explanation: "Direction + [向|む]き: facing that way.",
          },
          {
            prompt: "With [向|む]き or [向|む]け (use [中国|ちゅうごく]): “This is a phone made for the Chinese market”: これは＿のスマホです。",
            answers: ["[中国|ちゅうごく][向|む]け"],
            explanation: "Made with those buyers in mind: [向|む]け.",
          },
          {
            prompt: "Polite, with [向|む]き or [向|む]け (use [散歩|さんぽ]): “This road is quiet, and just right for walks”: この[道|みち]は[静|しず]かで、＿。",
            answers: ["[散歩|さんぽ][向|む]き です"],
            explanation: "Nobody built it for walks; it happens to suit them, so [向|む]き.",
          },
          {
            prompt: "With [向|む]き or [向|む]け (use [大人|おとな]): “They've started a piano class for adults”: ＿のピアノ[教室|きょうしつ]が[始|はじ]まった。",
            answers: ["[大人|おとな][向|む]け"],
            explanation: "The class was set up for adults: [大人|おとな][向|む]け.",
          },
          {
            prompt: "Fix it, keeping [向|む]き (“Could you teach me a dish that suits the winter?”): [冬|ふゆ]に[向|む]きの[料理|りょうり]を[教|おし]えてください。",
            answers: ["[冬|ふゆ][向|む]き の [料理|りょうり] を [教|おし]えて ください。"],
            explanation: "[向|む]き goes straight onto the noun. With に you need the verb: [冬|ふゆ]に[向|む]いている[料理|りょうり].",
          },
        ],
      },
    ],
  },
  {
    slug: "to-ittemo",
    title: "I say that, but it's only …: といっても",
    mark: "といっても",
    summary: "Take back part of what you've just said, so that nobody expects too much.",
    source: "Bunpro, “～と言っても”; JLPT Sensei, “といっても”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**といっても** says “I did say that, but don't picture too much”: the second part shows how small, short or ordinary the thing really is.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb or い-adjective, plain form", "[料理|りょうり] が できる と いっても"],
          ["Noun or な-adjective, with or without だ", "[休|やす]み と いっても · [有名|ゆうめい] だ と いっても"],
          ["At the start of a new sentence", "と いっても、 [少|すこ]し だけ です"],
        ],
      },
      {
        type: "text",
        text: "It's と + いって + も, “even saying that …”. The word may be yours or someone else's. What follows cuts it down to size, so だけ, しか〜ない, まだ and small numbers are common there.",
      },
      {
        type: "text",
        text: "In grammar uses like this, いって is usually written in kana. Everyday speech also has って[言|い]っても ([休|やす]みって[言|い]っても…). It works in polite and casual talk alike.",
      },
      { type: "link", href: "/learn/n3-relations/to-ieba", label: "といえば and というと", text: "Picking up a topic somebody has just mentioned." },
      { type: "heading", text: "In the middle: I say …, but" },
      {
        type: "examples",
        items: [
          {
            jp: "[料理|りょうり] が できる {と いっても}、 カレー と ラーメン だけ です。",
            en: "When I say I can cook, I only mean curry and ramen.",
            alt: "[料理|りょうり] が できる {と いっても}、 カレー と ラーメン だけ だ よ。",
          },
          {
            jp: "[庭|にわ] が ある {と いっても}、 [花|はな] が [少|すこ]し ある だけ だ。",
            en: "We have a garden, if you can call it that: it's just a few flowers.",
            alt: "[庭|にわ] が ある {と いっても}、 [花|はな] が [少|すこ]し ある だけ です。",
          },
          {
            jp: "[休|やす]み {と いっても}、 [今日|きょう] は [家|いえ] で [仕事|しごと] を します。",
            en: "I say it's my day off, but I'll be working at home today.",
            alt: "[休|やす]み {と いっても}、 [今日|きょう] は [家|いえ] で [仕事|しごと] を する。",
          },
          {
            jp: "[安|やす]い {と いっても}、 [三万円|さんまんえん] は する よ。",
            en: "I say it's cheap, but it still costs a good thirty thousand yen.",
            alt: "[安|やす]い {と いっても}、 [三万円|さんまんえん] は します よ。",
          },
          {
            jp: "[韓国|かんこく] に [住|す]んで いた {と いっても}、 [三週間|さんしゅうかん] だけ なん です。",
            en: "When I say I lived in Korea, it was only for three weeks.",
          },
        ],
      },
      { type: "heading", text: "Opening a new sentence: that said, …" },
      {
        type: "examples",
        items: [
          {
            jp: "[春|はる] に [会社|かいしゃ] を [作|つく]りました。 {と いっても}、 [働|はたら]いて いる の は [私|わたし] [一人|ひとり] です。",
            en: "I set up a company in the spring. Well, I say company: I'm the only one working there.",
            alt: "[春|はる] に [会社|かいしゃ] を [作|つく]った。 {と いっても}、 [働|はたら]いて いる の は [私|わたし] [一人|ひとり] だ。",
          },
          {
            jp: "ピアノ が [弾|ひ]ける よ。 {と いっても}、 [簡単|かんたん] な [曲|きょく] だけ だ けど。",
            en: "I can play the piano. Well, I say play: only easy pieces.",
            alt: "ピアノ が [弾|ひ]けます よ。 {と いっても}、 [簡単|かんたん] な [曲|きょく] だけ です けど。",
          },
          {
            jp: "[来週|らいしゅう] から [旅行|りょこう] です。 {と いっても}、 [隣|となり] の [町|まち] に [一晩|ひとばん] [泊|と]まる だけ です。",
            en: "I'm off on a trip next week. Well, I say trip: it's just a night in the next town.",
            alt: "[来週|らいしゅう] から [旅行|りょこう] なん だ。 {と いっても}、 [隣|となり] の [町|まち] に [一晩|ひとばん] [泊|と]まる だけ だ よ。",
          },
          {
            jp: "[毎日|まいにち] [日記|にっき] を [書|か]いて いる。 {と いっても}、 [短|みじか]い メモ だ。",
            en: "I keep a diary every day. Well, I say diary: it's a short note.",
            alt: "[毎日|まいにち] [日記|にっき] を [書|か]いて います。 {と いっても}、 [短|みじか]い メモ です。",
          },
        ],
      },
      {
        type: "pair",
        title: "のに or といっても",
        a: { jp: "[休|やす]み {な のに}、 [仕事|しごと] が ある。", en: "It's my day off, and I still have work to do!" },
        b: { jp: "[休|やす]み {と いっても}、 [仕事|しごと] が ある。", en: "I call it a day off, but I do have some work." },
        diff: "のに complains that two facts clash. といっても corrects the word itself: “day off” promises more than you'll get.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "It isn't a plain “but”",
        text: "✗ [雨|あめ]が[降|ふ]ったといっても、[出|で]かけました ✓ [雨|あめ]が[降|ふ]ったけど、[出|で]かけました. The second part has to say something about the first: ✓ [雨|あめ]が[降|ふ]ったといっても、[少|すこ]しだけです.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "[先週|せんしゅう]、 [引|ひ]っ[越|こ]した ん だ。", en: "I moved house last week." },
          { speaker: "Aya", jp: "え、 [知|し]らなかった！ どこ に？", en: "What? I had no idea! Where to?" },
          { speaker: "Kenta", jp: "[引|ひ]っ[越|こ]した {と いっても}、 [前|まえ] の [家|いえ] の [隣|となり] だ けど ね。", en: "Well, I say moved: it's next door to my old place." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With といっても (use ある): “I do have a car, but it's my father's old one”: [車|くるま]が＿、[父|ちち]の[古|ふる]い[車|くるま]です。",
            answers: ["ある と いっても", "ある と は いっても"],
            explanation: "The plain form + といっても: “I say I have one, but …”.",
          },
          {
            prompt: "With といっても (use [先生|せんせい]): “I'm a teacher, but I only teach once a week”: ＿、[教|おし]えるのは[週|しゅう]に[一度|いちど]だけです。",
            answers: ["[先生|せんせい] と いっても", "[先生|せんせい] だ と いっても", "[先生|せんせい] と は いっても", "[先生|せんせい] だ と は いっても"],
            explanation: "After a noun, だ is optional: [先生|せんせい](だ)といっても.",
          },
          {
            prompt: "With のに or といっても: “I say it's far, but it's only five minutes by bus”: [遠|とお]い＿、バスで[五分|ごふん]です。",
            answers: ["と いっても", "と は いっても"],
            explanation: "“Far” is being cut down to size, so といっても.",
          },
          {
            prompt: "Start the second sentence with the pattern with いって (“that said, …”): “I've started studying Chinese. That said, I only know the greetings so far”: [中国語|ちゅうごくご]の[勉強|べんきょう]を[始|はじ]めました。＿、まだ[挨拶|あいさつ]だけです。",
            answers: ["と いっても", "と は いっても"],
            explanation: "といっても can open a sentence and tone down the one before it.",
          },
          {
            prompt: "Fix it (“He's famous, but only in this town”): [彼|かれ]は[有名|ゆうめい]なといっても、この[町|まち]だけです。",
            answers: ["[彼|かれ] は [有名|ゆうめい] だ と いっても、 この [町|まち] だけ です。", "[彼|かれ] は [有名|ゆうめい] と いっても、 この [町|まち] だけ です。", "[彼|かれ] は [有名|ゆうめい] だ と は いっても、 この [町|まち] だけ です。", "[彼|かれ] は [有名|ゆうめい] と は いっても、 この [町|まち] だけ です。"],
            explanation: "と quotes a な-adjective with だ or with nothing, never with な.",
          },
        ],
      },
    ],
  },
  {
    slug: "koto-kara",
    title: "From the fact that: ことから",
    mark: "ことから",
    summary: "Give the fact a name, a conclusion or a turn of events rests on.",
    source: "Bunpro, “ことから”; JLPT Sensei, “ことから”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**ことから** points at a fact and says what came out of it: how something got its name or began, or what you can tell from it.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb or い-adjective, plain form", "[猫|ねこ] が [多|おお]い こと から"],
          ["な-adjective + な (or である)", "[便利|べんり] な こと から"],
          ["Noun + である or だった", "[同|おな]じ [大学|だいがく] だった こと から"],
        ],
      },
      {
        type: "text",
        text: "It's こと (the fact) + から (from), and it sounds like an explanation: guidebooks, news, essays, and people telling you how something came about. The second half is often 〜と[呼|よ]ばれている, 〜と[分|わ]かる, 〜と[考|かんが]えられている or 〜ようになった.",
      },
      {
        type: "text",
        text: "から and ので give any reason, your own feelings and plans included. ことから keeps to facts, so no request, invitation or wish follows it. によって names a cause with a noun ([地震|じしん]によって); ことから takes a whole clause.",
      },
      { type: "link", href: "/learn/n3-reasons/ni-yotte", label: "によって", text: "Because of, by means of: after a noun." },
      { type: "heading", text: "Why it's called that, how it came about" },
      {
        type: "examples",
        items: [
          {
            jp: "この [島|しま] は、 [猫|ねこ] が [多|おお]い {こと} から 「[猫|ねこ] の [島|しま]」 と [呼|よ]ばれて います。",
            en: "This island is called “Cat Island” because of all the cats there.",
            alt: "この [島|しま] は、 [猫|ねこ] が [多|おお]い {こと} から 「[猫|ねこ] の [島|しま]」 と [呼|よ]ばれて いる。",
          },
          {
            jp: "[花火|はなび] が よく [見|み]える {こと} から、 この [橋|はし] は 「[花火|はなび] の [橋|はし]」 と [呼|よ]ばれる よう に なった。",
            en: "This bridge came to be called “Fireworks Bridge” from the fact that you get a good view of them there.",
            alt: "[花火|はなび] が よく [見|み]える {こと} から、 この [橋|はし] は 「[花火|はなび] の [橋|はし]」 と [呼|よ]ばれる よう に なりました。",
          },
          {
            jp: "[同|おな]じ [大学|だいがく] だった {こと} から、 [二人|ふたり] は よく [話|はな]す よう に なりました。",
            en: "The two of them started talking often: it all came from having been at the same university.",
            alt: "[同|おな]じ [大学|だいがく] だった {こと} から、 [二人|ふたり] は よく [話|はな]す よう に なった。",
          },
          {
            jp: "[駅|えき] に [近|ちか]くて [便利|べんり] な {こと} から、 この [町|まち] は [若|わか]い [人|ひと] に [人気|にんき] が ある。",
            en: "This part of town is popular with young people, thanks to being handy and close to the station.",
            alt: "[駅|えき] に [近|ちか]くて [便利|べんり] な {こと} から、 この [町|まち] は [若|わか]い [人|ひと] に [人気|にんき] が あります。",
          },
        ],
      },
      { type: "heading", text: "What you can tell from it" },
      {
        type: "examples",
        items: [
          {
            jp: "[声|こえ] が よく [似|に]て いる {こと} から、 [二人|ふたり] は [兄弟|きょうだい] だ と [分|わ]かりました。",
            en: "I could tell they were brothers from how alike their voices were.",
            alt: "[声|こえ] が よく [似|に]て いる {こと} から、 [二人|ふたり] は [兄弟|きょうだい] だ と [分|わ]かった。",
          },
          {
            jp: "[古|ふる]い [皿|さら] が たくさん [見|み]つかった {こと} から、 [昔|むかし] ここ に [町|まち] が あった と [考|かんが]えられて います。",
            en: "From the many old dishes found here, it's thought that there was once a town on this spot.",
            alt: "[古|ふる]い [皿|さら] が たくさん [見|み]つかった {こと} から、 [昔|むかし] ここ に [町|まち] が あった と [考|かんが]えられて いる。",
          },
          {
            jp: "[窓|まど] が [割|わ]られて いた {こと} から、 [誰|だれ]か が [入|はい]った と [分|わ]かった。",
            en: "The window had been broken, and from that they knew somebody had got in.",
            alt: "[窓|まど] が [割|わ]られて いた {こと} から、 [誰|だれ]か が [入|はい]った と [分|わ]かりました。",
          },
          {
            jp: "[店|みせ] の [前|まえ] に いつも [人|ひと] が [並|なら]んで いる {こと} から、 [人気|にんき] が ある こと が [分|わ]かります。",
            en: "You can tell the shop is popular from the queue that's always outside it.",
            alt: "[店|みせ] の [前|まえ] に いつも [人|ひと] が [並|なら]んで いる {こと} から、 [人気|にんき] が ある こと が [分|わ]かる。",
          },
        ],
      },
      {
        type: "pair",
        title: "The cause, or the clue",
        a: { jp: "[雨|あめ] が [降|ふ]った {から}、 [道|みち] が ぬれて いる。", en: "The road's wet because it rained." },
        b: { jp: "[道|みち] が ぬれて いる {こと} から、 [雨|あめ] が [降|ふ]った と [分|わ]かる。", en: "From the wet road, you can tell that it rained." },
        diff: "Two different sentences on purpose. から gives the cause of what you see. ことから starts from what you see and works back to a conclusion.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for requests and plans",
        text: "✗ [暑|あつ]いことから、[窓|まど]を[開|あ]けてください ✓ [暑|あつ]いから、[窓|まど]を[開|あ]けてください. ことから explains facts. For your own reasons, and before a request, use から or ので.",
      },
      {
        type: "callout",
        kind: "tip",
        text: "Sometimes ことから is just こと + から, “(starting) from the thing”: できることから[始|はじ]めましょう, “let's start with what we can do”.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Guide", jp: "この [橋|はし] は 「[猿|さる] の [橋|はし]」 と [呼|よ]ばれて います。", en: "This bridge is called “Monkey Bridge”." },
          { speaker: "Visitor", jp: "どうして です か？", en: "Why's that?" },
          { speaker: "Guide", jp: "[昔|むかし]、 [山|やま] の [猿|さる] が よく [渡|わた]って いた {こと} から、 この [名前|なまえ] に なりました。", en: "It got the name because monkeys from the mountain often used to cross it." },
          { speaker: "Visitor", jp: "なるほど。 [面白|おもしろ]い です ね。", en: "I see. That's interesting." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With ことから (use [見|み]える): “You can see the sea from it, and so it's called ‘the Sea Room’”: [海|うみ]が＿、「[海|うみ]の[部屋|へや]」と[呼|よ]ばれている。",
            answers: ["[見|み]える こと から"],
            explanation: "The plain form + ことから, before how it got its name.",
          },
          {
            prompt: "With ことから (use [有名|ゆうめい]): “As the town is famous for its apples, there's an apple on the station sign”: りんごで＿、[駅|えき]にはりんごの[絵|え]がある。",
            answers: ["[有名|ゆうめい] な こと から", "[有名|ゆうめい] で ある こと から"],
            explanation: "A な-adjective keeps its な before こと.",
          },
          {
            prompt: "With ことから (use [違|ちが]う): “The handwriting was different, which told us that someone else had written it”: [字|じ]が＿、ほかの[人|ひと]が[書|か]いたと[分|わ]かった。",
            answers: ["[違|ちが]う こと から", "[違|ちが]って いる こと から", "[違|ちが]って いた こと から", "[違|ちが]った こと から"],
            explanation: "The different handwriting is the clue: [違|ちが]うことから.",
          },
          {
            prompt: "With から or ことから: “I'm hungry, so let's eat something”: おなかがすいた＿、[何|なに]か[食|た]べよう。",
            answers: ["から"],
            explanation: "An invitation follows, so から. ことから only explains facts.",
          },
          {
            prompt: "Fix it, keeping ことから (“As this used to be a school, it has a big garden”): ここは[昔|むかし][学校|がっこう]だことから、[大|おお]きな[庭|にわ]がある。",
            answers: ["ここ は [昔|むかし] [学校|がっこう] だった こと から、 [大|おお]きな [庭|にわ] が ある。", "ここ は [昔|むかし] [学校|がっこう] で あった こと から、 [大|おお]きな [庭|にわ] が ある。"],
            explanation: "だ can't stand before こと. In the past it's だった (or, in writing, であった).",
          },
        ],
      },
    ],
  },
  {
    slug: "to-tomo-ni",
    title: "Together with, and at the same time: とともに and とどうじに",
    mark: "とともに・と[同時|どうじ]に",
    summary: "Say, a little formally, that things go together, change together, or happen at the same moment.",
    source: "Bunpro, “と共に” and “と同時に”; JLPT Sensei, “と共に” and “と同時に”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**とともに** is a formal “together with”: two things go along side by side, or change together; **と[同時|どうじ]に** says two things happen at the same moment, or are true at once.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "とともに", "と[同時|どうじ]に"],
        rows: [
          ["Noun", "[家族|かぞく] とともに", "[結婚|けっこん] と [同時|どうじ] に"],
          ["Verb, plain non-past", "[増|ふ]える とともに", "[着|つ]く と [同時|どうじ] に"],
          ["Verb た form", "", "[着|つ]いた と [同時|どうじ] に"],
          ["Noun or な-adjective + である", "[先生|せんせい] で ある とともに", "[先生|せんせい] で ある と [同時|どうじ] に"],
        ],
      },
      {
        type: "text",
        text: "とともに after a person or thing is と[一緒|いっしょ]に in formal dress: you'll meet it in news, speeches, songs and letters. After a word of change or time ([増|ふ]える, 〜くなる, [時代|じだい], [年|とし]) it means “as …”, like につれて.",
      },
      {
        type: "text",
        text: "と[同時|どうじ]に is neutral enough for speech too. After である both patterns can say that two things are true at once: “not only a teacher but, at the same time, …”.",
      },
      { type: "link", href: "/learn/n3-time/ni-tsurete", label: "につれて", text: "As one thing changes, step by step, so does another." },
      { type: "heading", text: "とともに: together with" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼|かれ] は [家族|かぞく] {とともに} [北海道|ほっかいどう] に [引|ひ]っ[越|こ]しました。",
            en: "He moved to Hokkaido together with his family.",
            alt: "[彼|かれ] は [家族|かぞく] {とともに} [北海道|ほっかいどう] に [引|ひ]っ[越|こ]した。",
          },
          {
            jp: "[音楽|おんがく] {とともに} [花火|はなび] が [上|あ]がった。",
            en: "The fireworks went up together with the music.",
            alt: "[音楽|おんがく] {とともに} [花火|はなび] が [上|あ]がりました。",
          },
          {
            jp: "この [写真|しゃしん] は、 [昔|むかし] の [手紙|てがみ] {とともに} [箱|はこ] に [入|はい]って いました。",
            en: "This photo was in the box along with some old letters.",
            alt: "この [写真|しゃしん] は、 [昔|むかし] の [手紙|てがみ] {とともに} [箱|はこ] に [入|はい]って いた。",
          },
        ],
      },
      { type: "heading", text: "とともに: as one changes, so does the other" },
      {
        type: "examples",
        items: [
          {
            jp: "[言葉|ことば] は [時代|じだい] {とともに} [変|か]わる。",
            en: "Language changes with the times.",
            alt: "[言葉|ことば] は [時代|じだい] {とともに} [変|か]わります。",
          },
          {
            jp: "[寒|さむ]く なる {とともに}、 [風邪|かぜ] を [引|ひ]く [人|ひと] が [増|ふ]えて います。",
            en: "As it gets colder, more and more people are catching colds.",
            alt: "[寒|さむ]く なる {とともに}、 [風邪|かぜ] を [引|ひ]く [人|ひと] が [増|ふ]えて いる。",
          },
          {
            jp: "[町|まち] の [人口|じんこう] が [増|ふ]える {とともに}、 [新|あたら]しい [店|みせ] も [増|ふ]えて きた。",
            en: "As the town's population has grown, new shops have been opening too.",
            alt: "[町|まち] の [人口|じんこう] が [増|ふ]える {とともに}、 [新|あたら]しい [店|みせ] も [増|ふ]えて きました。",
          },
        ],
      },
      { type: "heading", text: "と[同時|どうじ]に: at the same moment" },
      {
        type: "examples",
        items: [
          {
            jp: "[駅|えき] に [着|つ]く {と [同時|どうじ] に}、 [電車|でんしゃ] が [来|き]た。",
            en: "The train came at the very moment I got to the station.",
            alt: "[駅|えき] に [着|つ]く {と [同時|どうじ] に}、 [電車|でんしゃ] が [来|き]ました。",
          },
          {
            jp: "[姉|あね] は [結婚|けっこん] {と [同時|どうじ] に} [仕事|しごと] を [辞|や]めました。",
            en: "My sister left her job at the same time as she got married.",
            alt: "[姉|あね] は [結婚|けっこん] {と [同時|どうじ] に} [仕事|しごと] を [辞|や]めた。",
          },
          {
            jp: "ドア が [開|あ]いた {と [同時|どうじ] に}、 [犬|いぬ] が [外|そと] に [走|はし]って いった。",
            en: "The dog ran out the same second the door opened.",
            alt: "ドア が [開|あ]いた {と [同時|どうじ] に}、 [犬|いぬ] が [外|そと] に [走|はし]って いきました。",
          },
        ],
      },
      { type: "heading", text: "Both true at once" },
      {
        type: "examples",
        items: [
          {
            jp: "[父|ちち] は [私|わたし] の [先生|せんせい] で ある {と [同時|どうじ] に}、 [一番|いちばん] の [友達|ともだち] で も ある。",
            en: "My father is my teacher and, at the same time, my best friend.",
            alt: "[父|ちち] は [私|わたし] の [先生|せんせい] で ある {と [同時|どうじ] に}、 [一番|いちばん] の [友達|ともだち] で も あります。",
          },
          {
            jp: "[外国|がいこく] で の [生活|せいかつ] は、 [大変|たいへん] で ある {と [同時|どうじ] に}、 とても [楽|たの]しい です。",
            en: "Living abroad is hard and, at the same time, great fun.",
            alt: "[外国|がいこく] で の [生活|せいかつ] は、 [大変|たいへん] で ある {と [同時|どうじ] に}、 とても [楽|たの]しい。",
          },
          {
            jp: "[彼女|かのじょ] は [医者|いしゃ] で ある {とともに}、 [研究者|けんきゅうしゃ] で も あります。",
            en: "She's a doctor and a researcher as well.",
            alt: "[彼女|かのじょ] は [医者|いしゃ] で ある {とともに}、 [研究者|けんきゅうしゃ] で も ある。",
          },
        ],
      },
      {
        type: "pair",
        title: "と[一緒|いっしょ]に or とともに",
        a: { jp: "[家族|かぞく] {と [一緒|いっしょ] に} [新|あたら]しい [年|とし] を [迎|むか]えた。", en: "I saw in the New Year with my family." },
        b: { jp: "[家族|かぞく] {とともに} [新|あたら]しい [年|とし] を [迎|むか]えた。", en: "I welcomed the New Year together with my family." },
        diff: "The same fact. と[一緒|いっしょ]に is what you'd tell a friend; とともに belongs in a letter, a speech or the news.",
      },
      {
        type: "pair",
        title: "と[同時|どうじ]に or たとたん",
        a: { jp: "[電気|でんき] を [消|け]した {と [同時|どうじ] に}、 [電話|でんわ] が [鳴|な]った。", en: "At the same moment I switched off the light, the phone rang." },
        b: { jp: "[電気|でんき] を [消|け]した {とたん}、 [電話|でんわ] が [鳴|な]った。", en: "No sooner had I switched off the light than the phone rang." },
        diff: "と[同時|どうじ]に puts the two on the same tick of the clock. たとたん says the second came straight after the first, and took you by surprise.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "と goes in front of [同時|どうじ]に",
        text: "✗ [結婚|けっこん]の[同時|どうじ]に ✓ [結婚|けっこん]と[同時|どうじ]に. Something is the same time **as** something else, so it takes と, as [同|おな]じ does.",
      },
      {
        type: "callout",
        kind: "tip",
        text: "Inviting a friend to lunch, say [一緒|いっしょ]に. とともに there would sound like a speech.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Reporter", jp: "いつ [田舎|いなか] に [引|ひ]っ[越|こ]した ん です か？", en: "When did you move to the country?" },
          { speaker: "Writer", jp: "[会社|かいしゃ] を [辞|や]める {と [同時|どうじ] に}、 こちら に [来|き]ました。", en: "I came here at the same time as I left my company." },
          { speaker: "Reporter", jp: "[生活|せいかつ] は [変|か]わりました か？", en: "Has your life changed?" },
          { speaker: "Writer", jp: "ええ。 [今|いま] は、 [季節|きせつ] {とともに} [生活|せいかつ] して います。", en: "It has. These days I live with the seasons." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Formal, with とともに (use [両親|りょうしん]): “He came to Japan together with his parents”: [彼|かれ]は＿[日本|にほん]に[来|き]た。",
            answers: ["[両親|りょうしん] とともに"],
            explanation: "Noun + とともに: a formal と[一緒|いっしょ]に.",
          },
          {
            prompt: "With とともに (use [上|あ]がる): “As prices go up, fewer people are travelling”: [値段|ねだん]が＿、[旅行|りょこう]する[人|ひと]が[減|へ]っている。",
            answers: ["[上|あ]がる とともに"],
            explanation: "The plain non-past of a verb of change + とともに: the two move together.",
          },
          {
            prompt: "With と[同時|どうじ]に (use [終|お]わる): “The moment the exam finished, everyone stood up”: [試験|しけん]が＿、みんなが[立|た]った。",
            answers: ["[終|お]わる と [同時|どうじ] に", "[終|お]わった と [同時|どうじ] に"],
            explanation: "Both the plain non-past and the た form can come before と[同時|どうじ]に.",
          },
          {
            prompt: "With と[同時|どうじ]に (use [趣味|しゅみ]): “Cooking is my hobby and, at the same time, my job”: [料理|りょうり]は[私|わたし]の＿、[仕事|しごと]でもある。",
            answers: ["[趣味|しゅみ] で ある と [同時|どうじ] に"],
            explanation: "To say two things are true at once, a noun takes である first.",
          },
          {
            prompt: "Fix it, keeping [同時|どうじ]に (“I bought a new fridge at the same time as I moved”): [引|ひ]っ[越|こ]しの[同時|どうじ]に[冷蔵庫|れいぞうこ]を[買|か]った。",
            answers: [
              "[引|ひ]っ[越|こ]し と [同時|どうじ] に [冷蔵庫|れいぞうこ] を [買|か]った。",
              "[引|ひ]っ[越|こ]す と [同時|どうじ] に [冷蔵庫|れいぞうこ] を [買|か]った。",
              "[引|ひ]っ[越|こ]した と [同時|どうじ] に [冷蔵庫|れいぞうこ] を [買|か]った。",
              "[引|ひ]っ[越|こ]し を した と [同時|どうじ] に [冷蔵庫|れいぞうこ] を [買|か]った。",
              "[引|ひ]っ[越|こ]し を する と [同時|どうじ] に [冷蔵庫|れいぞうこ] を [買|か]った。",
            ],
            explanation: "“The same time **as**” is と[同時|どうじ]に.",
          },
        ],
      },
    ],
  },
];
