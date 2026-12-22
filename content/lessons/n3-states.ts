import { jlpt } from "@/content/jlpt";
import type { Lesson } from "@/content/types";

export const n3States: Lesson[] = [
  {
    slug: "ppoi",
    title: "Childish, whitish, forgetful: っぽい",
    mark: "っぽい",
    summary: "Turn a noun, a colour or a verb stem into an adjective: “-ish”, “has the feel of”, “does it easily”.",
    source: "Bunpro, “っぽい”; JLPT Sensei, “っぽい”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**っぽい** makes an い-adjective: after a noun or a colour it says something has that feel or look (“childish”, “whitish”), and after a few verb stems that someone does it too easily (“forgetful”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Noun", "[子供|こども]っぽい"],
          ["Colour or い-adjective, without its い", "[白|しろ]っぽい"],
          ["Verb stem", "[忘|わす]れっぽい"],
        ],
      },
      {
        type: "text",
        text: "The result is an ordinary い-adjective: [子供|こども]っぽくない, [子供|こども]っぽかった, [子供|こども]っぽく[見|み]える, and nothing goes between it and a noun ([子供|こども]っぽい[服|ふく]). Colours, [安|やす]い and nouns such as [子供|こども], [大人|おとな], [熱|ねつ] and [水|みず] are the common ones. Only a handful of verbs take it, so learn them as words: [忘|わす]れっぽい, [怒|おこ]りっぽい, [飽|あ]きっぽい.",
      },
      {
        type: "text",
        text: "It often finds fault: [子供|こども]っぽい is said of someone old enough to know better, and [安|やす]っぽい is “cheap-looking”. Colours are neutral, and [大人|おとな]っぽい is usually a compliment.",
      },
      { type: "heading", text: "-ish, -like: after a noun, a colour or an い-adjective" },
      {
        type: "examples",
        items: [
          {
            jp: "[兄|あに] は もう [大人|おとな] な のに、 よく [子供|こども]{っぽい} こと を [言|い]います。",
            en: "My brother's a grown man, but he often says childish things.",
            alt: "[兄|あに] は もう [大人|おとな] な のに、 よく [子供|こども]{っぽい} こと を [言|い]う。",
          },
          {
            jp: "[娘|むすめ] は [最近|さいきん]、 [大人|おとな]{っぽく} なりました。",
            en: "My daughter's become quite grown-up lately.",
            alt: "[娘|むすめ] は [最近|さいきん]、 [大人|おとな]{っぽく} なった。",
          },
          {
            jp: "[白|しろ]{っぽい} [車|くるま] が [家|いえ] の [前|まえ] に [止|と]まって いる。",
            en: "There's a whitish car parked in front of the house.",
            alt: "[白|しろ]{っぽい} [車|くるま] が [家|いえ] の [前|まえ] に [止|と]まって います。",
          },
          {
            jp: "この かばん、 [安|やす]{っぽく} [見|み]えない？",
            en: "Doesn't this bag look a bit cheap and nasty?",
            alt: "この かばん、 [安|やす]{っぽく} [見|み]えません か？",
          },
          {
            jp: "[今朝|けさ] から [熱|ねつ]{っぽい} ので、 [今日|きょう] は [早|はや]く [帰|かえ]ります。",
            en: "I've felt feverish since this morning, so I'm going home early today.",
            alt: "[今朝|けさ] から [熱|ねつ]{っぽい} から、 [今日|きょう] は [早|はや]く [帰|かえ]る。",
          },
        ],
      },
      { type: "heading", text: "Too easily: after a verb stem" },
      {
        type: "examples",
        items: [
          {
            jp: "[年|とし] を [取|と]る と、 [忘|わす]れ{っぽく} なる。",
            en: "You get forgetful as you get older.",
            alt: "[年|とし] を [取|と]る と、 [忘|わす]れ{っぽく} なります。",
          },
          {
            jp: "[最近|さいきん] [忘|わす]れ{っぽい} から、 すぐ メモ する よう に して います。",
            en: "I've been forgetful lately, so I make a point of writing things down straight away.",
            alt: "[最近|さいきん] [忘|わす]れ{っぽい} から、 すぐ メモ する よう に して いる。",
          },
          {
            jp: "[父|ちち] は [怒|おこ]り{っぽい} けど、 [本当|ほんとう] は [優|やさ]しい [人|ひと] です。",
            en: "My dad has a short temper, but underneath he's a kind man.",
            alt: "[父|ちち] は [怒|おこ]り{っぽい} けど、 [本当|ほんとう] は [優|やさ]しい [人|ひと] だ よ。",
          },
          {
            jp: "[弟|おとうと] は [飽|あ]き{っぽくて}、 [何|なに] を [始|はじ]めて も すぐ やめて しまう。",
            en: "My little brother gets bored easily: whatever he takes up, he soon drops it.",
            alt: "[弟|おとうと] は [飽|あ]き{っぽくて}、 [何|なに] を [始|はじ]めて も すぐ やめて しまいます。",
          },
        ],
      },
      { type: "heading", text: "っぽい, らしい or みたい" },
      {
        type: "table",
        headers: ["Pattern", "What it says", "Example"],
        rows: [
          ["っぽい", "it has that feel (often a criticism)", "[子供|こども]っぽい"],
          ["らしい", "just as that thing should be (often praise)", "[子供|こども]らしい"],
          ["みたい", "it looks or acts like one: a comparison", "[子供|こども] みたい"],
        ],
      },
      { type: "link", href: "/learn/n4-seeming/rashii", label: "らしい: typical of", text: "[春|はる]らしい[天気|てんき]: real spring weather." },
      {
        type: "pair",
        a: { jp: "[子供|こども]{っぽい} [絵|え] です ね。", en: "It's a childish sort of picture, isn't it?" },
        b: { jp: "[子供|こども]{らしい} [絵|え] です ね。", en: "It's a lovely, childlike picture, isn't it?" },
        diff: "っぽい: the picture has a child's feel, and you'd expect better (a grown-up drew it, perhaps). らしい: it's just what you'd hope to see from a child.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "It's an い-adjective",
        text: "✗ [子供|こども]っぽいな[人|ひと] ✓ [子供|こども]っぽい[人|ひと]. っぽい ends in い and behaves like [高|たか]い: no な before a noun, and the past is [子供|こども]っぽかった, not [子供|こども]っぽいだった.",
      },
      {
        type: "callout",
        kind: "tip",
        text: "In casual speech you'll also hear っぽい after a whole plain form, where it guesses: [雨|あめ]が[降|ふ]るっぽい (looks like rain). It's slang for みたい, so keep it for friends.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "この [服|ふく]、 どう？", en: "What do you think of this outfit?" },
          { speaker: "Mika", jp: "かわいい けど、 ちょっと [子供|こども]{っぽい} かな。", en: "It's cute, but maybe a bit childish." },
          { speaker: "Aya", jp: "じゃあ、 この [黒|くろ]い の は？", en: "What about this black one, then?" },
          { speaker: "Mika", jp: "うん、 [大人|おとな]{っぽくて}、 いい と [思|おも]う。", en: "Yes, that looks grown-up. I like it." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With っぽい (use [水|みず]): “This soup is watery”: このスープは＿です。",
            answers: ["[水|みず]っぽい"],
            explanation: "Noun + っぽい: [水|みず]っぽい, thinner than it should be.",
          },
          {
            prompt: "With っぽい (use [怒|おこ]る): “He's got short-tempered since he gave up smoking”: [彼|かれ]はたばこをやめてから、＿なった。",
            answers: ["[怒|おこ]りっぽく"],
            explanation: "The stem [怒|おこ]り + っぽい, and く before なる: [怒|おこ]りっぽくなった.",
          },
          {
            prompt: "With っぽい (use [青|あお]い): “I bought a bluish shirt”: ＿シャツを[買|か]いました。",
            answers: ["[青|あお]っぽい"],
            explanation: "A colour drops its い: [青|あお]っぽい.",
          },
          {
            prompt: "With っぽい or らしい, as praise (use [子供|こども]): “She's so lively, just as a child should be”: [元気|げんき]で、＿ですね。",
            answers: ["[子供|こども]らしい"],
            explanation: "らしい is “just as a child should be”. [子供|こども]っぽい would call her childish.",
          },
          {
            prompt: "Fix it (“He's the sort who gets bored easily”): [彼|かれ]は[飽|あ]きるっぽいです。",
            answers: ["[彼|かれ] は [飽|あ]きっぽい です。", "[彼|かれ] は [飽|あ]きっぽい [人|ひと] です。"],
            explanation: "For someone's nature, っぽい follows the stem: [飽|あ]きっぽい. After the plain form it's slang for “it looks like he'll get bored”.",
          },
        ],
      },
    ],
  },
  {
    slug: "gachi-gimi",
    title: "Tend to, and a touch of: がち and ぎみ",
    mark: "がち・[気味|ぎみ]",
    summary: "Say something happens more often than you'd like, or that there's a slight touch of it right now.",
    source: "Bunpro, “がち” and “ぎみ”; JLPT Sensei, “がち” and “気味”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "**がち** says something happens often, usually something you'd rather it didn't (“tend to”), while **[気味|ぎみ]** says there's a touch of it (“a bit”, “slightly”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["", "がち: tend to", "[気味|ぎみ]: a touch of"],
        rows: [
          ["Verb stem", "[忘|わす]れがち", "[疲|つか]れ[気味|ぎみ]"],
          ["Noun", "[病気|びょうき]がち", "[寝不足|ねぶそく][気味|ぎみ]"],
          ["At the end", "[忘|わす]れがち です", "[疲|つか]れ[気味|ぎみ] です"],
          ["Before a noun", "[忘|わす]れがち な こと", "[疲|つか]れ[気味|ぎみ] の [人|ひと]"],
        ],
      },
      {
        type: "text",
        text: "Both leave you with something like a noun, so です or だ ends the sentence and で joins it to the next part. Before another noun がち takes な or の, and [気味|ぎみ] usually takes の. Verb stems are common with both; nouns are a short list: [病気|びょうき]がち (often ill), and [風邪|かぜ][気味|ぎみ], [寝不足|ねぶそく][気味|ぎみ], [緊張|きんちょう][気味|ぎみ].",
      },
      {
        type: "text",
        text: "The words around them show the difference: がち goes with [冬|ふゆ]は or [忙|いそが]しいと (whenever that's the case), and [気味|ぎみ] with ちょっと, [少|すこ]し or [今日|きょう]は (this is how it is at the moment). [最近|さいきん] can go with either.",
      },
      { type: "heading", text: "がち: it happens a lot" },
      {
        type: "examples",
        items: [
          {
            jp: "[冬|ふゆ] は [運動不足|うんどうぶそく] に なり{がち} です。",
            en: "In winter it's easy to end up not getting enough exercise.",
            alt: "[冬|ふゆ] は [運動不足|うんどうぶそく] に なり{がち} だ。",
          },
          {
            jp: "[一人|ひとり] で [住|す]んで いる と、 [野菜|やさい] が [足|た]りなく なり{がち} だ。",
            en: "When you live alone, you tend not to get enough vegetables.",
            alt: "[一人|ひとり] で [住|す]んで いる と、 [野菜|やさい] が [足|た]りなく なり{がち} です。",
          },
          {
            jp: "[雪|ゆき] の [日|ひ] は、 バス が [遅|おく]れ{がち} です。",
            en: "On snowy days the buses tend to run late.",
            alt: "[雪|ゆき] の [日|ひ] は、 バス が [遅|おく]れ{がち} だ よ。",
          },
          {
            jp: "[子供|こども] の とき、 [私|わたし] は [病気|びょうき]{がち} だった。",
            en: "I was often ill as a child.",
            alt: "[子供|こども] の とき、 [私|わたし] は [病気|びょうき]{がち} でした。",
          },
          {
            jp: "これ は [初心者|しょしんしゃ] が し{がち} な ミス です。",
            en: "This is a mistake beginners tend to make.",
            alt: "これ は [初心者|しょしんしゃ] が し{がち} な ミス だ。",
          },
        ],
      },
      { type: "heading", text: "[気味|ぎみ]: a touch of it" },
      {
        type: "examples",
        items: [
          {
            jp: "[今日|きょう] は ちょっと [風邪|かぜ]{[気味|ぎみ]} です。",
            en: "I've got a bit of a cold today.",
            alt: "[今日|きょう] は ちょっと [風邪|かぜ]{[気味|ぎみ]} だ。",
          },
          {
            jp: "[最近|さいきん] [疲|つか]れ{[気味|ぎみ]} だ から、 [週末|しゅうまつ] は ゆっくり [休|やす]みたい。",
            en: "I've been a bit run-down lately, so I want to take it easy this weekend.",
            alt: "[最近|さいきん] [疲|つか]れ{[気味|ぎみ]} な ので、 [週末|しゅうまつ] は ゆっくり [休|やす]みたい です。",
          },
          {
            jp: "[最近|さいきん]、 [少|すこ]し [太|ふと]り{[気味|ぎみ]} です。",
            en: "I've been slightly on the heavy side lately.",
            alt: "[最近|さいきん]、 [少|すこ]し [太|ふと]り{[気味|ぎみ]} だ。",
          },
          {
            jp: "[仕事|しごと] は [予定|よてい] より [少|すこ]し [遅|おく]れ{[気味|ぎみ]} です。",
            en: "The work's running slightly behind schedule.",
            alt: "[仕事|しごと] は [予定|よてい] より [少|すこ]し [遅|おく]れ{[気味|ぎみ]} だ。",
          },
          {
            jp: "みんな の [前|まえ] で [話|はな]した とき、 ちょっと [緊張|きんちょう]{[気味|ぎみ]} だった。",
            en: "I was a touch nervous when I spoke in front of everyone.",
            alt: "みんな の [前|まえ] で [話|はな]した とき、 ちょっと [緊張|きんちょう]{[気味|ぎみ]} でした。",
          },
        ],
      },
      { type: "heading", text: "がち, [気味|ぎみ] or っぽい" },
      {
        type: "table",
        headers: ["Ending", "What it says", "Example"],
        rows: [
          ["がち", "it happens often", "[忘|わす]れがち な こと"],
          ["[気味|ぎみ]", "there's a slight degree of it", "[疲|つか]れ[気味|ぎみ]"],
          ["っぽい", "it's someone's nature", "[忘|わす]れっぽい [人|ひと]"],
        ],
      },
      {
        type: "text",
        text: "So [忘|わす]れっぽい describes the person (forgetful by nature), while [忘|わす]れがち counts how often it happens, and can describe the thing too: [忘|わす]れがちなこと is something people tend to forget.",
      },
      {
        type: "pair",
        a: { jp: "この バス は [遅|おく]れ{がち} です。", en: "This bus often runs late." },
        b: { jp: "この バス は [遅|おく]れ{[気味|ぎみ]} です。", en: "This bus is running a little late." },
        diff: "がち is about how often: day after day, it's late. [気味|ぎみ] is about how much: it's slightly late.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The stem, not the plain form",
        text: "✗ [忘|わす]れるがちです ✓ [忘|わす]れがちです. Both endings follow the verb's stem. And since がち usually regrets what it describes, it's odd for a good habit: say よく[運動|うんどう]します, not [運動|うんどう]しがちです.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mr Mori", jp: "[佐藤|さとう]-さん、 [眠|ねむ]そう です ね。", en: "You look sleepy, Sato-san." },
          { speaker: "Ms Sato", jp: "ええ、 [今週|こんしゅう] は [寝不足|ねぶそく]{[気味|ぎみ]} なん です。", en: "Yes, I'm a bit short of sleep this week." },
          { speaker: "Mr Mori", jp: "[忙|いそが]しい と、 [無理|むり] を し{がち} です から ね。 [今日|きょう] は [早|はや]く [帰|かえ]って ください。", en: "It's easy to overdo it when we're busy. Do go home early today." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite, with がち (use [休|やす]む): “He's been missing a lot of school lately”: [彼|かれ]は[最近|さいきん]、[学校|がっこう]を＿。",
            answers: ["[休|やす]みがち です", "[休|やす]みがち に なって います"],
            explanation: "The stem [休|やす]み + がち: it keeps happening.",
          },
          {
            prompt: "Polite, with [気味|ぎみ] (use [上|あ]がる): “Prices have been creeping up a little lately”: [最近|さいきん]、[値段|ねだん]が[少|すこ]し＿。",
            answers: ["[上|あ]がり[気味|ぎみ] です", "[上|あ]がり[気味|ぎみ] に なって います"],
            explanation: "The stem [上|あ]がり + [気味|ぎみ]: up, but only slightly.",
          },
          {
            prompt: "With がち or [気味|ぎみ] (use [遅|おく]れる): “This clock's a little slow”: この[時計|とけい]は[少|すこ]し＿です。",
            answers: ["[遅|おく]れ[気味|ぎみ]"],
            explanation: "[少|すこ]し asks how much, not how often, so it's [気味|ぎみ].",
          },
          {
            prompt: "With がち (use [間違|まちが]える): “This is a kanji people often get wrong”: これは＿[漢字|かんじ]です。",
            answers: ["[間違|まちが]えがち な", "[間違|まちが]えがち の"],
            explanation: "The stem [間違|まちが]え + がち, with な (or の) before the noun.",
          },
          {
            prompt: "Fix it (“In summer it's easy to drink too many cold things”): [夏|なつ]は[冷|つめ]たい[物|もの]を[飲|の]みすぎるがちです。",
            answers: ["[夏|なつ] は [冷|つめ]たい [物|もの] を [飲|の]みすぎがち です。"],
            explanation: "がち follows the stem, and the stem of [飲|の]みすぎる is [飲|の]みすぎ.",
          },
        ],
      },
    ],
  },
  {
    slug: "mama",
    title: "Left as it is: まま",
    mark: "まま",
    summary: "Say that one state stays the same while something else happens: with the light on, still unsaid, just as it was.",
    source: "Makino & Tsutsui, Dictionary of Basic Japanese Grammar (mama); Bunpro, “まま(に)”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei lists まま at N4."),
    blocks: [
      {
        type: "idea",
        text: "**まま** says a state stays as it is, unchanged, while something else happens: [電気|でんき]をつけたまま (with the light left on), [昔|むかし]のまま (just as it used to be).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb た form (the state is already there)", "[電気|でんき] を つけた まま"],
          ["Verb ない form (still not done)", "[何|なに] も [言|い]わない まま"],
          ["Noun + の", "[昔|むかし] の まま"],
          ["い-adjective", "[高|たか]い まま"],
          ["な-adjective + な", "[元気|げんき] な まま"],
          ["この, その", "その まま"],
        ],
      },
      {
        type: "text",
        text: "まま is a noun: the unchanged state. Before another action it can take で, which often drops out: [電気|でんき]をつけたまま(で)[寝|ね]る. With する and おく it takes に (そのままにする, leave it like that), and です ends a sentence: [昔|むかし]のままです.",
      },
      {
        type: "text",
        text: "The verb is in the た form even when the sentence is about now or the future, because the state has to be there first. The same person usually does both things, or leaves the first one undone.",
      },
      { type: "heading", text: "た form + まま: with it still …" },
      {
        type: "examples",
        items: [
          {
            jp: "[昨日|きのう] は [電気|でんき] を つけた {まま} [寝|ね]て しまいました。",
            en: "I fell asleep with the light on last night.",
            alt: "[昨日|きのう] は [電気|でんき] を つけた {まま} [寝|ね]て しまった。",
          },
          {
            jp: "[時間|じかん] が なくて、 [立|た]った {まま} [昼|ひる]ご[飯|はん] を [食|た]べた。",
            en: "I had no time, so I ate lunch standing up.",
            alt: "[時間|じかん] が なくて、 [立|た]った {まま} [昼|ひる]ご[飯|はん] を [食|た]べました。",
          },
          {
            jp: "[祖母|そぼ] は テレビ の [前|まえ] で、 [座|すわ]った {まま} [眠|ねむ]って います。",
            en: "Grandma's asleep in front of the TV, still sitting up.",
            alt: "[祖母|そぼ] は テレビ の [前|まえ] で、 [座|すわ]った {まま} [眠|ねむ]って いる。",
          },
          {
            jp: "[友達|ともだち] に [本|ほん] を [借|か]りた {まま}、 まだ [返|かえ]して いない。",
            en: "I've still got a book I borrowed from a friend: I haven't given it back.",
            alt: "[友達|ともだち] に [本|ほん] を [借|か]りた {まま}、 まだ [返|かえ]して いません。",
          },
        ],
      },
      { type: "heading", text: "ない form + まま: still not done" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼|かれ] は [何|なに] も [言|い]わない {まま}、 [部屋|へや] を [出|で]た。",
            en: "He left the room, still without having said a word.",
            alt: "[彼|かれ] は [何|なに] も [言|い]わない {まま}、 [部屋|へや] を [出|で]ました。",
          },
          {
            jp: "[答|こた]え が [分|わ]からない {まま}、 [試験|しけん] が [終|お]わって しまいました。",
            en: "The exam ended with me still not knowing the answer.",
            alt: "[答|こた]え が [分|わ]からない {まま}、 [試験|しけん] が [終|お]わって しまった。",
          },
          {
            jp: "お[互|たが]い に [名前|なまえ] も [聞|き]かない {まま}、 [別|わか]れました。",
            en: "We parted without ever having asked each other's names.",
            alt: "お[互|たが]い に [名前|なまえ] も [聞|き]かない {まま}、 [別|わか]れた。",
          },
          {
            jp: "[宿題|しゅくだい] が [終|お]わらない {まま}、 [朝|あさ] に なった。",
            en: "Morning came with my homework still unfinished.",
            alt: "[宿題|しゅくだい] が [終|お]わらない {まま}、 [朝|あさ] に なりました。",
          },
        ],
      },
      { type: "heading", text: "Just as it is: after の, この, その and an adjective" },
      {
        type: "examples",
        items: [
          {
            jp: "この [町|まち] は [昔|むかし] の {まま} です。",
            en: "This town is just as it was in the old days.",
            alt: "この [町|まち] は [昔|むかし] の {まま} だ。",
          },
          {
            jp: "この [魚|さかな] は [生|なま] の {まま} [食|た]べられます。",
            en: "You can eat this fish raw, just as it is.",
            alt: "この [魚|さかな] は [生|なま] の {まま} [食|た]べられる よ。",
          },
          {
            jp: "[片付|かたづ]けなくて いい です よ。 {その まま} で [大丈夫|だいじょうぶ] です。",
            en: "You needn't tidy up. It's fine left as it is.",
            alt: "[片付|かたづ]けなくて いい よ。 {その まま} で [大丈夫|だいじょうぶ]。",
          },
          {
            jp: "この {まま} [行|い]く と、 [右|みぎ] に [駅|えき] が あります。",
            en: "Keep going just as you are, and you'll see the station on your right.",
            alt: "この {まま} [行|い]く と、 [右|みぎ] に [駅|えき] が ある よ。",
          },
          {
            jp: "[野菜|やさい] の [値段|ねだん] は [高|たか]い {まま} だ。",
            en: "The price of vegetables is as high as ever.",
            alt: "[野菜|やさい] の [値段|ねだん] は [高|たか]い {まま} です。",
          },
          {
            jp: "[祖母|そぼ] は [今|いま] も [元気|げんき] な {まま} です。",
            en: "My grandmother is still as healthy as ever.",
            alt: "[祖母|そぼ] は [今|いま] も [元気|げんき] な {まま} だ。",
          },
        ],
      },
      {
        type: "pair",
        title: "まま or ながら",
        a: { jp: "テレビ を [見|み] {ながら} [晩|ばん]ご[飯|はん] を [食|た]べた。", en: "I watched TV while I ate dinner." },
        b: { jp: "テレビ を {つけた まま} [晩|ばん]ご[飯|はん] を [食|た]べた。", en: "I ate dinner with the TV on." },
        diff: "ながら joins two things you do at once: you're watching. まま leaves a state alone while you do something else: the TV is on, whether anyone watches it or not. The verb changes too, because ながら needs an action and まま a state.",
      },
      {
        type: "pair",
        title: "ないまま or ないで",
        a: { jp: "[何|なに] も [聞|き]か{ないで} [帰|かえ]った。", en: "I went home without asking anything." },
        b: { jp: "[何|なに] も [聞|き]か{ない まま} [帰|かえ]った。", en: "I went home with my questions still unasked." },
        diff: "ないで simply says you didn't do it. ないまま points at the state that was left: it was still not done, and that often feels unfinished.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "つけたまま, not つけるまま",
        text: "✗ [電気|でんき]をつけるまま[寝|ね]た ✓ [電気|でんき]をつけたまま[寝|ね]た. First the light is on (つけた), then it stays that way. Of the verb forms here, only ない stays non-past: [何|なに]も[言|い]わないまま.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "あ、 [窓|まど] を [開|あ]けた {まま} [出|で]て きちゃった！", en: "Oh no, I've come out and left the window open!" },
          { speaker: "Kenta", jp: "え、 もう すぐ [雨|あめ] が [降|ふ]る よ。", en: "What? It's going to rain any minute." },
          { speaker: "Aya", jp: "[帰|かえ]った ほう が いい かな。", en: "Do you think I should go back?" },
          { speaker: "Kenta", jp: "うん。 {その まま} だ と、 [部屋|へや] が ぬれちゃう よ。", en: "Yeah. If it stays like that, your room will get wet." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With まま (use [着|き]る): “I was tired and fell asleep with my coat on”: [疲|つか]れて、[上着|うわぎ]を＿[寝|ね]てしまった。",
            answers: ["[着|き]た まま", "[着|き]た まま で"],
            explanation: "The coat is already on, so the た form: [着|き]たまま.",
          },
          {
            prompt: "With ないまま (use [会|あ]う): “I left Japan without having met him”: [彼|かれ]に＿、[日本|にほん]を[出|で]た。",
            answers: ["[会|あ]わない まま", "[会|あ]わない まま で", "[会|あ]えない まま", "[会|あ]えない まま で"],
            explanation: "Still not met: the ない form + まま.",
          },
          {
            prompt: "Polite, with まま (use [去年|きょねん]): “The classroom is just as it was last year”: [教室|きょうしつ]は＿。",
            answers: ["[去年|きょねん] の まま です"],
            explanation: "A noun takes の before まま: [去年|きょねん]のままです.",
          },
          {
            prompt: "With まま (use その): “Don't put anything on it: eat it just as it is”: [何|なに]もつけないで、＿[食|た]べてください。",
            answers: ["その まま", "その まま で"],
            explanation: "そのまま: in the state it's in now.",
          },
          {
            prompt: "Fix it (“Dad went out with the door open”): [父|ちち]はドアを[開|あ]けるまま[出|で]かけた。",
            answers: ["[父|ちち] は ドア を [開|あ]けた まま [出|で]かけた。", "[父|ちち] は ドア を [開|あ]けた まま で [出|で]かけた。"],
            explanation: "The door was already open when he left: [開|あ]けたまま.",
          },
        ],
      },
    ],
  },
  {
    slug: "stem-kakeru",
    title: "Half done, or nearly: stem + かけ and かける",
    mark: "〜かける",
    summary: "Say something is part-way through (a half-drunk coffee), or that it started or nearly happened and stopped there.",
    source: "Bunpro, “かけ”; JLPT Sensei, “かける”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A verb stem + **かけ** marks something begun and left part-way (“half-…”), and + **かける** says that something started, or very nearly happened, but hasn't gone all the way.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Pattern", "Meaning", "Example"],
        rows: [
          ["Stem + かけ + の + noun", "a half-…ed …", "[食|た]べかけ の パン"],
          ["Stem + かけ + だ", "is part-way through", "まだ [読|よ]みかけ だ"],
          ["Stem + かける (a る-verb)", "start to, and stop; be on the point of", "[言|い]いかける"],
        ],
      },
      {
        type: "text",
        text: "かける is written in kana here. かけ works like a noun: の before another noun, です or だ at the end. The verb かける is mostly heard as かけて, かけた or かけている, since you're describing something that stopped or hasn't finished.",
      },
      {
        type: "text",
        text: "With an action that takes time, かける means you began it and broke off: [言|い]いかけてやめる. With a change (forgetting, dying, a fire going out), it means it got part of the way there, or very nearly happened: [忘|わす]れかける (start to forget, almost forget), [死|し]にかける (almost die).",
      },
      { type: "heading", text: "かけ: half done" },
      {
        type: "examples",
        items: [
          {
            jp: "[机|つくえ] の [上|うえ] に [飲|の]み{かけ} の コーヒー が あります。",
            en: "There's a half-drunk coffee on the desk.",
            alt: "[机|つくえ] の [上|うえ] に [飲|の]み{かけ} の コーヒー が ある。",
          },
          {
            jp: "この [小説|しょうせつ] は まだ [読|よ]み{かけ} です。",
            en: "I'm still only part-way through this novel.",
            alt: "この [小説|しょうせつ] は まだ [読|よ]み{かけ} だ。",
          },
          {
            jp: "[冷蔵庫|れいぞうこ] に [食|た]べ{かけ} の ケーキ が [入|はい]って いる よ。",
            en: "There's a half-eaten cake in the fridge.",
            alt: "[冷蔵庫|れいぞうこ] に [食|た]べ{かけ} の ケーキ が [入|はい]って います よ。",
          },
          {
            jp: "[書|か]き{かけ} の メール を [消|け]して しまった。",
            en: "I've gone and deleted an email I was half-way through writing.",
            alt: "[書|か]き{かけ} の メール を [消|け]して しまいました。",
          },
          {
            jp: "[仕事|しごと] が やり{かけ} な ので、 まだ [帰|かえ]れません。",
            en: "My work's only half done, so I can't go home yet.",
            alt: "[仕事|しごと] が やり{かけ} だ から、 まだ [帰|かえ]れない。",
          },
        ],
      },
      { type: "heading", text: "かける: start to and stop, or nearly" },
      {
        type: "examples",
        items: [
          {
            jp: "[彼女|かのじょ] は [何|なに]か [言|い]い{かけて}、 やめた。",
            en: "She was on the point of saying something, then stopped.",
            alt: "[彼女|かのじょ] は [何|なに]か [言|い]い{かけて}、 やめました。",
          },
          {
            jp: "[大事|だいじ] な [約束|やくそく] を [忘|わす]れ{かけて} いました。",
            en: "I'd very nearly forgotten something important I'd promised to do.",
            alt: "[大事|だいじ] な [約束|やくそく] を [忘|わす]れ{かけて} いた。",
          },
          {
            jp: "[眠|ねむ]り{かけた} とき、 [電話|でんわ] が [鳴|な]った。",
            en: "I was on the very edge of sleep when the phone rang.",
            alt: "[眠|ねむ]り{かけた} とき、 [電話|でんわ] が [鳴|な]りました。",
          },
          {
            jp: "[子供|こども] の とき、 [川|かわ] で [死|し]に{かけた} こと が あります。",
            en: "I once nearly died in a river when I was a child.",
            alt: "[子供|こども] の とき、 [川|かわ] で [死|し]に{かけた} こと が ある。",
          },
          {
            jp: "[雨|あめ] が やみ{かけて} いる から、 もう [少|すこ]し [待|ま]とう。",
            en: "The rain has nearly stopped, so let's wait a little longer.",
            alt: "[雨|あめ] が やみ{かけて} いる から、 もう [少|すこ]し [待|ま]ちましょう。",
          },
        ],
      },
      { type: "link", href: "/learn/n4-plans/hajimeru", label: "はじめる, おわる, つづける and だす", text: "[始|はじ]める says an action got going; かける says it hasn't gone all the way." },
      {
        type: "pair",
        a: { jp: "これ は [読|よ]み{[終|お]わった} [雑誌|ざっし] です。", en: "This is a magazine I've finished reading." },
        b: { jp: "これ は [読|よ]み{かけ の} [雑誌|ざっし] です。", en: "This is a magazine I'm part-way through." },
        diff: "[終|お]わった: the reading is done. かけ: it was begun and there's still some to go.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "かけ needs の before a noun",
        text: "✗ [食|た]べかけパン ✓ [食|た]べかけのパン. かけ works like a noun, so の links it to the next one. And it follows the stem: ✗ [食|た]べるかけ.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "この [飲|の]み{かけ} の ジュース、 [誰|だれ] の？", en: "Whose is this half-drunk juice?" },
          { speaker: "Mika", jp: "あ、 それ、 [私|わたし] の。 [捨|す]てないで。", en: "Oh, that's mine. Don't throw it away." },
          { speaker: "Kenta", jp: "じゃあ、 この [作|つく]り{かけ} の お[弁当|べんとう] は？", en: "And this half-made packed lunch?" },
          { speaker: "Mika", jp: "それ も [私|わたし]。 [途中|とちゅう] で [電話|でんわ] が [来|き]た ん だ。", en: "Mine too. I got a phone call part-way through." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With かけ (use [編|あ]む): “There's a half-knitted jumper on the chair”: いすの[上|うえ]に＿セーターがある。",
            answers: ["[編|あ]みかけ の"],
            explanation: "The stem [編|あ]み + かけ, and の before the noun.",
          },
          {
            prompt: "With かける, て form (use [立|た]つ): “He began to stand up, then sat down again”: [彼|かれ]は＿、また[座|すわ]った。",
            answers: ["[立|た]ちかけて"],
            explanation: "The stem [立|た]ち + かけて: he started, and didn't go through with it.",
          },
          {
            prompt: "Polite, with かけ (use やる): “My homework's still only half done”: [宿題|しゅくだい]はまだ＿。",
            answers: ["やりかけ です"],
            explanation: "The stem やり + かけ, with です at the end.",
          },
          {
            prompt: "With かける, て form (use [消|き]える): “The fire was on the point of going out”: [火|ひ]が＿いました。",
            answers: ["[消|き]えかけて"],
            explanation: "A change that had nearly happened: [消|き]えかけていました.",
          },
          {
            prompt: "Fix it (“Please don't leave half-finished work lying there”): やりかけな[仕事|しごと]をそこに[置|お]かないでください。",
            answers: ["やりかけ の [仕事|しごと] を そこ に [置|お]かないで ください。"],
            explanation: "かけ is noun-like, so it takes の: やりかけの[仕事|しごと].",
          },
        ],
      },
    ],
  },
  {
    slug: "stem-kiru",
    title: "All the way, too much to finish, and done: stem + きる, きれない and あげる",
    mark: "〜[切|き]る・〜[上|あ]げる",
    summary: "Do something right to the end, say there's more than you can manage, and finish something off.",
    source: "Bunpro, “切る”, “切れない” and “上がる・上げる”; JLPT Sensei, “切る”, “切れない” and “上げる”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A verb stem + **[切|き]る** does it right to the end, + **[切|き]れない** says there's too much to manage, and + **[上|あ]げる** gets a piece of work finished.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Verb stem +", "Meaning", "Example"],
        rows: [
          ["[切|き]る", "do all of it; completely", "[使|つか]い[切|き]る"],
          ["[切|き]れない", "can't do all of it: too much, too many", "[食|た]べ[切|き]れない"],
          ["[上|あ]げる", "finish, so there's something to show for it", "[書|か]き[上|あ]げる"],
        ],
      },
      {
        type: "text",
        text: "[切|き]る means “cut” on its own, and here it's a clean cut at the end: nothing left over. It's a う-verb ([使|つか]い[切|き]った, [使|つか]い[切|き]って), and [切|き]れない is the negative of its potential, [切|き]れる. With a feeling or a state it means “completely”: [疲|つか]れ[切|き]る, [信|しん]じ[切|き]る.",
      },
      {
        type: "text",
        text: "[上|あ]げる goes with work that produces something: writing, knitting, painting, building up a company. It suggests effort, and a result you can hold up. Its partner [上|あ]がる is for the thing itself: [焼|や]き[上|あ]がる (be baked, and ready).",
      },
      { type: "heading", text: "[切|き]る: right to the end" },
      {
        type: "examples",
        items: [
          {
            jp: "[長|なが]い [小説|しょうせつ] を [二日|ふつか] で [読|よ]み{[切|き]った}。",
            en: "I read a long novel from cover to cover in two days.",
            alt: "[長|なが]い [小説|しょうせつ] を [二日|ふつか] で [読|よ]み{[切|き]りました}。",
          },
          {
            jp: "[初|はじ]めて の マラソン で、 [最後|さいご] まで [走|はし]り{[切|き]りました}。",
            en: "It was my first marathon, and I ran every last step of it.",
            alt: "[初|はじ]めて の マラソン で、 [最後|さいご] まで [走|はし]り{[切|き]った}。",
          },
          {
            jp: "アルバイト の お[金|かね] を もう [使|つか]い{[切|き]って} しまった。",
            en: "I've already spent every yen of my wages from my part-time job.",
            alt: "アルバイト の お[金|かね] を もう [使|つか]い{[切|き]って} しまいました。",
          },
          {
            jp: "[引|ひ]っ[越|こ]し の [後|あと]、 みんな [疲|つか]れ{[切|き]って} いました。",
            en: "After the move, everyone was completely drained.",
            alt: "[引|ひ]っ[越|こ]し の [後|あと]、 みんな [疲|つか]れ{[切|き]って} いた。",
          },
        ],
      },
      { type: "heading", text: "[切|き]れない: more than you can manage" },
      {
        type: "examples",
        items: [
          {
            jp: "こんな に たくさん、 [一人|ひとり] で は [食|た]べ{[切|き]れない} よ。",
            en: "There's far too much here for me to finish on my own.",
            alt: "こんな に たくさん、 [一人|ひとり] で は [食|た]べ{[切|き]れません} よ。",
          },
          {
            jp: "[山|やま] の [上|うえ] で は、 [星|ほし] が [数|かぞ]え{[切|き]れない} ほど [見|み]えました。",
            en: "At the top of the mountain there were too many stars to count.",
            alt: "[山|やま] の [上|うえ] で は、 [星|ほし] が [数|かぞ]え{[切|き]れない} ほど [見|み]えた。",
          },
          {
            jp: "[夏休|なつやす]み が [待|ま]ち{[切|き]れません}。",
            en: "I can hardly wait for the summer holidays.",
            alt: "[夏休|なつやす]み が [待|ま]ち{[切|き]れない}。",
            note: "[待|ま]ち[切|き]れない is a set phrase: you can't bear the wait.",
          },
          {
            jp: "[漢字|かんじ] は [多|おお]くて、 [一年|いちねん] で は [覚|おぼ]え{[切|き]れない} と [思|おも]います。",
            en: "There are so many kanji that I don't think I can get through them all in a year.",
            alt: "[漢字|かんじ] は [多|おお]くて、 [一年|いちねん] で は [覚|おぼ]え{[切|き]れない} と [思|おも]う。",
          },
        ],
      },
      { type: "heading", text: "[上|あ]げる: get it finished" },
      {
        type: "examples",
        items: [
          {
            jp: "[三日|みっか] かかって、 レポート を [書|か]き{[上|あ]げました}。",
            en: "It took me three days, but I got the report written.",
            alt: "[三日|みっか] かかって、 レポート を [書|か]き{[上|あ]げた}。",
          },
          {
            jp: "[祖母|そぼ] は この セーター を [一週間|いっしゅうかん] で [編|あ]み{[上|あ]げた}。",
            en: "Grandma knitted this jumper, start to finish, in a week.",
            alt: "[祖母|そぼ] は この セーター を [一週間|いっしゅうかん] で [編|あ]み{[上|あ]げました}。",
          },
          {
            jp: "[社長|しゃちょう] は この [会社|かいしゃ] を [一人|ひとり] で [作|つく]り{[上|あ]げました}。",
            en: "The president built this company up single-handed.",
            alt: "[社長|しゃちょう] は この [会社|かいしゃ] を [一人|ひとり] で [作|つく]り{[上|あ]げた}。",
          },
          {
            jp: "[兄|あに] は [一晩|ひとばん] で この [絵|え] を [描|か]き{[上|あ]げた}。",
            en: "My brother painted this whole picture in one night.",
            alt: "[兄|あに] は [一晩|ひとばん] で この [絵|え] を [描|か]き{[上|あ]げました}。",
          },
        ],
      },
      {
        type: "pair",
        title: "Can't, or can't finish",
        a: { jp: "この [肉|にく] は [食|た]べ{られません}。", en: "I can't eat this meat (I don't eat meat, say, or it's gone off)." },
        b: { jp: "この [肉|にく] は [食|た]べ{[切|き]れません}。", en: "I can't finish this meat (there's too much of it)." },
        diff: "The plain potential says you can't eat it at all. [切|き]れない says you can, but not all of it.",
      },
      {
        type: "pair",
        title: "Finished, or finished off",
        a: { jp: "やっと レポート を [書|か]き{[終|お]わった}。", en: "I've finished writing the report at last." },
        b: { jp: "やっと レポート を [書|か]き{[上|あ]げた}。", en: "At last the report's written, and it's done." },
        diff: "[終|お]わる just says the writing is over. [上|あ]げる looks at the finished report, and the work that went into it.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "“Can't finish” is きれない, on the stem",
        text: "✗ [多|おお]すぎて[食|た]べるきれない ✓ [多|おお]すぎて[食|た]べ[切|き]れない. These verbs follow the stem. And don't confuse [食|た]べ[切|き]れない (can't finish it) with [食|た]べ[切|き]らない (don't finish it).",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "え、 [一人|ひとり] で こんな に [注文|ちゅうもん] した の？", en: "What, you ordered all this just for yourself?" },
          { speaker: "Kenta", jp: "おなか が すいて いた から。 でも、 [食|た]べ{[切|き]れない} かも。", en: "I was hungry. But I might not manage to finish it." },
          { speaker: "Aya", jp: "[手伝|てつだ]う よ。 [二人|ふたり] で [食|た]べ{[切|き]ろう}。", en: "I'll help. Let's polish it off between us." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite past, with [切|き]る (use [飲|の]む): “I drank the whole bottle of milk, to the last drop”: [牛乳|ぎゅうにゅう]を＿。",
            answers: ["[飲|の]み[切|き]りました"],
            explanation: "The stem [飲|の]み + [切|き]りました: none left.",
          },
          {
            prompt: "Casual, with [切|き]る, “too much to …” (use [持|も]つ): “There are so many bags I can't carry them all”: [荷物|にもつ]が[多|おお]くて、＿。",
            answers: ["[持|も]ち[切|き]れない"],
            explanation: "The stem [持|も]ち + [切|き]れない: more than you can carry.",
          },
          {
            prompt: "Casual past, with [上|あ]げる (use [作|つく]る): “The two of them got the whole song written in one day”: [二人|ふたり]は[一日|いちにち]でその[曲|きょく]を＿。",
            answers: ["[作|つく]り[上|あ]げた"],
            explanation: "The stem [作|つく]り + [上|あ]げた: a finished piece of work.",
          },
          {
            prompt: "With [切|き]る, “completely”, て form (use [信|しん]じる): “She trusts him completely”: [彼女|かのじょ]は[彼|かれ]を＿います。",
            answers: ["[信|しん]じ[切|き]って"],
            explanation: "With a feeling, [切|き]る means “completely”: [信|しん]じ[切|き]っています.",
          },
          {
            prompt: "Fix it (“There's too much for me to read it all today”): [多|おお]すぎて、[今日|きょう]は[読|よ]むきれません。",
            answers: ["[多|おお]すぎて、 [今日|きょう] は [読|よ]み[切|き]れません。", "[多|おお]すぎて、 [今日|きょう] は [読|よ]み[切|き]れない です。"],
            explanation: "[切|き]れない follows the stem: [読|よ]み[切|き]れません.",
          },
        ],
      },
    ],
  },
  {
    slug: "stem-naosu",
    title: "Do it again, properly: stem + なおす",
    mark: "〜[直|なお]す",
    summary: "Redo something that didn't come out right: rewrite, start over, call back, think again.",
    source: "Bunpro, “なおす”; JLPT Sensei, “直す”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N4", "JLPT Sensei lists 直す at N3."),
    blocks: [
      {
        type: "idea",
        text: "A verb stem + **[直|なお]す** says you do something over again, because the first time didn't work or could be better.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example", "Meaning"],
        rows: [
          ["Verb stem", "[書|か]き[直|なお]す", "write again, rewrite"],
          ["する noun + し", "[計算|けいさん] し[直|なお]す", "calculate again"],
          ["やる (do)", "やり[直|なお]す", "redo, start over"],
          ["[電話|でんわ] を かける", "かけ[直|なお]す", "call back, call again"],
        ],
      },
      {
        type: "text",
        text: "[直|なお]す on its own means “fix, correct”, and that sense carries over: you go back and do it better. It's a う-verb: [書|か]き[直|なお]します, [書|か]き[直|なお]して, [書|か]き[直|なお]せる (can rewrite). やり[直|なお]す is the all-purpose one, for work, homework or a whole relationship.",
      },
      {
        type: "text",
        text: "もう[一度|いちど] (once more) only counts: you do it one more time, for any reason. The two often go together: もう[一度|いちど]やり[直|なお]す.",
      },
      { type: "heading", text: "It didn't come out right: do it over" },
      {
        type: "examples",
        items: [
          {
            jp: "[字|じ] を [間違|まちが]えた ので、 [書|か]き{[直|なお]しました}。",
            en: "I got a character wrong, so I wrote it out again.",
            alt: "[字|じ] を [間違|まちが]えた から、 [書|か]き{[直|なお]した}。",
          },
          {
            jp: "[答|こた]え が [違|ちが]います。 もう [一度|いちど] [計算|けいさん] し{[直|なお]して} ください。",
            en: "The answer's wrong. Please work it out again.",
            alt: "[答|こた]え が [違|ちが]う よ。 もう [一度|いちど] [計算|けいさん] し{[直|なお]して}。",
          },
          {
            jp: "[写真|しゃしん] が [暗|くら]かった から、 [撮|と]り{[直|なお]した}。",
            en: "The photo came out dark, so I took it again.",
            alt: "[写真|しゃしん] が [暗|くら]かった から、 [撮|と]り{[直|なお]しました}。",
          },
          {
            jp: "[味|あじ] が [変|へん] だった ので、 スープ を [作|つく]り{[直|なお]しました}。",
            en: "The soup tasted odd, so I made it again from scratch.",
            alt: "[味|あじ] が [変|へん] だった から、 スープ を [作|つく]り{[直|なお]した}。",
          },
          {
            jp: "[失敗|しっぱい] して も、 [最初|さいしょ] から やり{[直|なお]せば} いい よ。",
            en: "Even if it goes wrong, you can just start over from the beginning.",
            alt: "[失敗|しっぱい] して も、 [最初|さいしょ] から やり{[直|なお]せば} いい です よ。",
          },
        ],
      },
      { type: "heading", text: "Go back to it: think, read, call again" },
      {
        type: "examples",
        items: [
          {
            jp: "もう [一度|いちど] [考|かんが]え{[直|なお]して} もらえません か？",
            en: "Could you think it over again?",
            alt: "もう [一度|いちど] [考|かんが]え{[直|なお]して} もらえない？",
          },
          {
            jp: "よく [分|わ]からなかった ので、 [説明|せつめい] を [読|よ]み{[直|なお]しました}。",
            en: "I hadn't really understood, so I went back and read the explanation again.",
            alt: "よく [分|わ]からなかった から、 [説明|せつめい] を [読|よ]み{[直|なお]した}。",
          },
          {
            jp: "[電話|でんわ] に [出|で]られなかった ので、 すぐ かけ{[直|なお]した}。",
            en: "I'd missed the call, so I rang straight back.",
            alt: "[電話|でんわ] に [出|で]られなかった ので、 すぐ かけ{[直|なお]しました}。",
          },
          {
            jp: "みんな の [都合|つごう] が [悪|わる]い から、 [日|ひ] を [決|き]め{[直|なお]そう}。",
            en: "That day's no good for anyone, so let's settle on a new one.",
            alt: "みんな の [都合|つごう] が [悪|わる]い から、 [日|ひ] を [決|き]め{[直|なお]しましょう}。",
          },
        ],
      },
      {
        type: "pair",
        a: { jp: "[名前|なまえ] を {もう [一度|いちど] [書|か]いて} ください。", en: "Please write your name once more." },
        b: { jp: "[名前|なまえ] を {[書|か]き[直|なお]して} ください。", en: "Please write your name again, correctly this time." },
        diff: "もう[一度|いちど] asks for a second time, perhaps on another form. [直|なお]す says the first one won't do and needs replacing.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The stem, not the plain or て form",
        text: "✗ [手紙|てがみ]を[書|か]くなおす ✓ [手紙|てがみ]を[書|か]き[直|なお]す. [直|なお]す follows the stem and makes one verb with it. After a て form it's a second action: [書|か]いて[直|なお]す is “write it, then correct it”.",
      },
      {
        type: "callout",
        kind: "tip",
        text: "[見|み][直|なお]す is worth learning as a word: look over again (check your answers), and also come to think better of someone, as in [彼|かれ]を[見|み][直|なお]した.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Receptionist", jp: "すみません、 [田中|たなか] は [今|いま] [会議|かいぎ][中|ちゅう] です。", en: "I'm sorry, Tanaka's in a meeting at the moment." },
          { speaker: "Ms Sato", jp: "そう です か。 また [後|あと] で かけ{[直|なお]します}。", en: "I see. I'll call back later, then." },
          { speaker: "Receptionist", jp: "お[願|ねが]い します。", en: "Thank you, please do." },
        ],
        note: "[後|あと]でかけ[直|なお]します is the usual thing to say when the person you want isn't free.",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Casual past, with [直|なお]す (use [洗|あら]う): “The plate wasn't clean, so I washed it again”: お[皿|さら]がきれいじゃなかったから、＿。",
            answers: ["[洗|あら]い[直|なお]した", "もう [一度|いちど] [洗|あら]い[直|なお]した"],
            explanation: "The stem [洗|あら]い + [直|なお]した.",
          },
          {
            prompt: "Polite, with [直|なお]す (use [聞|き]く): “I couldn't catch the end, so I'll listen to it again”: [最後|さいご]が[聞|き]こえなかったので、＿。",
            answers: ["[聞|き]き[直|なお]します", "もう [一度|いちど] [聞|き]き[直|なお]します"],
            explanation: "The stem [聞|き]き + [直|なお]します.",
          },
          {
            prompt: "With [直|なお]す, before ください (use [送|おく]る): “I can't open the photo, so please send it again”: [写真|しゃしん]が[開|ひら]けないので、＿ください。",
            answers: ["[送|おく]り[直|なお]して", "もう [一度|いちど] [送|おく]り[直|なお]して"],
            explanation: "The stem [送|おく]り + [直|なお]して + ください.",
          },
          {
            prompt: "Casual, with [直|なお]す, “can” (use やる): “You can still start over”: [今|いま]からでも＿よ。",
            answers: ["やり[直|なお]せる", "やり[直|なお]す こと が できる"],
            explanation: "[直|なお]す is a う-verb, so “can” is [直|なお]せる: やり[直|なお]せる.",
          },
          {
            prompt: "Fix it (“Please rewrite this email”): このメールを[書|か]く[直|なお]してください。",
            answers: ["この メール を [書|か]き[直|なお]して ください。"],
            explanation: "[直|なお]す follows the stem: [書|か]き[直|なお]して.",
          },
        ],
      },
    ],
  },
  {
    slug: "stem-au",
    title: "Each other: stem + あう",
    mark: "〜[合|あ]う",
    summary: "Say that people do something to or for one another: help each other, lend each other things, share ideas.",
    source: "Bunpro, “合う”; JLPT Sensei, “合う”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3"),
    blocks: [
      {
        type: "idea",
        text: "A verb stem + **[合|あ]う** says two or more people do it to, for or with each other: [助|たす]ける is “help”, [助|たす]け[合|あ]う “help one another”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb stem", "[助|たす]け[合|あ]う"],
          ["Person + と + verb stem", "[友達|ともだち] と [助|たす]け[合|あ]う"],
          ["Thing + を + verb stem", "[意見|いけん] を [言|い]い[合|あ]う"],
        ],
      },
      {
        type: "text",
        text: "The people are the subject together ([二人|ふたり]は, みんなで), or one is the subject and the other takes と. What passes between them keeps its を. お[互|たが]いに (to each other) often comes along, but isn't needed.",
      },
      {
        type: "text",
        text: "It has to go both ways: doing something side by side is [一緒|いっしょ]に, not [合|あ]う. You already know one such verb as a word: [話|はな]し[合|あ]う (talk something over). It isn't always friendly, either: [取|と]り[合|あ]う is to fight over something.",
      },
      { type: "heading", text: "[合|あ]う: for one another" },
      {
        type: "examples",
        items: [
          {
            jp: "[困|こま]った とき は、 [助|たす]け{[合|あ]いましょう}。",
            en: "When one of us is in trouble, let's help each other out.",
            alt: "[困|こま]った とき は、 [助|たす]け{[合|あ]おう}。",
          },
          {
            jp: "[姉|あね] と [私|わたし] は、 [毎日|まいにち] [写真|しゃしん] を [送|おく]り{[合|あ]って} いる。",
            en: "My sister and I send each other photos every day.",
            alt: "[姉|あね] と [私|わたし] は、 [毎日|まいにち] [写真|しゃしん] を [送|おく]り{[合|あ]って} います。",
          },
          {
            jp: "クラス の みんな で [意見|いけん] を [言|い]い{[合|あ]いました}。",
            en: "Everyone in the class told each other what they thought.",
            alt: "クラス の みんな で [意見|いけん] を [言|い]い{[合|あ]った}。",
          },
          {
            jp: "[大変|たいへん] な とき こそ、 [家族|かぞく] で [支|ささ]え{[合|あ]う} こと が [大切|たいせつ] です。",
            en: "It's when times are hard that a family most needs to support one another.",
            alt: "[大変|たいへん] な とき こそ、 [家族|かぞく] で [支|ささ]え{[合|あ]う} こと が [大切|たいせつ] だ。",
          },
          {
            jp: "[友達|ともだち] と ノート を [貸|か]し{[合|あ]って}、 [試験|しけん] の [準備|じゅんび] を した。",
            en: "A friend and I lent each other our notes to get ready for the exam.",
            alt: "[友達|ともだち] と ノート を [貸|か]し{[合|あ]って}、 [試験|しけん] の [準備|じゅんび] を しました。",
          },
        ],
      },
      { type: "heading", text: "[合|あ]う: with, or against, one another" },
      {
        type: "examples",
        items: [
          {
            jp: "[二人|ふたり] で お[金|かね] を [出|だ]し{[合|あ]って}、 [母|はは] の プレゼント を [買|か]いました。",
            en: "The two of us chipped in together and bought our mum a present.",
            alt: "[二人|ふたり] で お[金|かね] を [出|だ]し{[合|あ]って}、 [母|はは] の プレゼント を [買|か]った。",
          },
          {
            jp: "[子供|こども]たち が おもちゃ を [取|と]り{[合|あ]って} いる。",
            en: "The children are fighting over a toy.",
            alt: "[子供|こども]たち が おもちゃ を [取|と]り{[合|あ]って} います。",
          },
          {
            jp: "[朝|あさ] の [電車|でんしゃ] で、 [人|ひと] が [押|お]し{[合|あ]って} いました。",
            en: "On the morning train people were pushing and shoving one another.",
            alt: "[朝|あさ] の [電車|でんしゃ] で、 [人|ひと] が [押|お]し{[合|あ]って} いた。",
          },
          {
            jp: "[隣|となり] に [座|すわ]った [人|ひと] と、 お[互|たが]い に [名前|なまえ] を [教|おし]え{[合|あ]った}。",
            en: "The person sitting next to me and I told each other our names.",
            alt: "[隣|となり] に [座|すわ]った [人|ひと] と、 お[互|たが]い に [名前|なまえ] を [教|おし]え{[合|あ]いました}。",
          },
        ],
      },
      {
        type: "pair",
        a: { jp: "[二人|ふたり] は [手紙|てがみ] を {[送|おく]りました}。", en: "The two of them sent a letter." },
        b: { jp: "[二人|ふたり] は [手紙|てがみ] を [送|おく]り{[合|あ]いました}。", en: "The two of them sent each other letters." },
        diff: "Without [合|あ]う, the letter goes to someone else. [合|あ]う turns it round: each writes to the other.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "The other person takes と",
        text: "✗ [友達|ともだち]を[助|たす]け[合|あ]っています ✓ [友達|ともだち]と[助|たす]け[合|あ]っています. を marks someone you help one way ([友達|ともだち]を[助|たす]ける). When the help goes both ways, the friend is your partner in it: と.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Tom", jp: "[日本語|にほんご] の [勉強|べんきょう]、 [一人|ひとり] だ と [大変|たいへん] だ よ。", en: "Studying Japanese is hard going on your own." },
          { speaker: "Mika", jp: "じゃあ、 [教|おし]え{[合|あ]わない}？ [私|わたし] は [英語|えいご] を [習|なら]いたい。", en: "Then how about we teach each other? I want to learn English." },
          { speaker: "Tom", jp: "いい ね。 [分|わ]からない ところ を [聞|き]き{[合|あ]おう}。", en: "Great. Let's ask each other about the bits we don't get." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With [合|あ]う, て form (use [見|み]せる): “The children are showing each other their pictures”: [子供|こども]たちは[絵|え]を＿います。",
            answers: ["[見|み]せ[合|あ]って"],
            explanation: "The stem [見|み]せ + [合|あ]って + います.",
          },
          {
            prompt: "Fill in the particle: “My neighbour and I help each other”: [隣|となり]の[人|ひと]＿[助|たす]け[合|あ]っています。",
            answers: ["と"],
            explanation: "With [合|あ]う, the other person takes と.",
          },
          {
            prompt: "With [合|あ]う, て form (use [褒|ほ]める): “Those two are always praising each other”: あの[二人|ふたり]はいつも＿いる。",
            answers: ["[褒|ほ]め[合|あ]って"],
            explanation: "The stem [褒|ほ]め + [合|あ]って: each praises the other.",
          },
          {
            prompt: "Polite “let's”, with [合|あ]う (use [出|だ]す): “Let's all put forward our opinions”: みんなで[意見|いけん]を＿。",
            answers: ["[出|だ]し[合|あ]いましょう"],
            explanation: "The stem [出|だ]し + [合|あ]いましょう.",
          },
          {
            prompt: "Fix it (“My little sister and I lend each other clothes”): [妹|いもうと]を[服|ふく]を[貸|か]し[合|あ]っています。",
            answers: ["[妹|いもうと] と [服|ふく] を [貸|か]し[合|あ]って います。", "[妹|いもうと] と [私|わたし] は [服|ふく] を [貸|か]し[合|あ]って います。", "[私|わたし] は [妹|いもうと] と [服|ふく] を [貸|か]し[合|あ]って います。"],
            explanation: "The clothes keep を, and the person takes と: [妹|いもうと]と[服|ふく]を[貸|か]し[合|あ]っています.",
          },
        ],
      },
    ],
  },
];
