import { jlpt } from "@/content/jlpt";
import type { Lesson } from "@/content/types";

export const n2Time: Lesson[] = [
  {
    slug: "sai-ni",
    title: "When, for notices and occasions: さいに and にさいして",
    mark: "[際|さい]に・に[際|さい]して",
    summary: "Understand the formal “when” of signs and instructions, and mark an important occasion.",
    source: "Bunpro, “際に” and “に際して”; JLPT Sensei, “際に” and “に際して”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2", "JLPT Sensei lists 際に at N3."),
    blocks: [
      {
        type: "idea",
        text: "A verb or a noun + の + **[際|さい]に** is a formal “when” for signs, instructions and business, and **に[際|さい]して** is more formal still: “on the occasion of” something important.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "[際|さい]に", "に[際|さい]して"],
        rows: [
          ["Verb, plain non-past", "[本|ほん] を [借|か]りる [際|さい] に", "[計画|けいかく] を [変|か]える に[際|さい]して"],
          ["Verb た form", "[出張|しゅっちょう] した [際|さい] に", "—"],
          ["Noun", "[地震|じしん] の [際|さい] に", "[出発|しゅっぱつ] に[際|さい]して"],
        ],
      },
      {
        type: "text",
        text: "[際|さい] is a noun meaning “occasion”, so a noun joins on with の. The に may drop, and [際|さい]は and [際|さい]には are common on signs. The everyday word is とき: a pharmacist says [飲|の]むとき, the leaflet says [飲|の]む[際|さい]に. The tense works as it does with とき: [借|か]りる[際|さい]に is when you borrow, [出張|しゅっちょう]した[際|さい]に is when you were there.",
      },
      {
        type: "text",
        text: "に[際|さい]して goes straight after the noun, without の. It marks an event that matters (setting off, a new business, a change of plan) and says what is done at that point: a speech, a present, a warning. You'll meet it in speeches, letters and reports; in writing it can be shortened to に[際|さい]し.",
      },
      { type: "link", href: "/learn/n5-essentials/toki", label: "とき", text: "The everyday “when”." },
      { type: "heading", text: "[際|さい]に: when, formally" },
      {
        type: "examples",
        items: [
          {
            jp: "この カード は、 [本|ほん] を [借|か]りる {[際|さい] に} [必要|ひつよう] です。",
            en: "This card is needed when borrowing books.",
            alt: "この カード は、 [本|ほん] を [借|か]りる {[際|さい] に} [必要|ひつよう] だ。",
          },
          {
            jp: "お[降|お]り の {[際|さい] は}、 お[忘|わす]れ[物|もの] に ご[注意|ちゅうい] ください。",
            en: "When you get off, please take care not to leave anything behind.",
            note: "The sort of thing you hear on trains and buses.",
          },
          {
            jp: "[地震|じしん] の {[際|さい] に} は、 エレベーター を [使|つか]わないで ください。",
            en: "In the event of an earthquake, do not use the lifts.",
          },
          {
            jp: "[先月|せんげつ] [大阪|おおさか] に [出張|しゅっちょう] した {[際|さい] に}、 [大学|だいがく] の [先輩|せんぱい] に [会|あ]いました。",
            en: "When I was in Osaka on business last month, I met someone who was a few years above me at university.",
            alt: "[先月|せんげつ] [大阪|おおさか] に [出張|しゅっちょう] した {[際|さい] に}、 [大学|だいがく] の [先輩|せんぱい] に [会|あ]った。",
          },
        ],
      },
      { type: "heading", text: "に[際|さい]して: on the occasion of" },
      {
        type: "examples",
        items: [
          {
            jp: "[留学|りゅうがく] に{[際|さい]して}、 [両親|りょうしん] から [時計|とけい] を もらった。",
            en: "On the occasion of my going to study abroad, I was given a watch by my parents.",
            alt: "[留学|りゅうがく] に{[際|さい]して}、 [両親|りょうしん] から [時計|とけい] を もらいました。",
          },
          {
            jp: "[出発|しゅっぱつ] に{[際|さい]して}、 [大切|たいせつ] な こと を [二|ふた]つ お[話|はな]し します。",
            en: "On our departure, there are two important things I'd like to tell you.",
          },
          {
            jp: "[計画|けいかく] を [変|か]える に{[際|さい]して}、 みんな の [意見|いけん] を [聞|き]いた。",
            en: "On changing the plan, we asked everyone's opinion.",
            alt: "[計画|けいかく] を [変|か]える に{[際|さい]して}、 みんな の [意見|いけん] を [聞|き]きました。",
          },
          {
            jp: "[新|あたら]しい [店|みせ] を [始|はじ]める に{[際|さい]して}、 [銀行|ぎんこう] から お[金|かね] を [借|か]りました。",
            en: "On starting a new shop, I borrowed money from the bank.",
            alt: "[新|あたら]しい [店|みせ] を [始|はじ]める に{[際|さい]して}、 [銀行|ぎんこう] から お[金|かね] を [借|か]りた。",
          },
        ],
      },
      {
        type: "pair",
        title: "The pharmacist, and the leaflet",
        a: { jp: "この [薬|くすり] を [飲|の]む {とき は}、 [注意|ちゅうい] して ください。", en: "Be careful when you take this medicine." },
        b: { jp: "この [薬|くすり] を [飲|の]む {[際|さい] は}、 [注意|ちゅうい] して ください。", en: "Care should be taken when using this medicine." },
        diff: "The meaning is the same. とき is one person talking to another; [際|さい] is the voice of a notice or a set of instructions.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for how things were",
        text: "✗ [子供|こども]の[際|さい]に、[京都|きょうと]に[住|す]んでいた ✓ [子供|こども]のとき、[京都|きょうと]に[住|す]んでいた. [際|さい] is one particular occasion: an application, a trip, an emergency. A stretch of your life, such as your childhood, takes とき.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Lee", jp: "この [本|ほん]、 いつ まで に [返|かえ]せば いい です か？", en: "When do I have to return this book by?" },
          { speaker: "Librarian", jp: "[再来週|さらいしゅう] の [金曜日|きんようび] です。 お[返|かえ]し の {[際|さい] に} も、 この カード を お[持|も]ち ください。", en: "Friday of the week after next. Please bring this card when returning it as well." },
          { speaker: "Lee", jp: "[分|わ]かりました。 ありがとう ございます。", en: "I see. Thank you." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With [際|さい]に (use [予約|よやく]する): “When making a booking, please tell us your name”: ＿、お[名前|なまえ]を[教|おし]えてください。",
            answers: [
              "[予約|よやく] する [際|さい] に", "[予約|よやく] する [際|さい] に は", "[予約|よやく] する [際|さい] は", "[予約|よやく] する [際|さい]",
              "[予約|よやく] を する [際|さい] に", "[予約|よやく] を する [際|さい] に は", "[予約|よやく] を する [際|さい] は", "[予約|よやく] を する [際|さい]",
              "[予約|よやく] の [際|さい] に", "[予約|よやく] の [際|さい] に は", "[予約|よやく] の [際|さい] は", "[予約|よやく] の [際|さい]",
              "ご[予約|よやく] の [際|さい] に", "ご[予約|よやく] の [際|さい] に は", "ご[予約|よやく] の [際|さい] は", "ご[予約|よやく] の [際|さい]",
            ],
            explanation: "The plain verb + [際|さい]に, or the noun + の: [予約|よやく]の[際|さい]に.",
          },
          {
            prompt: "とき or [際|さい]? To a friend: “When I was a student, I never had any money”: [学生|がくせい]の＿、いつもお[金|かね]がなかった。",
            answers: ["とき", "とき は", "とき に"],
            explanation: "A stretch of your life, told to a friend: とき.",
          },
          {
            prompt: "With に[際|さい]して (use [結婚|けっこん]): “On getting married, the two of them bought a house”: ＿、[二人|ふたり]は[家|いえ]を[買|か]いました。",
            answers: ["[結婚|けっこん] に[際|さい]して", "[結婚|けっこん] に[際|さい]し", "[結婚|けっこん] する に[際|さい]して", "[結婚|けっこん] する に[際|さい]し"],
            explanation: "に[際|さい]して goes straight after the noun, with no の.",
          },
          {
            prompt: "Fill in the particle, on a sign: “In case of fire, please use the stairs”: [火事|かじ]＿[際|さい]は、[階段|かいだん]を[使|つか]ってください。",
            answers: ["の"],
            explanation: "[際|さい] is a noun, so another noun joins on with の.",
          },
          {
            prompt: "Fix it, keeping [際|さい]に (“When I went to France, I bought a red bag”): フランスに[行|い]っての[際|さい]に、[赤|あか]いかばんを[買|か]いました。",
            answers: ["フランス に [行|い]った [際|さい] に、 [赤|あか]い かばん を [買|か]いました。"],
            explanation: "You were already there, so the plain past comes straight before [際|さい]に.",
          },
        ],
      },
    ],
  },
  {
    slug: "ni-atatte",
    title: "At a big step, and ahead of it: にあたって and にさきだって",
    mark: "にあたって・に[先立|さきだ]って",
    summary: "Say what you do as you take an important step, and what is done beforehand to prepare.",
    source: "Bunpro, “にあたり・にあたって” and “に先立ち”; JLPT Sensei, “にあたって” and “に先立ち”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "**にあたって** says what someone does as they take an important step (“on …ing”), and **に[先立|さきだ]って** says what is done before an event, usually to prepare for it (“ahead of”, “prior to”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "にあたって", "に[先立|さきだ]って"],
        rows: [
          ["Verb, plain non-past", "[家|いえ] を [建|た]てる にあたって", "[発表|はっぴょう] する に[先立|さきだ]って"],
          ["Noun", "[留学|りゅうがく] にあたって", "[会議|かいぎ] に[先立|さきだ]って"],
        ],
      },
      {
        type: "text",
        text: "にあたって is for turning points you go into on purpose: a new job, a house, an exam, the opening of an event. It belongs to speeches, instructions and business; にあたり is the same, a little stiffer. に[際|さい]して is very close, and you can often use either. Broadly, に[際|さい]して only marks the time, so it can also go with something nobody planned, while にあたって suits a step you take.",
      },
      {
        type: "text",
        text: "に[先立|さきだ]って always puts its second half first in time: the documents go out, then the meeting is held. It's for public or organised events, in news and reports, and に[先立|さきだ]ち is common in writing. For daily life, say [前|まえ]に.",
      },
      { type: "link", href: "/learn/n5-essentials/mae-ato", label: "まえに", text: "The everyday “before”." },
      { type: "link", href: "/learn/n2-time/sai-ni", label: "に[際|さい]して", text: "On the occasion of." },
      { type: "heading", text: "にあたって: on taking a step" },
      {
        type: "examples",
        items: [
          {
            jp: "[新|あたら]しい [仕事|しごと] を [始|はじ]める に{あたって}、 スーツ を [買|か]いました。",
            en: "On starting my new job, I bought a suit.",
            alt: "[新|あたら]しい [仕事|しごと] を [始|はじ]める に{あたって}、 スーツ を [買|か]った。",
          },
          {
            jp: "[家|いえ] を [建|た]てる に{あたって}、 [家族|かぞく] で [何度|なんど] も [話|はな]し[合|あ]った。",
            en: "When it came to building our house, we talked it over as a family many times.",
            alt: "[家|いえ] を [建|た]てる に{あたって}、 [家族|かぞく] で [何度|なんど] も [話|はな]し[合|あ]いました。",
          },
          {
            jp: "[試験|しけん] を [受|う]ける に{あたって}、 [次|つぎ] の こと に [注意|ちゅうい] して ください。",
            en: "On taking the exam, please note the following.",
          },
          {
            jp: "[留学|りゅうがく] に{あたって}、 [必要|ひつよう] な [物|もの] を [全部|ぜんぶ] メモ に [書|か]いた。",
            en: "On going to study abroad, I wrote down everything I'd need.",
            alt: "[留学|りゅうがく] に{あたって}、 [必要|ひつよう] な [物|もの] を [全部|ぜんぶ] メモ に [書|か]きました。",
          },
          {
            jp: "[開会|かいかい] に{あたり}、 [一言|ひとこと] ご[挨拶|あいさつ] [申|もう]し[上|あ]げます。",
            en: "On the opening of this event, allow me to say a few words.",
            note: "A set way to begin a speech.",
          },
        ],
      },
      { type: "heading", text: "に[先立|さきだ]って: ahead of" },
      {
        type: "examples",
        items: [
          {
            jp: "[会議|かいぎ] に{[先立|さきだ]って}、 [資料|しりょう] を メール で [送|おく]りました。",
            en: "Ahead of the meeting, I emailed everyone the documents.",
            alt: "[会議|かいぎ] に{[先立|さきだ]って}、 [資料|しりょう] を メール で [送|おく]った。",
          },
          {
            jp: "[工事|こうじ] に{[先立|さきだ]って}、 [近所|きんじょ] の [人|ひと]たち に [説明|せつめい] が [行|おこな]われた。",
            en: "Prior to the building work, there was an explanation for the neighbours.",
            alt: "[工事|こうじ] に{[先立|さきだ]って}、 [近所|きんじょ] の [人|ひと]たち に [説明|せつめい] が [行|おこな]われました。",
          },
          {
            jp: "[試合|しあい] に{[先立|さきだ]ち}、 [選手|せんしゅ] の [代表|だいひょう] が [挨拶|あいさつ] を しました。",
            en: "Before the match began, a representative of the players said a few words.",
            alt: "[試合|しあい] に{[先立|さきだ]ち}、 [選手|せんしゅ] の [代表|だいひょう] が [挨拶|あいさつ] を した。",
          },
          {
            jp: "[新|あたら]しい [計画|けいかく] を [発表|はっぴょう] する に{[先立|さきだ]って}、 [社長|しゃちょう] の [意見|いけん] を [聞|き]いた。",
            en: "Prior to announcing the new plan, we asked for the president's opinion.",
            alt: "[新|あたら]しい [計画|けいかく] を [発表|はっぴょう] する に{[先立|さきだ]って}、 [社長|しゃちょう] の [意見|いけん] を [聞|き]きました。",
          },
        ],
      },
      {
        type: "pair",
        title: "As it opens, or beforehand",
        a: { jp: "[会議|かいぎ] に{あたって}、 [部長|ぶちょう] が [注意|ちゅうい] を [伝|つた]えた。", en: "As the meeting opened, the head of department gave out some reminders." },
        b: { jp: "[会議|かいぎ] に{[先立|さきだ]って}、 [部長|ぶちょう] が [注意|ちゅうい] を [伝|つた]えた。", en: "Ahead of the meeting, the head of department gave out some reminders." },
        diff: "にあたって ties the reminders to the meeting itself, at its start. に[先立|さきだ]って puts them earlier: an hour before, or the day before.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Too grand for daily life",
        text: "✗ [寝|ね]るに[先立|さきだ]って、[薬|くすり]を[飲|の]む ✓ [寝|ね]る[前|まえ]に、[薬|くすり]を[飲|の]む. に[先立|さきだ]って is for events and projects. Going to bed isn't one, so it takes [前|まえ]に.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Ms Sato", jp: "[大会|たいかい] の [準備|じゅんび] は どう です か？", en: "How are the preparations for the tournament going?" },
          { speaker: "Mr Mori", jp: "[順調|じゅんちょう] です。 [開会|かいかい] に{[先立|さきだ]って}、 [選手|せんしゅ] に ルール を [説明|せつめい] する [予定|よてい] です。", en: "Smoothly. Ahead of the opening, we're planning to explain the rules to the players." },
          { speaker: "Ms Sato", jp: "[挨拶|あいさつ] は [誰|だれ] が します か？", en: "Who's giving the speech?" },
          { speaker: "Mr Mori", jp: "[社長|しゃちょう] に お[願|ねが]い しました。", en: "I've asked the president." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With にあたって (use [引|ひ]っ[越|こ]す): “On moving house, I threw away a lot of old clothes”: ＿、[古|ふる]い[服|ふく]をたくさん[捨|す]てました。",
            answers: ["[引|ひ]っ[越|こ]す にあたって", "[引|ひ]っ[越|こ]す にあたり", "[引|ひ]っ[越|こ]し にあたって", "[引|ひ]っ[越|こ]し にあたり", "[引|ひ]っ[越|こ]し を する にあたって", "[引|ひ]っ[越|こ]し を する にあたり", "[引|ひ]っ[越|こ]し する にあたって", "[引|ひ]っ[越|こ]し する にあたり"],
            explanation: "The plain non-past + にあたって: an important step, and what you did for it.",
          },
          {
            prompt: "With に[先立|さきだ]って (use [出発|しゅっぱつ]): “Prior to our departure, we checked the way on a map”: ＿、[地図|ちず]で[道|みち]を[調|しら]べた。",
            answers: ["[出発|しゅっぱつ] に[先立|さきだ]って", "[出発|しゅっぱつ] に[先立|さきだ]ち", "[出発|しゅっぱつ] する に[先立|さきだ]って", "[出発|しゅっぱつ] する に[先立|さきだ]ち"],
            explanation: "The noun goes straight before に[先立|さきだ]って.",
          },
          {
            prompt: "[前|まえ]に or に[先立|さきだ]って? At home: “Wash your hands before you eat”: [食|た]べる＿、[手|て]を[洗|あら]ってね。",
            answers: ["[前|まえ] に"],
            explanation: "Something ordinary at home: [前|まえ]に.",
          },
          {
            prompt: "にあたって or に[先立|さきだ]って? “The day before, ahead of the test, the teacher explained the rules”: テスト＿、[前|まえ]の[日|ひ]に[先生|せんせい]がルールを[説明|せつめい]した。",
            answers: ["に[先立|さきだ]って", "に[先立|さきだ]ち"],
            explanation: "The explanation came first, a day earlier: に[先立|さきだ]って.",
          },
          {
            prompt: "Fix it, keeping にあたって (“On getting married, the two of us made some rules”): [結婚|けっこん]したにあたって、[二人|ふたり]でルールを[作|つく]った。",
            answers: ["[結婚|けっこん] する にあたって、 [二人|ふたり] で ルール を [作|つく]った。", "[結婚|けっこん] にあたって、 [二人|ふたり] で ルール を [作|つく]った。"],
            explanation: "にあたって follows the plain non-past or a noun, even when the whole thing is in the past.",
          },
        ],
      },
    ],
  },
  {
    slug: "irai-buri",
    title: "Ever since, and the first time in ages: ていらい and ぶりに",
    mark: "て[以来|いらい]・ぶりに",
    summary: "Say what has been true ever since something, and how long it's been since the last time.",
    source: "Bunpro, “以来” and “ぶりに”; JLPT Sensei, “て以来” and “ぶりに”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2", "JLPT Sensei lists ぶりに at N3."),
    blocks: [
      {
        type: "idea",
        text: "Verb て form + **[以来|いらい]** says something has been so ever since, and a length of time + **ぶりに** says something happens for the first time in that long.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb て form + [以来|いらい]", "[日本|にほん] に [来|き]て [以来|いらい]"],
          ["Noun + [以来|いらい]", "[去年|きょねん] の [冬|ふゆ] [以来|いらい]"],
          ["Length of time + ぶりに", "[五年|ごねん]ぶり に"],
          ["Length of time + ぶりの + noun", "[一年|いちねん]ぶり の [旅行|りょこう]"],
        ],
      },
      {
        type: "text",
        text: "What follows [以来|いらい] is a state or a habit that has gone on from that point up to now, so it often ends in ている, ていない or ようになった, with words like ずっと and [一度|いちど]も. It looks back over a good stretch of time, not a few minutes. てから (its own lesson) can do this job too, and is the everyday choice. それ[以来|いらい] is “since then”.",
      },
      {
        type: "text",
        text: "ぶり measures the gap: how long the thing did *not* happen. So it takes a length of time ([三日|みっか], [十年|じゅうねん]), and what follows is what has finally happened again. [久|ひさ]しぶりに, “for the first time in ages”, is the one you'll use every day, and [久|ひさ]しぶり！ on its own is “long time no see!”.",
      },
      { type: "link", href: "/learn/n5-essentials/mae-ato", label: "てから", text: "After, and since." },
      { type: "link", href: "/learn/n3-time/te-hajimete", label: "て[初|はじ]めて", text: "Only after: not until." },
      { type: "heading", text: "て[以来|いらい]: ever since" },
      {
        type: "examples",
        items: [
          {
            jp: "[日本|にほん] に [来|き]て {[以来|いらい]}、 [毎日|まいにち] [日記|にっき] を [書|か]いて いる。",
            en: "Ever since I came to Japan, I've kept a diary every day.",
            alt: "[日本|にほん] に [来|き]て {[以来|いらい]}、 [毎日|まいにち] [日記|にっき] を [書|か]いて います。",
          },
          {
            jp: "[大学|だいがく] を [卒業|そつぎょう] して {[以来|いらい]}、 [彼|かれ] に は [一度|いちど] も [会|あ]って いません。",
            en: "I haven't seen him once since we graduated from university.",
            alt: "[大学|だいがく] を [卒業|そつぎょう] して {[以来|いらい]}、 [彼|かれ] に は [一度|いちど] も [会|あ]って いない。",
          },
          {
            jp: "[父|ちち] は [病気|びょうき] を して {[以来|いらい]}、 お[酒|さけ] を [飲|の]まなく なった。",
            en: "Ever since he was ill, my father has stopped drinking.",
            alt: "[父|ちち] は [病気|びょうき] を して {[以来|いらい]}、 お[酒|さけ] を [飲|の]まなく なりました。",
          },
          {
            jp: "[去年|きょねん] の [冬|ふゆ] {[以来|いらい]}、 [一度|いちど] も スキー に [行|い]って いない。",
            en: "I haven't been skiing once since last winter.",
            alt: "[去年|きょねん] の [冬|ふゆ] {[以来|いらい]}、 [一度|いちど] も スキー に [行|い]って いません。",
          },
        ],
      },
      { type: "heading", text: "ぶりに: for the first time in" },
      {
        type: "examples",
        items: [
          {
            jp: "[昨日|きのう]、 [五年|ごねん]{ぶり に} [兄|あに] に [会|あ]った。",
            en: "Yesterday I saw my older brother for the first time in five years.",
            alt: "[昨日|きのう]、 [五年|ごねん]{ぶり に} [兄|あに] に [会|あ]いました。",
          },
          {
            jp: "[三日|みっか]{ぶり に} [晴|は]れて、 [洗濯物|せんたくもの] が よく [乾|かわ]いた。",
            en: "It was sunny for the first time in three days, and the washing dried nicely.",
            alt: "[三日|みっか]{ぶり に} [晴|は]れて、 [洗濯物|せんたくもの] が よく [乾|かわ]きました。",
          },
          {
            jp: "[週末|しゅうまつ] は、 {[久|ひさ]しぶり に} [家族|かぞく] みんな で ご[飯|はん] を [食|た]べました。",
            en: "At the weekend the whole family had a meal together for the first time in ages.",
            alt: "[週末|しゅうまつ] は、 {[久|ひさ]しぶり に} [家族|かぞく] みんな で ご[飯|はん] を [食|た]べた。",
          },
          {
            jp: "[十年|じゅうねん]{ぶり に} [北海道|ほっかいどう] へ [帰|かえ]ったら、 [町|まち] が [全然|ぜんぜん] [違|ちが]って いた。",
            en: "When I went back to Hokkaido for the first time in ten years, the town was completely different.",
            alt: "[十年|じゅうねん]{ぶり に} [北海道|ほっかいどう] へ [帰|かえ]ったら、 [町|まち] が [全然|ぜんぜん] [違|ちが]って いました。",
          },
          {
            jp: "[一年|いちねん]{ぶり の} [旅行|りょこう] な ので、 とても [楽|たの]しみ です。",
            en: "It's our first trip in a year, so I'm really looking forward to it.",
            alt: "[一年|いちねん]{ぶり の} [旅行|りょこう] だ から、 とても [楽|たの]しみ。",
          },
        ],
      },
      {
        type: "pair",
        title: "First time in a year, or a year ago",
        a: { jp: "[一年|いちねん]{ぶり に} [髪|かみ] を [切|き]った。", en: "I had my hair cut for the first time in a year." },
        b: { jp: "[一年|いちねん] {[前|まえ] に} [髪|かみ] を [切|き]った。", en: "I had my hair cut a year ago." },
        diff: "With ぶりに the haircut is now, and the year is how long you went without one. With [前|まえ]に the haircut itself was a year ago.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "[以来|いらい] needs something that goes on",
        text: "✗ [日本|にほん]に[来|き]て[以来|いらい]、[車|くるま]を[買|か]った ✓ [日本|にほん]に[来|き]てから、[車|くるま]を[買|か]った. Buying a car happens once and is over. After [以来|いらい], say what has been so ever since: [日本|にほん]に[来|き]て[以来|いらい]、[毎日|まいにち][車|くるま]に[乗|の]っている.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "[健太|けんた]-くん！ {[久|ひさ]しぶり}！", en: "Kenta! Long time no see!" },
          { speaker: "Kenta", jp: "わあ、 [高校|こうこう] を [卒業|そつぎょう] して {[以来|いらい]} だ ね。", en: "Wow, it's the first time since we left school, isn't it?" },
          { speaker: "Aya", jp: "そう だ ね。 [全然|ぜんぜん] [変|か]わって ない ね。", en: "It is. You haven't changed a bit." },
          { speaker: "Kenta", jp: "え、 [髪|かみ]、 [赤|あか]く した ん だ けど…", en: "Er, I've dyed my hair red …" },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With て[以来|いらい] (use [引|ひ]っ[越|こ]す): “Ever since I moved, I've walked to work”: ＿、[会社|かいしゃ]まで[歩|ある]いて[通|かよ]っている。",
            answers: ["[引|ひ]っ[越|こ]して [以来|いらい]", "[引|ひ]っ[越|こ]し [以来|いらい]", "[引|ひ]っ[越|こ]し して [以来|いらい]", "[引|ひ]っ[越|こ]し を して [以来|いらい]"],
            explanation: "The て form + [以来|いらい], then a habit that still goes on.",
          },
          {
            prompt: "With ぶりに: “It rained for the first time in two weeks”: ＿[雨|あめ]が[降|ふ]った。",
            answers: ["[二週間|にしゅうかん]ぶり に", "2[週間|しゅうかん]ぶり に"],
            explanation: "The length of the dry spell + ぶりに.",
          },
          {
            prompt: "てから or て[以来|いらい]? “After I got to the station, I phoned my mother”: [駅|えき]に[着|つ]い＿、[母|はは]に[電話|でんわ]した。",
            answers: ["て から"],
            explanation: "One phone call, over and done with: てから.",
          },
          {
            prompt: "Fill in the word: “the first big snowfall in four years”: [四年|よねん]＿の[大雪|おおゆき]",
            answers: ["ぶり"],
            explanation: "Before a noun, ぶり takes の: [四年|よねん]ぶりの[大雪|おおゆき].",
          },
          {
            prompt: "Fix it, keeping [以来|いらい] (“Ever since my grandmother went into hospital, my mother has gone there every day”): [祖母|そぼ]が[入院|にゅういん]する[以来|いらい]、[母|はは]は[毎日|まいにち][病院|びょういん]に[通|かよ]っている。",
            answers: ["[祖母|そぼ] が [入院|にゅういん] して [以来|いらい]、 [母|はは] は [毎日|まいにち] [病院|びょういん] に [通|かよ]って いる。"],
            explanation: "A verb takes the て form before [以来|いらい].",
          },
        ],
      },
    ],
  },
  {
    slug: "shidai",
    title: "As soon as it's done: Stem + しだい",
    mark: "[次第|しだい]",
    summary: "Promise or ask for the next step the moment something is ready.",
    source: "Bunpro, “次第”; JLPT Sensei, “次第”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei lists it at N2."),
    blocks: [
      {
        type: "idea",
        text: "Verb stem + **[次第|しだい]** says that as soon as one thing is done, you will do the next, or want someone to.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb stem", "[終|お]わり [次第|しだい]"],
          ["する verb", "[準備|じゅんび] し [次第|しだい]"],
          ["できる", "[準備|じゅんび] が でき [次第|しだい]"],
          ["なる, after 〜く or 〜に", "[暖|あたた]かく なり [次第|しだい]"],
        ],
      },
      {
        type: "text",
        text: "The stem is the ます form without ます: [届|とど]きます → [届|とど]き[次第|しだい]. The first half is something you're waiting for, and the second is what comes next: a promise, a plan, an offer or a request. So the sentence points forward, and doesn't report what already happened.",
      },
      {
        type: "text",
        text: "It's businesslike: emails, phone calls, announcements. With friends, たらすぐ is the natural choice: [終|お]わったらすぐ[行|い]くね. Straight after a noun it usually means “depending on”, as in [結果|けっか][次第|しだい] (a later unit), but after a noun for an action, such as [到着|とうちゃく][次第|しだい], it still means “as soon as”.",
      },
      { type: "link", href: "/learn/n3-time/ta-totan", label: "たとたん", text: "The moment something happened: sudden, and in the past." },
      { type: "heading", text: "Then I will …" },
      {
        type: "examples",
        items: [
          {
            jp: "[詳|くわ]しい こと が [分|わ]かり {[次第|しだい]}、 ご[連絡|れんらく] します。",
            en: "We will contact you as soon as we know the details.",
            alt: "[詳|くわ]しい こと が [分|わ]かり {[次第|しだい]}、 [連絡|れんらく] する。",
          },
          {
            jp: "[雨|あめ] が やみ {[次第|しだい]}、 [試合|しあい] を [始|はじ]めます。",
            en: "We'll start the match as soon as the rain stops.",
            alt: "[雨|あめ] が やみ {[次第|しだい]}、 [試合|しあい] を [始|はじ]める。",
          },
          {
            jp: "[会議|かいぎ] が [終|お]わり {[次第|しだい]}、 そちら に [向|む]かいます。",
            en: "I'll head over to you as soon as the meeting is over.",
            alt: "[会議|かいぎ] が [終|お]わり {[次第|しだい]}、 そっち に [向|む]かう。",
          },
          {
            jp: "[準備|じゅんび] が でき {[次第|しだい]}、 [出発|しゅっぱつ] しましょう。",
            en: "Let's set off as soon as we're ready.",
            alt: "[準備|じゅんび] が でき {[次第|しだい]}、 [出発|しゅっぱつ] しよう。",
          },
        ],
      },
      { type: "heading", text: "Then please …" },
      {
        type: "examples",
        items: [
          {
            jp: "[荷物|にもつ] が [届|とど]き {[次第|しだい]}、 [電話|でんわ] を ください。",
            en: "Please give me a ring as soon as the parcel arrives.",
          },
          {
            jp: "[読|よ]み[終|お]わり {[次第|しだい]}、 [返|かえ]して ください。",
            en: "Please return it as soon as you've finished reading it.",
            alt: "[読|よ]み[終|お]わり {[次第|しだい]}、 [返|かえ]して。",
          },
          {
            jp: "[時間|じかん] と [場所|ばしょ] が [決|き]まり {[次第|しだい]}、 [教|おし]えて ください ね。",
            en: "Let me know as soon as the time and place are decided, won't you?",
            alt: "[時間|じかん] と [場所|ばしょ] が [決|き]まり {[次第|しだい]}、 [教|おし]えて ね。",
          },
        ],
      },
      {
        type: "pair",
        title: "What I'll do, or what happened to me",
        a: { jp: "[家|いえ] に [着|つ]き {[次第|しだい]}、 [電話|でんわ] します。", en: "I'll phone as soon as I get home." },
        b: { jp: "[家|いえ] に [着|つ]いた {とたん}、 [電話|でんわ] が [鳴|な]った。", en: "The moment I got home, the phone rang." },
        diff: "[次第|しだい] looks forward to something you mean to do. たとたん looks back at something sudden that you had no say in, so the ending changes too.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for what already happened",
        text: "✗ [授業|じゅぎょう]が[終|お]わり[次第|しだい]、みんな[帰|かえ]った ✓ [授業|じゅぎょう]が[終|お]わるとすぐ、みんな[帰|かえ]った. A past fact doesn't follow stem + [次第|しだい]. Use とすぐ, たらすぐ or たとたん.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Ms Sato", jp: "[新|あたら]しい メニュー は もう できました か？", en: "Is the new menu ready yet?" },
          { speaker: "Mr Mori", jp: "[今|いま]、 [作|つく]って いる ところ です。 でき {[次第|しだい]}、 お[送|おく]り します。", en: "I'm working on it now. I'll send it to you as soon as it's done." },
          { speaker: "Ms Sato", jp: "[明日|あした] で も [大丈夫|だいじょうぶ] です よ。", en: "Tomorrow would be fine too." },
          { speaker: "Mr Mori", jp: "ありがとう ございます。 でも、 [今日中|きょうじゅう] に できる と [思|おも]います。", en: "Thank you. But I think I can get it done today." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With [次第|しだい] (use [見|み]つかる): “As soon as your umbrella is found, we'll phone you”: [傘|かさ]が＿、お[電話|でんわ]します。",
            answers: ["[見|み]つかり [次第|しだい]"],
            explanation: "[見|み]つかります → [見|み]つかり + [次第|しだい].",
          },
          {
            prompt: "With [次第|しだい] (use [相談|そうだん]する): “I'll reply as soon as I've talked to the head of department”: [部長|ぶちょう]に＿、お[返事|へんじ]します。",
            answers: ["[相談|そうだん] し [次第|しだい]", "[相談|そうだん] [次第|しだい]"],
            explanation: "する has the stem し: [相談|そうだん]し[次第|しだい]. [相談|そうだん][次第|しだい] works too.",
          },
          {
            prompt: "とたん or [次第|しだい]? “The moment the cat saw me, it ran out”: [猫|ねこ]は[私|わたし]を[見|み]た＿、[走|はし]り[出|だ]した。",
            answers: ["とたん", "とたん に"],
            explanation: "A た form before it, and a sudden event in the past: とたん.",
          },
          {
            prompt: "With [次第|しだい] (use [帰|かえ]る): “Please phone me as soon as the president is back”: [社長|しゃちょう]が＿、[電話|でんわ]してください。",
            answers: ["[帰|かえ]り [次第|しだい]", "[帰|かえ]って き [次第|しだい]", "お[帰|かえ]り に なり [次第|しだい]", "お[帰|かえ]り [次第|しだい]"],
            explanation: "The stem [帰|かえ]り + [次第|しだい], then a request.",
          },
          {
            prompt: "Fix it, keeping [次第|しだい] (“As soon as the weather gets better, let's go”): [天気|てんき]がよくなる[次第|しだい]、[行|い]きましょう。",
            answers: ["[天気|てんき] が よく なり [次第|しだい]、 [行|い]きましょう。"],
            explanation: "[次第|しだい] follows the stem, not the plain form: なる → なり.",
          },
        ],
      },
    ],
  },
  {
    slug: "ka-nai-ka",
    title: "Barely had it … when: か〜ないかのうちに and かとおもったら",
    mark: "かのうちに・かと[思|おも]ったら",
    summary: "Report one thing treading on the heels of another, and quick changes that surprise you.",
    source: "Bunpro, “か〜ないかのうちに” and “かと思ったら・かと思うと”; JLPT Sensei, “か～ないかのうちに” and “かと思ったら”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "A verb + か + its ない form + **かのうちに** says the next thing started when the first had barely happened, and Verb た form + **かと[思|おも]ったら** says you'd only just noticed one thing when something else surprised you.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Plain non-past か + ない form + かのうちに", "[鳴|な]る か [鳴|な]らない か の うち に"],
          ["た form か + ない form + かのうちに", "[鳴|な]った か [鳴|な]らない か の うち に"],
          ["た form + かと[思|おも]ったら", "[帰|かえ]って きた か と [思|おも]ったら"],
          ["ていた or ている + かと[思|おも]ったら", "[泣|な]いて いた か と [思|おも]ったら"],
        ],
      },
      {
        type: "text",
        text: "[鳴|な]るか[鳴|な]らないかのうちに is literally “while it's unclear whether it has rung or not”: the two things all but overlap. It uses the same verb twice. In conversation, people simply say とすぐ or たらすぐ.",
      },
      {
        type: "text",
        text: "かと[思|おも]ったら, かと[思|おも]うと and かと[思|おも]えば mean the same, and the か can drop. They suit a quick turn from one thing to its opposite: crying, then laughing; back, then out again. You're watching from outside, so it's usually someone or something else you're describing, not something you do yourself on purpose.",
      },
      {
        type: "text",
        text: "Both patterns report what really happened or always happens. A plan, a request or an invitation doesn't follow them; for that, use たらすぐ.",
      },
      { type: "link", href: "/learn/n3-time/ta-totan", label: "たとたん", text: "The moment something happened." },
      { type: "heading", text: "か〜ないかのうちに: barely had …" },
      {
        type: "examples",
        items: [
          {
            jp: "ベル が [鳴|な]る か [鳴|な]らない {か の うち に}、 [学生|がくせい]たち は [教室|きょうしつ] を [出|で]て いった。",
            en: "The bell had barely rung when the students left the classroom.",
            alt: "ベル が [鳴|な]る か [鳴|な]らない {か の うち に}、 [学生|がくせい]たち は [教室|きょうしつ] を [出|で]て いきました。",
          },
          {
            jp: "「いただきます」 と [言|い]う か [言|い]わない {か の うち に}、 [子供|こども]たち は [食|た]べ[始|はじ]めました。",
            en: "The words “itadakimasu” were barely out when the children started eating.",
            alt: "「いただきます」 と [言|い]う か [言|い]わない {か の うち に}、 [子供|こども]たち は [食|た]べ[始|はじ]めた。",
          },
          {
            jp: "[映画|えいが] が [終|お]わる か [終|お]わらない {か の うち に}、 [前|まえ] の [人|ひと] が [立|た]った。",
            en: "The film was barely over when the person in front stood up.",
            alt: "[映画|えいが] が [終|お]わる か [終|お]わらない {か の うち に}、 [前|まえ] の [人|ひと] が [立|た]ちました。",
          },
          {
            jp: "[電話|でんわ] を [切|き]った か [切|き]らない {か の うち に}、 また [電話|でんわ] が かかって きた。",
            en: "I'd barely hung up when the phone rang again.",
            alt: "[電話|でんわ] を [切|き]った か [切|き]らない {か の うち に}、 また [電話|でんわ] が かかって きました。",
          },
        ],
      },
      { type: "heading", text: "かと[思|おも]ったら: no sooner … than" },
      {
        type: "examples",
        items: [
          {
            jp: "[空|そら] が [暗|くら]く なった {か と [思|おも]ったら}、 [大雨|おおあめ] に なった。",
            en: "No sooner had the sky gone dark than it was pouring with rain.",
            alt: "[空|そら] が [暗|くら]く なった {か と [思|おも]ったら}、 [大雨|おおあめ] に なりました。",
          },
          {
            jp: "[娘|むすめ] は [泣|な]いて いた {か と [思|おも]ったら}、 もう [笑|わら]って いる。",
            en: "One moment my daughter was crying, and now she's laughing already.",
            alt: "[娘|むすめ] は [泣|な]いて いた {か と [思|おも]ったら}、 もう [笑|わら]って います。",
          },
          {
            jp: "[息子|むすこ] は [帰|かえ]って きた {か と [思|おも]う と}、 すぐ [遊|あそ]び に [行|い]って しまいました。",
            en: "My son had only just come home, and he was straight off out to play again.",
            alt: "[息子|むすこ] は [帰|かえ]って きた {か と [思|おも]う と}、 すぐ [遊|あそ]び に [行|い]って しまった。",
          },
          {
            jp: "やっと [静|しず]か に なった {か と [思|おも]えば}、 また [工事|こうじ] の [音|おと] が [始|はじ]まった。",
            en: "It had finally gone quiet, or so I thought, and then the noise of the building work started again.",
            alt: "やっと [静|しず]か に なった {か と [思|おも]えば}、 また [工事|こうじ] の [音|おと] が [始|はじ]まりました。",
          },
        ],
      },
      {
        type: "pair",
        title: "Right after, or before you know it",
        a: { jp: "[駅|えき] に [着|つ]いた {とたん}、 [電車|でんしゃ] が [来|き]た。", en: "The moment I got to the station, the train came." },
        b: { jp: "[駅|えき] に [着|つ]く か [着|つ]かない {か の うち に}、 [電車|でんしゃ] が [来|き]た。", en: "I'd barely got to the station when the train came." },
        diff: "たとたん puts the train right after you arrive. か〜ないかのうちに makes the two overlap: you could hardly say you had arrived yet.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for your own plans",
        text: "✗ [家|いえ]に[帰|かえ]ったかと[思|おも]ったら、すぐ[寝|ね]るつもりだ ✓ [家|いえ]に[帰|かえ]ったら、すぐ[寝|ね]るつもりだ. かと[思|おも]ったら reports something that caught you by surprise. You can't be surprised by your own plan.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "お[兄|にい]さん、 もう [起|お]きた？", en: "Is your brother up yet?" },
          { speaker: "Kenta", jp: "うん。 でも、 [起|お]きた {か と [思|おも]ったら}、 もう ソファー で [寝|ね]てる。", en: "Yeah. But no sooner was he up than he fell asleep on the sofa." },
          { speaker: "Aya", jp: "[疲|つか]れてる ん だ ね。", en: "He must be tired." },
          { speaker: "Kenta", jp: "[昨日|きのう] も [夜中|よなか] まで ゲーム を して いた から ね。", en: "Well, he was up gaming until the middle of the night again." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With か〜ないかのうちに (use [座|すわ]る twice): “I had barely sat down when my name was called”: いすに＿、[名前|なまえ]を[呼|よ]ばれた。",
            answers: ["[座|すわ]る か [座|すわ]らない か の うち に", "[座|すわ]った か [座|すわ]らない か の うち に", "[座|すわ]る か [座|すわ]らない うち に", "[座|すわ]った か [座|すわ]らない うち に"],
            explanation: "The verb, then its ない form, each with か: [座|すわ]るか[座|すわ]らないかのうちに.",
          },
          {
            prompt: "With かと[思|おも]ったら (use やむ): “No sooner had the rain stopped than it started to snow”: [雨|あめ]が＿、[雪|ゆき]が[降|ふ]り[出|だ]した。",
            answers: ["やんだ か と [思|おも]ったら", "やんだ と [思|おも]ったら", "やんだ か と [思|おも]う と", "やんだ と [思|おも]う と", "やんだ か と [思|おも]えば", "やんだ と [思|おも]えば"],
            explanation: "The た form + かと[思|おも]ったら: やむ → やんだ.",
          },
          {
            prompt: "たら or たかと[思|おも]ったら? A plan: “When I get to the hotel, I'll have a shower straight away”: ホテルに[着|つ]い＿、すぐシャワーを[浴|あ]びる。",
            answers: ["たら"],
            explanation: "Your own plan, so たら.",
          },
          {
            prompt: "With かと[思|おも]うと (use [怒|おこ]っている): “One moment she's angry, the next she suddenly bursts out laughing”: [彼女|かのじょ]は＿、[急|きゅう]に[笑|わら]い[出|だ]す。",
            answers: ["[怒|おこ]って いる か と [思|おも]う と", "[怒|おこ]って いた か と [思|おも]う と", "[怒|おこ]って いる と [思|おも]う と", "[怒|おこ]って いた と [思|おも]う と"],
            explanation: "A quick turn from one mood to the opposite: かと[思|おも]うと.",
          },
          {
            prompt: "Fix it, keeping かのうちに (“The food had barely come when my father started eating”): [料理|りょうり]が[来|く]るか[来|く]るかのうちに、[父|ちち]は[食|た]べ[始|はじ]めた。",
            answers: ["[料理|りょうり] が [来|く]る か [来|こ]ない か の うち に、 [父|ちち] は [食|た]べ[始|はじ]めた。", "[料理|りょうり] が [来|き]た か [来|こ]ない か の うち に、 [父|ちち] は [食|た]べ[始|はじ]めた。"],
            explanation: "The second time, the verb is negative: [来|く]るか[来|こ]ないか.",
          },
        ],
      },
    ],
  },
  {
    slug: "tokoro-ni",
    title: "Just then, along came …: ところに and ところへ",
    mark: "ところに・ところへ",
    summary: "Say that someone or something turned up at just that moment.",
    source: "Bunpro, “～ところに・～ところへ” and “ところだった ②”; JLPT Sensei, “ところに” and “ところだった”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "A verb or い-adjective + **ところに** or **ところへ** says that just at that moment someone or something else came along, for better or worse.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain non-past", "[出|で]かける ところ に"],
          ["Volitional + とした", "[出|で]かけよう と した ところ に"],
          ["Verb ている, ていた", "[食|た]べて いる ところ へ"],
          ["Verb た form", "[駅|えき] に [着|つ]いた ところ へ"],
          ["い-adjective", "いい ところ に"],
        ],
      },
      {
        type: "text",
        text: "The words before ところ say what stage you were at, just as in ところだ: about to, in the middle of, just done. The second half is an arrival: [来|く]る, [帰|かえ]ってくる, [入|はい]ってくる, [電話|でんわ]がかかってくる. に and へ mean much the same here; へ gives a little more feeling of something moving towards you.",
      },
      {
        type: "text",
        text: "とき just tells the time, and anything can follow it. ところに needs someone or something else to break in on the scene. Whether that's lucky or a nuisance is up to the sentence: ちょうどいいところに[来|き]たね is “you've come at just the right time”.",
      },
      { type: "link", href: "/learn/n4-plans/tokoro", label: "ところだ", text: "About to, in the middle of, just done." },
      { type: "link", href: "/learn/n3-time/saichuu-ni", label: "[最中|さいちゅう]に", text: "Right in the middle of." },
      { type: "heading", text: "ところに: just then" },
      {
        type: "examples",
        items: [
          {
            jp: "[出|で]かけよう と した {ところ に}、 [友達|ともだち] が [来|き]た。",
            en: "Just as I was about to go out, a friend turned up.",
            alt: "[出|で]かけよう と した {ところ に}、 [友達|ともだち] が [来|き]ました。",
          },
          {
            jp: "[道|みち] が [分|わ]からなくて [困|こま]って いた {ところ に}、 [駅員|えきいん] が [来|き]て くれました。",
            en: "I was stuck, not knowing the way, and just then a station attendant came to help me.",
            alt: "[道|みち] が [分|わ]からなくて [困|こま]って いた {ところ に}、 [駅員|えきいん] が [来|き]て くれた。",
          },
          {
            jp: "[昼|ひる]ご[飯|はん] を [食|た]べ[始|はじ]めた {ところ に}、 [社長|しゃちょう] から [電話|でんわ] が かかって きた。",
            en: "I'd just started my lunch when a call came in from the president.",
            alt: "[昼|ひる]ご[飯|はん] を [食|た]べ[始|はじ]めた {ところ に}、 [社長|しゃちょう] から [電話|でんわ] が かかって きました。",
          },
          {
            jp: "ちょうど いい {ところ に} [来|き]た ね。 [今|いま] ケーキ を [切|き]る よ。",
            en: "You've come at just the right moment. I'm about to cut the cake.",
            alt: "ちょうど いい {ところ に} [来|き]ました ね。 [今|いま] ケーキ を [切|き]ります よ。",
          },
        ],
      },
      { type: "heading", text: "ところへ: the same, with movement" },
      {
        type: "examples",
        items: [
          {
            jp: "[晩|ばん]ご[飯|はん] を [作|つく]って いる {ところ へ}、 [夫|おっと] が [帰|かえ]って きた。",
            en: "I was in the middle of making dinner when my husband came home.",
            alt: "[晩|ばん]ご[飯|はん] を [作|つく]って いる {ところ へ}、 [夫|おっと] が [帰|かえ]って きました。",
          },
          {
            jp: "[駅|えき] に [着|つ]いた {ところ へ}、 ちょうど [急行|きゅうこう] が [入|はい]って きました。",
            en: "I'd just got to the station when the express came in.",
            alt: "[駅|えき] に [着|つ]いた {ところ へ}、 ちょうど [急行|きゅうこう] が [入|はい]って きた。",
          },
          {
            jp: "やっと [仕事|しごと] が [終|お]わった {ところ へ}、 また [新|あたら]しい [仕事|しごと] が [来|き]た。",
            en: "I'd finally finished my work, and just then a new job came in.",
            alt: "やっと [仕事|しごと] が [終|お]わった {ところ へ}、 また [新|あたら]しい [仕事|しごと] が [来|き]ました。",
          },
          {
            jp: "みんな で [彼|かれ] の [話|はなし] を して いる {ところ へ}、 [彼|かれ] が [部屋|へや] に [入|はい]って きた。",
            en: "We were all talking about him when in he walked.",
            alt: "みんな で [彼|かれ] の [話|はなし] を して いる {ところ へ}、 [彼|かれ] が [部屋|へや] に [入|はい]って きました。",
          },
        ],
      },
      { type: "heading", text: "A note: もう[少|すこ]しで…ところだった" },
      {
        type: "text",
        text: "ところだった after a plain non-past verb can also mean “nearly”: it was about to happen, but it didn't. もう[少|すこ]しで (“a little more and …”) in front makes that clear, and what nearly happened is usually bad.",
      },
      {
        type: "examples",
        items: [
          {
            jp: "もう [少|すこ]し で [飛行機|ひこうき] に [遅|おく]れる {ところ だった}。",
            en: "I very nearly missed my flight.",
            alt: "もう [少|すこ]し で [飛行機|ひこうき] に [遅|おく]れる {ところ でした}。",
          },
          {
            jp: "もう [少|すこ]し で [自転車|じてんしゃ] に ぶつかる {ところ でした}。",
            en: "I very nearly bumped into a bicycle.",
            alt: "もう [少|すこ]し で [自転車|じてんしゃ] に ぶつかる {ところ だった}。",
          },
          {
            jp: "[母|はは] が [起|お]こして くれなかったら、 [試験|しけん] に [遅|おく]れる {ところ だった}。",
            en: "If my mother hadn't woken me, I'd have been late for the exam.",
            alt: "[母|はは] が [起|お]こして くれなかったら、 [試験|しけん] に [遅|おく]れる {ところ でした}。",
          },
        ],
      },
      {
        type: "pair",
        title: "What I did then, or what came along",
        a: { jp: "[家|いえ] を [出|で]よう と した {とき}、 [忘|わす]れ[物|もの] に [気|き]づいた。", en: "Just as I was about to leave home, I noticed I'd forgotten something." },
        b: { jp: "[家|いえ] を [出|で]よう と した {ところ に}、 [母|はは] から [電話|でんわ] が あった。", en: "Just as I was about to leave home, there was a call from my mother." },
        diff: "Two different second halves on purpose. After とき you can say what you did or noticed yourself; after ところに something comes in from outside.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for what you do yourself",
        text: "✗ [帰|かえ]ろうとしたところに、[水|みず]を[飲|の]んだ ✓ [帰|かえ]ろうとしたとき、[水|みず]を[飲|の]んだ. Drinking water is your own action; nothing came along. For that, use とき or [前|まえ]に.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "あ、 [健太|けんた]-くん。 いい {ところ に} [来|き]た！", en: "Ah, Kenta. You've come at just the right time!" },
          { speaker: "Kenta", jp: "え、 [何|なに]？", en: "Huh, what is it?" },
          { speaker: "Mika", jp: "この [机|つくえ]、 [二階|にかい] に [運|はこ]びたい ん だ けど、 [手伝|てつだ]って くれない？", en: "I want to get this desk upstairs. Could you give me a hand?" },
          { speaker: "Kenta", jp: "あ、 [用事|ようじ] を [思|おも]い[出|だ]した。", en: "Oh, I've just remembered there's something I have to do." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With ところに (use [寝|ね]る and ようとする): “Just as I was about to go to bed, there was a call from my little sister”: ＿、[妹|いもうと]から[電話|でんわ]がかかってきた。",
            answers: ["[寝|ね]よう と した ところ に", "[寝|ね]よう と した ところ へ", "[寝|ね]よう と して いた ところ に", "[寝|ね]よう と して いた ところ へ", "[寝|ね]よう と して いる ところ に", "[寝|ね]よう と して いる ところ へ"],
            explanation: "ようとした (was about to) + ところに, then the call that came in.",
          },
          {
            prompt: "With ところへ (use [歌|うた]う, in the middle of it): “I was singing in my room when my parents came in”: [部屋|へや]で＿、[両親|りょうしん]が[入|はい]ってきた。",
            answers: ["[歌|うた]って いる ところ へ", "[歌|うた]って いた ところ へ", "[歌|うた]って いる ところ に", "[歌|うた]って いた ところ に"],
            explanation: "In the middle of it: ている + ところへ.",
          },
          {
            prompt: "とき or ところに? “When I got off the bus, I dropped my wallet”: バスを[降|お]りる＿、[財布|さいふ]を[落|お]とした。",
            answers: ["とき", "とき に"],
            explanation: "You dropped it yourself; nobody came along. So とき.",
          },
          {
            prompt: "Casual, with ところに (use いい and [帰|かえ]ってくる): “You've come home at just the right time”: ちょうど＿ね。",
            answers: ["いい ところ に [帰|かえ]って きた", "いい ところ に [帰|かえ]って きて くれた", "いい ところ へ [帰|かえ]って きた", "いい ところ へ [帰|かえ]って きて くれた"],
            explanation: "いいところに is “at a good moment”.",
          },
          {
            prompt: "With ところだった (use [落|お]ちる): “I very nearly fell down the stairs”: もう[少|すこ]しで[階段|かいだん]から＿。",
            answers: ["[落|お]ちる ところ だった", "[落|お]ちる ところ でした"],
            explanation: "もう[少|すこ]しで + plain non-past + ところだった: it nearly happened, but didn't.",
          },
        ],
      },
    ],
  },
  {
    slug: "tochuu-de",
    title: "On the way, and partway through: とちゅうで and がけに",
    mark: "[途中|とちゅう]で・がけに",
    summary: "Say what happened on the way somewhere, or before something was finished.",
    source: "Bunpro, “途中に・途中で” and “がけに”; JLPT Sensei, “途中で/途中に”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2", "JLPT Sensei lists 途中で at N3."),
    blocks: [
      {
        type: "idea",
        text: "**[途中|とちゅう]で** says something happens on the way somewhere or partway through something, and **がけに**, on a few verbs of coming and going, is “on one's way”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain non-past + [途中|とちゅう]で", "[学校|がっこう] に [行|い]く [途中|とちゅう] で"],
          ["Noun + の + [途中|とちゅう]で", "[映画|えいが] の [途中|とちゅう] で"],
          ["Nothing: [途中|とちゅう]で", "[途中|とちゅう] で やめる"],
          ["Stem of [行|い]く, [帰|かえ]る, [来|く]る, [通|とお]る, [出|で]る + がけに", "[帰|かえ]りがけ に"],
        ],
      },
      {
        type: "text",
        text: "[途中|とちゅう] is the stretch between the start and the end. With a verb of movement it's “on the way”, and the verb stays in the plain non-past even about the past: [行|い]く[途中|とちゅう]で[会|あ]った. With a noun, or on its own, it's “partway through”, often because someone stopped. For where a place is, use [途中|とちゅう]に: there's a shop on the way.",
      },
      {
        type: "text",
        text: "がけに is the same idea with less weight: something small you do since you're passing anyway, or just as you leave. It only sounds natural on a few verbs, so learn the words whole: [行|い]きがけに, [帰|かえ]りがけに, [来|き]がけに, [通|とお]りがけに, and [出|で]がけに (“just as I was going out”). For anything else, say [途中|とちゅう]で or とき.",
      },
      { type: "link", href: "/learn/n3-time/saichuu-ni", label: "[最中|さいちゅう]に", text: "Right in the thick of something." },
      { type: "link", href: "/learn/n3-more/tsuide-ni", label: "ついでに", text: "While you're at it." },
      { type: "heading", text: "[途中|とちゅう]で: on the way, partway" },
      {
        type: "examples",
        items: [
          {
            jp: "[学校|がっこう] に [行|い]く {[途中|とちゅう] で}、 [雨|あめ] が [降|ふ]って きた。",
            en: "On my way to school, it started to rain.",
            alt: "[学校|がっこう] に [行|い]く {[途中|とちゅう] で}、 [雨|あめ] が [降|ふ]って きました。",
          },
          {
            jp: "[駅|えき] へ [向|む]かう {[途中|とちゅう] で}、 [忘|わす]れ[物|もの] に [気|き]づきました。",
            en: "On the way to the station, I realised I'd forgotten something.",
            alt: "[駅|えき] へ [向|む]かう {[途中|とちゅう] で}、 [忘|わす]れ[物|もの] に [気|き]づいた。",
          },
          {
            jp: "[映画|えいが] の {[途中|とちゅう] で}、 [眠|ねむ]って しまった。",
            en: "I fell asleep partway through the film.",
            alt: "[映画|えいが] の {[途中|とちゅう] で}、 [眠|ねむ]って しまいました。",
          },
          {
            jp: "マラソン は [大変|たいへん] で、 {[途中|とちゅう] で} やめて しまった。",
            en: "The marathon was tough, and I ended up dropping out partway.",
            alt: "マラソン は [大変|たいへん] で、 {[途中|とちゅう] で} やめて しまいました。",
          },
          {
            jp: "[家|いえ] に [帰|かえ]る {[途中|とちゅう] に}、 [新|あたら]しい [喫茶店|きっさてん] が ある。",
            en: "There's a new café on my way home.",
            alt: "[家|いえ] に [帰|かえ]る {[途中|とちゅう] に}、 [新|あたら]しい [喫茶店|きっさてん] が あります。",
            note: "Where something is: に.",
          },
        ],
      },
      { type: "heading", text: "がけに: on one's way" },
      {
        type: "examples",
        items: [
          {
            jp: "[会社|かいしゃ] の [帰|かえ]り{がけ に}、 スーパー に [寄|よ]った。",
            en: "On my way home from work, I stopped by the supermarket.",
            alt: "[会社|かいしゃ] の [帰|かえ]り{がけ に}、 スーパー に [寄|よ]りました。",
          },
          {
            jp: "[出|で]{がけ に} [電話|でんわ] が かかって きて、 バス に [遅|おく]れて しまいました。",
            en: "The phone went just as I was going out, and I missed my bus.",
            alt: "[出|で]{がけ に} [電話|でんわ] が かかって きて、 バス に [遅|おく]れて しまった。",
          },
          {
            jp: "[通|とお]り{がけ に} [店|みせ] の [中|なか] を [見|み]たら、 [友達|ともだち] が [働|はたら]いて いた。",
            en: "I looked into the shop as I was passing, and there was a friend of mine at work.",
            alt: "[通|とお]り{がけ に} [店|みせ] の [中|なか] を [見|み]たら、 [友達|ともだち] が [働|はたら]いて いました。",
          },
          {
            jp: "[行|い]き{がけ に}、 この [手紙|てがみ] を [出|だ]して くれない？",
            en: "Could you post this letter on your way?",
            alt: "[行|い]き{がけ に}、 この [手紙|てがみ] を [出|だ]して くれません か？",
          },
        ],
      },
      {
        type: "pair",
        title: "Partway, or at the height of it",
        a: { jp: "[食事|しょくじ] の {[途中|とちゅう] で}、 [電話|でんわ] に [出|で]た。", en: "I answered the phone partway through the meal." },
        b: { jp: "[食事|しょくじ] の {[最中|さいちゅう] に}、 [電話|でんわ] に [出|で]た。", en: "I answered the phone right in the middle of the meal." },
        diff: "[途中|とちゅう]で only says the meal wasn't finished. [最中|さいちゅう]に says it was in full swing, so taking the call sounds worse.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not the past form before [途中|とちゅう]",
        text: "✗ [駅|えき]に[行|い]った[途中|とちゅう]で、[先生|せんせい]に[会|あ]った ✓ [駅|えき]に[行|い]く[途中|とちゅう]で、[先生|せんせい]に[会|あ]った. While you're on the way, you haven't arrived yet, so the verb is in the non-past even in a story about yesterday.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "もしもし、 [今|いま] どこ？", en: "Hello, where are you now?" },
          { speaker: "Kenta", jp: "そっち に [行|い]く {[途中|とちゅう]} だ よ。", en: "On my way to you." },
          { speaker: "Aya", jp: "じゃあ、 [来|き]{がけ に} [牛乳|ぎゅうにゅう] を [買|か]って きて くれない？", en: "Could you get some milk on your way, then?" },
          { speaker: "Kenta", jp: "いい よ。 [一本|いっぽん] で いい？", en: "Sure. Is one enough?" },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With [途中|とちゅう]で (use [行|い]く): “On my way to the hospital, I bumped into Mr Suzuki”: [病院|びょういん]に＿、[鈴木|すずき]さんに[会|あ]いました。",
            answers: ["[行|い]く [途中|とちゅう] で", "[行|い]く [途中|とちゅう] に", "[行|い]く [途中|とちゅう]"],
            explanation: "The plain non-past + [途中|とちゅう]で.",
          },
          {
            prompt: "With がけに (use [帰|かえ]る): “Shall we have a coffee on the way home?”: ＿、コーヒーでも[飲|の]まない？",
            answers: ["[帰|かえ]りがけ に", "[帰|かえ]りがけ"],
            explanation: "The stem [帰|かえ]り + がけに.",
          },
          {
            prompt: "で or に? “On the way to the sea, there's a big bridge”: [海|うみ]へ[行|い]く[途中|とちゅう]＿、[大|おお]きな[橋|はし]がある。",
            answers: ["に", "に は"],
            explanation: "It says where the bridge is (ある), so に.",
          },
          {
            prompt: "With [途中|とちゅう]で: “My little brother went home partway through the party”: [弟|おとうと]はパーティー＿[帰|かえ]った。",
            answers: ["の [途中|とちゅう] で"],
            explanation: "A noun takes の before [途中|とちゅう]で.",
          },
          {
            prompt: "Fix it, keeping [途中|とちゅう]で (“I dropped my gloves on the way home”): [家|いえ]に[帰|かえ]った[途中|とちゅう]で、[手袋|てぶくろ]を[落|お]とした。",
            answers: ["[家|いえ] に [帰|かえ]る [途中|とちゅう] で、 [手袋|てぶくろ] を [落|お]とした。"],
            explanation: "You weren't home yet, so the plain non-past: [帰|かえ]る[途中|とちゅう]で.",
          },
        ],
      },
    ],
  },
  {
    slug: "tsutsu",
    title: "While, even though, and gradually: つつ, ながらも and つつある",
    mark: "つつ・ながらも・つつある",
    summary: "Read the written “while”, admit a contradiction, and describe a change that is under way.",
    source: "Bunpro, “つつ”, “つつ(も)”, “ながらも” and “つつある”; JLPT Sensei, “つつ”, “ながらも” and “つつある”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "On a verb stem, **つつ** is a written “while”, **つつも** (like **ながらも**) is “even though”, and **つつある** says a change is under way.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb stem + つつ", "[考|かんが]え つつ"],
          ["Verb stem + つつも", "[知|し]り つつ も"],
          ["Verb stem + ながらも", "[緊張|きんちょう] し ながら も"],
          ["い-adjective + ながらも", "[狭|せま]い ながら も"],
          ["な-adjective without な, + ながらも", "[不便|ふべん] ながら も"],
          ["Stem of a verb of change + つつある", "[減|へ]り つつ ある"],
        ],
      },
      {
        type: "text",
        text: "つつ works like ながら: one person does both things, and the main one comes last. ながら is what people say; つつ belongs to essays, articles and careful speech, and often goes with thinking, watching and feeling.",
      },
      {
        type: "text",
        text: "つつも and ながらも set two things against each other: you know better, but you do it anyway. つつも goes with verbs of thinking, knowing and saying ([思|おも]う, [知|し]る, [言|い]う), and the も can drop. ながらも is wider, since it also follows adjectives. In conversation, けど and のに do this work. [残念|ざんねん]ながら, “unfortunately”, is a set phrase.",
      },
      {
        type: "text",
        text: "つつある follows verbs of change ([増|ふ]える, [減|へ]る, [変|か]わる, [消|き]える). The change has started and isn't finished. You'll meet it in news and reports, not in chat.",
      },
      { type: "link", href: "/learn/n4-plans/nagara", label: "ながら", text: "Two things at once." },
      { type: "link", href: "/learn/n4-conditions/noni", label: "のに", text: "Even though, with feeling." },
      { type: "heading", text: "つつ: while" },
      {
        type: "examples",
        items: [
          {
            jp: "[健康|けんこう] に [気|き] を つけ {つつ}、 [楽|たの]しく お[酒|さけ] を [飲|の]みたい。",
            en: "I want to enjoy a drink while still taking care of my health.",
            alt: "[健康|けんこう] に [気|き] を つけ {つつ}、 [楽|たの]しく お[酒|さけ] を [飲|の]みたい です。",
          },
          {
            jp: "[古|ふる]い [写真|しゃしん] を [見|み] {つつ}、 [祖母|そぼ] の こと を [思|おも]い[出|だ]した。",
            en: "Looking at old photos, I thought back to my grandmother.",
            alt: "[古|ふる]い [写真|しゃしん] を [見|み] {つつ}、 [祖母|そぼ] の こと を [思|おも]い[出|だ]しました。",
          },
          {
            jp: "みなさん の [意見|いけん] を [聞|き]き {つつ}、 [計画|けいかく] を [進|すす]めます。",
            en: "We will move forward with the plan while listening to what you all think.",
            alt: "みんな の [意見|いけん] を [聞|き]き {つつ}、 [計画|けいかく] を [進|すす]める。",
          },
          {
            jp: "[将来|しょうらい] の こと を [考|かんが]え {つつ}、 [毎日|まいにち] [働|はたら]いて いる。",
            en: "I go to work every day, thinking about the future as I do.",
            alt: "[将来|しょうらい] の こと を [考|かんが]え {つつ}、 [毎日|まいにち] [働|はたら]いて います。",
          },
        ],
      },
      { type: "heading", text: "つつも: even while" },
      {
        type: "examples",
        items: [
          {
            jp: "[体|からだ] に [悪|わる]い と [知|し]り {つつ も}、 [毎晩|まいばん] ラーメン を [食|た]べて しまう。",
            en: "Even though I know it's bad for me, I end up eating ramen every night.",
            alt: "[体|からだ] に [悪|わる]い と [知|し]り {つつ も}、 [毎晩|まいばん] ラーメン を [食|た]べて しまいます。",
          },
          {
            jp: "[悪|わる]い と [思|おも]い {つつ も}、 [妹|いもうと] の [日記|にっき] を [読|よ]んで しまいました。",
            en: "Even while feeling bad about it, I read my little sister's diary.",
            alt: "[悪|わる]い と [思|おも]い {つつ も}、 [妹|いもうと] の [日記|にっき] を [読|よ]んで しまった。",
          },
          {
            jp: "[早|はや]く [寝|ね]よう と [思|おも]い {つつ}、 [三時|さんじ] まで [映画|えいが] を [見|み]て しまった。",
            en: "Even though I meant to go to bed early, I stayed up until three watching films.",
            alt: "[早|はや]く [寝|ね]よう と [思|おも]い {つつ}、 [三時|さんじ] まで [映画|えいが] を [見|み]て しまいました。",
            note: "The も can drop.",
          },
          {
            jp: "[大変|たいへん] だ と [言|い]い {つつ も}、 [彼女|かのじょ] は [楽|たの]しそう だ。",
            en: "Even while saying how hard it is, she looks as if she's enjoying it.",
            alt: "[大変|たいへん] だ と [言|い]い {つつ も}、 [彼女|かのじょ] は [楽|たの]しそう です。",
          },
        ],
      },
      { type: "heading", text: "ながらも: although" },
      {
        type: "examples",
        items: [
          {
            jp: "この [部屋|へや] は [狭|せま]い {ながら も}、 とても [明|あか]るい。",
            en: "This room is small, and yet it's very light.",
            alt: "この [部屋|へや] は [狭|せま]い {ながら も}、 とても [明|あか]るい です。",
          },
          {
            jp: "[緊張|きんちょう] し {ながら も}、 [最後|さいご] まで [上手|じょうず] に [話|はな]せました。",
            en: "Nervous as I was, I managed to speak well right to the end.",
            alt: "[緊張|きんちょう] し {ながら も}、 [最後|さいご] まで [上手|じょうず] に [話|はな]せた。",
          },
          {
            jp: "[弟|おとうと] は [文句|もんく] を [言|い]い {ながら も}、 [手伝|てつだ]って くれた。",
            en: "My little brother did help me, though he complained as he did it.",
            alt: "[弟|おとうと] は [文句|もんく] を [言|い]い {ながら も}、 [手伝|てつだ]って くれました。",
          },
          {
            jp: "[不便|ふべん] {ながら も}、 [田舎|いなか] の [生活|せいかつ] は [楽|たの]しい。",
            en: "Inconvenient as it is, life in the country is fun.",
            alt: "[不便|ふべん] {ながら も}、 [田舎|いなか] の [生活|せいかつ] は [楽|たの]しい です。",
          },
          {
            jp: "[残念|ざんねん] {ながら}、 [明日|あした] の パーティー に は [行|い]けません。",
            en: "Unfortunately, I can't make it to the party tomorrow.",
            alt: "[残念|ざんねん] {ながら}、 [明日|あした] の パーティー に は [行|い]けない。",
          },
        ],
      },
      { type: "heading", text: "つつある: a change under way" },
      {
        type: "examples",
        items: [
          {
            jp: "この [町|まち] の [人口|じんこう] は [減|へ]り {つつ ある}。",
            en: "The population of this town is gradually shrinking.",
            alt: "この [町|まち] の [人口|じんこう] は [減|へ]り {つつ あります}。",
          },
          {
            jp: "[強|つよ]い [台風|たいふう] が [九州|きゅうしゅう] に [近|ちか]づき {つつ あります}。",
            en: "A strong typhoon is drawing closer to Kyushu.",
            alt: "[強|つよ]い [台風|たいふう] が [九州|きゅうしゅう] に [近|ちか]づき {つつ ある}。",
          },
          {
            jp: "[島|しま] の [古|ふる]い [文化|ぶんか] が [消|き]え {つつ ある}。",
            en: "The island's old culture is slowly disappearing.",
            alt: "[島|しま] の [古|ふる]い [文化|ぶんか] が [消|き]え {つつ あります}。",
          },
          {
            jp: "[私|わたし]たち の [生活|せいかつ] は [大|おお]きく [変|か]わり {つつ あります}。",
            en: "Our way of life is in the middle of a great change.",
            alt: "[私|わたし]たち の [生活|せいかつ] は [大|おお]きく [変|か]わり {つつ ある}。",
          },
        ],
      },
      {
        type: "pair",
        title: "Going out, or already out",
        a: { jp: "[火|ひ] が [消|き]え {つつ ある}。", en: "The fire is dying down." },
        b: { jp: "[火|ひ] が [消|き]えて {いる}。", en: "The fire is out." },
        diff: "[消|き]える happens in an instant, so [消|き]えている is the state afterwards: no fire. つつある looks at the change before it's complete: there's still a little fire left.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "つつある isn't “I'm doing”",
        text: "✗ [今|いま]、[手紙|てがみ]を[書|か]きつつある ✓ [今|いま]、[手紙|てがみ]を[書|か]いている. For something you're busy doing, use ている. つつある is for a change that moves slowly towards its end.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "[運動|うんどう] しない と いけない と [思|おも]い {つつ}、 [今日|きょう] も [何|なに] も しなかった よ。", en: "I keep thinking I should exercise, and yet I did nothing again today." },
          { speaker: "Aya", jp: "[私|わたし] も [同|おな]じ。 [昨日|きのう] は ずっと [寝|ね]てた。", en: "Same here. I slept all day yesterday." },
          { speaker: "Kenta", jp: "じゃあ、 [明日|あした] [一緒|いっしょ] に [走|はし]らない？", en: "How about going for a run together tomorrow, then?" },
          { speaker: "Aya", jp: "[残念|ざんねん] {ながら}、 [明日|あした] は [雨|あめ] だ よ。", en: "Unfortunately, it's going to rain tomorrow." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "In written style, with つつ (use [守|まも]る): “We want to build a new town while protecting the environment”: [環境|かんきょう]を＿、[新|あたら]しい[町|まち]を[作|つく]りたい。",
            answers: ["[守|まも]り つつ"],
            explanation: "The stem [守|まも]り + つつ, the written ながら.",
          },
          {
            prompt: "With つつも (use [思|おも]う): “Even while thinking it was expensive, I bought the bag”: [高|たか]いと＿、かばんを[買|か]ってしまった。",
            answers: ["[思|おも]い つつ も", "[思|おも]い つつ"],
            explanation: "The stem [思|おも]い + つつも: you thought one thing and did another.",
          },
          {
            prompt: "With ながらも (use [小|ちい]さい): “Small though it is, it's a famous temple”: ＿、[有名|ゆうめい]なお[寺|てら]だ。",
            answers: ["[小|ちい]さい ながら も", "[小|ちい]さい ながら"],
            explanation: "An い-adjective goes straight before ながらも.",
          },
          {
            prompt: "Plain, with つつある (use [増|ふ]える): “The number of international students is steadily growing”: [留学生|りゅうがくせい]の[数|かず]は＿。",
            answers: ["[増|ふ]え つつ ある"],
            explanation: "A change under way: the stem [増|ふ]え + つつある.",
          },
          {
            prompt: "Fix it (casual: “I'm having lunch right now”): [今|いま]、[昼|ひる]ご[飯|はん]を[食|た]べつつある。",
            answers: ["[今|いま]、 [昼|ひる]ご[飯|はん] を [食|た]べて いる。", "[今|いま]、 [昼|ひる]ご[飯|はん] を [食|た]べて いる ところ。", "[今|いま]、 [昼|ひる]ご[飯|はん] を [食|た]べて いる ところ だ。", "[今|いま]、 [昼|ひる]ご[飯|はん] を [食|た]べて いる よ。", "[今|いま]、 [昼|ひる]ご[飯|はん] を [食|た]べて いる ところ だ よ。", "[今|いま]、 [昼|ひる]ご[飯|はん] を [食|た]べて いる ん だ。"],
            explanation: "An activity you're in the middle of takes ている, not つつある.",
          },
        ],
      },
    ],
  },
  {
    slug: "ni-shitagatte",
    title: "In step with, following, along with: にしたがって and にともなって",
    mark: "にしたがって・に[伴|ともな]って",
    summary: "Link two changes, follow a rule, and say what an event brings with it.",
    source: "Bunpro, “にしたがって” and “に伴って・に伴い”; JLPT Sensei, “にしたがって” and “に伴って”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2", "JLPT Sensei lists にしたがって at N3."),
    blocks: [
      {
        type: "idea",
        text: "**にしたがって** links two changes that go in step (“as …”) and also means “following” a rule or instructions, while **に[伴|ともな]って** says what comes along with a change or an event.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "にしたがって", "に[伴|ともな]って"],
        rows: [
          ["Verb of change, plain non-past", "[増|ふ]える にしたがって", "[減|へ]る に[伴|ともな]って"],
          ["Noun of change", "[変化|へんか] にしたがって", "[増加|ぞうか] に[伴|ともな]って"],
          ["Noun: an event", "—", "[工事|こうじ] に[伴|ともな]って"],
          ["Noun: a rule, instructions", "[指示|しじ] に [従|したが]って", "—"],
        ],
      },
      {
        type: "text",
        text: "For two gradual changes, にしたがって and につれて are usually interchangeable. につれて is a little softer and fits things that change by themselves. にしたがって is a little more formal, and what you do on purpose can follow it too: as the customers increase, we'll make the shop bigger.",
      },
      {
        type: "text",
        text: "[従|したが]う is “to follow, to obey”. After a rule, instructions or someone's words, に[従|したが]って keeps that meaning, and the lessons write it with its kanji: do as it says.",
      },
      {
        type: "text",
        text: "に[伴|ともな]って is formal, for news, reports and notices. It works for gradual changes as well, but it can also follow a single event (building work, a move, a typhoon) and say what that event brings. In writing, both have a shorter form: にしたがい, に[伴|ともな]い.",
      },
      { type: "link", href: "/learn/n3-time/ni-tsurete", label: "につれて", text: "As one thing changes, so does another." },
      { type: "link", href: "/learn/n3-more/to-tomo-ni", label: "とともに", text: "Together with, and as." },
      { type: "heading", text: "にしたがって: as, in step with" },
      {
        type: "examples",
        items: [
          {
            jp: "[暖|あたた]かく なる に{したがって}、 [花見|はなみ] の [客|きゃく] が [増|ふ]えて きた。",
            en: "As it's got warmer, more and more people have been coming to see the blossom.",
            alt: "[暖|あたた]かく なる に{したがって}、 [花見|はなみ] の [客|きゃく] が [増|ふ]えて きました。",
          },
          {
            jp: "[仕事|しごと] が [増|ふ]える に{したがって}、 [休|やす]み が [少|すく]なく なりました。",
            en: "As my work increased, I got fewer and fewer days off.",
            alt: "[仕事|しごと] が [増|ふ]える に{したがって}、 [休|やす]み が [少|すく]なく なった。",
          },
          {
            jp: "[北|きた] へ [行|い]く に{したがって}、 [雪|ゆき] が [深|ふか]く なる。",
            en: "The further north you go, the deeper the snow gets.",
            alt: "[北|きた] へ [行|い]く に{したがって}、 [雪|ゆき] が [深|ふか]く なります。",
          },
          {
            jp: "[社会|しゃかい] の [変化|へんか] に{したがって}、 [言葉|ことば] も [変|か]わって いく。",
            en: "As society changes, language changes with it.",
            alt: "[社会|しゃかい] の [変化|へんか] に{したがって}、 [言葉|ことば] も [変|か]わって いきます。",
          },
        ],
      },
      { type: "heading", text: "に[従|したが]って: following, according to" },
      {
        type: "examples",
        items: [
          {
            jp: "[説明書|せつめいしょ] に {[従|したが]って}、 テーブル を [作|つく]った。",
            en: "I put the table together following the instructions.",
            alt: "[説明書|せつめいしょ] に {[従|したが]って}、 テーブル を [作|つく]りました。",
          },
          {
            jp: "[医者|いしゃ] の [指示|しじ] に {[従|したが]って}、 [毎朝|まいあさ] [薬|くすり] を [飲|の]んで います。",
            en: "Following my doctor's instructions, I take my medicine every morning.",
            alt: "[医者|いしゃ] の [指示|しじ] に {[従|したが]って}、 [毎朝|まいあさ] [薬|くすり] を [飲|の]んで いる。",
          },
          {
            jp: "[会社|かいしゃ] の ルール に {[従|したが]って}、 [全員|ぜんいん] が ヘルメット を かぶって いる。",
            en: "In accordance with company rules, everyone wears a helmet.",
            alt: "[会社|かいしゃ] の ルール に {[従|したが]って}、 [全員|ぜんいん] が ヘルメット を かぶって います。",
          },
          {
            jp: "[地震|じしん] の [際|さい] は、 [先生|せんせい] の [言|い]う こと に {[従|したが]って} ください。",
            en: "In an earthquake, please do as your teacher says.",
          },
        ],
      },
      { type: "heading", text: "に[伴|ともな]って: along with" },
      {
        type: "examples",
        items: [
          {
            jp: "[人口|じんこう] の [増加|ぞうか] に{[伴|ともな]って}、 [新|あたら]しい [家|いえ] が たくさん [建|た]てられた。",
            en: "With the increase in population, a lot of new houses were built.",
            alt: "[人口|じんこう] の [増加|ぞうか] に{[伴|ともな]って}、 [新|あたら]しい [家|いえ] が たくさん [建|た]てられました。",
          },
          {
            jp: "[生活|せいかつ] が [便利|べんり] に なる に{[伴|ともな]って}、 [歩|ある]く [人|ひと] が [減|へ]った。",
            en: "As life has become more convenient, fewer people walk.",
            alt: "[生活|せいかつ] が [便利|べんり] に なる に{[伴|ともな]って}、 [歩|ある]く [人|ひと] が [減|へ]りました。",
          },
          {
            jp: "[引|ひ]っ[越|こ]し に{[伴|ともな]って}、 [電話|でんわ] [番号|ばんごう] が [変|か]わりました。",
            en: "With the move, our phone number has changed.",
            alt: "[引|ひ]っ[越|こ]し に{[伴|ともな]って}、 [電話|でんわ] [番号|ばんごう] が [変|か]わった。",
          },
          {
            jp: "[工事|こうじ] に{[伴|ともな]い}、 [駅|えき] の [北|きた] [改札|かいさつ] は [使|つか]えません。",
            en: "The station's north gates are out of use during the building work.",
            note: "The short form に[伴|ともな]い, as on a notice.",
          },
        ],
      },
      {
        type: "pair",
        title: "It happened by itself, or we did it",
        a: { jp: "[客|きゃく] が [増|ふ]える に{つれて}、 [店|みせ] が にぎやか に なった。", en: "As customers increased, the shop grew livelier." },
        b: { jp: "[客|きゃく] が [増|ふ]える に{したがって}、 [店|みせ] を [大|おお]きく して いった。", en: "As customers increased, we made the shop bigger bit by bit." },
        diff: "Two different endings on purpose. につれて goes best with a change nobody steers. にしたがって can also lead to something you do step by step on purpose.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "One event isn't a gradual change",
        text: "✗ [地震|じしん]につれて、[火事|かじ]が[起|お]きた ✓ [地震|じしん]に[伴|ともな]って、[火事|かじ]が[起|お]きた. につれて and the “as” of にしたがって need something that goes on changing. An earthquake is one event, and what comes with it takes に[伴|ともな]って.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "この いす、 [健太|けんた]-くん が [作|つく]った の？", en: "Did you make this chair, Kenta?" },
          { speaker: "Kenta", jp: "うん。 [説明書|せつめいしょ] に {[従|したが]って} [作|つく]った よ。", en: "Yeah. I followed the instructions." },
          { speaker: "Aya", jp: "でも、 ちょっと [曲|ま]がって ない？", en: "Isn't it a bit crooked, though?" },
          { speaker: "Kenta", jp: "うん。 [足|あし] が [一本|いっぽん] [残|のこ]ってる ん だ よ ね。", en: "Yeah. There's one leg left over." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With にしたがって (use [大|おお]きくなる): “As the children got bigger, there was more washing”: [子供|こども]が＿、[洗濯物|せんたくもの]が[増|ふ]えた。",
            answers: ["[大|おお]きく なる にしたがって", "[大|おお]きく なる にしたがい", "[大|おお]きく なって いく にしたがって", "[大|おお]きく なって いく にしたがい"],
            explanation: "A change that grows bit by bit: the plain non-past + にしたがって.",
          },
          {
            prompt: "With に[伴|ともな]って (use [変化|へんか]): “With the change in the environment, there are fewer animals on the island”: [環境|かんきょう]の＿、[島|しま]の[動物|どうぶつ]が[減|へ]っている。",
            answers: ["[変化|へんか] に[伴|ともな]って", "[変化|へんか] に[伴|ともな]い"],
            explanation: "A noun goes straight before に[伴|ともな]って.",
          },
          {
            prompt: "につれて or に[伴|ともな]って? “Along with the accident, the road has been closed”: [事故|じこ]＿、[道|みち]が[通|とお]れなくなっている。",
            answers: ["に[伴|ともな]って", "に[伴|ともな]い"],
            explanation: "An accident is a single event, so につれて doesn't fit.",
          },
          {
            prompt: "“Following” someone's words, with [従|したが]う: “Please walk following the guide's directions”: [案内|あんない]の[人|ひと]の[指示|しじ]に＿、[歩|ある]いてください。",
            answers: ["[従|したが]って", "[従|したが]い"],
            explanation: "[従|したが]う is to follow or obey; its て form gives に[従|したが]って.",
          },
          {
            prompt: "Fix it, keeping にしたがって (“As it got later, there were fewer and fewer customers”): [夜|よる]が[遅|おそ]くなったにしたがって、[客|きゃく]が[減|へ]っていった。",
            answers: ["[夜|よる] が [遅|おそ]く なる にしたがって、 [客|きゃく] が [減|へ]って いった。"],
            explanation: "The plain non-past comes before にしたがって, even about the past.",
          },
        ],
      },
    ],
  },
  {
    slug: "ni-tsuke",
    title: "Whenever I see it, hear it, think of it: につけ",
    mark: "につけ",
    summary: "Say what feeling comes up each time you see, hear or think of something.",
    source: "Bunpro, “につけ”; JLPT Sensei, “につけ”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "A plain verb of seeing, hearing or thinking + **につけ** says that each time, a certain feeling or thought comes up by itself.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain non-past", "[写真|しゃしん] を [見|み]る につけ"],
          ["[何|なに]か", "[何|なに]か につけ · [何|なに]か につけて"],
          ["Two opposites", "いい につけ [悪|わる]い につけ"],
        ],
      },
      {
        type: "text",
        text: "Only a few verbs are used: [見|み]る, [聞|き]く, [読|よ]む, [考|かんが]える, [思|おも]う and the like. What follows is a feeling or a thought that comes over you ([思|おも]い[出|だ]す, [思|おも]う, [心配|しんぱい]になる), not something you decide to do. It's literary: letters, essays, speeches. In conversation, say たびに or と.",
      },
      {
        type: "text",
        text: "Two fixed uses are freer, and any action can follow them. [何|なに]かにつけ(て) is “at every turn”, “on any excuse”. いいにつけ[悪|わる]いにつけ is “for better or worse”.",
      },
      { type: "link", href: "/learn/n3-time/tabi-ni", label: "たびに", text: "Every time, for anything that happens again." },
      { type: "heading", text: "[見|み]るにつけ: whenever I see" },
      {
        type: "examples",
        items: [
          {
            jp: "この [写真|しゃしん] を [見|み]る に{つけ}、 [楽|たの]しかった [旅行|りょこう] を [思|おも]い[出|だ]す。",
            en: "Whenever I see this photo, that happy trip comes back to me.",
            alt: "この [写真|しゃしん] を [見|み]る に{つけ}、 [楽|たの]しかった [旅行|りょこう] を [思|おも]い[出|だ]します。",
          },
          {
            jp: "[彼女|かのじょ] の [歌|うた] を [聞|き]く に{つけ}、 [素晴|すば]らしい [歌手|かしゅ] だ と [思|おも]う。",
            en: "Whenever I hear her sing, it strikes me what a wonderful singer she is.",
            alt: "[彼女|かのじょ] の [歌|うた] を [聞|き]く に{つけ}、 [素晴|すば]らしい [歌手|かしゅ] だ と [思|おも]います。",
          },
          {
            jp: "[母|はは] の [手紙|てがみ] を [読|よ]む に{つけ}、 [早|はや]く [国|くに] に [帰|かえ]りたく なります。",
            en: "Whenever I read my mother's letters, I find myself longing to go home soon.",
            alt: "[母|はは] の [手紙|てがみ] を [読|よ]む に{つけ}、 [早|はや]く [国|くに] に [帰|かえ]りたく なる。",
          },
          {
            jp: "[将来|しょうらい] の こと を [考|かんが]える に{つけ}、 [不安|ふあん] に なる。",
            en: "Whenever I think about the future, I start to feel uneasy.",
            alt: "[将来|しょうらい] の こと を [考|かんが]える に{つけ}、 [不安|ふあん] に なります。",
          },
        ],
      },
      { type: "heading", text: "[何|なに]かにつけ, いいにつけ[悪|わる]いにつけ: set phrases" },
      {
        type: "examples",
        items: [
          {
            jp: "[祖母|そぼ] は [何|なに]か に{つけ} [電話|でんわ] を くれる。",
            en: "My grandmother rings me on any excuse.",
            alt: "[祖母|そぼ] は [何|なに]か に{つけ} [電話|でんわ] を くれます。",
          },
          {
            jp: "[先輩|せんぱい] は [何|なに]か に{つけて} [私|わたし] を [助|たす]けて くれました。",
            en: "My senior colleague helped me at every turn.",
            alt: "[先輩|せんぱい] は [何|なに]か に{つけて} [私|わたし] を [助|たす]けて くれた。",
          },
          {
            jp: "[隣|となり] の [人|ひと] は [何|なに]か に{つけて} [文句|もんく] を [言|い]って くる。",
            en: "The man next door comes to me with complaints at every opportunity.",
            alt: "[隣|となり] の [人|ひと] は [何|なに]か に{つけて} [文句|もんく] を [言|い]って きます。",
          },
          {
            jp: "いい {につけ} [悪|わる]い {につけ}、 [子供|こども] は [親|おや] に [似|に]る もの だ。",
            en: "For better or worse, children take after their parents.",
          },
        ],
      },
      {
        type: "pair",
        title: "A feeling, or an action",
        a: { jp: "この [歌|うた] を [聞|き]く に{つけ}、 [父|ちち] を [思|おも]い[出|だ]す。", en: "Whenever I hear this song, my father comes to mind." },
        b: { jp: "この [歌|うた] を [聞|き]く {たび に}、 [一緒|いっしょ] に [歌|うた]う。", en: "Every time I hear this song, I sing along." },
        diff: "Two different endings on purpose. After につけ something stirs in you by itself. たびに takes that too, but it also takes things you do.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for things you do",
        text: "✗ [駅|えき]に[行|い]くにつけ、[新聞|しんぶん]を[買|か]う ✓ [駅|えき]に[行|い]くたびに、[新聞|しんぶん]を[買|か]う. [行|い]く isn't a verb of seeing, hearing or thinking, and buying a paper isn't a feeling. Both halves call for たびに.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "また お[母|かあ]さん から [荷物|にもつ]？", en: "Another parcel from your mum?" },
          { speaker: "Kenta", jp: "うん。 [何|なに]か に{つけて} [野菜|やさい] を [送|おく]って くれる ん だ。", en: "Yeah. She sends me vegetables on any excuse." },
          { speaker: "Mika", jp: "いい お[母|かあ]さん だ ね。", en: "What a nice mum." },
          { speaker: "Kenta", jp: "うん。 でも、 [今日|きょう] は [魚|さかな] が [六匹|ろっぴき] だ よ。", en: "She is. But today it's six fish." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With につけ (use [聞|き]く): “Whenever I hear sad news, my heart feels heavy”: [悲|かな]しいニュースを＿、[心|こころ]が[重|おも]くなる。",
            answers: ["[聞|き]く につけ", "[聞|き]く につけて"],
            explanation: "A verb of hearing + につけ, then a feeling.",
          },
          {
            prompt: "たびに or につけ? “Every time I go to Kyoto, I stay at this hotel”: [京都|きょうと]に[行|い]く＿、このホテルに[泊|と]まる。",
            answers: ["たび に", "たび"],
            explanation: "Going and staying are actions, so たびに.",
          },
          {
            prompt: "With [何|なに]か and につけ: “My wife brings up that trip on any excuse”: [妻|つま]は＿その[旅行|りょこう]の[話|はなし]をする。",
            answers: ["[何|なに]か につけ", "[何|なに]か につけて"],
            explanation: "The set phrase [何|なに]かにつけ(て).",
          },
          {
            prompt: "Fix it, keeping につけ (“Whenever I see my old school, I start to miss my friends”): [古|ふる]い[学校|がっこう]を[見|み]たにつけ、[友達|ともだち]に[会|あ]いたくなる。",
            answers: ["[古|ふる]い [学校|がっこう] を [見|み]る につけ、 [友達|ともだち] に [会|あ]いたく なる。", "[古|ふる]い [学校|がっこう] を [見|み]る につけて、 [友達|ともだち] に [会|あ]いたく なる。"],
            explanation: "Whenever you see it, so the plain non-past: [見|み]るにつけ.",
          },
        ],
      },
    ],
  },
];
