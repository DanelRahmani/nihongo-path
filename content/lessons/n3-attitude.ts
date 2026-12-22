import { jlpt } from "@/content/jlpt";
import type { Lesson } from "@/content/types";

export const n3Attitude: Lesson[] = [
  {
    slug: "you-to-suru",
    title: "Trying to, about to, and refusing to: ようとする",
    mark: "〜ようとする",
    summary: "Say someone makes an effort to do something, is on the point of doing it, or won't even try.",
    source: "Bunpro, “Verb[volitional]とする” and “〜ようとしない”; JLPT Sensei, “ようとする” and “ようとしない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "The volitional + **とする** says someone tries to do something or is just about to do it; the volitional + **としない** says they won't, or make no move to.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Volitional + とする", "Volitional + としない"],
        rows: [
          ["る-verb", "[起|お]きよう と する", "[食|た]べよう と しない"],
          ["う-verb", "[読|よ]もう と する", "[立|た]とう と しない"],
          ["する", "[電話|でんわ] しよう と する", "[勉強|べんきょう] しよう と しない"],
        ],
      },
      {
        type: "text",
        text: "する carries the tense: ようとした (tried to), ようとしている (is trying to, or is about to). The past often runs into a “but”, ようとしたが or ようとしたけど, and what stopped you. Before とき or たら, it's the moment just before: [出|で]かけようとしたとき, “just as I was about to go out”. With things that have no will of their own, ようとする usually means “about to” (a season drawing to an end); ようとしない can still say that something stubbornly won't happen.",
      },
      {
        type: "text",
        text: "Keep it apart from two patterns you know. ようと[思|おも]う is still in your head (I'm thinking of doing it), while ようとする has started moving. てみる does the thing, to see what it's like; ようとする aims at it, and may not get there.",
      },
      { type: "link", href: "/learn/n4-plans/te-miru", label: "てみる", text: "Try it and see." },
      { type: "link", href: "/learn/n4-plans/you-to-omou", label: "ようとおもう", text: "I'm thinking of doing it." },
      { type: "heading", text: "ようとする: try to" },
      {
        type: "examples",
        items: [
          {
            jp: "[朝|あさ] [五時|ごじ] に [起|お]き{よう と しました} が、 [起|お]きられません でした。",
            en: "I tried to get up at five in the morning, but I couldn't.",
            alt: "[朝|あさ] [五時|ごじ] に [起|お]き{よう と した} けど、 [起|お]きられなかった。",
          },
          {
            jp: "[電車|でんしゃ] で [本|ほん] を [読|よ]{もう と した} けど、 [人|ひと] が [多|おお]くて [読|よ]めなかった。",
            en: "I tried to read on the train, but it was so crowded that I couldn't.",
            alt: "[電車|でんしゃ] で [本|ほん] を [読|よ]{もう と しました} が、 [人|ひと] が [多|おお]くて [読|よ]めません でした。",
          },
          {
            jp: "[友達|ともだち] に [電話|でんわ] し{よう と した} けど、 スマホ が [見|み]つからなかった。",
            en: "I tried to ring my friend, but I couldn't find my phone.",
            alt: "[友達|ともだち] に [電話|でんわ] し{よう と しました} が、 スマホ が [見|み]つかりません でした。",
          },
          {
            jp: "[妹|いもうと] は [一人|ひとり] で [着物|きもの] を [着|き]{よう と して います}。",
            en: "My little sister is trying to get into a kimono by herself.",
            alt: "[妹|いもうと] は [一人|ひとり] で [着物|きもの] を [着|き]{よう と してる}。",
            note: "ている: the effort is going on now.",
          },
        ],
      },
      { type: "heading", text: "ようとする: be about to" },
      {
        type: "examples",
        items: [
          {
            jp: "バス を [降|お]り{よう と した} とき、 [切符|きっぷ] が ない の に [気|き]づいた。",
            en: "Just as I was about to get off the bus, I noticed I didn't have my ticket.",
            alt: "バス を [降|お]り{よう と した} とき、 [切符|きっぷ] が ない の に [気|き]づきました。",
          },
          {
            jp: "[私|わたし] が [話|はな]{そう と する} と、 [弟|おとうと] は いつも テレビ を つける。",
            en: "Whenever I'm about to say something, my little brother turns on the TV.",
            alt: "[私|わたし] が [話|はな]{そう と する} と、 [弟|おとうと] は いつも テレビ を つけます。",
          },
          {
            jp: "[長|なが]い [夏|なつ] が [終|お]わ{ろう と して います}。",
            en: "The long summer is drawing to an end.",
            alt: "[長|なが]い [夏|なつ] が [終|お]わ{ろう と して いる}。",
            note: "A season has no will, so this can only mean “about to”. It has a written, storytelling feel.",
          },
          {
            jp: "[帰|かえ]{ろう と した} とき、 [部長|ぶちょう] に [仕事|しごと] を [頼|たの]まれました。",
            en: "I was just about to go home when the manager asked me to do a job.",
            alt: "[帰|かえ]{ろう と した} とき、 [部長|ぶちょう] に [仕事|しごと] を [頼|たの]まれた。",
          },
        ],
      },
      { type: "heading", text: "ようとしない: won't, makes no move to" },
      {
        type: "examples",
        items: [
          {
            jp: "[息子|むすこ] は [野菜|やさい] を [食|た]べ{よう と しない}。",
            en: "My son refuses to eat vegetables.",
            alt: "[息子|むすこ] は [野菜|やさい] を [食|た]べ{よう と しません}。",
          },
          {
            jp: "[何度|なんど] [聞|き]いて も、 [彼|かれ] は [本当|ほんとう] の こと を [話|はな]{そう と しません} でした。",
            en: "However many times I asked, he made no attempt to tell the truth.",
            alt: "[何度|なんど] [聞|き]いて も、 [彼|かれ] は [本当|ほんとう] の こと を [話|はな]{そう と しなかった}。",
          },
          {
            jp: "うち の [犬|いぬ] は、 [雨|あめ] の [日|ひ] は [外|そと] に [出|で]{よう と しない}。",
            en: "On rainy days our dog won't so much as try to go outside.",
            alt: "うち の [犬|いぬ] は、 [雨|あめ] の [日|ひ] は [外|そと] に [出|で]{よう と しません}。",
          },
          {
            jp: "[試験|しけん] の [前|まえ] な のに、 [娘|むすめ] は [勉強|べんきょう] し{よう と しません}。",
            en: "She's got an exam coming up, but my daughter makes no effort to study.",
            alt: "[試験|しけん] の [前|まえ] な のに、 [娘|むすめ] は [勉強|べんきょう] し{よう と しない}。",
          },
          {
            jp: "お[年寄|としよ]り が [乗|の]って きて も、 [誰|だれ] も [立|た]{とう と しなかった}。",
            en: "Even when an elderly person got on, nobody made a move to stand up.",
            alt: "お[年寄|としよ]り が [乗|の]って きて も、 [誰|だれ] も [立|た]{とう と しません} でした。",
          },
        ],
      },
      {
        type: "pair",
        title: "Tried it, or tried to",
        a: { jp: "この [本|ほん] を [英語|えいご] で [読|よ]{んで みました}。", en: "I tried reading this book in English (I read some of it, to see how it went)." },
        b: { jp: "この [本|ほん] を [英語|えいご] で [読|よ]{もう と しました}。", en: "I tried to read this book in English (I set out to; I may not have managed)." },
        diff: "てみる: the reading happened, as an experiment. ようとする: the effort happened, and whether the reading did is left open. A “but I couldn't” follows it easily.",
      },
      {
        type: "pair",
        title: "Doesn't, or won't",
        a: { jp: "[彼|かれ] は [謝|あやま]{らない}。", en: "He doesn't apologise." },
        b: { jp: "[彼|かれ] は [謝|あやま]{ろう と しない}。", en: "He won't apologise (he shows no sign of being willing to)." },
        diff: "The plain negative only says it doesn't happen. ようとしない looks at the will behind it, usually with some impatience, and it's nearly always about someone else.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Volitional, not the plain form",
        text: "✗ ドアを[開|あ]けるとしました (meaning “I tried to open the door”) ✓ ドアを[開|あ]けようとしました. Trying takes the volitional: [開|あ]けよう, [飲|の]もう, しよう. After a plain form, とする is a different pattern (“suppose that …”).",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "どう した の？ ドア の [前|まえ] で。", en: "What's up? Why are you standing at the door?" },
          { speaker: "Kenta", jp: "さっき から [開|あ]け{よう と してる} ん だ けど、 だめ なん だ。", en: "I've been trying to open it for a while now, but it's no good." },
          { speaker: "Aya", jp: "それ、 [学校|がっこう] の [鍵|かぎ] だ よ。", en: "That's the key to the school." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite past, with ようとする (use [乗|の]る): “I tried to catch the last bus, but I didn't make it”: [最後|さいご]のバスに＿が、[間|ま]に[合|あ]いませんでした。",
            answers: ["[乗|の]ろう と しました", "[乗|の]ろう と した ん です"],
            explanation: "[乗|の]る is a う-verb: [乗|の]ろう, + としました.",
          },
          {
            prompt: "With ようとする, past (use [消|け]す): “Just as I was about to turn off the light, someone came”: [電気|でんき]を＿とき、[誰|だれ]かが[来|き]た。",
            answers: ["[消|け]そう と した", "[消|け]そう と して いた"],
            explanation: "[消|け]す → [消|け]そう, + とした before とき: the moment just before.",
          },
          {
            prompt: "Casual, with ようとしない (use [起|お]きる): “It's nine already, but she makes no move to get up”: もう[九時|くじ]なのに、[彼女|かのじょ]は＿。",
            answers: ["[起|お]きよう と しない", "[起|お]きよう と して いない", "[起|お]きよう と も しない", "[起|お]きよう と も して いない"],
            explanation: "[起|お]きる → [起|お]きよう, + としない: she won't even try.",
          },
          {
            prompt: "てみる or ようとする? Casual past (use [飲|の]む): “I tried this tea. It was delicious”: このお[茶|ちゃ]を＿。おいしかった。",
            answers: ["[飲|の]んで みた"],
            explanation: "You drank it to see what it was like, so it's てみる: [飲|の]んでみた.",
          },
          {
            prompt: "Fix it (meaning “I'm trying to remember these kanji”): この[漢字|かんじ]を[覚|おぼ]えるとしています。",
            answers: ["この [漢字|かんじ] を [覚|おぼ]えよう と して います。", "この [漢字|かんじ] を [覚|おぼ]えよう と して いる ん です。"],
            explanation: "“Try to” takes the volitional: [覚|おぼ]えようとしています.",
          },
        ],
      },
    ],
  },
  {
    slug: "furi-wo-suru",
    title: "Pretending: ふりをする",
    mark: "〜ふりをする",
    summary: "Say someone acts as if something were true when it isn't: asleep, ill, busy, not noticing.",
    source: "Bunpro, “ふりをする”; JLPT Sensei, “ふりをする”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **ふりをする** says someone puts on an act: they pretend that it's so.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb ている", "[寝|ね]て いる ふり を する"],
          ["Verb ない form", "[気|き]づかない ふり を する"],
          ["Verb た form", "[分|わ]かった ふり を する"],
          ["い-adjective", "[忙|いそが]しい ふり を する"],
          ["な-adjective + な", "[大丈夫|だいじょうぶ] な ふり を する"],
          ["Noun + の", "[病気|びょうき] の ふり を する"],
        ],
      },
      {
        type: "text",
        text: "ふり is a noun, “pretence, show”, so what comes before it takes the same shape as before any noun: な after a な-adjective, の after a noun. For a state you're faking, use ている: [寝|ね]ているふり is pretending to be asleep. The tense before ふり belongs to what you're faking, not to する: [分|わ]かったふりをする is to pretend you've understood.",
      },
      { type: "heading", text: "After a verb" },
      {
        type: "examples",
        items: [
          {
            jp: "[母|はは] が [部屋|へや] に [入|はい]って きた ので、 [寝|ね]て いる {ふり を した}。",
            en: "Mum came into my room, so I pretended to be asleep.",
            alt: "[母|はは] が [部屋|へや] に [入|はい]って きた ので、 [寝|ね]て いる {ふり を しました}。",
          },
          {
            jp: "[彼|かれ] は [私|わたし] を [見|み]て、 [気|き]づかない {ふり を しました}。",
            en: "He saw me and pretended not to notice.",
            alt: "[彼|かれ] は [私|わたし] を [見|み]て、 [気|き]づかない {ふり を した}。",
          },
          {
            jp: "[意味|いみ] が [分|わ]からない のに、 [分|わ]かった {ふり を して} しまった。",
            en: "I didn't know what it meant, but I went and pretended I'd understood.",
            alt: "[意味|いみ] が [分|わ]からない のに、 [分|わ]かった {ふり を して} しまいました。",
          },
          {
            jp: "[聞|き]こえなかった {ふり を しないで} ください。",
            en: "Please don't pretend you didn't hear.",
            alt: "[聞|き]こえなかった {ふり を しないで}。",
          },
        ],
      },
      { type: "heading", text: "After an adjective or a noun" },
      {
        type: "examples",
        items: [
          {
            jp: "[弟|おとうと] は [学校|がっこう] を [休|やす]みたくて、 [病気|びょうき] の {ふり を した}。",
            en: "My little brother wanted to stay off school, so he pretended to be ill.",
            alt: "[弟|おとうと] は [学校|がっこう] を [休|やす]みたくて、 [病気|びょうき] の {ふり を しました}。",
          },
          {
            jp: "[大丈夫|だいじょうぶ] な {ふり を して いました} が、 [本当|ほんとう] は とても [寂|さび]しかった です。",
            en: "I was pretending to be fine, but the truth is I was very lonely.",
            alt: "[大丈夫|だいじょうぶ] な {ふり を して いた} けど、 [本当|ほんとう] は とても [寂|さび]しかった。",
          },
          {
            jp: "[忙|いそが]しい {ふり を する} の は やめて ください。",
            en: "Please stop pretending to be busy.",
            alt: "[忙|いそが]しい {ふり を する} の は やめて。",
          },
          {
            jp: "[電話|でんわ] で、 [彼女|かのじょ] は [母|はは] の {ふり を した}。",
            en: "On the phone, she pretended to be my mother.",
            alt: "[電話|でんわ] で、 [彼女|かのじょ] は [母|はは] の {ふり を しました}。",
          },
        ],
      },
      {
        type: "pair",
        title: "Seems to be, or is putting it on",
        a: { jp: "[彼|かれ] は [寝|ね]て いる {よう です}。", en: "He seems to be asleep." },
        b: { jp: "[彼|かれ] は [寝|ね]て いる {ふり を して います}。", en: "He's pretending to be asleep." },
        diff: "ようです is your own guess from what you see, and it may well be true. ふりをする says it isn't true, and that he means to fool someone.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "ふり is a noun: の and な",
        text: "✗ [病気|びょうき]ふりをする ✓ [病気|びょうき]のふりをする. ✗ [元気|げんき]ふりをする ✓ [元気|げんき]なふりをする. A noun joins ふり with の, and a な-adjective with な.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "さっき [呼|よ]んだ のに、 [聞|き]こえなかった の？", en: "I called you just now. Didn't you hear?" },
          { speaker: "Tom", jp: "ごめん、 [音楽|おんがく] を [聞|き]いて いた ん だ。", en: "Sorry, I was listening to music." },
          { speaker: "Mika", jp: "ほんと？ [聞|き]こえない {ふり を して いた} でしょ？", en: "Really? You were pretending not to hear, weren't you?" },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        text: "A set phrase worth knowing: [見|み]て[見|み]ぬふりをする, to see something and look the other way. The ぬ is an old form of ない.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite past, with ふりをする (use [読|よ]む): “I pretended to be reading the newspaper”: [新聞|しんぶん]を＿。",
            answers: ["[読|よ]んで いる ふり を しました", "[読|よ]んで いる ふり しました", "[読|よ]んで いる ふり を して いました", "[読|よ]んで いる ふり して いました"],
            explanation: "A state you're faking takes ている: [読|よ]んでいる + ふりをしました.",
          },
          {
            prompt: "Casual past, with ふりをする: “She pretended to be a student”: [彼女|かのじょ]は[学生|がくせい]＿。",
            answers: ["の ふり を した", "の ふり した", "の ふり を して いた", "の ふり して いた"],
            explanation: "A noun takes の: [学生|がくせい]のふりをした.",
          },
          {
            prompt: "Casual past, with ふりをする (use [楽|たの]しい): “I didn't like the party, but I pretended to be having fun”: パーティーは[嫌|いや]だったけど、＿。",
            answers: ["[楽|たの]しい ふり を した", "[楽|たの]しい ふり した", "[楽|たの]しい ふり を して いた", "[楽|たの]しい ふり して いた"],
            explanation: "An い-adjective goes straight before ふり: [楽|たの]しいふりをした.",
          },
          {
            prompt: "With ふりをする, a polite request (use [知|し]る): “Please don't pretend not to know”: ＿ください。",
            answers: ["[知|し]らない ふり を しないで", "[知|し]らない ふり しないで", "[知|し]らない ふり は しないで", "[知|し]らない ふり を する の は やめて", "[知|し]らない ふり する の は やめて"],
            explanation: "[知|し]らない (don't know) + ふりを + しないで + ください.",
          },
          {
            prompt: "Fix it: [妹|いもうと]は[静|しず]かふりをしています。",
            answers: ["[妹|いもうと] は [静|しず]か な ふり を して います。", "[妹|いもうと] は [静|しず]か な ふり して います。"],
            explanation: "A な-adjective keeps な before the noun ふり: [静|しず]かなふり.",
          },
        ],
      },
    ],
  },
  {
    slug: "ni-chigainai",
    title: "It must be, no doubt about it: にちがいない",
    mark: "に[違|ちが]いない",
    summary: "Say you're convinced something is true, and place it beside はずだ, だろう and かもしれない.",
    source: "Bunpro, “に違いない”; JLPT Sensei, “に違いない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **に[違|ちが]いない** says you're sure of something you can't check: “it must be”, “there's no doubt that …”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain form", "[誰|だれ]か いる に [違|ちが]い ない"],
          ["い-adjective", "[高|たか]い に [違|ちが]い ない"],
          ["な-adjective (no だ)", "[大変|たいへん] に [違|ちが]い ない"],
          ["Noun (no だ)", "お[兄|にい]さん に [違|ちが]い ない"],
        ],
      },
      {
        type: "text",
        text: "[違|ちが]い is “difference, mistake”, so the words say “there's no mistake in it”. The past goes before it as usual: [来|き]たに[違|ちが]いない, [雨|あめ]だったに[違|ちが]いない. Politely it's に[違|ちが]いありません (に[違|ちが]いないです is also heard). It sounds strong and a little written, at home in stories and reports; in everyday chat people often say きっと…よ or 〜と[思|おも]う instead.",
      },
      {
        type: "table",
        caption: "How sure are you?",
        headers: ["Pattern", "How sure", "What it rests on"],
        rows: [
          ["に [違|ちが]い ない", "Convinced", "What you can see, or your own reasoning"],
          ["はず だ", "Expecting it", "Something you know: a timetable, a promise, how things usually go"],
          ["だろう · でしょう", "Fairly sure", "A guess, with or without a reason"],
          ["かも しれない", "Not sure", "It's possible, nothing more"],
        ],
      },
      { type: "link", href: "/learn/n4-seeming/hazu", label: "はずだ", text: "What you expect to be true." },
      { type: "link", href: "/learn/n4-seeming/kamoshirenai", label: "かもしれない", text: "It might be." },
      { type: "heading", text: "After a verb or an い-adjective" },
      {
        type: "examples",
        items: [
          {
            jp: "[部屋|へや] から [声|こえ] が [聞|き]こえる。 [誰|だれ]か いる に {[違|ちが]い ない}。",
            en: "I can hear a voice from the room. There's no doubt someone's in there.",
            alt: "[部屋|へや] から [声|こえ] が [聞|き]こえます。 [誰|だれ]か いる に {[違|ちが]い ありません}。",
          },
          {
            jp: "[彼女|かのじょ] が [電話|でんわ] に [出|で]ません。 [何|なに]か あった に {[違|ちが]い ありません}。",
            en: "She isn't answering her phone. Something must have happened, I'm sure of it.",
            alt: "[彼女|かのじょ] が [電話|でんわ] に [出|で]ない。 [何|なに]か あった に {[違|ちが]い ない}。",
          },
          {
            jp: "[駅|えき] の すぐ [前|まえ] だ から、 [家賃|やちん] は [高|たか]い に {[違|ちが]い ない}。",
            en: "It's right in front of the station, so the rent is bound to be high.",
            alt: "[駅|えき] の すぐ [前|まえ] です から、 [家賃|やちん] は [高|たか]い に {[違|ちが]い ありません}。",
          },
          {
            jp: "みんな に [褒|ほ]められて、 [息子|むすこ] は うれしかった に {[違|ちが]い ない}。",
            en: "Everyone praised him, so my son must have been delighted, no question.",
            alt: "みんな に [褒|ほ]められて、 [息子|むすこ] は うれしかった に {[違|ちが]い ありません}。",
          },
        ],
      },
      { type: "heading", text: "After a な-adjective or a noun" },
      {
        type: "examples",
        items: [
          {
            jp: "[毎朝|まいあさ] [四時|よじ] に [起|お]きる [仕事|しごと] は、 [大変|たいへん] に {[違|ちが]い ない}。",
            en: "A job where you get up at four every morning is hard, no doubt about it.",
            alt: "[毎朝|まいあさ] [四時|よじ] に [起|お]きる [仕事|しごと] は、 [大変|たいへん] に {[違|ちが]い ありません}。",
          },
          {
            jp: "[顔|かお] が [同|おな]じ だ から、 あの [人|ひと] は [田中|たなか]-さん の お[兄|にい]さん に {[違|ちが]い ない}。",
            en: "They've got the same face, so that must be Tanaka-san's brother.",
            alt: "[顔|かお] が [同|おな]じ です から、 あの [人|ひと] は [田中|たなか]-さん の お[兄|にい]さん に {[違|ちが]い ありません}。",
          },
          {
            jp: "こんな [絵|え] が [描|か]ける [人|ひと] は、 プロ に {[違|ちが]い ありません}。",
            en: "Anyone who can paint a picture like this has to be a professional.",
            alt: "こんな [絵|え] が [描|か]ける [人|ひと] は、 プロ に {[違|ちが]い ない}。",
          },
        ],
      },
      {
        type: "pair",
        title: "Should be, or must be",
        a: { jp: "[彼|かれ] は もう [家|いえ] に [着|つ]いた {はず です}。", en: "He should be home by now (he left at five, and it takes an hour)." },
        b: { jp: "[彼|かれ] は もう [家|いえ] に [着|つ]いた {に [違|ちが]い ありません}。", en: "He must be home by now (I'm certain of it)." },
        diff: "はず works it out from what you know. に[違|ちが]いない is about your certainty: you may have only a small sign to go on, but you have no doubts.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "No だ before に",
        text: "✗ あの[人|ひと]は[医者|いしゃ]だに[違|ちが]いない ✓ あの[人|ひと]は[医者|いしゃ]に[違|ちが]いない. As with かもしれない, a noun or な-adjective comes without だ. The past keeps its だった: [医者|いしゃ]だったに[違|ちが]いない. And it isn't for your own plans: ✗ [私|わたし]は[明日|あした][行|い]くに[違|ちが]いない ✓ [私|わたし]は[明日|あした][行|い]くつもりだ.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "あの [店|みせ]、 いつも [人|ひと] が [並|なら]んでる ね。", en: "There's always a queue at that place." },
          { speaker: "Aya", jp: "うん。 おいしい に {[違|ちが]い ない} よ。", en: "Yeah. It's got to be good.", needsReview: "に違いないよ may sound a little dramatic in a casual chat about a restaurant (絶対おいしいよ would be commoner)." },
          { speaker: "Kenta", jp: "じゃあ、 [明日|あした] [早|はや]く [行|い]って みよう。", en: "Then let's go early tomorrow and try it." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite, with に[違|ちが]いない (use [忘|わす]れる): “He must have forgotten the meeting”: [彼|かれ]は[会議|かいぎ]を＿。",
            answers: [
              "[忘|わす]れた に [違|ちが]い ありません",
              "[忘|わす]れた に [違|ちが]い ない です",
              "[忘|わす]れて いる に [違|ちが]い ありません",
              "[忘|わす]れて いる に [違|ちが]い ない です",
              "[忘|わす]れて しまった に [違|ちが]い ありません",
              "[忘|わす]れて しまった に [違|ちが]い ない です",
            ],
            explanation: "The plain past [忘|わす]れた + に[違|ちが]いありません.",
          },
          {
            prompt: "Casual, with に[違|ちが]いない: “That story must be a lie”: その[話|はなし]はうそ＿。",
            answers: ["に [違|ちが]い ない"],
            explanation: "A noun comes straight before it, with no だ: うそに[違|ちが]いない.",
          },
          {
            prompt: "Casual, with に[違|ちが]いない (use [寂|さび]しい): “Living on her own, my grandmother must be lonely”: [一人|ひとり]で[住|す]んでいる[祖母|そぼ]は、＿。",
            answers: ["[寂|さび]しい に [違|ちが]い ない"],
            explanation: "An い-adjective comes as it is: [寂|さび]しい + に[違|ちが]いない.",
          },
          {
            prompt: "はず or に[違|ちが]いない? Polite: “The timetable says ten, so the bus should come at ten”: バスは[十時|じゅうじ]に[来|く]る＿。",
            answers: ["はず です"],
            explanation: "You're going by a timetable, so it's an expectation: [来|く]るはずです.",
          },
          {
            prompt: "Fix it: あの[人|ひと]は[有名|ゆうめい]だに[違|ちが]いありません。",
            answers: [
              "あの [人|ひと] は [有名|ゆうめい] に [違|ちが]い ありません。",
              "あの [人|ひと] は [有名|ゆうめい] に [違|ちが]い ない です。",
              "あの [人|ひと] は [有名|ゆうめい] で ある に [違|ちが]い ありません。",
            ],
            explanation: "No だ before に[違|ちが]いない: [有名|ゆうめい]に[違|ちが]いありません. (The formal [有名|ゆうめい]である is fine too.)",
          },
        ],
      },
    ],
  },
  {
    slug: "beki",
    title: "Ought to, and ought not to: べき and べきではない",
    mark: "〜べき",
    summary: "Say what you think is the right thing to do, what someone shouldn't do, and what you should have done.",
    source: "Bunpro, “べき” and “べきではない”; JLPT Sensei, “べきだ” and “べきではない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A plain non-past verb + **べきだ** says something is the right thing to do (“ought to”), and **べきではない** says it's wrong (“ought not to”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Pattern", "Example"],
        rows: [
          ["Verb, plain non-past + べきだ", "[謝|あやま]る べき だ"],
          ["する: するべき or すべき", "[相談|そうだん] する べき だ · [相談|そうだん] すべき だ"],
          ["Before a noun: べき + noun", "[読|よ]む べき [本|ほん]"],
          ["Should have: べきだった", "[言|い]う べき だった"],
          ["Ought not to: べきではない", "[話|はな]す べき で は ない"],
        ],
      },
      {
        type: "text",
        text: "べき behaves like a noun: it takes だ, です and だった, and its negative is べきではない (べきじゃない in speech). する has a shorter form of its own, すべき, which is common in writing. The past べきだった looks back with regret: it was the right thing, and you didn't do it.",
      },
      {
        type: "text",
        text: "べき is your view of what's right, so it's stronger than ほうがいい, which is friendly advice. It isn't the word for a law or a rule you have no say in: that's なければならない. And because it tells people what's right, it can sound like a lecture; to a teacher or a boss, choose something softer.",
      },
      { type: "link", href: "/learn/n5-essentials/hou-ga-ii", label: "ほうがいい", text: "Friendly advice." },
      { type: "link", href: "/learn/n5-essentials/nakereba", label: "なければならない", text: "What you have to do." },
      { type: "heading", text: "べき: the right thing to do" },
      {
        type: "examples",
        items: [
          {
            jp: "[悪|わる]い の は [彼|かれ] だ から、 [彼|かれ] が [謝|あやま]る {べき だ} と [思|おも]う。",
            en: "He's the one in the wrong, so I think he ought to apologise.",
            alt: "[悪|わる]い の は [彼|かれ] です から、 [彼|かれ] が [謝|あやま]る {べき だ} と [思|おも]います。",
          },
          {
            jp: "[大事|だいじ] な こと は、 [家族|かぞく] に [相談|そうだん] {すべき です}。",
            en: "Important things ought to be talked over with your family.",
            alt: "[大事|だいじ] な こと は、 [家族|かぞく] に [相談|そうだん] {すべき だ}。",
          },
          {
            jp: "これ は [若|わか]い うち に [読|よ]む {べき} [本|ほん] です。",
            en: "This is a book you ought to read while you're young.",
            alt: "これ は [若|わか]い うち に [読|よ]む {べき} [本|ほん] だ。",
          },
          {
            jp: "この こと は [先生|せんせい] に も [話|はな]す {べき} でしょう か？",
            en: "Ought I to tell the teacher about this as well, do you think?",
            alt: "この こと は [先生|せんせい] に も [話|はな]す {べき} かな？",
          },
          {
            jp: "[会社|かいしゃ] は [給料|きゅうりょう] を もっと [上|あ]げる {べき だ}。",
            en: "The company ought to raise our wages more.",
            alt: "[会社|かいしゃ] は [給料|きゅうりょう] を もっと [上|あ]げる {べき です}。",
          },
        ],
      },
      { type: "heading", text: "べきだった: should have" },
      {
        type: "examples",
        items: [
          {
            jp: "ごめん ね。 もっと [早|はや]く [言|い]う {べき だった}。",
            en: "Sorry. I should have told you sooner.",
            alt: "すみません。 もっと [早|はや]く [言|い]う {べき でした}。",
          },
          {
            jp: "[出|で]かける [前|まえ] に、 [天気予報|てんきよほう] を [見|み]る {べき でした}。",
            en: "I should have looked at the weather forecast before I went out.",
            alt: "[出|で]かける [前|まえ] に、 [天気予報|てんきよほう] を [見|み]る {べき だった}。",
          },
          {
            jp: "[学生|がくせい] の とき に、 もっと [勉強|べんきょう] する {べき だった}。",
            en: "I should have studied harder when I was a student.",
            alt: "[学生|がくせい] の とき に、 もっと [勉強|べんきょう] する {べき でした}。",
          },
          {
            jp: "あの とき、 [誰|だれ]か に [手伝|てつだ]って もらう {べき でした}。",
            en: "I should have got someone to help me back then.",
            alt: "あの とき、 [誰|だれ]か に [手伝|てつだ]って もらう {べき だった}。",
          },
        ],
      },
      { type: "heading", text: "べきではない: ought not to" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼女|かのじょ] の [秘密|ひみつ] を [誰|だれ]か に [話|はな]す {べき で は ない} よ。",
            en: "You ought not to tell anyone her secret.",
            alt: "[彼女|かのじょ] の [秘密|ひみつ] を [誰|だれ]か に [話|はな]す {べき で は ありません} よ。",
          },
          {
            jp: "[彼|かれ] に お[金|かね] を [貸|か]す {べき じゃ ない} と [思|おも]う。",
            en: "I don't think you should lend him money.",
            alt: "[彼|かれ] に お[金|かね] を [貸|か]す {べき で は ない} と [思|おも]います。",
          },
          {
            jp: "[子供|こども] の [前|まえ] で そんな [話|はなし] を する {べき で は ありません}。",
            en: "You ought not to talk about things like that in front of the children.",
            alt: "[子供|こども] の [前|まえ] で そんな [話|はなし] を する {べき じゃ ない}。",
          },
          {
            jp: "あんな ひどい こと を [言|い]う {べき じゃ なかった}。",
            en: "I shouldn't have said such an awful thing.",
            alt: "あんな ひどい こと を [言|い]う {べき じゃ ありません でした}。",
          },
        ],
      },
      {
        type: "pair",
        title: "Advice, or what's right",
        a: { jp: "[彼女|かのじょ] に [謝|あやま]{った ほう が いい} よ。", en: "You'd better apologise to her (it'll go better for you)." },
        b: { jp: "[彼女|かのじょ] に [謝|あやま]{る べき だ} よ。", en: "You ought to apologise to her (it's the right thing to do)." },
        diff: "ほうがいい thinks of what works out best for you. べき passes judgement, so it presses harder. The verb changes too: た form before ほうがいい, plain non-past before べき.",
      },
      {
        type: "pair",
        title: "No choice, or the right choice",
        a: { jp: "[車|くるま] を [売|う]{らなければ ならない}。", en: "We have to sell the car (we've no choice)." },
        b: { jp: "[車|くるま] を [売|う]{る べき だ}。", en: "We ought to sell the car (I think it's the right decision)." },
        diff: "なければならない: something forces it on you. べき: it's your opinion, and you could still do otherwise.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The negative goes after べき",
        text: "✗ そんなことを[言|い]わないべきだ ✓ そんなことを[言|い]うべきではない. Keep the verb positive and make べき negative. And no た form before it: ✗ [言|い]ったべきだ ✓ [言|い]うべきだった (should have said).",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "[兄|あに] に [借|か]りた カメラ、 [落|お]として しまった ん だ。", en: "I've gone and dropped the camera I borrowed from my brother." },
          { speaker: "Aya", jp: "え、 もう お[兄|にい]さん に [言|い]った？", en: "Oh no. Have you told him yet?" },
          { speaker: "Kenta", jp: "まだ。 やっぱり [言|い]う {べき} かな。", en: "Not yet. I suppose I ought to." },
          { speaker: "Aya", jp: "もちろん。 すぐ [言|い]う {べき だ} よ。", en: "Of course. You should tell him straight away." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite, with べき (use [払|はら]う): “The company ought to pay for the taxi too”: タクシーのお[金|かね]も、[会社|かいしゃ]が＿。",
            answers: ["[払|はら]う べき です", "[払|はら]う べき なん です"],
            explanation: "The plain non-past [払|はら]う + べきです.",
          },
          {
            prompt: "Casual, with べき (use [持|も]ってくる): “I should have brought a map”: [地図|ちず]を＿。",
            answers: ["[持|も]って くる べき だった"],
            explanation: "“Should have” is べきだった, and the verb stays non-past: [持|も]ってくるべきだった.",
          },
          {
            prompt: "Casual, with べき (use [信|しん]じる): “You ought not to believe everything he says”: [彼|かれ]の[話|はなし]を[全部|ぜんぶ]＿。",
            answers: ["[信|しん]じる べき で は ない", "[信|しん]じる べき じゃ ない"],
            explanation: "The verb stays positive and べき turns negative: [信|しん]じるべきではない.",
          },
          {
            prompt: "Polite question, with べき (use する): “What should we do first?”: [最初|さいしょ]に[何|なに]を＿か？",
            answers: ["する べき です", "すべき です", "する べき でしょう", "すべき でしょう", "する べき なん でしょう", "すべき なん でしょう", "する べき なん です", "すべき なん です", "する べき な の でしょう", "すべき な の でしょう"],
            explanation: "する takes べき as するべき or the shorter すべき.",
          },
          {
            prompt: "Fix it (“You ought not to go there alone”): あそこへ[一人|ひとり]で[行|い]かないべきです。",
            answers: [
              "あそこ へ [一人|ひとり] で [行|い]く べき で は ありません。",
              "あそこ へ [一人|ひとり] で [行|い]く べき じゃ ありません。",
              "あそこ へ [一人|ひとり] で [行|い]く べき で は ない です。",
              "あそこ へ [一人|ひとり] で [行|い]く べき じゃ ない です。",
            ],
            explanation: "The negative goes on べき, not on the verb: [行|い]くべきではありません.",
          },
        ],
      },
    ],
  },
  {
    slug: "mono-da",
    title: "That's how it is, and how it used to be: ものだ",
    mark: "〜ものだ",
    summary: "Say what's natural or expected of anyone, and look back fondly on what you often used to do.",
    source: "Bunpro, “ものだ” and “たものだ”; JLPT Sensei, “ものだ” and “たものだ”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei lists ものだ at N2."),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **ものだ** says that's how things are, or how people should behave; a た form + **ものだ** remembers what you used to do.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain non-past", "[変|か]わる もの だ"],
          ["Verb ない form", "[覚|おぼ]えられない もの だ"],
          ["い-adjective", "[早|はや]い もの だ"],
          ["な-adjective + な", "[大変|たいへん] な もの だ"],
          ["Used to: verb た form", "[泳|およ]いだ もの だ"],
        ],
      },
      {
        type: "text",
        text: "もの is “thing”, written in kana here: “X is a thing that …”. The subject is a whole kind, such as people, children or promises, and not one person on one day. When it's about behaviour, a general truth turns into a gentle reminder: [助|たす]けるものだ, “one helps (so you should too)”. In speech もの often shrinks to もん: そういうもんだよ (that's just how it goes).",
      },
      {
        type: "text",
        text: "After the た form it's something you did again and again, long enough ago to miss; よく and [昔|むかし]は often come along. A plain よく[泳|およ]いだ gives the fact, and ものだ adds the feeling.",
      },
      { type: "heading", text: "ものだ: that's how it is" },
      {
        type: "examples",
        items: [
          {
            jp: "[人|ひと] の [心|こころ] は [変|か]わる {もの です}。",
            en: "People's hearts change. That's the way of things.",
            alt: "[人|ひと] の [心|こころ] は [変|か]わる {もの だ}。",
          },
          {
            jp: "[子供|こども] は すぐ [大|おお]きく なる {もの だ} ね。",
            en: "Children grow up fast, as children do.",
            alt: "[子供|こども] は すぐ [大|おお]きく なる {もの です} ね。",
          },
          {
            jp: "[新|あたら]しい [言葉|ことば] は、 すぐ に は [覚|おぼ]えられない {もの です}。",
            en: "New words don't stick straight away. That's only natural.",
            alt: "[新|あたら]しい [言葉|ことば] は、 すぐ に は [覚|おぼ]えられない {もの だ}。",
          },
          {
            jp: "[一年|いちねん] は [早|はや]い {もの です} ね。",
            en: "How quickly a year goes by, doesn't it?",
            alt: "[一年|いちねん] は [早|はや]い {もの だ} ね。",
          },
          {
            jp: "[初|はじ]めて の [仕事|しごと] は [大変|たいへん] な {もの だ} よ。",
            en: "A first job is always hard. That's how first jobs are.",
            alt: "[初|はじ]めて の [仕事|しごと] は [大変|たいへん] な {もの です} よ。",
          },
        ],
      },
      { type: "heading", text: "ものだ: what one does" },
      {
        type: "examples",
        items: [
          {
            jp: "[困|こま]って いる [人|ひと] が いたら、 [助|たす]ける {もの だ}。",
            en: "When someone's in trouble, you help them. That's what people do.",
            alt: "[困|こま]って いる [人|ひと] が いたら、 [助|たす]ける {もの です}。",
          },
          {
            jp: "[約束|やくそく] は [守|まも]る {もの です}。",
            en: "Promises are made to be kept.",
            alt: "[約束|やくそく] は [守|まも]る {もの だ}。",
          },
          {
            jp: "[食|た]べる [前|まえ] に は、 [手|て] を [洗|あら]う {もの だ} よ。",
            en: "You wash your hands before you eat. That's how it's done.",
            alt: "[食|た]べる [前|まえ] に は、 [手|て] を [洗|あら]う {もの です} よ。",
          },
          {
            jp: "[先輩|せんぱい] に は [先|さき] に [挨拶|あいさつ] する {もの だ} と [言|い]われた。",
            en: "I was told that you greet your seniors first, as a matter of course.",
            alt: "[先輩|せんぱい] に は [先|さき] に [挨拶|あいさつ] する {もの だ} と [言|い]われました。",
          },
        ],
      },
      { type: "heading", text: "たものだ: used to" },
      {
        type: "examples",
        items: [
          {
            jp: "[子供|こども] の とき は、 よく この [川|かわ] で [泳|およ]いだ {もの です}。",
            en: "When I was a child I used to swim in this river all the time. Happy days.",
            alt: "[子供|こども] の とき は、 よく この [川|かわ] で [泳|およ]いだ {もの だ}。",
          },
          {
            jp: "[昔|むかし] は、 [父|ちち] と よく [山|やま] に [登|のぼ]った {もの だ}。",
            en: "In the old days, Dad and I would often go climbing together. Good times.",
            alt: "[昔|むかし] は、 [父|ちち] と よく [山|やま] に [登|のぼ]った {もの です}。",
          },
          {
            jp: "[大学|だいがく] の とき は、 [友達|ともだち] と [朝|あさ] まで [話|はな]した {もの だ} よ。",
            en: "At university, my friends and I used to talk till morning. Those were the days.",
            alt: "[大学|だいがく] の とき は、 [友達|ともだち] と [朝|あさ] まで [話|はな]した {もの です} よ。",
          },
          {
            jp: "[冬|ふゆ] に なる と、 [祖母|そぼ] が [手袋|てぶくろ] を [編|あ]んで くれた {もの です}。",
            en: "When winter came, Grandma would always knit us gloves. I remember it fondly.",
            alt: "[冬|ふゆ] に なる と、 [祖母|そぼ] が [手袋|てぶくろ] を [編|あ]んで くれた {もの だ}。",
          },
        ],
      },
      {
        type: "pair",
        title: "The fact, or the memory",
        a: { jp: "[日本|にほん] に いた とき、 よく ラーメン を [食|た]べ{ました}。", en: "When I was in Japan, I often ate ramen." },
        b: { jp: "[日本|にほん] に いた とき、 よく ラーメン を [食|た]べ{た もの です}。", en: "When I was in Japan, I used to eat ramen all the time (and I miss it)." },
        diff: "ました reports what you did. たものです looks back at it from far off, with feeling.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Used to, not did once",
        text: "✗ [去年|きょねん]、[一度|いちど][京都|きょうと]に[行|い]ったものだ ✓ [去年|きょねん]、[一度|いちど][京都|きょうと]に[行|い]った. たものだ is for what you did again and again, long ago. For “have been, at some time”, use たことがある: [京都|きょうと]に[行|い]ったことがある.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Tom", jp: "この [町|まち] も、 ずいぶん [変|か]わりました ね。", en: "This town's changed a lot, hasn't it?" },
          { speaker: "Ms Mori", jp: "ええ。 [昔|むかし] は ここ で よく [友達|ともだち] と [遊|あそ]んだ {もの です}。", en: "Yes. How often I used to play here with my friends, in the old days." },
          { speaker: "Tom", jp: "[今|いま] は ビル ばかり です ね。", en: "It's nothing but big buildings now." },
          { speaker: "Ms Mori", jp: "[町|まち] は [変|か]わる {もの です} から。", en: "Well, towns do change. That's how it is." },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        text: "The negative of the “what one does” sense is ものではない, “one doesn't”: [人|ひと]の[手紙|てがみ]を[読|よ]むものではない (you don't read other people's letters).",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite, with ものだ (use [疲|つか]れる): “Anyone gets tired after work; it's only natural”: [仕事|しごと]の[後|あと]は、[誰|だれ]でも＿。",
            answers: ["[疲|つか]れる もの です", "[疲|つか]れる もん です"],
            explanation: "The plain non-past [疲|つか]れる + ものです: that's how people are.",
          },
          {
            prompt: "Casual, with ものだ, looking back (use [見|み]る): “In the old days we'd often watch films together”: [昔|むかし]は、よく[一緒|いっしょ]に[映画|えいが]を＿。",
            answers: ["[見|み]た もの だ", "[見|み]た もん だ"],
            explanation: "A fond memory of something you did often: the た form [見|み]た + ものだ.",
          },
          {
            prompt: "Casual, with ものだ (use [難|むずか]しい): “Exams are hard; they always are”: [試験|しけん]は＿。",
            answers: ["[難|むずか]しい もの だ", "[難|むずか]しい もん だ"],
            explanation: "An い-adjective goes straight before it: [難|むずか]しいものだ.",
          },
          {
            prompt: "Casual, with ものだ (use [返|かえ]す): “Money you borrow gets paid back; that's how it works”: [借|か]りたお[金|かね]は＿よ。",
            answers: ["[返|かえ]す もの だ", "[返|かえ]す もん だ"],
            explanation: "What anyone is expected to do: the plain non-past [返|かえ]す + ものだ.",
          },
          {
            prompt: "Fix it (a fond memory): [子供|こども]のとき、よくこの[公園|こうえん]で[遊|あそ]ぶものだ。",
            answers: [
              "[子供|こども] の とき、 よく この [公園|こうえん] で [遊|あそ]んだ もの だ。",
              "[子供|こども] の とき、 よく この [公園|こうえん] で [遊|あそ]んだ もん だ。",
              "[子供|こども] の とき、 よく この [公園|こうえん] で [遊|あそ]んだ もの です。",
              "[子供|こども] の とき、 よく この [公園|こうえん] で [遊|あそ]んだ もん です。",
            ],
            explanation: "“Used to” takes the た form: [遊|あそ]んだものだ.",
          },
        ],
      },
    ],
  },
  {
    slug: "koto-da",
    title: "The thing to do, and no need to: ことだ and ことはない",
    mark: "〜ことだ",
    summary: "Give firm advice about what matters most, and tell someone there's no need to do something.",
    source: "Bunpro, “ことだ” and “ことはない”; JLPT Sensei, “ことだ” and “ことはない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei lists ことだ at N2."),
    blocks: [
      {
        type: "idea",
        text: "A plain non-past verb + **ことだ** tells someone the thing to do, and + **ことはない** tells them there's no need to.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Pattern", "Example"],
        rows: [
          ["Verb, plain non-past + ことだ", "[休|やす]む こと だ"],
          ["Verb ない form + ことだ", "[無理|むり] を しない こと だ"],
          ["Verb, plain non-past + ことはない", "[急|いそ]ぐ こと は ない"],
        ],
      },
      {
        type: "text",
        text: "ことだ boils the advice down to one thing: if you want that, *this* is what to do. It often follows a condition ([合格|ごうかく]したければ, [風邪|かぜ]のときは). It speaks from experience, to a friend, a child or a student, so it's out of place to a teacher or a boss. ほうがいい is softer, and fits almost anywhere.",
      },
      {
        type: "text",
        text: "ことはない takes a worry or a burden off someone: [心配|しんぱい]することはない, “no need to worry”. It can also protest: you needn't have gone that far. なくてもいい says you're allowed not to; ことはない says there's no reason to. わざわざ (going to the trouble) often comes before it. Politely it's ことはありません, and in speech the は may drop.",
      },
      { type: "link", href: "/learn/n5-essentials/hou-ga-ii", label: "ほうがいい", text: "The softer advice." },
      { type: "link", href: "/learn/n5-essentials/nakute-mo-ii", label: "なくてもいい", text: "You don't have to." },
      { type: "heading", text: "ことだ: the thing to do" },
      {
        type: "examples",
        items: [
          {
            jp: "[日本語|にほんご] が [上手|じょうず] に なりたい なら、 [毎日|まいにち] [話|はな]す {こと だ} よ。",
            en: "If you want to get good at Japanese, the thing to do is speak it every day.",
            alt: "[日本語|にほんご] が [上手|じょうず] に なりたい なら、 [毎日|まいにち] [話|はな]す {こと です} よ。",
          },
          {
            jp: "[風邪|かぜ] の とき は、 ゆっくり [休|やす]む {こと です}。",
            en: "When you've got a cold, the one thing to do is rest.",
            alt: "[風邪|かぜ] の とき は、 ゆっくり [休|やす]む {こと だ}。",
          },
          {
            jp: "[疲|つか]れて いる とき は、 [無理|むり] を しない {こと だ}。",
            en: "When you're tired, the main thing is not to overdo it.",
            alt: "[疲|つか]れて いる とき は、 [無理|むり] を しない {こと です}。",
          },
          {
            jp: "[試験|しけん] に [合格|ごうかく] したければ、 [授業|じゅぎょう] を よく [聞|き]く {こと です} ね。",
            en: "If you want to pass the exam, the thing to do is listen carefully in class.",
            alt: "[試験|しけん] に [合格|ごうかく] したければ、 [授業|じゅぎょう] を よく [聞|き]く {こと だ} ね。",
          },
        ],
      },
      { type: "heading", text: "ことはない: there's no need to" },
      {
        type: "examples",
        items: [
          {
            jp: "[心配|しんぱい] する {こと は ない} よ。 みんな [初|はじ]めて なん だ から。",
            en: "There's no need to worry. It's everyone's first time.",
            alt: "[心配|しんぱい] する {こと は ありません} よ。 みんな [初|はじ]めて なん です から。",
          },
          {
            jp: "[時間|じかん] は まだ あります から、 [急|いそ]ぐ {こと は ありません}。",
            en: "We've still got time, so there's no need to rush.",
            alt: "[時間|じかん] は まだ ある から、 [急|いそ]ぐ {こと は ない}。",
          },
          {
            jp: "[一度|いちど] [失敗|しっぱい] した だけ で、 [諦|あきら]める {こと は ない} よ。",
            en: "There's no need to give up just because it went wrong once.",
            alt: "[一度|いちど] [失敗|しっぱい] した だけ で、 [諦|あきら]める {こと は ありません} よ。",
          },
          {
            jp: "わざわざ [会社|かいしゃ] まで [行|い]く {こと は ありません}。 [電話|でんわ] で [大丈夫|だいじょうぶ] です。",
            en: "There's no need to go all the way to the office. A phone call will do.",
            alt: "わざわざ [会社|かいしゃ] まで [行|い]く {こと は ない}。 [電話|でんわ] で [大丈夫|だいじょうぶ] だ よ。",
          },
          {
            jp: "そんな に [怒|おこ]る {こと は ない} でしょう？",
            en: "There's no need to get that angry, is there?",
            alt: "そんな に [怒|おこ]る {こと ない} でしょ？",
            note: "A protest: it isn't worth that much anger.",
          },
        ],
      },
      {
        type: "pair",
        title: "What anyone does, or what you should do",
        a: { jp: "[人|ひと] の [話|はなし] は [最後|さいご] まで [聞|き]く {もの だ}。", en: "You hear people out. That's just good manners." },
        b: { jp: "[人|ひと] の [話|はなし] は [最後|さいご] まで [聞|き]く {こと だ}。", en: "The thing for you to do is hear people out." },
        diff: "ものだ reminds you of what everyone is expected to do. ことだ is advice for the person in front of you: do this, and it'll go better.",
      },
      {
        type: "pair",
        title: "You may skip it, or there's no call for it",
        a: { jp: "[全部|ぜんぶ] [覚|おぼ]え{なくて も いい です}。", en: "You don't have to learn it all." },
        b: { jp: "[全部|ぜんぶ] [覚|おぼ]え{る こと は ありません}。", en: "There's no need to learn it all." },
        diff: "なくてもいい gives permission not to. ことはない says there's no reason to, often to calm someone who thinks they must.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Advice stays in the non-past",
        text: "✗ [熱|ねつ]があるなら、[薬|くすり]を[飲|の]んだことだ ✓ [熱|ねつ]があるなら、[薬|くすり]を[飲|の]むことだ. The た form belongs to ほうがいい ([飲|の]んだほうがいい), not to ことだ. With ことはない a た form changes the meaning altogether: [心配|しんぱい]したことはない is “I've never worried”.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "[明日|あした] の [発表|はっぴょう] が [怖|こわ]くて、 [寝|ね]られない。", en: "I'm so scared of tomorrow's presentation that I can't sleep." },
          { speaker: "Tom", jp: "そんな に [緊張|きんちょう] する {こと は ない} よ。 たくさん [練習|れんしゅう] した でしょ？", en: "There's no need to be that nervous. You've practised a lot, haven't you?" },
          { speaker: "Mika", jp: "うん。 でも、 [間違|まちが]えたら どう しよう。", en: "Yes. But what if I make a mistake?" },
          { speaker: "Tom", jp: "[大|おお]きい [声|こえ] で、 ゆっくり [話|はな]す {こと だ} よ。 それ だけ。", en: "The thing to do is speak up and take it slowly. That's all." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Casual, with ことだ (use [寝|ね]る): “If you've got a headache, the thing to do is get an early night”: [頭|あたま]が[痛|いた]いなら、[早|はや]く＿よ。",
            answers: ["[寝|ね]る こと だ"],
            explanation: "The plain non-past [寝|ね]る + ことだ: this is the thing to do.",
          },
          {
            prompt: "Polite, with ことはない (use [買|か]う): “There's no need to buy a new one”: [新|あたら]しいのを＿。",
            answers: ["[買|か]う こと は ありません", "[買|か]う こと は ない です", "[買|か]う こと ありません", "[買|か]う こと ない です"],
            explanation: "[買|か]う + ことはありません: no reason to.",
          },
          {
            prompt: "Casual, with ことはない (use [泣|な]く): “It's all right. There's no need to cry”: [大丈夫|だいじょうぶ]だよ。＿よ。",
            answers: ["[泣|な]く こと は ない", "[泣|な]く こと ない"],
            explanation: "[泣|な]く + ことはない, to calm someone.",
          },
          {
            prompt: "Polite, with ことだ (use [食|た]べすぎる): “If you want to stay healthy, the thing is not to overeat”: [健康|けんこう]でいたければ、＿。",
            answers: ["[食|た]べすぎない こと です"],
            explanation: "“The thing is not to …” takes the ない form: [食|た]べすぎない + ことです.",
          },
          {
            prompt: "Fix it, keeping ことだ (you're giving advice): [分|わ]からないときは、[先生|せんせい]に[聞|き]いたことだ。",
            answers: ["[分|わ]からない とき は、 [先生|せんせい] に [聞|き]く こと だ。", "[分|わ]からない とき は、 [先生|せんせい] に [聞|き]く こと です。"],
            explanation: "Advice with ことだ takes the plain non-past: [聞|き]くことだ.",
          },
        ],
      },
    ],
  },
  {
    slug: "zuni",
    title: "Without doing, and can't help doing: ずに and ずにはいられない",
    mark: "〜ずに",
    summary: "The more written “without …ing”, and the pattern for what you can't stop yourself from doing.",
    source: "Bunpro, “ずに” and “ずにはいられない”; JLPT Sensei, “ずに” and “ずにはいられない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "The ない form with ない → **ずに** says “without doing”, like ないで, and **ずにはいられない** says you can't help doing something.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Verb", "Without: ずに", "Can't help: ずにはいられない"],
        rows: [
          ["る-verb", "[食|た]べない → [食|た]べずに", "[食|た]べずに は いられない"],
          ["う-verb", "[言|い]わない → [言|い]わずに", "[笑|わら]わずに は いられない"],
          ["する", "しない → せずに", "[心配|しんぱい] せずに は いられない"],
        ],
      },
      {
        type: "text",
        text: "ず is an old negative, so ずに sounds a little more formal than ないで and turns up a lot in writing, but people say it too. する is the odd one out: せずに. [来|く]る is [来|こ]ずに. Like ないで, it covers both “without” and “instead of”.",
      },
      {
        type: "text",
        text: "ずにはいられない is word for word “can't be without doing”: the feeling is too strong to hold back. ないではいられない says the same in a more everyday way. It's about your own feelings, so for someone else add ようだ or らしい, or describe them as that sort of person (…いられない[人|ひと]).",
      },
      { type: "link", href: "/learn/n4-plans/naide-zuni", label: "ないで", text: "Without, instead of." },
      { type: "heading", text: "ずに: without, instead of" },
      {
        type: "examples",
        items: [
          {
            jp: "[疲|つか]れて いた ので、 [何|なに] も [食|た]べ{ずに} [寝|ね]ました。",
            en: "I was tired, so I went to bed without eating anything.",
            alt: "[疲|つか]れて いた から、 [何|なに] も [食|た]べ{ずに} [寝|ね]た。",
          },
          {
            jp: "[彼|かれ] は [何|なに] も [言|い]わ{ずに} [帰|かえ]った。",
            en: "He went home without saying a word.",
            alt: "[彼|かれ] は [何|なに] も [言|い]わ{ずに} [帰|かえ]りました。",
          },
          {
            jp: "[値段|ねだん] を [見|み]{ずに} [買|か]って しまった。",
            en: "I went and bought it without looking at the price.",
            alt: "[値段|ねだん] を [見|み]{ずに} [買|か]って しまいました。",
          },
          {
            jp: "ノック も {せずに} [部屋|へや] に [入|はい]らないで ください。",
            en: "Please don't come into my room without even knocking.",
            alt: "ノック も {せずに} [部屋|へや] に [入|はい]らないで。",
          },
          {
            jp: "[今日|きょう] は [車|くるま] を [使|つか]わ{ずに}、 [歩|ある]いて [行|い]きました。",
            en: "Today I walked there instead of using the car.",
            alt: "[今日|きょう] は [車|くるま] を [使|つか]わ{ずに}、 [歩|ある]いて [行|い]った。",
          },
        ],
      },
      { type: "heading", text: "ずにはいられない: can't help doing" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼|かれ] の [顔|かお] を [見|み]て、 [笑|わら]わ{ずに は いられなかった}。",
            en: "When I saw his face, I couldn't help laughing.",
            alt: "[彼|かれ] の [顔|かお] を [見|み]て、 [笑|わら]わ{ずに は いられません でした}。",
          },
          {
            jp: "[悲|かな]しい [映画|えいが] を [見|み]る と、 [泣|な]か{ずに は いられません}。",
            en: "When I watch a sad film, I can't stop myself from crying.",
            alt: "[悲|かな]しい [映画|えいが] を [見|み]る と、 [泣|な]か{ずに は いられない}。",
          },
          {
            jp: "おいしすぎて、 もう [一|ひと]つ [食|た]べ{ずに は いられなかった}。",
            en: "They were so good that I couldn't resist having another one.",
            alt: "おいしすぎて、 もう [一|ひと]つ [食|た]べ{ずに は いられません でした}。",
          },
          {
            jp: "[娘|むすめ] の [帰|かえ]り が [遅|おそ]い と、 [心配|しんぱい] {せずに は いられない}。",
            en: "When my daughter's late home, I can't help worrying.",
            alt: "[娘|むすめ] の [帰|かえ]り が [遅|おそ]い と、 [心配|しんぱい] {せずに は いられません}。",
          },
          {
            jp: "[母|はは] は、 [困|こま]って いる [人|ひと] を [見|み]る と、 [助|たす]け{ずに は いられない} [人|ひと] です。",
            en: "My mum is someone who can't see a person in trouble without helping.",
            alt: "[母|はは] は、 [困|こま]って いる [人|ひと] を [見|み]る と、 [助|たす]け{ずに は いられない} [人|ひと] だ。",
          },
        ],
      },
      {
        type: "pair",
        title: "Same meaning, different feel",
        a: { jp: "[地図|ちず] を [見|み]{ないで} [歩|ある]きました。", en: "I walked without looking at the map." },
        b: { jp: "[地図|ちず] を [見|み]{ずに} [歩|ある]きました。", en: "I walked without looking at the map (a touch more formal)." },
        diff: "Both say “without”. ないで is the everyday choice; ずに is crisper and common in writing.",
      },
      {
        type: "pair",
        title: "It happened, or it couldn't be stopped",
        a: { jp: "[冗談|じょうだん] を [聞|き]いて、 [笑|わら]{って しまいました}。", en: "I heard the joke and laughed (it slipped out)." },
        b: { jp: "[冗談|じょうだん] を [聞|き]いて、 [笑|わら]{わずに は いられません でした}。", en: "I heard the joke and couldn't help laughing." },
        diff: "てしまう says it happened, though you didn't mean it to. ずにはいられない says there was no holding it back.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "せずに, and not with ください",
        text: "✗ [連絡|れんらく]しずに[休|やす]んだ ✓ [連絡|れんらく]せずに[休|やす]んだ. する becomes せずに. And ずに can't make a request: ✗ ここで[写真|しゃしん]を[撮|と]らずにください ✓ ここで[写真|しゃしん]を[撮|と]らないでください.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "え、 ケーキ、 もう ない の？", en: "What, there's no cake left?" },
          { speaker: "Kenta", jp: "ごめん。 [少|すこ]し [食|た]べたら、 [全部|ぜんぶ] [食|た]べ{ずに は いられなかった}。", en: "Sorry. Once I'd had a little, I couldn't help eating the lot." },
          { speaker: "Aya", jp: "[私|わたし] に [聞|き]か{ずに}？ ひどい！", en: "Without asking me? That's mean!" },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With ずに (use [使|つか]う): “I wrote this letter without using a computer”: パソコンを＿、この[手紙|てがみ]を[書|か]きました。",
            answers: ["[使|つか]わずに"],
            explanation: "[使|つか]わない → [使|つか]わずに.",
          },
          {
            prompt: "With ずに (use する): “She left without even saying goodbye”: [彼女|かのじょ]は[挨拶|あいさつ]も＿、[行|い]ってしまった。",
            answers: ["せずに"],
            explanation: "する is irregular here: せずに.",
          },
          {
            prompt: "Casual past, with ずにはいられない (use [買|か]う): “It was so cute, I couldn't help buying it”: かわいくて、＿。",
            answers: ["[買|か]わずに は いられなかった", "[買|か]わずに いられなかった"],
            explanation: "[買|か]わない → [買|か]わずに, + はいられなかった.",
          },
          {
            prompt: "Polite, with ずにはいられない (use [読|よ]む): “With this novel, I can't help reading on to the end”: この[小説|しょうせつ]は、[最後|さいご]まで＿。",
            answers: ["[読|よ]まずに は いられません", "[読|よ]まずに は いられない です", "[読|よ]まずに いられません", "[読|よ]まずに いられない です"],
            explanation: "[読|よ]まない → [読|よ]まずに, + はいられません.",
          },
          {
            prompt: "Fix it (“Please don't touch this”): これに[触|さわ]らずにください。",
            answers: ["これ に [触|さわ]らないで ください。"],
            explanation: "A request takes ないで, not ずに: [触|さわ]らないでください.",
          },
        ],
      },
    ],
  },
  {
    slug: "sasete-morau",
    title: "Getting to do it, with thanks: させてもらう",
    mark: "〜させてもらう",
    summary: "Say someone lets you do something and you're grateful for it, and recognise the very humble させていただきます.",
    source: "Bunpro, “させてもらう”; Agency for Cultural Affairs, Guidelines on Honorifics (敬語の指針, 2007), on させていただく",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei has no entry for させてもらう (it lists させてください at N4)."),
    blocks: [
      {
        type: "idea",
        text: "The causative's て form + **もらう** says someone lets you do something and you're glad of it: “I got to …”, “they let me …”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Verb", "Causative て form", "Get to do it"],
        rows: [
          ["る-verb: [続|つづ]ける", "[続|つづ]けさせて", "[続|つづ]けさせて もらう"],
          ["う-verb: [休|やす]む", "[休|やす]ませて", "[休|やす]ませて もらう"],
          ["う-verb ending in う: [使|つか]う", "[使|つか]わせて", "[使|つか]わせて もらう"],
          ["する", "させて", "させて もらう"],
        ],
      },
      {
        type: "text",
        text: "It's two patterns you know, one inside the other. させる is “let me do it”, and てもらう is “I receive the favour”. So you are the subject and you do the action, and the person who lets you takes に: [父|ちち]に[車|くるま]を[使|つか]わせてもらった, “Dad let me use the car”. Seen from the giver's side, it's [父|ちち]が[車|くるま]を[使|つか]わせてくれた. もらえた (was able to get) fits when you were lucky to be allowed.",
      },
      {
        type: "text",
        text: "いただく is the humble もらう, so させていただく is the same pattern to or about someone you look up to. In announcements it has grown into a very polite “I will”: [始|はじ]めさせていただきます, “with your permission, we'll begin”. At this level, it's enough to recognise it.",
      },
      { type: "link", href: "/learn/n4-giving-voice/te-ageru-kureru-morau", label: "てもらう", text: "Someone does it for you." },
      { type: "link", href: "/learn/n4-giving-voice/sasete-kudasai", label: "させてください", text: "Asking to be allowed." },
      { type: "heading", text: "させてもらう: they let me" },
      {
        type: "examples",
        items: [
          {
            jp: "[頭|あたま] が [痛|いた]かった ので、 [部長|ぶちょう] に [会議|かいぎ] を [休|やす]ま{せて もらいました}。",
            en: "I had a headache, so my manager let me miss the meeting.",
            alt: "[頭|あたま] が [痛|いた]かった ので、 [部長|ぶちょう] に [会議|かいぎ] を [休|やす]ま{せて もらった}。",
          },
          {
            jp: "[友達|ともだち] に ピアノ を [弾|ひ]か{せて もらった}。",
            en: "My friend let me play their piano.",
            alt: "[友達|ともだち] に ピアノ を [弾|ひ]か{せて もらいました}。",
          },
          {
            jp: "[店|みせ] の [人|ひと] に [頼|たの]んで、 トイレ を [使|つか]わ{せて もらいました}。",
            en: "I asked the shop assistant, and got to use the toilet.",
            alt: "[店|みせ] の [人|ひと] に [頼|たの]んで、 トイレ を [使|つか]わ{せて もらった}。",
          },
          {
            jp: "[先生|せんせい] に、 [授業|じゅぎょう] で [発表|はっぴょう] {させて もらった}。",
            en: "My teacher let me give a presentation in class.",
            alt: "[先生|せんせい] に、 [授業|じゅぎょう] で [発表|はっぴょう] {させて もらいました}。",
          },
          {
            jp: "[親|おや] に、 [好|す]き な [音楽|おんがく] を [続|つづ]け{させて もらって います}。",
            en: "My parents are letting me keep up the music I love, and I'm grateful.",
            alt: "[親|おや] に、 [好|す]き な [音楽|おんがく] を [続|つづ]け{させて もらって いる}。",
            note: "ている: they go on letting me.",
          },
        ],
      },
      { type: "heading", text: "させていただきます: a humble “I will”" },
      {
        type: "examples",
        items: [
          {
            jp: "これ から [会議|かいぎ] を [始|はじ]め{させて いただきます}。",
            en: "With your permission, we'll now begin the meeting.",
          },
          {
            jp: "[今日|きょう] は [五時|ごじ] で [閉|し]め{させて いただきます}。",
            en: "We'll be closing at five today, if you'll allow us.",
            note: "On a notice outside a shop: nobody has been asked, but it's worded as if the customers had agreed.",
          },
          {
            jp: "[私|わたし] から [説明|せつめい] {させて いただきます}。",
            en: "Allow me to explain.",
          },
          {
            jp: "[先生|せんせい] の [本|ほん] を [読|よ]ま{せて いただきました}。",
            en: "I've had the pleasure of reading your book, Professor.",
          },
        ],
      },
      {
        type: "pair",
        title: "Who does it?",
        a: { jp: "[祖母|そぼ] に ケーキ を [作|つく]{って もらった}。", en: "Grandma made me a cake." },
        b: { jp: "[祖母|そぼ] に ケーキ を [作|つく]{らせて もらった}。", en: "Grandma let me make the cake." },
        diff: "てもらう: Grandma does the baking, for you. させてもらう: you do the baking, and Grandma allows it.",
      },
      {
        type: "pair",
        title: "Asking, or announcing",
        a: { jp: "この [机|つくえ] を [使|つか]わせて {ください}。", en: "Please let me use this desk." },
        b: { jp: "この [机|つくえ] を [使|つか]わせて {もらいます}。", en: "I'll be using this desk, thanks." },
        diff: "ください asks and waits for an answer. もらいます takes the permission as given, so if nobody has agreed yet, it can sound pushy.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The one who lets you takes に",
        text: "✗ [父|ちち]が[私|わたし]に[車|くるま]を[使|つか]わせてもらいました ✓ [父|ちち]に[車|くるま]を[使|つか]わせてもらいました. With もらう, you are the subject; for [父|ちち]が, use くれる: [使|つか]わせてくれました. And don't add an extra さ to a う-verb: ✗ [休|やす]まさせていただきます ✓ [休|やす]ませていただきます.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "すごい [写真|しゃしん]！ どこ で [撮|と]った の？", en: "What a photo! Where did you take it?" },
          { speaker: "Kenta", jp: "お[寺|てら] の [中|なか]。 [特別|とくべつ] に [撮|と]ら{せて もらった} ん だ。", en: "Inside the temple. I got special permission to take it." },
          { speaker: "Aya", jp: "いい な。 どう やって お[願|ねが]い した の？", en: "Lucky you. How did you ask?" },
          { speaker: "Kenta", jp: "「[一枚|いちまい] だけ [撮|と]らせて ください」 って。", en: "I said, “Please let me take just one.”" },
        ],
      },
      {
        type: "callout",
        kind: "culture",
        text: "させていただきます is everywhere in shops, speeches and emails. It fits best when someone really does allow you to do the thing, and you benefit from it. Where neither is true, some people find it overdone, and a plain します or いたします is enough.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite past, with もらう (use [運転|うんてん]する): “My brother let me drive his new car”: [兄|あに]に[新|あたら]しい[車|くるま]を＿。",
            answers: ["[運転|うんてん] させて もらいました", "[運転|うんてん] させて もらった ん です", "[運転|うんてん] させて もらえました"],
            explanation: "する → させて, + もらいました. Your brother allows it, and you drive.",
          },
          {
            prompt: "Casual past, with もらう (use [読|よ]む): “My sister let me read her letter”: [姉|あね]に[手紙|てがみ]を＿。",
            answers: ["[読|よ]ませて もらった", "[読|よ]ませて もらえた"],
            explanation: "[読|よ]む → [読|よ]ませる → [読|よ]ませて + もらった.",
          },
          {
            prompt: "てもらう or させてもらう? Polite past (use [運|はこ]ぶ): “I had my friend carry the heavy box for me”: [友達|ともだち]に[重|おも]い[箱|はこ]を＿。",
            answers: ["[運|はこ]んで もらいました", "[運|はこ]んで もらった ん です"],
            explanation: "Your friend does the carrying, so no causative: [運|はこ]んでもらいました.",
          },
          {
            prompt: "Very polite, with させていただく (use [案内|あんない]する): “Allow me to show you round”: [私|わたし]が＿。",
            answers: ["[案内|あんない] させて いただきます", "ご[案内|あんない] させて いただきます", "[案内|あんない] を させて いただきます", "ご[案内|あんない] を させて いただきます"],
            explanation: "する → させて, + いただきます: a humble “I will”.",
          },
          {
            prompt: "Fix the verb form, keeping いただきます: [明日|あした]は[仕事|しごと]を[休|やす]まさせていただきます。",
            answers: ["[明日|あした] は [仕事|しごと] を [休|やす]ませて いただきます。"],
            explanation: "The causative of [休|やす]む is [休|やす]ませる, with no extra さ: [休|やす]ませて.",
          },
        ],
      },
    ],
  },
  {
    slug: "koto-ni-natte-iru",
    title: "The rule, and your own rule: ことになっている and ことにしている",
    mark: "ことになっている",
    summary: "Say what the rule or the arrangement is, and what you've made your own habit.",
    source: "Bunpro, “ことになっている” and “ことにする”; JLPT Sensei, “ことになっている”; Makino & Tsutsui, Dictionary of Basic Japanese Grammar (koto ni suru, koto ni naru)",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2", "JLPT Sensei lists ことになっている at N3."),
    blocks: [
      {
        type: "idea",
        text: "A plain non-past verb + **ことになっている** says that's the rule or the arrangement; + **ことにしている** says it's a rule you've made for yourself.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "It's the rule, it's arranged", "I make a point of it"],
        rows: [
          ["Verb, plain non-past", "[出|だ]す こと に なって いる", "[食|た]べる こと に して いる"],
          ["Verb ない form", "[使|つか]わない こと に なって いる", "[見|み]ない こと に して いる"],
        ],
      },
      {
        type: "text",
        text: "You've met ことになった (it's been decided) and ことにした (I've decided). Those are about the moment of deciding. With ている the decision still holds: it was decided, and that's how things stand now. なる leaves out who decided, so ことになっている suits rules, customs and plans; する is your own choice, so ことにしている suits habits you keep on purpose.",
      },
      {
        type: "text",
        text: "ことになっている explains a rule without giving an order, so it's gentler than てはいけません or なければなりません: “that's how it's done here”. In speech both shorten: ことになってる, ことにしてる.",
      },
      { type: "link", href: "/learn/n4-plans/koto-ni-suru-naru", label: "ことにする and ことになる", text: "The moment of deciding." },
      { type: "link", href: "/learn/n4-plans/you-ni-suru-naru", label: "ようにする", text: "Make an effort to." },
      { type: "heading", text: "ことになっている: that's the rule" },
      {
        type: "examples",
        items: [
          {
            jp: "ごみ は [朝|あさ] [八時|はちじ] まで に [出|だ]す こと に {なって います}。",
            en: "The rubbish has to be out by eight in the morning. That's the rule here.",
            alt: "ごみ は [朝|あさ] [八時|はちじ] まで に [出|だ]す こと に {なって いる}。",
          },
          {
            jp: "[授業中|じゅぎょうちゅう] は、 スマホ を [使|つか]わない こと に {なって いる}。",
            en: "The rule is that we don't use our phones in class.",
            alt: "[授業中|じゅぎょうちゅう] は、 スマホ を [使|つか]わない こと に {なって います}。",
          },
          {
            jp: "この [図書館|としょかん] で は、 [五冊|ごさつ] まで [借|か]りられる こと に {なって います}。",
            en: "At this library, the rule is that you can borrow up to five books.",
            alt: "この [図書館|としょかん] で は、 [五冊|ごさつ] まで [借|か]りられる こと に {なって いる}。",
          },
          {
            jp: "うち で は、 [最後|さいご] に お[風呂|ふろ] に [入|はい]った [人|ひと] が [掃除|そうじ] する こと に {なって いる}。",
            en: "In our house, the rule is that whoever has the last bath does the cleaning.",
            alt: "うち で は、 [最後|さいご] に お[風呂|ふろ] に [入|はい]った [人|ひと] が [掃除|そうじ] する こと に {なって います}。",
          },
        ],
      },
      { type: "heading", text: "ことになっている: it's arranged" },
      {
        type: "examples",
        items: [
          {
            jp: "[明日|あした] の [三時|さんじ] に、 [駅|えき] で [友達|ともだち] と [会|あ]う こと に {なって います}。",
            en: "I'm due to meet a friend at the station at three tomorrow.",
            alt: "[明日|あした] の [三時|さんじ] に、 [駅|えき] で [友達|ともだち] と [会|あ]う こと に {なって いる}。",
          },
          {
            jp: "[次|つぎ] の [会議|かいぎ] で は、 [森|もり]-さん が [発表|はっぴょう] する こと に {なって います}。",
            en: "Mori-san is down to present at the next meeting.",
            alt: "[次|つぎ] の [会議|かいぎ] で は、 [森|もり]-さん が [発表|はっぴょう] する こと に {なって いる}。",
          },
          {
            jp: "[新|あたら]しい [駅|えき] は、 [来年|らいねん] の [春|はる] に できる こと に {なって いる}。",
            en: "The new station is due to be finished next spring.",
            alt: "[新|あたら]しい [駅|えき] は、 [来年|らいねん] の [春|はる] に できる こと に {なって います}。",
          },
          {
            jp: "[夏休|なつやす]み は、 [家族|かぞく] で [北海道|ほっかいどう] に [行|い]く こと に {なって いる} ん だ。",
            en: "The plan is that we're going to Hokkaido as a family in the summer holidays.",
            alt: "[夏休|なつやす]み は、 [家族|かぞく] で [北海道|ほっかいどう] に [行|い]く こと に {なって いる} ん です。",
          },
        ],
      },
      { type: "heading", text: "ことにしている: my own rule" },
      {
        type: "examples",
        items: [
          {
            jp: "[寝|ね]る [前|まえ] に は、 スマホ を [見|み]ない こと に {して います}。",
            en: "I make a point of not looking at my phone before bed.",
            alt: "[寝|ね]る [前|まえ] に は、 スマホ を [見|み]ない こと に {して いる}。",
          },
          {
            jp: "[疲|つか]れた [日|ひ] は、 [甘|あま]い もの を [食|た]べる こと に {して いる}。",
            en: "On tiring days I have something sweet. It's a little rule of mine.",
            alt: "[疲|つか]れた [日|ひ] は、 [甘|あま]い もの を [食|た]べる こと に {して います}。",
          },
          {
            jp: "[毎月|まいつき]、 [一万円|いちまんえん] [貯金|ちょきん] する こと に {して います}。",
            en: "I make a point of saving ten thousand yen every month.",
            alt: "[毎月|まいつき]、 [一万円|いちまんえん] [貯金|ちょきん] する こと に {して いる}。",
          },
          {
            jp: "[友達|ともだち] に は お[金|かね] を [貸|か]さない こと に {して いる} ん だ。",
            en: "I make it a rule not to lend money to friends.",
            alt: "[友達|ともだち] に は お[金|かね] を [貸|か]さない こと に {して いる} ん です。",
          },
        ],
      },
      {
        type: "pair",
        title: "Whose rule is it?",
        a: { jp: "[日曜日|にちようび] は [働|はたら]かない こと に {して います}。", en: "I don't work on Sundays (I've decided not to)." },
        b: { jp: "[日曜日|にちようび] は [働|はたら]かない こと に {なって います}。", en: "We don't work on Sundays (that's the rule)." },
        diff: "する: you set the rule, and you could change it. なる: the rule is simply there, and you go along with it.",
      },
      {
        type: "pair",
        title: "Deciding, or keeping it up",
        a: { jp: "[朝|あさ] は [牛乳|ぎゅうにゅう] を [飲|の]む こと に {しました}。", en: "I've decided to drink milk in the mornings." },
        b: { jp: "[朝|あさ] は [牛乳|ぎゅうにゅう] を [飲|の]む こと に {して います}。", en: "I make a point of drinking milk in the mornings." },
        diff: "ことにした is the decision, perhaps made just now. ことにしている says you made it a while ago and have kept to it.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not your rule, not する",
        text: "✗ この[国|くに]では、[車|くるま]は[右|みぎ]を[走|はし]ることにしています ✓ この[国|くに]では、[車|くるま]は[右|みぎ]を[走|はし]ることになっています. A law isn't your personal habit. And ことにしている needs something you chose: for what simply happens every day, say it plainly. ✗ [毎日|まいにち]、[学校|がっこう]で[疲|つか]れることにしている ✓ [毎日|まいにち]、[学校|がっこう]で[疲|つか]れる.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Tom", jp: "[朝|あさ] は [何時|なんじ] に [来|く]れば いい です か？", en: "What time should I come in the morning?" },
          { speaker: "Ms Sato", jp: "[九時|くじ] まで に [来|く]る こと に {なって います}。 でも、 [私|わたし] は [八時|はちじ] に [来|く]る こと に {して います}。", en: "We're supposed to be in by nine. But I make a point of coming at eight." },
          { speaker: "Tom", jp: "どうして です か？", en: "Why's that?" },
          { speaker: "Ms Sato", jp: "[八時|はちじ] から は、 [電車|でんしゃ] が とても [混|こ]む ん です。", en: "From eight on, the trains get very crowded." },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        text: "ようにしている is close to ことにしている, but softer: [野菜|やさい]を[食|た]べるようにしている is “I try to eat vegetables” (some days I don't), while [食|た]べることにしている is a rule you keep.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite, with ことに, your own rule (use [使|つか]う): “I make it a rule not to use the car on my days off”: [休|やす]みの[日|ひ]は、[車|くるま]を＿。",
            answers: ["[使|つか]わない こと に して います", "[使|つか]わない こと に して いる ん です"],
            explanation: "Your own choice, and you keep it up: [使|つか]わないことにしています.",
          },
          {
            prompt: "Polite, with ことに, the rule here (use [脱|ぬ]ぐ): “In this room, you're supposed to take off your shoes”: この[部屋|へや]では、[靴|くつ]を＿。",
            answers: ["[脱|ぬ]ぐ こと に なって います", "[脱|ぬ]ぐ こと に なって いる ん です"],
            explanation: "A rule that's simply there: [脱|ぬ]ぐことになっています.",
          },
          {
            prompt: "Casual, with ことになっている (use [始|はじ]まる): “The concert's due to start at six”: コンサートは[六時|ろくじ]に＿。",
            answers: ["[始|はじ]まる こと に なって いる", "[始|はじ]まる こと に なって いる ん だ"],
            explanation: "Something arranged: [始|はじ]まる + ことになっている.",
          },
          {
            prompt: "する or なる? Casual: “I make a point of walking to the station”: [駅|えき]まで[歩|ある]くことに＿。",
            answers: ["して いる", "して いる ん だ"],
            explanation: "A habit you chose: [歩|ある]くことにしている.",
          },
          {
            prompt: "Fix it (it's the law, not your choice): [日本|にほん]では、[車|くるま]は[左|ひだり]を[走|はし]ることにしています。",
            answers: ["[日本|にほん] で は、 [車|くるま] は [左|ひだり] を [走|はし]る こと に なって います。", "[日本|にほん] で は、 [車|くるま] は [左|ひだり] を [走|はし]る こと に なって いる ん です。"],
            explanation: "A rule nobody in particular chose: [走|はし]ることになっています.",
          },
        ],
      },
    ],
  },
  {
    slug: "nai-koto-wa-nai",
    title: "A half-hearted yes, and not necessarily: ないことはない and とはかぎらない",
    mark: "ないことはない",
    summary: "Admit something with a “but”, and say that what people assume isn't always so.",
    source: "Bunpro, “ないことはない”, “とは限らない” and “必ずしも”; JLPT Sensei, “ないことはない” and “とは限らない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "The ない form + **ことはない** is two negatives that make a hesitant yes (“it's not that I don't …”), and a plain form + **とは[限|かぎ]らない** says something isn't necessarily so.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "It's not that … not", "Not necessarily"],
        rows: [
          ["Verb", "[食|た]べられない こと は ない", "[勝|か]つ と は [限|かぎ]らない"],
          ["い-adjective", "[痛|いた]くない こと は ない", "おいしい と は [限|かぎ]らない"],
          ["な-adjective", "[好|す]き じゃ ない こと は ない", "[大変|たいへん] だ と は [限|かぎ]らない"],
          ["Noun", "—", "[本当|ほんとう] だ と は [限|かぎ]らない"],
        ],
      },
      {
        type: "text",
        text: "ないことはない says yes, but only just: it's possible, or partly true, and a “but” usually follows. ないこともない is nearly the same. ないわけではない is close too, and often fits as well: it takes back what someone might assume, while ないことはない weighs up how far it's true.",
      },
      {
        type: "text",
        text: "[限|かぎ]る is “to limit”, so とは[限|かぎ]らない says you can't limit it to that: there are exceptions. Before it, a noun or な-adjective may drop its だ. とは[言|い]えない (you can't say that …) is a close relative. [必|かなら]ずしも (necessarily) often comes along, always with a negative after it.",
      },
      { type: "link", href: "/learn/n3-attitude/koto-da", label: "ことはない", text: "No need to: a different pattern, after a positive verb." },
      { type: "link", href: "/learn/n3-reasons/wake-dewa-nai", label: "わけではない", text: "It's not that …" },
      { type: "heading", text: "ないことはない: it's not that … not" },
      {
        type: "examples",
        items: [
          {
            jp: "[辛|から]い もの は [食|た]べられない {こと は ない} けど、 あまり [好|す]き じゃ ない。",
            en: "It's not that I can't eat spicy food, but I'm not very keen on it.",
            alt: "[辛|から]い もの は [食|た]べられない {こと は ありません} けど、 あまり [好|す]き じゃ ありません。",
          },
          {
            jp: "[今|いま] から [急|いそ]げば、 [間|ま]に[合|あ]わない {こと は ありません}。",
            en: "If we hurry now, we might just make it.",
            alt: "[今|いま] から [急|いそ]げば、 [間|ま]に[合|あ]わない {こと は ない}。",
          },
          {
            jp: "この [漢字|かんじ] は、 [読|よ]めない {こと は ない} けど、 [書|か]けない。",
            en: "It's not that I can't read this kanji, but I can't write it.",
            alt: "この [漢字|かんじ] は、 [読|よ]めない {こと は ありません} けど、 [書|か]けません。",
          },
          {
            jp: "[痛|いた]くない {こと は ない} けど、 [心配|しんぱい] しないで。",
            en: "It's not that it doesn't hurt, but don't worry.",
            alt: "[痛|いた]くない {こと は ない} です けど、 [心配|しんぱい] しないで ください。",
          },
          {
            jp: "この [色|いろ] は [好|す]き じゃ ない {こと は ない} けど、 さっき の ほう が いい な。",
            en: "It's not that I don't like this colour, but I prefer the one from before.",
            needsReview: "好きじゃないことはない: 嫌いじゃない(けど) may be the commoner way to say it.",
          },
        ],
      },
      { type: "heading", text: "とは[限|かぎ]らない: not necessarily" },
      {
        type: "examples",
        items: [
          {
            jp: "[有名|ゆうめい] な [店|みせ] が おいしい と は {[限|かぎ]らない}。",
            en: "A famous restaurant isn't necessarily good.",
            alt: "[有名|ゆうめい] な [店|みせ] が おいしい と は {[限|かぎ]りません}。",
          },
          {
            jp: "[強|つよ]い チーム が いつも [勝|か]つ と は {[限|かぎ]りません}。",
            en: "The stronger team doesn't always win.",
            alt: "[強|つよ]い チーム が いつも [勝|か]つ と は {[限|かぎ]らない}。",
          },
          {
            jp: "ネット の [話|はなし] が [全部|ぜんぶ] [本当|ほんとう] だ と は {[限|かぎ]らない} よ。",
            en: "Not everything on the internet is necessarily true, you know.",
            alt: "ネット の [話|はなし] が [全部|ぜんぶ] [本当|ほんとう] だ と は {[限|かぎ]りません} よ。",
          },
          {
            jp: "[給料|きゅうりょう] が いい [仕事|しごと] が、 [大変|たいへん] だ と は {[限|かぎ]らない}。",
            en: "A well-paid job isn't necessarily a hard one.",
            alt: "[給料|きゅうりょう] が いい [仕事|しごと] が、 [大変|たいへん] だ と は {[限|かぎ]りません}。",
          },
          {
            jp: "[失敗|しっぱい] しない と は {[限|かぎ]らない} から、 よく [準備|じゅんび] しよう。",
            en: "There's no guarantee it won't go wrong, so let's prepare well.",
            alt: "[失敗|しっぱい] しない と は {[限|かぎ]らない} から、 よく [準備|じゅんび] しましょう。",
          },
        ],
      },
      { type: "heading", text: "[必|かなら]ずしも: necessarily" },
      {
        type: "examples",
        items: [
          {
            jp: "[大|おお]きい [会社|かいしゃ] が {[必|かなら]ずしも} いい [会社|かいしゃ] だ と は [限|かぎ]らない。",
            en: "A big company isn't necessarily a good company.",
            alt: "[大|おお]きい [会社|かいしゃ] が {[必|かなら]ずしも} いい [会社|かいしゃ] だ と は [限|かぎ]りません。",
          },
          {
            jp: "お[金|かね] が ある [人|ひと] が {[必|かなら]ずしも} [幸|しあわ]せ な わけ で は ありません。",
            en: "People with money aren't necessarily happy.",
            alt: "お[金|かね] が ある [人|ひと] が {[必|かなら]ずしも} [幸|しあわ]せ な わけ じゃ ない。",
          },
          {
            jp: "[親|おや] の [意見|いけん] が {[必|かなら]ずしも} [正|ただ]しい と は [限|かぎ]りません。",
            en: "Your parents' opinion isn't necessarily right.",
            alt: "[親|おや] の [意見|いけん] が {[必|かなら]ずしも} [正|ただ]しい と は [限|かぎ]らない。",
          },
          {
            jp: "[英語|えいご] の [先生|せんせい] が {[必|かなら]ずしも} アメリカ[人|じん] と は [限|かぎ]らない。",
            en: "An English teacher isn't necessarily American.",
            alt: "[英語|えいご] の [先生|せんせい] が {[必|かなら]ずしも} アメリカ[人|じん] と は [限|かぎ]りません。",
            note: "だ left out before とは: アメリカ[人|じん]だとは is fine too.",
          },
        ],
      },
      {
        type: "pair",
        title: "One ない or two",
        a: { jp: "[彼|かれ] の パーティー に [行|い]{く こと は ない} よ。", en: "There's no need to go to his party." },
        b: { jp: "[彼|かれ] の パーティー に [行|い]{かない こと は ない} よ。", en: "It's not that I won't go to his party (I might)." },
        diff: "After a positive verb, ことはない tells someone there's no need. After a ない form, the two negatives cancel out, and what's left is a weak yes.",
      },
      {
        type: "pair",
        title: "Maybe not, or no way",
        a: { jp: "[彼|かれ] が [来|く]る {と は [限|かぎ]らない}。", en: "He won't necessarily come." },
        b: { jp: "[彼|かれ] が [来|く]る {わけ が ない}。", en: "There's no way he'll come." },
        diff: "とは[限|かぎ]らない only says it isn't certain. わけがない shuts the door.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Both need their negative",
        text: "✗ お[酒|さけ]は[飲|の]むことはないけど、あまり[好|す]きじゃない (meaning “it's not that I don't drink”) ✓ お[酒|さけ]は[飲|の]まないことはないけど、あまり[好|す]きじゃない. Without the first ない, it says there's no need to drink. ✗ [答|こた]えは[必|かなら]ずしも[一|ひと]つです ✓ [答|こた]えは[必|かなら]ずしも[一|ひと]つとは[限|かぎ]りません. [必|かなら]ずしも wants a negative at the end.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "スキー、 できる？", en: "Can you ski?" },
          { speaker: "Kenta", jp: "できない {こと は ない} けど、 [子供|こども] の とき に [一度|いちど] やった だけ。", en: "It's not that I can't, but I've only done it once, when I was a kid." },
          { speaker: "Aya", jp: "じゃあ、 [今度|こんど] [一緒|いっしょ] に [行|い]こう よ。", en: "Then let's go together some time." },
          { speaker: "Kenta", jp: "いい けど、 [上手|じょうず] に できる と は {[限|かぎ]らない} よ。", en: "All right, but there's no guarantee I'll be any good." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Casual, with ことはない (use [飲|の]む): “It's not that I don't drink coffee, but I like tea better”: コーヒーは＿けど、お[茶|ちゃ]のほうが[好|す]きだ。",
            answers: ["[飲|の]まない こと は ない", "[飲|の]まない こと も ない", "[飲|の]まない こと ない"],
            explanation: "Two negatives: [飲|の]まない + ことはない (or こともない).",
          },
          {
            prompt: "Polite, with ことはない (use できる): “It's not that it can't be done, but it'll take time”: ＿が、[時間|じかん]がかかります。",
            answers: ["できない こと は ありません", "できない こと は ない です", "できない こと も ありません", "できない こと も ない です", "できない こと ありません", "できない こと ない です"],
            explanation: "できない + ことはありません: it can be done, only just.",
          },
          {
            prompt: "Casual, with [限|かぎ]る (use [悪|わる]い): “Cheap things aren't necessarily bad”: [安|やす]い[物|もの]が＿。",
            answers: ["[悪|わる]い と は [限|かぎ]らない", "[必|かなら]ずしも [悪|わる]い と は [限|かぎ]らない"],
            explanation: "An い-adjective goes straight before it: [悪|わる]いとは[限|かぎ]らない.",
          },
          {
            prompt: "Fill in the word for “necessarily” (not いつも): “The first answer isn't necessarily right”: [最初|さいしょ]の[答|こた]えが＿[正|ただ]しいとは[限|かぎ]らない。",
            answers: ["[必|かなら]ずしも", "[必|かなら]ず"],
            explanation: "[必|かなら]ずしも … とは[限|かぎ]らない: not necessarily. (Plain [必|かなら]ず, “for certain”, fits here too.)",
          },
          {
            prompt: "Fix it (“It's not that I can't sing, but I'm embarrassed”): [歌|うた]えることはないけど、[恥|は]ずかしい。",
            answers: ["[歌|うた]えない こと は ない けど、 [恥|は]ずかしい。", "[歌|うた]えない こと も ない けど、 [恥|は]ずかしい。", "[歌|うた]えない わけ で は ない けど、 [恥|は]ずかしい。", "[歌|うた]えない わけ じゃ ない けど、 [恥|は]ずかしい。", "[歌|うた]えない こと ない けど、 [恥|は]ずかしい。"],
            explanation: "“It's not that I can't” needs both negatives: [歌|うた]えないことはない.",
          },
        ],
      },
    ],
  },
  {
    slug: "marude",
    title: "Just as if, exactly like: まるで with ようだ and みたいだ",
    mark: "まるで",
    summary: "Make a vivid comparison with something you know isn't really so.",
    source: "Bunpro, “まるで…ようだ”; JLPT Sensei, “まるで”; Makino & Tsutsui, Dictionary of Basic Japanese Grammar (yoo da)",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**まるで** before a ようだ or みたいだ comparison makes it vivid: “just like …”, “just as if …”, when you know it isn't really so.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["What it does", "よう (more formal)", "みたい (casual)"],
        rows: [
          ["Noun: is just like", "まるで [絵|え] の よう だ", "まるで ホテル みたい だ"],
          ["Verb, plain form: is just as if", "まるで [春|はる] が [来|き]た よう だ", "まるで [春|はる] が [来|き]た みたい だ"],
          ["Before a noun: + な", "まるで [映画|えいが] の よう な [話|はなし]", "まるで [子供|こども] みたい な こと"],
          ["Before a verb or adjective: + に", "まるで [兄弟|きょうだい] の よう に [似|に]て いる", "まるで [昼|ひる] みたい に [明|あか]るい"],
        ],
      },
      {
        type: "text",
        text: "You know ようだ and みたいだ for “seems” and for “like”. まるで settles which one is meant: it's a comparison, not a guess. It comes before the thing you compare with, and ようだ or みたいだ usually completes it at the end. In writing you'll also meet まるで…かのように, with an extra か: the same “as if”.",
      },
      { type: "link", href: "/learn/n4-seeming/you-mitai", label: "ようだ and みたい", text: "Seems, and like." },
      { type: "heading", text: "まるで: just like, just as if" },
      {
        type: "examples",
        items: [
          {
            jp: "[雪|ゆき] の [町|まち] は、 {まるで} [絵|え] の よう です。",
            en: "The town in the snow is just like a painting.",
            alt: "[雪|ゆき] の [町|まち] は、 {まるで} [絵|え] の よう だ。",
          },
          {
            jp: "この [部屋|へや]、 {まるで} ホテル みたい だ ね。",
            en: "This room's just like a hotel, isn't it?",
            alt: "この [部屋|へや]、 {まるで} ホテル みたい です ね。",
          },
          {
            jp: "[彼女|かのじょ] の [歌|うた] は、 {まるで} プロ の よう だった。",
            en: "Her singing was just like a professional's.",
            alt: "[彼女|かのじょ] の [歌|うた] は、 {まるで} プロ の よう でした。",
          },
          {
            jp: "[今日|きょう] は [暖|あたた]かくて、 {まるで} [春|はる] が [来|き]た みたい だ。",
            en: "It's so warm today, it's just as if spring had come.",
            alt: "[今日|きょう] は [暖|あたた]かくて、 {まるで} [春|はる] が [来|き]た みたい です。",
          },
        ],
      },
      { type: "heading", text: "Before a noun: ような and みたいな" },
      {
        type: "examples",
        items: [
          {
            jp: "まるで [映画|えいが] {の よう な} [話|はなし] です ね。",
            en: "That story's just like something out of a film.",
            alt: "まるで [映画|えいが] {みたい な} [話|はなし] だ ね。",
          },
          {
            jp: "まるで [子供|こども] {みたい な} こと を [言|い]う ね。",
            en: "The things you say! You're just like a child.",
            alt: "まるで [子供|こども] {みたい な} こと を [言|い]います ね。",
          },
          {
            jp: "まるで [今|いま] [起|お]きた {よう な} [顔|かお] だ ね。",
            en: "You look just as if you'd got up this minute.",
            alt: "まるで [今|いま] [起|お]きた {よう な} [顔|かお] です ね。",
          },
          {
            jp: "[京都|きょうと] で の [一週間|いっしゅうかん] は、 まるで [夢|ゆめ] {の よう な} [時間|じかん] でした。",
            en: "My week in Kyoto was just like a dream.",
            alt: "[京都|きょうと] で の [一週間|いっしゅうかん] は、 まるで [夢|ゆめ] {みたい な} [時間|じかん] だった。",
          },
        ],
      },
      { type: "heading", text: "Before a verb or adjective: ように and みたいに" },
      {
        type: "examples",
        items: [
          {
            jp: "[二人|ふたり] は、 まるで [兄弟|きょうだい] {の よう に} [似|に]て いる。",
            en: "The two of them look just as alike as brothers.",
            alt: "[二人|ふたり] は、 まるで [兄弟|きょうだい] {の よう に} [似|に]て います。",
          },
          {
            jp: "[彼|かれ] は、 まるで [何|なに] も なかった {よう に} [笑|わら]って いました。",
            en: "He was laughing just as if nothing had happened.",
            alt: "[彼|かれ] は、 まるで [何|なに] も なかった {みたい に} [笑|わら]って いた。",
          },
          {
            jp: "[彼女|かのじょ] は、 まるで [全部|ぜんぶ] [見|み]て いた {みたい に} [話|はな]す ね。",
            en: "She talks just as if she'd seen it all.",
            alt: "[彼女|かのじょ] は、 まるで [全部|ぜんぶ] [見|み]て いた {よう に} [話|はな]します ね。",
          },
          {
            jp: "[夜|よる] な のに、 [外|そと] は まるで [昼|ひる] {みたい に} [明|あか]るい。",
            en: "It's night, and yet it's just as bright outside as the daytime.",
            alt: "[夜|よる] な のに、 [外|そと] は まるで [昼|ひる] {の よう に} [明|あか]るい です。",
          },
        ],
      },
      {
        type: "pair",
        title: "A guess, or a comparison",
        a: { jp: "あの [人|ひと] は {[社長|しゃちょう] の よう だ}。", en: "That person seems to be the company president." },
        b: { jp: "あの [人|ひと] は {まるで [社長|しゃちょう] の よう だ}。", en: "That person's just like a company president (but isn't one)." },
        diff: "ようだ alone can be a guess that may well be right. With まるで it's a comparison: they only act like one.",
      },
      {
        type: "pair",
        title: "More formal, or everyday",
        a: { jp: "まるで [夢|ゆめ] {の よう です}。", en: "It's just like a dream." },
        b: { jp: "まるで [夢|ゆめ] {みたい です}。", en: "It's just like a dream (everyday speech)." },
        diff: "The same meaning. よう takes の after a noun and sounds a little more formal or written; みたい goes straight on and is what people mostly say.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for a guess that may be true",
        text: "✗ [店|みせ]の[電気|でんき]が[消|き]えている。まるで[休|やす]みのようだ (meaning “they seem to be closed”) ✓ [店|みせ]の[電気|でんき]が[消|き]えている。[休|やす]みのようだ. まるで says it isn't really so. And みたい takes no の: ✗ まるで[雪|ゆき]のみたいだ ✓ まるで[雪|ゆき]みたいだ.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "[昨日|きのう] の [花火|はなび]、 [見|み]た？", en: "Did you see the fireworks yesterday?" },
          { speaker: "Tom", jp: "うん。 まるで [星|ほし] が [落|お]ちて くる {みたい だった} よ。", en: "Yeah. It was just as if the stars were falling." },
          { speaker: "Mika", jp: "うち の [犬|いぬ] は [音|おと] が [怖|こわ]くて、 [子供|こども] みたい に [泣|な]いて いた よ。", en: "Our dog was scared of the noise and cried like a child." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Add this lesson's word for “just (like)”: “Her room is just like a library”: [彼女|かのじょ]の[部屋|へや]は、＿[図書館|としょかん]みたいだ。",
            answers: ["まるで"],
            explanation: "まるで comes before the thing you compare with, and みたいだ completes it.",
          },
          {
            prompt: "With よう: “He swims just like a fish”: [彼|かれ]は、まるで[魚|さかな]＿[泳|およ]ぎます。",
            answers: ["の よう に"],
            explanation: "A noun takes の before よう, and before a verb it's ように: [魚|さかな]のように.",
          },
          {
            prompt: "Casual, with みたい: “It's so quiet, it's just as if nobody lived here”: [静|しず]かで、まるで[誰|だれ]も[住|す]んでいない＿。",
            answers: ["みたい だ", "みたい"],
            explanation: "みたい follows the plain form directly: [住|す]んでいないみたいだ.",
          },
          {
            prompt: "With よう: “a cake just like a flower”: まるで[花|はな]＿ケーキ",
            answers: ["の よう な"],
            explanation: "Before a noun, よう takes な: [花|はな]のようなケーキ.",
          },
          {
            prompt: "Fix it: まるで[外国|がいこく]のみたいな[町|まち]ですね。",
            answers: ["まるで [外国|がいこく] みたい な [町|まち] です ね。", "まるで [外国|がいこく] の よう な [町|まち] です ね。"],
            explanation: "みたい takes no の: [外国|がいこく]みたいな[町|まち]. With よう the の stays: [外国|がいこく]のような[町|まち].",
          },
        ],
      },
    ],
  },
  {
    slug: "you-ni-mieru",
    title: "It looks as if, and I have a feeling: ようにみえる and ようなきがする",
    mark: "ように[見|み]える",
    summary: "Say how something looks to you, and report a vague feeling you can't quite back up.",
    source: "Bunpro, “にみえる” and “ような気がする”; JLPT Sensei, “ように見える” and “ような気がする”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "Bunpro has no entry for ように見える (it teaches にみえる at N4); JLPT Sensei lists ように見える at N3."),
    blocks: [
      {
        type: "idea",
        text: "**ように[見|み]える** says how something looks to your eyes, true or not; **ような[気|き]がする** says you have a vague feeling that it's so.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Looks as if", "I have a feeling"],
        rows: [
          ["Verb, plain form", "[笑|わら]って いる よう に [見|み]える", "[来|き]た こと が ある よう な [気|き] が する"],
          ["い-adjective", "[広|ひろ]い よう に [見|み]える", "[暖|あたた]かい よう な [気|き] が する"],
          ["な-adjective + な", "[簡単|かんたん] な よう に [見|み]える", "[変|へん] な よう な [気|き] が する"],
          ["Noun + の", "[夫婦|ふうふ] の よう に [見|み]える", "うそ の よう な [気|き] が する"],
        ],
      },
      {
        type: "text",
        text: "Both are built on よう, so what comes before takes the same shape as before ようだ. What follows decides the ending: [見|み]える is a verb, so ように; [気|き] is a noun, so ような. With ように[見|み]える, a “but in fact …” often follows, since looks can deceive. みたいに[見|み]える and みたいな[気|き]がする are the casual versions.",
      },
      {
        type: "text",
        text: "[気|き]がする on its own is already a hunch. ような makes it vaguer still: you can't say why, and you may be wrong.",
      },
      { type: "link", href: "/learn/n4-seeming/ga-suru", label: "[気|き]がする", text: "The plain hunch." },
      { type: "link", href: "/learn/n4-seeming/sou-looks", label: "そう", text: "Looks …, straight from the stem." },
      { type: "heading", text: "ように[見|み]える: it looks as if" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼|かれ] は [何|なに]か を [隠|かく]して いる よう に {[見|み]える}。",
            en: "He looks as if he's hiding something.",
            alt: "[彼|かれ] は [何|なに]か を [隠|かく]して いる よう に {[見|み]えます}。",
          },
          {
            jp: "この [写真|しゃしん] で は、 [部屋|へや] が [広|ひろ]い よう に {[見|み]えます} ね。",
            en: "In this photo, the room looks as if it's big, doesn't it?",
            alt: "この [写真|しゃしん] で は、 [部屋|へや] が [広|ひろ]い よう に {[見|み]える} ね。",
          },
          {
            jp: "[簡単|かんたん] な よう に {[見|み]えます} が、 やって みる と [難|むずか]しい です。",
            en: "It looks as if it's easy, but when you try it, it's hard.",
            alt: "[簡単|かんたん] な よう に {[見|み]える} けど、 やって みる と [難|むずか]しい。",
          },
          {
            jp: "[二人|ふたり] は [夫婦|ふうふ] の よう に {[見|み]える} けど、 [本当|ほんとう] は [友達|ともだち] だ。",
            en: "The two of them look like a married couple, but really they're friends.",
            alt: "[二人|ふたり] は [夫婦|ふうふ] の よう に {[見|み]えます} が、 [本当|ほんとう] は [友達|ともだち] です。",
          },
          {
            jp: "[犬|いぬ] が、 [私|わたし] を [見|み]て [笑|わら]って いる よう に {[見|み]えた}。",
            en: "It looked as if the dog was smiling at me.",
            alt: "[犬|いぬ] が、 [私|わたし] を [見|み]て [笑|わら]って いる よう に {[見|み]えました}。",
          },
        ],
      },
      { type: "heading", text: "ような[気|き]がする: I have a feeling" },
      {
        type: "examples",
        items: [
          {
            jp: "この [町|まち] に は、 [前|まえ] に [来|き]た こと が ある よう な {[気|き] が する}。",
            en: "I have a feeling I've been to this town before.",
            alt: "この [町|まち] に は、 [前|まえ] に [来|き]た こと が ある よう な {[気|き] が します}。",
          },
          {
            jp: "[昨日|きのう] より [少|すこ]し [暖|あたた]かい よう な {[気|き] が します}。",
            en: "It feels a little warmer than yesterday, somehow.",
            alt: "[昨日|きのう] より [少|すこ]し [暖|あたた]かい よう な {[気|き] が する}。",
          },
          {
            jp: "この [漢字|かんじ]、 ちょっと [変|へん] な よう な {[気|き] が する}。",
            en: "I have a feeling there's something a bit odd about this kanji.",
            alt: "この [漢字|かんじ]、 ちょっと [変|へん] な よう な {[気|き] が します}。",
          },
          {
            jp: "[彼|かれ] の [話|はなし] は、 うそ の よう な {[気|き] が しました}。",
            en: "I had a feeling his story was a lie.",
            alt: "[彼|かれ] の [話|はなし] は、 うそ の よう な {[気|き] が した}。",
          },
        ],
      },
      {
        type: "pair",
        title: "How it strikes you, or how it appears",
        a: { jp: "[部長|ぶちょう] は [忙|いそが]し{そう に} [見|み]えます。", en: "The manager looks busy (you can tell at a glance)." },
        b: { jp: "[部長|ぶちょう] は [忙|いそが]し{い よう に} [見|み]えます。", en: "It looks as if the manager is busy (going by what I can see; I may be wrong)." },
        diff: "そう is the direct impression, and by far the commoner after an adjective. ように steps back and says “that's how it appears”. With verbs they differ more: [降|ふ]りそうに[見|み]える is about to rain, [降|ふ]っているように[見|み]える is raining, by the look of it.",
      },
      {
        type: "pair",
        title: "A hunch, or a vaguer one",
        a: { jp: "[道|みち] を [間違|まちが]えた {[気|き] が する}。", en: "I have a feeling we've gone the wrong way." },
        b: { jp: "[道|みち] を [間違|まちが]えた {よう な [気|き] が する}。", en: "I can't be sure, but I have a sort of feeling we've gone the wrong way." },
        diff: "Both are hunches. ような puts one more step between you and the claim.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "ように + verb, ような + noun",
        text: "✗ どこかで[会|あ]ったように[気|き]がする ✓ どこかで[会|あ]ったような[気|き]がする. [気|き] is a noun, so it takes ような; [見|み]える is a verb, so it takes ように. And a noun keeps its の: ✗ [先生|せんせい]ように[見|み]える ✓ [先生|せんせい]のように[見|み]える.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "あの [人|ひと]、 [田中|たなか]-さん の お[姉|ねえ]さん じゃ ない？", en: "Isn't that Tanaka's sister over there?" },
          { speaker: "Kenta", jp: "そう かな。 [学生|がくせい] の よう に {[見|み]える} けど。", en: "Is it? She looks like a student to me." },
          { speaker: "Aya", jp: "でも、 [前|まえ] に [写真|しゃしん] で [見|み]た よう な {[気|き] が する}。", en: "But I have a feeling I've seen her in a photo." },
          { speaker: "Kenta", jp: "じゃあ、 [挨拶|あいさつ] して みよう。", en: "Let's go and say hello, then." },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        text: "For how someone or something looks, there are shorter ways too: an い-adjective's く form ([若|わか]く[見|み]える, looks young) and a noun or な-adjective + に ([学生|がくせい]に[見|み]える, looks like a student).",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite, with ように (use [怒|おこ]る): “She looks as if she's angry”: [彼女|かのじょ]は＿。",
            answers: ["[怒|おこ]って いる よう に [見|み]えます"],
            explanation: "A state now takes ている: [怒|おこ]っている + ように[見|み]えます.",
          },
          {
            prompt: "Casual, with ような (use [忘|わす]れる): “I have a feeling I've forgotten something”: [何|なに]かを＿。",
            answers: ["[忘|わす]れた よう な [気|き] が する", "[忘|わす]れて いる よう な [気|き] が する", "[忘|わす]れて しまった よう な [気|き] が する", "[忘|わす]れて きた よう な [気|き] が する", "[忘|わす]れちゃった よう な [気|き] が する"],
            explanation: "The plain past + ような[気|き]がする: [忘|わす]れたような[気|き]がする.",
          },
          {
            prompt: "With よう: “From here, that cloud looks like a cat”: ここからは、あの[雲|くも]が[猫|ねこ]＿[見|み]えます。",
            answers: ["の よう に"],
            explanation: "A noun takes の, and [見|み]える takes ように: [猫|ねこ]のように[見|み]えます.",
          },
          {
            prompt: "ように or ような? “I had a feeling someone was behind me”: [後|うし]ろに[誰|だれ]かいる＿[気|き]がした。",
            answers: ["よう な"],
            explanation: "[気|き] is a noun, so it takes ような.",
          },
          {
            prompt: "Fix it, keeping [見|み]えます: この[仕事|しごと]は[大変|たいへん]ように[見|み]えます。",
            answers: ["この [仕事|しごと] は [大変|たいへん] な よう に [見|み]えます。", "この [仕事|しごと] は [大変|たいへん] に [見|み]えます。", "この [仕事|しごと] は [大変|たいへん]そう に [見|み]えます。", "この [仕事|しごと] は [大変|たいへん] みたい に [見|み]えます。"],
            explanation: "A な-adjective takes な before よう: [大変|たいへん]なように. ([大変|たいへん]そうに[見|み]えます is natural too.)",
          },
        ],
      },
    ],
  },
  {
    slug: "kuse-ni",
    title: "Even though, and I blame you for it: くせに",
    mark: "くせに",
    summary: "Point out, with annoyance or a tease, that someone's behaviour doesn't fit what they are or know.",
    source: "Bunpro, “くせに”; JLPT Sensei, “くせに”; Makino & Tsutsui, Dictionary of Basic Japanese Grammar (noni), for the contrast",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **くせに** means “even though”, said to criticise or tease someone: what they do doesn't fit what they are, know or said.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain form", "[知|し]って いる くせ に"],
          ["い-adjective", "[若|わか]い くせ に"],
          ["な-adjective + な", "[下手|へた] な くせ に"],
          ["Noun + の", "[大人|おとな] の くせ に"],
        ],
      },
      {
        type: "text",
        text: "くせ is a noun, “habit, quirk”, so a noun before it takes の, and a な-adjective takes な. (With のに, a noun takes な: [大人|おとな]なのに.) The two halves are about the same person, the one you're blaming. It's strong and informal: keep it for friends and family, or for complaining about someone who isn't there, and never use it to a teacher or a boss.",
      },
      { type: "link", href: "/learn/n4-conditions/noni", label: "のに", text: "Even though, without the finger-pointing." },
      { type: "heading", text: "After a noun: のくせに" },
      {
        type: "examples",
        items: [
          {
            jp: "[大人|おとな] の {くせ に}、 [野菜|やさい] が [食|た]べられない の？",
            en: "You're a grown-up, and you can't eat vegetables?",
            alt: "[大人|おとな] の {くせ に}、 [野菜|やさい] が [食|た]べられない ん です か？",
            note: "Between friends it's a tease; to anyone else it's an insult.",
          },
          {
            jp: "[兄|あに] は [学生|がくせい] の {くせ に}、 [全然|ぜんぜん] [勉強|べんきょう] しない。",
            en: "My brother calls himself a student, and he never studies.",
            alt: "[兄|あに] は [学生|がくせい] の {くせ に}、 [全然|ぜんぜん] [勉強|べんきょう] しません。",
          },
          {
            jp: "[彼|かれ] は [医者|いしゃ] の {くせ に}、 [毎日|まいにち] お[酒|さけ] を [飲|の]みすぎて います。",
            en: "He's a doctor, of all people, and he drinks too much every day.",
            alt: "[彼|かれ] は [医者|いしゃ] の {くせ に}、 [毎日|まいにち] お[酒|さけ] を [飲|の]みすぎて いる。",
          },
          {
            jp: "[妹|いもうと] の {くせ に}、 いつも [私|わたし] に [命令|めいれい] する。",
            en: "She's my *little* sister, and she's always ordering me about!",
            alt: "[妹|いもうと] の {くせ に}、 いつも [私|わたし] に [命令|めいれい] します。",
          },
        ],
      },
      { type: "heading", text: "After a verb or an adjective" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼|かれ] は [知|し]って いる {くせ に}、 [何|なに] も [教|おし]えて くれなかった。",
            en: "He knew all along, and he wouldn't tell me a thing.",
            alt: "[彼|かれ] は [知|し]って いる {くせ に}、 [何|なに] も [教|おし]えて くれません でした。",
          },
          {
            jp: "[弟|おとうと] は お[金|かね] が ない {くせ に}、 [高|たか]い [服|ふく] ばかり [買|か]って います。",
            en: "My brother's got no money, and he does nothing but buy expensive clothes. Honestly!",
            alt: "[弟|おとうと] は お[金|かね] が ない {くせ に}、 [高|たか]い [服|ふく] ばかり [買|か]って いる。",
          },
          {
            jp: "[若|わか]い {くせ に}、 すぐ 「[疲|つか]れた」 と [言|い]う ん だ から。",
            en: "At your age! You're forever saying you're tired.",
          },
          {
            jp: "[父|ちち] は [歌|うた] が [下手|へた] な {くせ に}、 カラオケ が [大好|だいす]き だ。",
            en: "Dad can't sing for toffee, and he loves karaoke all the same.",
            alt: "[父|ちち] は [歌|うた] が [下手|へた] な {くせ に}、 カラオケ が [大好|だいす]き です。",
            note: "Said with affection: a tease.",
          },
        ],
      },
      {
        type: "pair",
        title: "Let down, or pointing the finger",
        a: { jp: "[彼|かれ] は [約束|やくそく] した {のに}、 [来|こ]なかった。", en: "He'd promised, and he didn't come. (I'm disappointed.)" },
        b: { jp: "[彼|かれ] は [約束|やくそく] した {くせ に}、 [来|こ]なかった。", en: "He'd promised, and he didn't come. (What a way to behave!)" },
        diff: "のに says it isn't what you expected: surprise, regret, sympathy or a complaint. くせに turns on the person and blames them.",
      },
      {
        type: "pair",
        title: "な or の",
        a: { jp: "[先生|せんせい] {な のに}、 [字|じ] が [下手|へた] だ。", en: "She's a teacher, and yet her handwriting's bad." },
        b: { jp: "[先生|せんせい] {の くせ に}、 [字|じ] が [下手|へた] だ。", en: "She's a teacher, of all things, and her handwriting's dreadful!" },
        diff: "The noun joins のに with な and くせに with の. The second is the ruder of the two.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Someone to blame, in both halves",
        text: "✗ [雨|あめ]が[降|ふ]っているくせに、[子供|こども]たちは[外|そと]で[遊|あそ]んでいる ✓ [雨|あめ]が[降|ふ]っているのに、[子供|こども]たちは[外|そと]で[遊|あそ]んでいる. The rain isn't to blame, and the two halves have different subjects, so it has to be のに. Watch the joining word too: ✗ [学生|がくせい]なくせに ✓ [学生|がくせい]のくせに.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "え、 もう [帰|かえ]る の？", en: "What, you're going already?" },
          { speaker: "Aya", jp: "うん、 [眠|ねむ]く なっちゃった。", en: "Yeah, I'm getting sleepy." },
          { speaker: "Kenta", jp: "さっき 「[朝|あさ] まで [歌|うた]おう」 って [言|い]って いた {くせ に}。", en: "And you're the one who said “Let's sing till morning” just now!" },
          { speaker: "Aya", jp: "ごめん、 ごめん。 [次|つぎ] は [頑張|がんば]る から。", en: "Sorry, sorry. I'll last longer next time." },
        ],
        note: "At the end of a line, くせに leaves the complaint hanging, as のに does.",
      },
      {
        type: "callout",
        kind: "culture",
        text: "You'll hear [男|おとこ]のくせに (“and you call yourself a man”), [女|おんな]のくせに and [子供|こども]のくせに in films and old family stories. They tell people how their kind ought to behave, and many people today find them offensive. Recognise them, but don't use them.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With くせに (use できる): “He can't cook himself, and he's always complaining about my cooking”: [彼|かれ]は[料理|りょうり]が＿、いつも[私|わたし]の[料理|りょうり]に[文句|もんく]を[言|い]う。",
            answers: ["できない くせ に", "できない くせ して"],
            explanation: "A plain form goes straight before it: できないくせに.",
          },
          {
            prompt: "With くせに: “He's the coach, of all people, and he's always late”: [彼|かれ]はコーチ＿、いつも[遅|おく]れてくる。",
            answers: ["の くせ に", "の くせ して"],
            explanation: "A noun takes の before くせに: コーチのくせに.",
          },
          {
            prompt: "With くせに (use [暇|ひま]): “My brother's got nothing to do, and he won't lift a finger to help”: [弟|おとうと]は＿、[手伝|てつだ]ってくれない。",
            answers: ["[暇|ひま] な くせ に", "[暇|ひま] な くせ して"],
            explanation: "A な-adjective keeps な: [暇|ひま]なくせに.",
          },
          {
            prompt: "のに or くせに? “It's July, and yet it's cold”: [七月|しちがつ]＿、[寒|さむ]いです。",
            answers: ["な のに"],
            explanation: "Nobody's to blame for the weather, so it's のに, with な after a noun: [七月|しちがつ]なのに.",
          },
          {
            prompt: "Fix it, keeping くせに: [何|なに]も[知|し]らないのくせに、そんなことを[言|い]わないで。",
            answers: ["[何|なに] も [知|し]らない くせ に、 そんな こと を [言|い]わないで。", "[何|なに] も [知|し]らない くせ して、 そんな こと を [言|い]わないで。"],
            explanation: "の joins a noun, not a verb: [知|し]らないくせに.",
          },
        ],
      },
    ],
  },
  {
    slug: "temo-kamawanai",
    title: "I don't mind if, and whether or not: てもかまわない and ても〜なくても",
    mark: "てもかまわない",
    summary: "Say that something doesn't bother you, ask carefully whether you may, and say it makes no difference either way.",
    source: "Bunpro, “てもかまわない” and “～ても～なくても”; JLPT Sensei, “ても構わない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "The て form + **もかまわない** says you don't mind if something happens, and **ても〜なくても** with the same word twice says it's all the same “whether … or not”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "I don't mind if", "Whether or not"],
        rows: [
          ["Verb", "[帰|かえ]って も かまわない", "[来|き]て も [来|こ]なくて も"],
          ["Verb ない form: ない → なくて", "[食|た]べなくて も かまわない", ""],
          ["い-adjective", "[古|ふる]くて も かまわない", "[高|たか]くて も [高|たか]くなくて も"],
          ["Noun or な-adjective", "[明日|あした] で も かまわない", "[学生|がくせい] で も [学生|がくせい] じゃ なくて も"],
        ],
      },
      {
        type: "text",
        text: "かまう is “to mind, to care”, and here it's always negative: かまわない, politely かまいません. It stands where いい stands in てもいい, and often either will do. てもいい simply allows something. かまわない says it's no trouble to you, so it suits answers to “may I?” and is a touch more formal. As a question, てもかまいませんか asks more carefully than てもいいですか.",
      },
      {
        type: "text",
        text: "ても〜なくても puts the two cases side by side, yes and no, and what follows holds for both. かまわない or [大丈夫|だいじょうぶ] can follow, and so can any other result.",
      },
      { type: "link", href: "/learn/n5-essentials/temo-ii", label: "てもいい", text: "May I, you may." },
      { type: "link", href: "/learn/n5-essentials/nakute-mo-ii", label: "なくてもいい", text: "You don't have to." },
      { type: "link", href: "/learn/n4-conditions/temo", label: "ても", text: "Even if." },
      { type: "heading", text: "てもかまわない: I don't mind if" },
      {
        type: "examples",
        items: [
          {
            jp: "[先|さき] に [帰|かえ]って も かまい{ません} よ。",
            en: "I don't mind if you go home before me.",
            alt: "[先|さき] に [帰|かえ]って も かまわ{ない} よ。",
          },
          {
            jp: "ここ に [車|くるま] を [止|と]めて も かまい{ません} か？",
            en: "Would you mind if I parked here?",
            alt: "ここ に [車|くるま] を [止|と]めて も かまわ{ない}？",
          },
          {
            jp: "[嫌|いや] なら、 [食|た]べなくて も かまわ{ない} よ。",
            en: "If you don't like it, I don't mind if you leave it.",
            alt: "[嫌|いや] なら、 [食|た]べなくて も かまい{ません} よ。",
          },
          {
            jp: "[少|すこ]し [古|ふる]くて も かまわ{ない} から、 [安|やす]い [自転車|じてんしゃ] が [欲|ほ]しい。",
            en: "I don't mind if it's a bit old; I just want a cheap bike.",
            alt: "[少|すこ]し [古|ふる]くて も かまい{ません} から、 [安|やす]い [自転車|じてんしゃ] が [欲|ほ]しい です。",
          },
          {
            jp: "[返事|へんじ] は [明日|あした] で も かまい{ません}。",
            en: "I don't mind if you give me your answer tomorrow.",
            alt: "[返事|へんじ] は [明日|あした] で も かまわ{ない}。",
          },
        ],
      },
      { type: "heading", text: "ても〜なくても: whether or not" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼|かれ] が [来|き]て も [来|こ]{なくて も}、 [六時|ろくじ] に [始|はじ]めます。",
            en: "Whether he comes or not, we'll start at six.",
            alt: "[彼|かれ] が [来|き]て も [来|こ]{なくて も}、 [六時|ろくじ] に [始|はじ]める よ。",
          },
          {
            jp: "[買|か]って も [買|か]わ{なくて も}、 [見|み]る だけ で [楽|たの]しい。",
            en: "Whether you buy anything or not, it's fun just to look.",
            alt: "[買|か]って も [買|か]わ{なくて も}、 [見|み]る だけ で [楽|たの]しい です。",
          },
          {
            jp: "[高|たか]くて も [高|たか]く{なくて も}、 [必要|ひつよう] な [物|もの] は [買|か]います。",
            en: "Whether it's expensive or not, I buy what I need.",
            alt: "[高|たか]くて も [高|たか]く{なくて も}、 [必要|ひつよう] な [物|もの] は [買|か]う。",
          },
          {
            jp: "[学生|がくせい] で も [学生|がくせい] {じゃ なくて も}、 この [図書館|としょかん] を [使|つか]えます。",
            en: "You can use this library whether you're a student or not.",
            alt: "[学生|がくせい] で も [学生|がくせい] {じゃ なくて も}、 この [図書館|としょかん] を [使|つか]える よ。",
          },
          {
            jp: "[住所|じゅうしょ] は [書|か]いて も [書|か]か{なくて も} かまいません。",
            en: "You can write your address or not; we don't mind either way.",
            alt: "[住所|じゅうしょ] は [書|か]いて も [書|か]か{なくて も} かまわない よ。",
          },
        ],
      },
      {
        type: "pair",
        title: "You may, or I don't mind",
        a: { jp: "ここ で [待|ま]って も {いい です} よ。", en: "You can wait here." },
        b: { jp: "ここ で [待|ま]って も {かまいません} よ。", en: "I don't mind if you wait here." },
        diff: "Both let you wait. いい gives the permission; かまいません adds that it's no trouble to the speaker.",
      },
      {
        type: "pair",
        title: "Even if, or whether or not",
        a: { jp: "みんな が [反対|はんたい] {して も}、 [私|わたし] は やります。", en: "Even if everyone's against it, I'll do it." },
        b: { jp: "みんな が [反対|はんたい] {して も しなくて も}、 [私|わたし] は やります。", en: "Whether everyone's against it or not, I'll do it." },
        diff: "ても picks the case that ought to stop you, and says it won't. ても〜なくても names both cases, so what the others think makes no difference at all.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "て form before it, and not for an offer",
        text: "✗ この[傘|かさ]を[使|つか]うもかまいません ✓ この[傘|かさ]を[使|つか]ってもかまいません. And don't offer your help with it: [手伝|てつだ]ってもかまいません means “I don't mind helping”, which can sound reluctant, as if you'd rather not. Say [手伝|てつだ]いましょうか.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mr Mori", jp: "すみません、 [窓|まど] を [閉|し]めて も かまい{ません} か？", en: "Excuse me, would you mind if I closed the window?" },
          { speaker: "Ms Sato", jp: "ええ、 どうぞ。 エアコン も [消|け]しましょう か？", en: "Not at all, go ahead. Shall I turn off the air conditioning too?" },
          { speaker: "Mr Mori", jp: "[私|わたし] は、 [消|け]して も [消|け]さ{なくて も} [大丈夫|だいじょうぶ] です。", en: "I'm fine whether you turn it off or not." },
        ],
        note: "The answer to てもかまいませんか is ええ、どうぞ or ええ、かまいません: “yes, go ahead”, where English says “not at all”.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite, with かまう (use [使|つか]う): “I don't mind if you use my computer”: [私|わたし]のパソコンを＿よ。",
            answers: ["[使|つか]って も かまいません", "[使|つか]って も かまわない です", "[使|つか]って かまいません", "[使|つか]って かまわない です"],
            explanation: "[使|つか]う → [使|つか]って, + もかまいません. The も sometimes drops, as in ていい.",
          },
          {
            prompt: "Casual, with かまう (use [遅|おそ]い): “I don't mind if it's late, so ring me”: ＿から、[電話|でんわ]して。",
            answers: ["[遅|おそ]くて も かまわない", "[遅|おそ]くて かまわない", "[遅|おそ]く なって も かまわない", "[遅|おそ]く なって かまわない"],
            explanation: "An い-adjective takes くても: [遅|おそ]くてもかまわない.",
          },
          {
            prompt: "Whether or not, with [勝|か]つ twice: “Whether we win or not, this is our last match”: ＿、これが[最後|さいご]の[試合|しあい]だ。",
            answers: ["[勝|か]って も [勝|か]たなくて も"],
            explanation: "The て form + も, then the ない form's なくて + も: [勝|か]っても[勝|か]たなくても.",
          },
          {
            prompt: "Polite, with かまう (use [新|あたら]しい): “I don't mind if it isn't new”: ＿。",
            answers: ["[新|あたら]しくなくて も かまいません", "[新|あたら]しくなくて も かまわない です", "[新|あたら]しくなくて かまいません", "[新|あたら]しくなくて かまわない です"],
            explanation: "[新|あたら]しくない → [新|あたら]しくなくて, + もかまいません.",
          },
          {
            prompt: "Fix it: ここに[荷物|にもつ]を[置|お]くもかまいませんか？",
            answers: ["ここ に [荷物|にもつ] を [置|お]いて も かまいません か？", "ここ に [荷物|にもつ] を [置|お]いて も かまわない です か？", "ここ に [荷物|にもつ] を [置|お]いて かまいません か？", "ここ に [荷物|にもつ] を [置|お]いて かまわない です か？", "ここ に [荷物|にもつ] を [置|お]いて も かまいません でしょう か？", "ここ に [荷物|にもつ] を [置|お]いて も かまわない でしょう か？"],
            explanation: "もかまいません follows the て form: [置|お]く → [置|お]いて.",
          },
        ],
      },
    ],
  },
];
