import { jlpt } from "@/content/jlpt";
import type { Lesson } from "@/content/types";

export const n2Reasons: Lesson[] = [
  {
    slug: "kara-ni-wa",
    title: "Now that it's settled: からには, いじょう(は) and うえは",
    mark: "からには・[以上|いじょう]は",
    summary: "Take a fact as settled, and say what has to, ought to or surely will follow from it.",
    source: "Bunpro, “からには”, “以上 ②” and “上は”; JLPT Sensei, “からには”, “以上は” and “上は”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **からには** takes a fact as settled (“now that …”, “seeing as …”) and goes on to a duty, a resolve or an expectation; **[以上|いじょう](は)** does the same more formally, and **[上|うえ]は** more solemnly still.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "からには", "[以上|いじょう](は)", "[上|うえ]は"],
        rows: [
          ["Verb, plain form", "[約束|やくそく] した から に は", "[決|き]めた [以上|いじょう] は", "こう なった [上|うえ] は"],
          ["Noun + である", "[学生|がくせい] で ある から に は", "プロ で ある [以上|いじょう]", "—"],
        ],
      },
      {
        type: "text",
        text: "The second half is what these patterns are for. It says what you must do (なければならない, べきだ, しかない), what you mean to do or want (つもりだ, たい), what you ask of someone (てください), or what you expect (はずだ). It isn't a plain report of what happened: for that, use から or ので.",
      },
      {
        type: "text",
        text: "からには is fine in conversation as well as in writing. [以上|いじょう] sounds more serious, so you meet it at work, in the news and in arguments, and its は can drop. [上|うえ]は is stiff, belongs to speeches and formal writing, and usually follows a た form for something decisive that can't be undone.",
      },
      { type: "link", href: "/learn/n3-time/ue-de", label: "[上|うえ]で", text: "After doing one thing, on the strength of it: で, not は." },
      { type: "link", href: "/learn/n3-attitude/beki", label: "べき", text: "Ought to, which often follows these." },
      { type: "heading", text: "からには: now that" },
      {
        type: "examples",
        items: [
          {
            jp: "[約束|やくそく] した {から に} は、 [守|まも]らなければ ならない。",
            en: "Now that you've promised, you have to keep your word.",
            alt: "[約束|やくそく] した {から に} は、 [守|まも]らなければ なりません。",
          },
          {
            jp: "[試合|しあい] に [出|で]る {から に} は、 [必|かなら]ず [勝|か]ちたい です。",
            en: "Now that we're playing in the match, we want to be sure of winning.",
            alt: "[試合|しあい] に [出|で]る {から に} は、 [必|かなら]ず [勝|か]ちたい。",
          },
          {
            jp: "[北海道|ほっかいどう] に [来|き]た {から に} は、 おいしい [魚|さかな] を [食|た]べない と いけません ね。",
            en: "Now that we've come to Hokkaido, we've got to eat some good fish.",
            alt: "[北海道|ほっかいどう] に [来|き]た {から に} は、 おいしい [魚|さかな] を [食|た]べない と いけない ね。",
          },
          {
            jp: "やる と [言|い]った {から に} は、 [最後|さいご] まで やります。",
            en: "Now that I've said I'll do it, I'm going to see it through to the end.",
            alt: "やる と [言|い]った {から に} は、 [最後|さいご] まで やる よ。",
          },
          {
            jp: "[学生|がくせい] で ある {から に} は、 [勉強|べんきょう] を [一番|いちばん] に [考|かんが]える べき だ。",
            en: "Seeing as you're a student, you ought to put studying first.",
            alt: "[学生|がくせい] で ある {から に} は、 [勉強|べんきょう] を [一番|いちばん] に [考|かんが]える べき です。",
          },
        ],
      },
      { type: "heading", text: "[以上|いじょう](は): the same, more formal" },
      {
        type: "examples",
        items: [
          {
            jp: "[会社|かいしゃ] の お[金|かね] を [使|つか]う {[以上|いじょう]} は、 レポート を [出|だ]さなければ なりません。",
            en: "Seeing as you're spending the company's money, you have to hand in a report.",
            alt: "[会社|かいしゃ] の お[金|かね] を [使|つか]う {[以上|いじょう]} は、 レポート を [出|だ]さなければ ならない。",
          },
          {
            jp: "[二人|ふたり] で [決|き]めた {[以上|いじょう]} は、 もう [文句|もんく] は [言|い]えない。",
            en: "Now that the two of us have decided on it, we can't complain any more.",
            alt: "[二人|ふたり] で [決|き]めた {[以上|いじょう]} は、 もう [文句|もんく] は [言|い]えません。",
          },
          {
            jp: "みなさん の [意見|いけん] を [聞|き]いた {[以上|いじょう]} は、 [計画|けいかく] を [変|か]える つもり です。",
            en: "Now that we've heard what you all think, we do intend to change the plan.",
            alt: "みんな の [意見|いけん] を [聞|き]いた {[以上|いじょう]} は、 [計画|けいかく] を [変|か]える つもり だ。",
          },
          {
            jp: "プロ で ある {[以上|いじょう]}、 [同|おな]じ [失敗|しっぱい] は [許|ゆる]されない。",
            en: "When you're a professional, making the same mistake twice won't be forgiven.",
            alt: "プロ で ある {[以上|いじょう]}、 [同|おな]じ [失敗|しっぱい] は [許|ゆる]されません。",
          },
        ],
      },
      { type: "heading", text: "[上|うえ]は: now that it has come to this" },
      {
        type: "examples",
        items: [
          {
            jp: "こう なった {[上|うえ]} は、 みんな で [頑張|がんば]る しか ない。",
            en: "Now that it's come to this, all we can do is work at it together.",
            alt: "こう なった {[上|うえ]} は、 みんな で [頑張|がんば]る しか ありません。",
          },
          {
            jp: "[社長|しゃちょう] が [決|き]めた {[上|うえ]} は、 すぐ に [準備|じゅんび] を [始|はじ]めなければ なりません。",
            en: "Now that the president has decided, we must start preparing at once.",
            alt: "[社長|しゃちょう] が [決|き]めた {[上|うえ]} は、 すぐ に [準備|じゅんび] を [始|はじ]めなければ ならない。",
          },
          {
            jp: "[本当|ほんとう] の こと を [知|し]られた {[上|うえ]} は、 [全部|ぜんぶ] [話|はな]します。",
            en: "Now that you've found out the truth, I'll tell you everything.",
            alt: "[本当|ほんとう] の こと を [知|し]られた {[上|うえ]} は、 [全部|ぜんぶ] [話|はな]す。",
          },
          {
            jp: "[代表|だいひょう] に [選|えら]ばれた {[上|うえ]} は、 [必|かなら]ず いい [結果|けっか] を [出|だ]します。",
            en: "Now that I've been chosen to represent us, I'll be sure to get good results.",
            note: "The sort of promise made in a speech.",
          },
        ],
      },
      {
        type: "pair",
        title: "A result, or a resolve",
        a: { jp: "[日本|にほん] に [来|き]た {から}、 [日本語|にほんご] が [上手|じょうず] に なった。", en: "I came to Japan, so my Japanese got better." },
        b: { jp: "[日本|にほん] に [来|き]た {から に} は、 [日本語|にほんご] が [上手|じょうず] に なりたい。", en: "Now that I've come to Japan, I want to get good at Japanese." },
        diff: "から gives the reason for something that happened. からには starts from the same fact and says what you mean to do about it, so the ending changes to たい.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for what simply happened",
        text: "✗ [雨|あめ]が[降|ふ]ったからには、[試合|しあい]は[中止|ちゅうし]になった ✓ [雨|あめ]が[降|ふ]ったから、[試合|しあい]は[中止|ちゅうし]になった. The match being called off is a plain result, not a duty or a resolve, so it takes から or ので.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "マラソン、 [本当|ほんとう] に [出|で]る の？", en: "Are you really going to run the marathon?" },
          { speaker: "Kenta", jp: "うん。 もう [申|もう]し[込|こ]んだ {から に} は、 [走|はし]る しか ない よ。", en: "Yeah. Now that I've signed up, there's nothing for it but to run." },
          { speaker: "Aya", jp: "じゃあ、 [毎朝|まいあさ] [練習|れんしゅう] しない と ね。", en: "Then you'll have to train every morning." },
          { speaker: "Kenta", jp: "[明日|あした] から ね。", en: "Starting tomorrow." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With からには (use [始|はじ]める): “Now that we've started, let's keep going to the end”: ＿、[最後|さいご]まで[続|つづ]けましょう。",
            answers: ["[始|はじ]めた から に は"],
            explanation: "A settled fact, た form + からには, and then a resolve.",
          },
          {
            prompt: "With [以上|いじょう]は (use [借|か]りる): “Seeing as you've borrowed it, you have to give it back”: お[金|かね]を＿、[返|かえ]さなければならない。",
            answers: ["[借|か]りた [以上|いじょう] は", "[借|か]りて いる [以上|いじょう] は", "[借|か]りた [以上|いじょう]", "[借|か]りて いる [以上|いじょう]"],
            explanation: "[以上|いじょう] follows the plain form directly, and a duty comes after it.",
          },
          {
            prompt: "から or からには? “It snowed, so the trains stopped”: [雪|ゆき]が[降|ふ]った＿、[電車|でんしゃ]が[止|と]まった。",
            answers: ["から"],
            explanation: "The trains stopping is a plain result, so から.",
          },
          {
            prompt: "With からには, after a noun (use [親|おや]): “As a parent, you have to think of your child's health”: ＿、[子供|こども]の[健康|けんこう]を[考|かんが]えなければならない。",
            answers: ["[親|おや] で ある から に は"],
            explanation: "A noun takes である before からには.",
          },
          {
            prompt: "Fix it, keeping [以上|いじょう]は (“Now that you've joined, please follow the rules”; use [入|はい]る): チームに[入|はい]っての[以上|いじょう]は、ルールを[守|まも]ってください。",
            answers: ["チーム に [入|はい]った [以上|いじょう] は、 ルール を [守|まも]って ください。", "チーム に [入|はい]った [以上|いじょう]、 ルール を [守|まも]って ください。", "チーム に [入|はい]って いる [以上|いじょう] は、 ルール を [守|まも]って ください。", "チーム に [入|はい]って いる [以上|いじょう]、 ルール を [守|まも]って ください。"],
            explanation: "[以上|いじょう] goes straight after a plain form, here the た form, with no の.",
          },
        ],
      },
    ],
  },
  {
    slug: "mono-dakara",
    title: "It's just that …: ものだから, もので and もん",
    mark: "ものだから・もん",
    summary: "Explain yourself when something went wrong, and protest with a casual “but …!”.",
    source: "Bunpro, “ものだから”, “ものですから・もので” and “もの・もん”; JLPT Sensei, “ものだから” and “もの / もん”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **ものだから** explains why something couldn't be helped (“it's just that …, so …”), **もので** is a shorter way to say it, and **もん** at the end of a casual sentence protests “but …!”, “because …!”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "ものだから · もので", "もん"],
        rows: [
          ["Verb, plain form", "[混|こ]んで いた もの だ から", "[知|し]らなかった もん"],
          ["い-adjective", "[悪|わる]い もの で", "[眠|ねむ]い もん"],
          ["な-adjective", "[好|す]き な もの だ から", "[好|す]き だ もん"],
          ["Noun", "[初|はじ]めて な もの です から", "[休|やす]み だ もん"],
        ],
      },
      {
        type: "text",
        text: "ものだから puts the reason forward as an excuse or a personal circumstance: I didn't mean to, but that's how it was. So it goes well with apologies and with てしまう. What follows is something that happened or is the case, never an order, a request or an invitation. Polite speech uses ものですから or もので, and もので can trail off and leave the rest unsaid. In casual speech もの becomes もん: もんだから, もんで.",
      },
      {
        type: "text",
        text: "もん at the end of a sentence is for family and friends. It answers a “why?” or a scolding, often with だって at the start, and it sounds a bit sulky or childish, so don't use it to a teacher or your boss. もの is the same word in full, and んだもん adds the explaining ん. Note the difference before it: な before ものだから, but だ before もん.",
      },
      { type: "link", href: "/learn/n4-seeming/n-desu", label: "んです", text: "The everyday way to explain." },
      { type: "heading", text: "ものだから: it's just that" },
      {
        type: "examples",
        items: [
          {
            jp: "[道|みち] が [混|こ]んで いた {もの です から}、 [遅|おく]れて しまいました。",
            en: "It's just that the roads were busy, so I ended up late.",
            alt: "[道|みち] が [混|こ]んで いた {もの だ から}、 [遅|おく]れて しまった。",
          },
          {
            jp: "とても [安|やす]かった {もの だ から}、 [三|みっ]つ も [買|か]って しまった。",
            en: "It was just so cheap that I went and bought three.",
            alt: "とても [安|やす]かった {もの です から}、 [三|みっ]つ も [買|か]って しまいました。",
          },
          {
            jp: "[猫|ねこ] が [好|す]き な {もの だ から}、 また [写真|しゃしん] を [撮|と]って しまった。",
            en: "It's just that I love cats, so I've gone and taken another photo.",
            alt: "[猫|ねこ] が [好|す]き な {もの です から}、 また [写真|しゃしん] を [撮|と]って しまいました。",
          },
          {
            jp: "[日本|にほん] は [初|はじ]めて な {もの です から}、 まだ [何|なに] も [分|わ]かりません。",
            en: "It's my first time in Japan, you see, so I don't know anything yet.",
            alt: "[日本|にほん] は [初|はじ]めて な {もの だ から}、 まだ [何|なに] も [分|わ]からない。",
          },
        ],
      },
      { type: "heading", text: "もので: the shorter form" },
      {
        type: "examples",
        items: [
          {
            jp: "[風邪|かぜ] を [引|ひ]いて いた {もの で}、 [電話|でんわ] に [出|で]られません でした。",
            en: "I had a cold, you see, so I couldn't come to the phone.",
            alt: "[風邪|かぜ] を [引|ひ]いて いた {もの で}、 [電話|でんわ] に [出|で]られなかった。",
          },
          {
            jp: "[急|いそ]いで いた {もの で}、 [挨拶|あいさつ] も しないで [帰|かえ]って しまいました。",
            en: "I was in a hurry, you see, and went home without even saying goodbye.",
            alt: "[急|いそ]いで いた {もの で}、 [挨拶|あいさつ] も しないで [帰|かえ]って しまった。",
          },
          {
            jp: "すみません、 [目|め] が [悪|わる]い {もの で}、 よく [見|み]えない ん です。",
            en: "I'm sorry, it's just that my eyesight's poor, so I can't see it well.",
            alt: "ごめん、 [目|め] が [悪|わる]い {もの で}、 よく [見|み]えない ん だ。",
          },
          {
            jp: "すみません、 [仕事|しごと] が なかなか [終|お]わらなかった {もの で}…",
            en: "I'm sorry, it's just that work went on and on, so …",
            note: "Left hanging: the apology says the rest.",
          },
        ],
      },
      { type: "heading", text: "もん: but …! because …!" },
      {
        type: "examples",
        items: [
          { jp: "だって、 まだ [眠|ねむ]い {もん}。", en: "But I'm still sleepy!" },
          { jp: "[今日|きょう] は [行|い]かない よ。 [雨|あめ] が [降|ふ]って いる {もん}。", en: "I'm not going today. It's raining, isn't it!" },
          { jp: "だって、 [誰|だれ] も [教|おし]えて くれなかった ん だ {もん}。", en: "But nobody told me!" },
          { jp: "[一人|ひとり] で できる よ。 もう [子供|こども] じゃ ない {もん}。", en: "I can do it by myself. I'm not a kid any more!" },
          {
            jp: "[彼女|かのじょ] は [上手|じょうず] だ よ。 [毎日|まいにち] [練習|れんしゅう] して いる {もの}。",
            en: "She's good at it. Well, she does practise every day.",
            note: "もの in full, giving the reason with less of a sulk.",
          },
        ],
      },
      {
        type: "pair",
        title: "A reason, or an excuse",
        a: { jp: "[子供|こども] が [熱|ねつ] を [出|だ]した {から}、 [会社|かいしゃ] を [休|やす]みました。", en: "My child had a fever, so I took the day off work." },
        b: { jp: "[子供|こども] が [熱|ねつ] を [出|だ]した {もの です から}、 [会社|かいしゃ] を [休|やす]みました。", en: "It's just that my child had a fever, so I had to take the day off work." },
        diff: "から states the reason flatly, and after an apology it can sound as if you feel you were right. ものですから asks the listener to understand that you couldn't help it.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "No requests after ものだから",
        text: "✗ [時間|じかん]がないものだから、[急|いそ]いでください ✓ [時間|じかん]がないから、[急|いそ]いでください. ものだから excuses what happened or how things are. Before a request, an order or a suggestion, use から or ので.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mum", jp: "まだ ゲーム を して いる の？ [宿題|しゅくだい] は？", en: "Are you still playing games? What about your homework?" },
          { speaker: "Kenta", jp: "だって、 [今日|きょう] は ない {もん}。", en: "But I haven't got any today!" },
          { speaker: "Mum", jp: "[本当|ほんとう]？", en: "Really?" },
          { speaker: "Kenta", jp: "あ、 [一|ひと]つ だけ あった。", en: "Oh. There was just one thing." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "A polite excuse, with ものですから (use [壊|こわ]れる): “It's just that my phone broke, so I couldn't get in touch”: スマホが＿、[連絡|れんらく]できませんでした。",
            answers: ["[壊|こわ]れた もの です から", "[壊|こわ]れて しまった もの です から", "[壊|こわ]れて いた もの です から", "[壊|こわ]れた もん です から", "[壊|こわ]れて しまった もん です から", "[壊|こわ]れちゃった もの です から"],
            explanation: "The plain past [壊|こわ]れた + ものですから.",
          },
          {
            prompt: "With もので (use [遠|とお]い): “My house is a long way off, you see, so I'm always late”: [家|いえ]が＿、いつも[遅|おく]れてしまいます。",
            answers: ["[遠|とお]い もの で", "[遠|とお]い もん で"],
            explanation: "An い-adjective goes straight before もので.",
          },
          {
            prompt: "Casual and sulky, with もん (use [嫌|きら]い): “But I hate vegetables!”: だって、[野菜|やさい]は＿。",
            answers: ["[嫌|きら]い だ もん", "[嫌|きら]い なん だ もん", "[嫌|きら]い だ もの", "[嫌|きら]い なん だ もの"],
            explanation: "A な-adjective takes だ before もん: [嫌|きら]いだもん.",
          },
          {
            prompt: "から or ものだから? “It's cold, so please shut the window”: [寒|さむ]い＿、[窓|まど]を[閉|し]めてください。",
            answers: ["から"],
            explanation: "A request follows, so ものだから is out.",
          },
          {
            prompt: "Fix it, keeping もので (“It's my first presentation, you see, so I'm nervous”): [初|はじ]めての[発表|はっぴょう]だもので、[緊張|きんちょう]しています。",
            answers: ["[初|はじ]めて の [発表|はっぴょう] な もの で、 [緊張|きんちょう] して います。", "[初|はじ]めて の [発表|はっぴょう] な もん で、 [緊張|きんちょう] して います。"],
            explanation: "After a noun, だ becomes な before もの.",
          },
        ],
      },
    ],
  },
  {
    slug: "koto-dakara",
    title: "Knowing them, they will: ことだから",
    mark: "〜のことだから",
    summary: "Guess what someone will do, or has done, from what you both know about them.",
    source: "Bunpro, “ことだから”; JLPT Sensei, “ことだから”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "Someone you know well + の + **ことだから** gives their usual character as the ground for a guess: “knowing him, …”, “this is Dad we're talking about, so …”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Person + の", "[父|ちち] の こと だ から"],
          ["Their character + person + の", "[優|やさ]しい [先生|せんせい] の こと です から"],
          ["Place or group + の", "あの [店|みせ] の こと だ から"],
        ],
      },
      {
        type: "text",
        text: "[父|ちち]のこと is “everything about my dad”: what he's like, what he always does. Both speaker and listener know it, so you needn't spell it out, though you can put the trait in front ([優|やさ]しい, いつも[混|こ]んでいる). The second half is your guess or judgement, so it often ends in だろう, でしょう, はずだ, に[違|ちが]いない or と[思|おも]う, and きっと goes well with it.",
      },
      {
        type: "text",
        text: "Don't mix it up with ことから, “from the fact that”, which follows a whole statement and starts from evidence. ことだから follows a person or place, and starts from their reputation.",
      },
      { type: "link", href: "/learn/n4-seeming/hazu", label: "はずだ", text: "Should be, from what you know." },
      { type: "link", href: "/learn/n3-more/koto-kara", label: "ことから", text: "From the fact that." },
      { type: "heading", text: "A person" },
      {
        type: "examples",
        items: [
          {
            jp: "[父|ちち] の {こと だ から}、 また [傘|かさ] を [忘|わす]れた ん だろう。",
            en: "Knowing my dad, he's probably forgotten his umbrella again.",
            alt: "[父|ちち] の {こと です から}、 また [傘|かさ] を [忘|わす]れた ん でしょう。",
          },
          {
            jp: "[真面目|まじめ] な [彼女|かのじょ] の {こと です から}、 きっと もう [終|お]わって いる でしょう。",
            en: "Knowing how conscientious she is, I'm sure she'll have finished already.",
            alt: "[真面目|まじめ] な [彼女|かのじょ] の {こと だ から}、 きっと もう [終|お]わって いる だろう。",
          },
          {
            jp: "[優|やさ]しい [森|もり]-[先生|せんせい] の {こと だ から}、 [許|ゆる]して くれる と [思|おも]う よ。",
            en: "You know how kind Mori-sensei is, so I think you'll be forgiven.",
            alt: "[優|やさ]しい [森|もり]-[先生|せんせい] の {こと です から}、 [許|ゆる]して くれる と [思|おも]います よ。",
          },
        ],
      },
      { type: "heading", text: "A pair, a group or a place" },
      {
        type: "examples",
        items: [
          {
            jp: "あの [二人|ふたり] の {こと です から}、 [今|いま] も どこ か で [話|はな]して いる でしょう。",
            en: "Knowing those two, they're probably still talking somewhere even now.",
            alt: "あの [二人|ふたり] の {こと だ から}、 [今|いま] も どこ か で [話|はな]して いる だろう。",
          },
          {
            jp: "いつも [混|こ]んで いる あの [店|みせ] の {こと だ から}、 [予約|よやく] した ほう が いい よ。",
            en: "You know how that place is always packed, so you'd better book.",
            alt: "いつも [混|こ]んで いる あの [店|みせ] の {こと です から}、 [予約|よやく] した ほう が いい です よ。",
          },
          {
            jp: "あの [強|つよ]い チーム の {こと だ から}、 [今年|ことし] も [勝|か]つ に [違|ちが]い ない。",
            en: "Knowing how strong that team is, they're bound to win this year too.",
            alt: "あの [強|つよ]い チーム の {こと です から}、 [今年|ことし] も [勝|か]つ に [違|ちが]い ありません。",
          },
        ],
      },
      {
        type: "pair",
        title: "From character, or from evidence",
        a: { jp: "[彼|かれ] の {こと だ から}、 もう [駅|えき] に [着|つ]いて いる だろう。", en: "Knowing him, he's probably at the station already." },
        b: { jp: "[靴|くつ] が ない {こと から}、 もう [出|で]かけた と [分|わ]かった。", en: "From the fact that his shoes were gone, I could tell he'd already left." },
        diff: "Two different sentences on purpose. ことだから follows a person and guesses from what he's always like; ことから follows a fact and concludes from it.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "の before こと",
        text: "✗ [母|はは]だことだから、[心配|しんぱい]しているだろう ✓ [母|はは]のことだから、[心配|しんぱい]しているだろう. The person joins on with の. And keep it for people you and your listener both know: it means nothing about someone you've only just met.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "[健太|けんた]-くん、 [遅|おそ]い ね。", en: "Kenta's late, isn't he?" },
          { speaker: "Mika", jp: "[健太|けんた]-くん の {こと だ から}、 まだ [寝|ね]て いる ん じゃ ない？", en: "Knowing Kenta, he'll still be asleep, won't he?" },
          { speaker: "Aya", jp: "[電話|でんわ] して みる？", en: "Shall we try ringing him?" },
          { speaker: "Mika", jp: "うん。 たぶん [出|で]ない けど ね。", en: "Yeah. He probably won't pick up, though." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With ことだから (use [妹|いもうと]): “Knowing my little sister, she'll have eaten them all by now”: ＿、もう[全部|ぜんぶ][食|た]べただろう。",
            answers: ["[妹|いもうと] の こと だ から", "[私|わたし] の [妹|いもうと] の こと だ から", "うち の [妹|いもうと] の こと だ から"],
            explanation: "Person + の + ことだから, then your guess.",
          },
          {
            prompt: "Polite, with ことですから (use あの[人|ひと]): “Knowing that person, I'm sure there'll be a reply soon”: ＿、きっとすぐ[返事|へんじ]が[来|く]るでしょう。",
            answers: ["あの [人|ひと] の こと です から"],
            explanation: "あの[人|ひと]の + ことですから.",
          },
          {
            prompt: "ことだから or ことから? “It's called Cat Town, from the fact that there are lots of cats”: [猫|ねこ]が[多|おお]い＿、「ねこの[町|まち]」と[呼|よ]ばれている。",
            answers: ["こと から"],
            explanation: "A fact (there are lots of cats) comes before it, not a person: ことから.",
          },
          {
            prompt: "Fill in the particle: “Knowing him, he won't give up”: [彼|かれ]＿ことだから、[諦|あきら]めないだろう。",
            answers: ["の"],
            explanation: "A person joins on to ことだから with の.",
          },
          {
            prompt: "Fix it, keeping ことだから (“Knowing my grandmother, she's probably made too much again”): [祖母|そぼ]なことだから、また[作|つく]りすぎただろう。",
            answers: ["[祖母|そぼ] の こと だ から、 また [作|つく]りすぎた だろう。"],
            explanation: "A noun takes の, not な, before こと.",
          },
        ],
      },
    ],
  },
  {
    slug: "dake-atte",
    title: "Just what you'd expect: さすが, だけあって and だけに",
    mark: "さすが・だけあって",
    summary: "Praise someone or something for living up to its name, and say that a fact makes you feel something all the more.",
    source: "Bunpro, “さすが”, “だけあって”, “だけのことはある” and “だけに”; JLPT Sensei, “だけあって”, “だけに” and “だけのことはある”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "**だけあって** and **だけのことはある** say that something lives up to what it is (“as you'd expect of …”, “worth every yen”), often with **さすが** in front, while **だけに** can say that and also “all the more because”.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Verb, plain form", "[住|す]んで いた だけ あって"],
          ["い-adjective", "[高|たか]い だけ の こと は ある"],
          ["な-adjective + な", "[好|す]き な だけ あって"],
          ["Noun", "[医者|いしゃ] だけ に"],
          ["さすが + noun", "さすが プロ"],
        ],
      },
      {
        type: "text",
        text: "This だけ is “to the extent that”, not “only”. A だけあって B: the result B is just what A deserves, so B is something you can already see, usually something good. Don't follow it with a guess about the future, a wish or a request. だけのことはある closes a sentence with the same idea, and people shorten it to だけある. さすが is the word of admiration that goes with both, or stands alone. さすがに, as an adverb, can also mean “even so, you'd expect that much”: さすがに[疲|つか]れた (even I was tired by then).",
      },
      {
        type: "text",
        text: "だけに has two uses. The first is like だけあって: A is so, and B naturally follows, for good or bad. The second is its own: because A is so, B is felt **all the more** strongly than usual, as when you'd hoped for something and it failed. だけあって can't do that job.",
      },
      { type: "link", href: "/learn/n5-essentials/dake-shika", label: "だけ", text: "Only: the everyday だけ." },
      { type: "link", href: "/learn/n3-reasons/wake-da", label: "わけだ", text: "No wonder: the reason, without the praise." },
      { type: "heading", text: "さすが: that's … for you" },
      {
        type: "examples",
        items: [
          {
            jp: "{さすが} プロ です ね。 [歌|うた] が とても [上手|じょうず] です。",
            en: "That's a professional for you. What a wonderful singer.",
            alt: "{さすが} プロ だ ね。 [歌|うた] が とても [上手|じょうず] だ。",
          },
          {
            jp: "{さすが} [田中|たなか]-さん、 よく [知|し]って います ね。",
            en: "I'd expect no less of you, Tanaka-san. You really know your stuff.",
            alt: "{さすが} [田中|たなか]-さん、 よく [知|し]って いる ね。",
          },
          {
            jp: "[速|はや]い！ {さすが} [日本|にほん] の [電車|でんしゃ] だ ね。",
            en: "It's fast! That's Japanese trains for you.",
            alt: "[速|はや]い です ね！ {さすが} [日本|にほん] の [電車|でんしゃ] です ね。",
          },
          {
            jp: "[十時間|じゅうじかん] も [歩|ある]いて、 {さすが に} [疲|つか]れました。",
            en: "I walked for ten hours, and by then even I was tired.",
            alt: "[十時間|じゅうじかん] も [歩|ある]いて、 {さすが に} [疲|つか]れた。",
          },
        ],
      },
      { type: "heading", text: "だけあって: as you'd expect of" },
      {
        type: "examples",
        items: [
          {
            jp: "さすが [高|たか]い {だけ あって}、 この かばん は [軽|かる]くて [使|つか]いやすい です。",
            en: "This bag is light and easy to use, just as you'd expect at that price.",
            alt: "さすが [高|たか]い {だけ あって}、 この かばん は [軽|かる]くて [使|つか]いやすい。",
          },
          {
            jp: "さすが [十年|じゅうねん] も [日本|にほん] に [住|す]んで いた {だけ あって}、 [彼|かれ] は [日本語|にほんご] が [上手|じょうず] だ。",
            en: "He lived in Japan for ten years, and it shows: his Japanese is excellent.",
            alt: "さすが [十年|じゅうねん] も [日本|にほん] に [住|す]んで いた {だけ あって}、 [彼|かれ] は [日本語|にほんご] が [上手|じょうず] です。",
          },
          {
            jp: "[京都|きょうと] で [一番|いちばん] [有名|ゆうめい] な お[寺|てら] {だけ あって}、 いつも [人|ひと] が いっぱい です。",
            en: "It's the most famous temple in Kyoto, so as you'd expect it's always full of people.",
            alt: "[京都|きょうと] で [一番|いちばん] [有名|ゆうめい] な お[寺|てら] {だけ あって}、 いつも [人|ひと] が いっぱい だ。",
          },
          {
            jp: "さすが [電車|でんしゃ] が [好|す]き な {だけ あって}、 [弟|おとうと] は [駅|えき] の [名前|なまえ] を [全部|ぜんぶ] [覚|おぼ]えて いる。",
            en: "My little brother loves trains, and it shows: he knows the name of every station.",
            alt: "さすが [電車|でんしゃ] が [好|す]き な {だけ あって}、 [弟|おとうと] は [駅|えき] の [名前|なまえ] を [全部|ぜんぶ] [覚|おぼ]えて います。",
          },
        ],
      },
      { type: "heading", text: "だけのことはある: it lives up to it" },
      {
        type: "examples",
        items: [
          {
            jp: "[静|しず]か で きれい だ し、 この ホテル は [高|たか]い {だけ の こと は ある} ね。",
            en: "It's quiet and clean. This hotel's worth what it costs.",
            alt: "[静|しず]か で きれい です し、 この ホテル は [高|たか]い {だけ の こと は あります} ね。",
          },
          {
            jp: "[彼女|かのじょ] の [英語|えいご] は [素晴|すば]らしい。 イギリス に [留学|りゅうがく] した {だけ の こと は ある}。",
            en: "Her English is superb. You can tell she studied in Britain.",
            alt: "[彼女|かのじょ] の [英語|えいご] は [素晴|すば]らしい です。 イギリス に [留学|りゅうがく] した {だけ の こと は あります}。",
          },
          {
            jp: "きれい な [写真|しゃしん] です ね。 さすが プロ {だけ の こと は あります}。",
            en: "What beautiful photos. That's just what you'd expect of a professional.",
            alt: "きれい な [写真|しゃしん] だ ね。 さすが プロ {だけ の こと は ある}。",
          },
          {
            jp: "ここ の ラーメン、 おいしい ね。 [有名|ゆうめい] な {だけ の こと は ある} よ。",
            en: "The ramen here's good. It lives up to its reputation.",
            alt: "ここ の ラーメン、 おいしい です ね。 [有名|ゆうめい] な {だけ の こと は あります} よ。",
          },
        ],
      },
      { type: "heading", text: "だけに: as you'd expect" },
      {
        type: "examples",
        items: [
          {
            jp: "さすが [医者|いしゃ] {だけ に}、 [森|もり]-さん は [薬|くすり] の [名前|なまえ] を よく [知|し]って います。",
            en: "As you'd expect of a doctor, Mori-san knows the names of medicines well.",
            alt: "さすが [医者|いしゃ] {だけ に}、 [森|もり]-さん は [薬|くすり] の [名前|なまえ] を よく [知|し]って いる。",
          },
          {
            jp: "さすが [冬|ふゆ] の [北海道|ほっかいどう] {だけ に}、 [朝|あさ] は とても [寒|さむ]い。",
            en: "This is Hokkaido in winter, so as you'd expect the mornings are very cold.",
            alt: "さすが [冬|ふゆ] の [北海道|ほっかいどう] {だけ に}、 [朝|あさ] は とても [寒|さむ]い です。",
          },
          {
            jp: "[週末|しゅうまつ] {だけ に}、 [映画館|えいがかん] は [混|こ]んで いた。",
            en: "It was the weekend, so naturally the cinema was crowded.",
            alt: "[週末|しゅうまつ] {だけ に}、 [映画館|えいがかん] は [混|こ]んで いました。",
          },
          {
            jp: "[急|きゅう] な [話|はなし] {だけ に}、 みんな [困|こま]って います。",
            en: "It came up suddenly, so naturally everyone's at a loss.",
            alt: "[急|きゅう] な [話|はなし] {だけ に}、 みんな [困|こま]って いる。",
          },
        ],
      },
      { type: "heading", text: "だけに: all the more because" },
      {
        type: "examples",
        items: [
          {
            jp: "[期待|きたい] して いた {だけ に}、 [負|ま]けた の は とても [残念|ざんねん] だ。",
            en: "We'd had such high hopes, which makes losing all the more of a shame.",
            alt: "[期待|きたい] して いた {だけ に}、 [負|ま]けた の は とても [残念|ざんねん] です。",
          },
          {
            jp: "[何度|なんど] も [失敗|しっぱい] した {だけ に}、 [合格|ごうかく] できて [本当|ほんとう] に うれしい です。",
            en: "Having failed so many times, I'm all the happier to have passed.",
            alt: "[何度|なんど] も [失敗|しっぱい] した {だけ に}、 [合格|ごうかく] できて [本当|ほんとう] に うれしい。",
          },
          {
            jp: "いつも [元気|げんき] な [人|ひと] {だけ に}、 [入院|にゅういん] した と [聞|き]いて [驚|おどろ]いた。",
            en: "He's always so full of life that hearing he was in hospital was all the more of a shock.",
            alt: "いつも [元気|げんき] な [人|ひと] {だけ に}、 [入院|にゅういん] した と [聞|き]いて [驚|おどろ]きました。",
          },
          {
            jp: "[初|はじ]めて の [子供|こども] {だけ に}、 [両親|りょうしん] は とても [心配|しんぱい] して います。",
            en: "It's their first child, so the parents worry all the more.",
            alt: "[初|はじ]めて の [子供|こども] {だけ に}、 [両親|りょうしん] は とても [心配|しんぱい] して いる。",
          },
        ],
      },
      {
        type: "pair",
        title: "It lived up to it, or it hurt all the more",
        a: { jp: "[有名|ゆうめい] な [店|みせ] {だけ あって}、 とても おいしかった。", en: "It's a famous place, and it lived up to its name: the food was really good." },
        b: { jp: "[有名|ゆうめい] な [店|みせ] {だけ に}、 おいしくなくて びっくり した。", en: "It's such a famous place that I was all the more surprised when the food wasn't good." },
        diff: "The endings differ to fit. だけあって needs a result that matches the name. だけに can take a result that doesn't, and says the name made it hit harder.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "All the more is だけに",
        text: "✗ [期待|きたい]していただけあって、[残念|ざんねん]だった ✓ [期待|きたい]していただけに、[残念|ざんねん]だった. Being let down isn't living up to anything. When a fact makes a feeling stronger, use だけに.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "この [店|みせ] の すし、 [本当|ほんとう] に おいしい！", en: "The sushi here's really good!" },
          { speaker: "Kenta", jp: "{さすが} [東京|とうきょう] で [一番|いちばん] [高|たか]い [店|みせ] だ ね。", en: "That's the most expensive place in Tokyo for you." },
          { speaker: "Aya", jp: "え、 [一番|いちばん] [高|たか]い の？ お[金|かね]、 [足|た]りる かな。", en: "Wait, the most expensive? I wonder if we've got enough money." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With だけあって (use [歌手|かしゅ]): “She's a singer, and you can tell: she has a lovely voice”: ＿、[声|こえ]がきれいだ。",
            answers: ["[歌手|かしゅ] だけ あって", "さすが [歌手|かしゅ] だけ あって"],
            explanation: "A noun goes straight before だけあって.",
          },
          {
            prompt: "Casual, ending in だけのことはある (use [練習|れんしゅう]する): “You were great! All that practice shows”: [上手|じょうず]だったね。たくさん＿。",
            answers: ["[練習|れんしゅう] した だけ の こと は ある", "[練習|れんしゅう] を した だけ の こと は ある", "[練習|れんしゅう] して いた だけ の こと は ある", "[練習|れんしゅう] して きた だけ の こと は ある", "[練習|れんしゅう] した だけ の こと は ある ね", "[練習|れんしゅう] した だけ の こと は ある よ", "[練習|れんしゅう] を した だけ の こと は ある ね", "[練習|れんしゅう] を した だけ の こと は ある よ", "[練習|れんしゅう] して いた だけ の こと は ある ね", "[練習|れんしゅう] して いた だけ の こと は ある よ", "[練習|れんしゅう] して きた だけ の こと は ある ね", "[練習|れんしゅう] して きた だけ の こと は ある よ"],
            explanation: "A plain form + だけのことはある: the result is what the practice deserves.",
          },
          {
            prompt: "だけあって or だけに? “It was my last match, so losing hurt all the more”: [最後|さいご]の[試合|しあい]＿、[負|ま]けて[悲|かな]しかった。",
            answers: ["だけ に"],
            explanation: "A feeling made stronger by the fact: だけに.",
          },
          {
            prompt: "The word of admiration that opens it: “That's a teacher for you: so easy to follow!”: ＿[先生|せんせい]、[説明|せつめい]が[分|わ]かりやすい！",
            answers: ["さすが", "さすが は"],
            explanation: "さすが + noun: just what you'd expect of a teacher. (さすがは[先生|せんせい] is said too.)",
          },
          {
            prompt: "Fix it, keeping だけあって (“As you'd expect of a new building, it's clean”): [新|あたら]しいのだけあって、この[建物|たてもの]はきれいだ。",
            answers: ["[新|あたら]しい だけ あって、 この [建物|たてもの] は きれい だ。"],
            explanation: "An い-adjective goes straight before だけ, with no の.",
          },
        ],
      },
    ],
  },
  {
    slug: "bakari-ni",
    title: "All because of that, and perhaps because: ばかりに and せいか",
    mark: "ばかりに・せいか",
    summary: "Blame one thing for everything that went wrong, or guess at a cause you aren't sure of.",
    source: "Bunpro, “ばかりに”; JLPT Sensei, “ばかりに” and “せいか”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N3", "JLPT Sensei lists ばかりに at N2."),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **ばかりに** picks out one thing as the cause of a bad result (“all because …”), and **せいか** offers a cause you aren't sure of (“perhaps because …”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "ばかりに", "せいか"],
        rows: [
          ["Verb, plain form", "[言|い]った ばかり に", "[飲|の]みすぎた せい か"],
          ["い-adjective, ない", "お[金|かね] が ない ばかり に", "[暑|あつ]い せい か"],
          ["な-adjective + な", "[下手|へた] な ばかり に", "[静|しず]か な せい か"],
          ["Noun", "[外国人|がいこくじん] で ある ばかり に", "[雨|あめ] の せい か"],
        ],
      },
      {
        type: "text",
        text: "ばかり is “nothing but”: this one thing, often a small one, and it led to all that. There's regret or a grievance in it, and what follows is a bad result that has happened or is the case, not a request or a plan. After たい it says how badly someone wanted something: [会|あ]いたいばかりに (wanting so much to see her). It isn't たばかり, “only just”, which has no に like this.",
      },
      {
        type: "text",
        text: "せいか is せい, “fault”, plus the か of not being sure. Because it's only a guess, it blames less than せいで, and the result can be good, bad or neither. からか, ためか and のか say nearly the same. [気|き]のせいか is a set phrase: “perhaps I'm imagining it, but …”.",
      },
      { type: "link", href: "/learn/n3-reasons/okage-sei", label: "せいで", text: "It's the fault of: a cause you're sure of." },
      { type: "link", href: "/learn/n4-plans/ta-bakari", label: "たばかり", text: "Only just done." },
      { type: "heading", text: "ばかりに: all because" },
      {
        type: "examples",
        items: [
          {
            jp: "[本当|ほんとう] の こと を [言|い]った {ばかり に}、 [友達|ともだち] を なくして しまった。",
            en: "All because I told the truth, I ended up losing a friend.",
            alt: "[本当|ほんとう] の こと を [言|い]った {ばかり に}、 [友達|ともだち] を なくして しまいました。",
          },
          {
            jp: "[五分|ごふん] [寝坊|ねぼう] した {ばかり に}、 [飛行機|ひこうき] に [乗|の]れません でした。",
            en: "All because I overslept by five minutes, I missed my flight.",
            alt: "[五分|ごふん] [寝坊|ねぼう] した {ばかり に}、 [飛行機|ひこうき] に [乗|の]れなかった。",
          },
          {
            jp: "お[金|かね] が ない {ばかり に}、 [留学|りゅうがく] を [諦|あきら]めた。",
            en: "All for lack of money, I gave up on studying abroad.",
            alt: "お[金|かね] が ない {ばかり に}、 [留学|りゅうがく] を [諦|あきら]めました。",
          },
          {
            jp: "[字|じ] が [下手|へた] な {ばかり に}、 いつも [名前|なまえ] を [間違|まちが]えられる。",
            en: "Just because my handwriting's bad, people are always getting my name wrong.",
            alt: "[字|じ] が [下手|へた] な {ばかり に}、 いつも [名前|なまえ] を [間違|まちが]えられます。",
          },
          {
            jp: "[外国人|がいこくじん] で ある {ばかり に}、 [部屋|へや] を [貸|か]して もらえません でした。",
            en: "Just because I'm a foreigner, they wouldn't rent me the flat.",
            alt: "[外国人|がいこくじん] で ある {ばかり に}、 [部屋|へや] を [貸|か]して もらえなかった。",
          },
        ],
      },
      { type: "heading", text: "せいか: perhaps because" },
      {
        type: "examples",
        items: [
          {
            jp: "[昨日|きのう] [飲|の]みすぎた {せい} か、 [頭|あたま] が [痛|いた]い です。",
            en: "My head hurts, perhaps because I drank too much yesterday.",
            alt: "[昨日|きのう] [飲|の]みすぎた {せい} か、 [頭|あたま] が [痛|いた]い。",
          },
          {
            jp: "[雨|あめ] の {せい} か、 [今日|きょう] は お[客|きゃく]さん が [少|すく]ない。",
            en: "Perhaps it's the rain, but there aren't many customers today.",
            alt: "[雨|あめ] の {せい} か、 [今日|きょう] は お[客|きゃく]さん が [少|すく]ない です。",
          },
          {
            jp: "[暑|あつ]い {せい} か、 [犬|いぬ] が ご[飯|はん] を [食|た]べない ん です。",
            en: "The dog isn't eating, perhaps because it's hot.",
            alt: "[暑|あつ]い {せい} か、 [犬|いぬ] が ご[飯|はん] を [食|た]べない ん だ。",
          },
          {
            jp: "[部屋|へや] が [静|しず]か な {せい} か、 よく [眠|ねむ]れた。",
            en: "Perhaps because the room was quiet, I slept well.",
            alt: "[部屋|へや] が [静|しず]か な {せい} か、 よく [眠|ねむ]れました。",
          },
          {
            jp: "[気|き] の {せい} か、 [誰|だれ] か の [声|こえ] が [聞|き]こえた。",
            en: "Perhaps I imagined it, but I heard someone's voice.",
            alt: "[気|き] の {せい} か、 [誰|だれ] か の [声|こえ] が [聞|き]こえました。",
          },
        ],
      },
      {
        type: "pair",
        title: "Sure of the cause, or not",
        a: { jp: "[薬|くすり] を [飲|の]んだ {せい で}、 [眠|ねむ]い。", en: "I'm sleepy because of the medicine I took." },
        b: { jp: "[薬|くすり] を [飲|の]んだ {せい か}、 [眠|ねむ]い。", en: "I'm sleepy, perhaps because of the medicine I took." },
        diff: "One kana apart. せいで says it is the medicine's fault; せいか only wonders whether it is.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Only bad results after ばかりに",
        text: "✗ [毎日|まいにち][練習|れんしゅう]したばかりに、[上手|じょうず]になった ✓ [毎日|まいにち][練習|れんしゅう]したおかげで、[上手|じょうず]になった. ばかりに is for something you regret. A good result takes おかげで, or から if you're just giving the reason.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "どう した の？ [元気|げんき] が ない ね。", en: "What's wrong? You're not very lively." },
          { speaker: "Tom", jp: "[窓|まど] を [開|あ]けて [寝|ね]た {ばかり に}、 [風邪|かぜ] を [引|ひ]いちゃった。", en: "All because I slept with the window open, I've gone and caught a cold." },
          { speaker: "Mika", jp: "[最近|さいきん] [急|きゅう] に [寒|さむ]く なった {せい} か、 [風邪|かぜ] の [人|ひと] が [多|おお]い ね。", en: "Lots of people have colds, perhaps because it's turned cold so suddenly." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With ばかりに (use [忘|わす]れる): “All because I forgot my key, I couldn't get into the house until morning”: [鍵|かぎ]を＿、[朝|あさ]まで[家|いえ]に[入|はい]れなかった。",
            answers: ["[忘|わす]れた ばかり に", "[忘|わす]れて しまった ばかり に", "[忘|わす]れちゃった ばかり に"],
            explanation: "One slip, た form + ばかりに, and a bad result.",
          },
          {
            prompt: "With せいか (use [風|かぜ]): “Perhaps because of the wind, the train is late”: ＿、[電車|でんしゃ]が[遅|おく]れている。",
            answers: ["[風|かぜ] の せい か"],
            explanation: "A noun takes の before せい.",
          },
          {
            prompt: "せいか or せいで? You're sure of the cause: “The planes stopped because of the heavy snow”: [大雪|おおゆき]の＿、[飛行機|ひこうき]が[止|と]まった。",
            answers: ["せい で"],
            explanation: "No doubt about it: せいで.",
          },
          {
            prompt: "ばかりに or おかげで? “Thanks to my friend helping me, I finished early”: [友達|ともだち]が[手伝|てつだ]ってくれた＿、[早|はや]く[終|お]わった。",
            answers: ["おかげ で"],
            explanation: "A good result, so おかげで.",
          },
          {
            prompt: "Fix it, keeping せいか (“Perhaps because I was tired, I slept till noon”): [疲|つか]れていたのせいか、[昼|ひる]まで[寝|ね]てしまった。",
            answers: ["[疲|つか]れて いた せい か、 [昼|ひる] まで [寝|ね]て しまった。"],
            explanation: "Only a noun takes の. A verb's plain form goes straight before せい.",
          },
        ],
      },
    ],
  },
  {
    slug: "ni-tsuki",
    title: "Reading notices: につき and にて",
    mark: "につき・にて",
    summary: "Read the “owing to” and “at” of shop doors, station notices and invitations.",
    source: "Bunpro, “につき” and “にて”; JLPT Sensei, “につき” and “にて”",
    register: "polite",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "In notices and formal letters, a noun + **につき** gives the reason (“owing to …”), and a noun + **にて** says where, how or when something ends (“at”, “by”): they're the written cousins of ので and で.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Pattern", "Before it", "Example"],
        rows: [
          ["につき: the reason", "Noun", "[工事中|こうじちゅう] につき"],
          ["にて: the place", "Noun", "[教室|きょうしつ] にて"],
          ["にて: the means", "Noun", "メール にて"],
          ["にて: the time it ends", "Time", "[九時|くじ] にて"],
        ],
      },
      {
        type: "text",
        text: "につき follows a noun directly, with no の or な, and the notice then says what the shop, station or office is doing about it, or what it asks of you. You read it; you hardly ever say it. Talking to someone, use なので or だから, and in ordinary writing のため.",
      },
      {
        type: "text",
        text: "にて does the work of で in announcements, invitations, tickets and business email. In conversation it sounds like a notice being read out, so say で.",
      },
      { type: "link", href: "/learn/n3-reasons/tame-ni", label: "ため", text: "Because of: the reason in ordinary writing." },
      { type: "link", href: "/learn/n3-more/ni-oite", label: "において", text: "The other formal “in, at”, for essays and speeches." },
      { type: "heading", text: "につき: owing to" },
      {
        type: "examples",
        items: [
          {
            jp: "[工事中|こうじちゅう] に{つき}、 この [橋|はし] は [渡|わた]れません。",
            en: "Owing to construction work, this bridge cannot be crossed.",
            note: "Telling a friend: [工事中|こうじちゅう]だから、[渡|わた]れないよ.",
          },
          {
            jp: "[本日|ほんじつ] は [定休日|ていきゅうび] に{つき}、 お[休|やす]み させて いただきます。",
            en: "We are closed today, this being our regular day off.",
            note: "On a shop door.",
          },
          { jp: "[台風|たいふう] に{つき}、 [本日|ほんじつ] の [営業|えいぎょう] は [三時|さんじ] まで と いたします。", en: "Owing to the typhoon, we are open only until three today." },
          {
            jp: "[好評|こうひょう] に{つき}、 [冬|ふゆ] の メニュー を [来月|らいげつ] まで [続|つづ]けます。",
            en: "By popular demand, we are keeping our winter menu until next month.",
            note: "[好評|こうひょう]につき (“as it's been so well received”) is a set phrase in advertising.",
          },
        ],
      },
      { type: "heading", text: "にて: at, by" },
      {
        type: "examples",
        items: [
          { jp: "[発表|はっぴょう] は [二階|にかい] の [教室|きょうしつ] {にて} [行|おこな]います。", en: "The presentations will be held in the classroom on the second floor." },
          {
            jp: "[結果|けっか] は メール {にて} ご[連絡|れんらく] いたします。",
            en: "We will let you know the result by email.",
            note: "To a friend: メールで[連絡|れんらく]するね.",
          },
          { jp: "[本日|ほんじつ] の [営業|えいぎょう] は [九時|くじ] {にて} [終了|しゅうりょう] いたします。", en: "Today's business ends at nine." },
          {
            jp: "[駅|えき] の [改札|かいさつ] [前|まえ] {にて} お[待|ま]ち して おります。",
            en: "I will be waiting for you in front of the station ticket gates.",
            note: "In a business email. Out loud, で is more natural.",
          },
        ],
      },
      {
        type: "pair",
        title: "On the sign, or out loud",
        a: { jp: "[工事中|こうじちゅう] に{つき}、 ご[注意|ちゅうい] ください。", en: "Caution: construction work in progress. (on a sign)" },
        b: { jp: "[工事中|こうじちゅう] {な ので}、 [気|き] を つけて ください ね。", en: "There's construction work going on, so do be careful. (said to someone)" },
        diff: "The same message. The sign uses につき and a formal request; a person uses なので and everyday words.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Nouns only",
        text: "✗ [雨|あめ]が[降|ふ]っているにつき、[試合|しあい]は[中止|ちゅうし]です ✓ [雨|あめ]につき、[試合|しあい]は[中止|ちゅうし]です. につき follows a noun, never a verb or an adjective. And it isn't について, “about”.",
      },
      {
        type: "callout",
        kind: "culture",
        title: "At the shop door",
        text: "Notices squeeze a reason into a noun or two and add につき, so once you know it you can read most of what's stuck to a shop door. The other half is often させていただきます, which is polite for “we're going to”: お[休|やす]みさせていただきます just means “we're closed”.",
      },
      {
        type: "callout",
        kind: "tip",
        title: "After a number: per",
        text: "After a number of people, hours or things, につき means “per” or “for each”: お[一人|ひとり]につき[二枚|にまい]まで (no more than two per person), [一時間|いちじかん]につき[三百円|さんびゃくえん] (300 yen an hour).",
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "On a restaurant door, with につき (use [準備中|じゅんびちゅう]): “We are getting ready, so please wait a little longer”: ただいま＿、もう[少|すこ]しお[待|ま]ちください。",
            answers: ["[準備中|じゅんびちゅう] につき"],
            explanation: "The noun goes straight before につき.",
          },
          {
            prompt: "In an invitation, with the two-kana written form of で: “The wedding will be held at a hotel in Kyoto”: [結婚式|けっこんしき]は[京都|きょうと]のホテル＿[行|おこな]います。",
            answers: ["にて"],
            explanation: "にて is the written で, here for the place.",
          },
          {
            prompt: "につき or について? “I read a book about Japanese history”: [日本|にほん]の[歴史|れきし]＿の[本|ほん]を[読|よ]んだ。",
            answers: ["について"],
            explanation: "“About” is について. につき gives a reason in a notice.",
          },
          {
            prompt: "On a school notice, with につき (use [大雪|おおゆき]): “Owing to the heavy snow, there are no classes today”: ＿、[本日|ほんじつ]の[授業|じゅぎょう]はありません。",
            answers: ["[大雪|おおゆき] につき"],
            explanation: "[大雪|おおゆき] + につき, with nothing between them.",
          },
          {
            prompt: "The notice says チケットは[駅|えき]にて[買|か]えます. Tell a friend, with an everyday particle: チケットは[駅|えき]＿[買|か]えるよ。",
            answers: ["で"],
            explanation: "In conversation, にて is just で.",
          },
        ],
      },
    ],
  },
  {
    slug: "kikkake",
    title: "What set it off: をきっかけに and をけいきに",
    mark: "きっかけ・[契機|けいき]",
    summary: "Say what got you started on something, or what set a change going.",
    source: "Bunpro, “きっかけ” and “を契機に”; JLPT Sensei, “がきっかけで / をきっかけに” and “を契機に”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "**をきっかけに** names the event that set something new going (“that was what got me into it”), and **を[契機|けいき]に** is its formal, written version, for turning points.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "Example"],
        rows: [
          ["Noun + をきっかけに", "[旅行|りょこう] を きっかけ に"],
          ["Noun + がきっかけで", "アニメ が きっかけ で"],
          ["Verb た form + の + をきっかけに", "[生|う]まれた の を きっかけ に"],
          ["Verb た form + の + を[契機|けいき]に", "[駅|えき] が できた の を [契機|けいき] に"],
          ["Noun + を[契機|けいき]に", "[地震|じしん] を [契機|けいき] に"],
        ],
      },
      {
        type: "text",
        text: "きっかけ is a noun, “the thing that set it off”: a chance, a trigger, an occasion. So you can also ask about it: きっかけは[何|なん]ですか？ (what got you started?). What follows is a new start or a change that people made or that came about afterwards, not the direct effect of the event. をきっかけにして and をきっかけとして are longer forms of the same thing.",
      },
      {
        type: "text",
        text: "を[契機|けいき]に belongs to the news, company history and essays, and suits bigger events: a law, an accident, a marriage. を[契機|けいき]として is used too. In conversation, say きっかけ.",
      },
      { type: "link", href: "/learn/n3-reasons/ni-yotte", label: "によって", text: "Because of, by means of: a direct cause." },
      { type: "heading", text: "きっかけ: what got it started" },
      {
        type: "examples",
        items: [
          {
            jp: "[京都|きょうと] [旅行|りょこう] を {きっかけ} に、 [日本語|にほんご] の [勉強|べんきょう] を [始|はじ]めました。",
            en: "A trip to Kyoto was what got me started on Japanese.",
            alt: "[京都|きょうと] [旅行|りょこう] を {きっかけ} に、 [日本語|にほんご] の [勉強|べんきょう] を [始|はじ]めた。",
          },
          {
            jp: "アニメ が {きっかけ} で、 [日本|にほん] が [好|す]き に なった。",
            en: "Anime was what got me into Japan.",
            alt: "アニメ が {きっかけ} で、 [日本|にほん] が [好|す]き に なりました。",
          },
          {
            jp: "[子供|こども] が [生|う]まれた の を {きっかけ} に、 タバコ を やめた。",
            en: "Our child being born was what got me to give up smoking.",
            alt: "[子供|こども] が [生|う]まれた の を {きっかけ} に、 タバコ を やめました。",
          },
          {
            jp: "お[二人|ふたり] が [知|し]り[合|あ]った {きっかけ} は [何|なん] です か？",
            en: "What was it that brought you two together?",
            alt: "[二人|ふたり] が [知|し]り[合|あ]った {きっかけ} は [何|なに]？",
          },
          {
            jp: "[友達|ともだち] の [一言|ひとこと] が {きっかけ} で、 [毎朝|まいあさ] [走|はし]る よう に なりました。",
            en: "One remark from a friend was what got me running every morning.",
            alt: "[友達|ともだち] の [一言|ひとこと] が {きっかけ} で、 [毎朝|まいあさ] [走|はし]る よう に なった。",
          },
        ],
      },
      { type: "heading", text: "[契機|けいき]: a turning point, in writing" },
      {
        type: "examples",
        items: [
          {
            jp: "[地震|じしん] を {[契機|けいき]} に、 [建物|たてもの] に[関|かん]する [法律|ほうりつ] が [厳|きび]しく なった。",
            en: "The earthquake was the turning point after which building laws became stricter.",
            alt: "[地震|じしん] を {[契機|けいき]} に、 [建物|たてもの] に[関|かん]する [法律|ほうりつ] が [厳|きび]しく なりました。",
          },
          {
            jp: "[駅|えき] が できた の を {[契機|けいき]} に、 この [町|まち] は [大|おお]きく [変|か]わりました。",
            en: "The opening of the station was the turning point, and this town changed greatly.",
            alt: "[駅|えき] が できた の を {[契機|けいき]} に、 この [町|まち] は [大|おお]きく [変|か]わった。",
          },
          {
            jp: "[結婚|けっこん] を {[契機|けいき]} に、 [彼|かれ] は [会社|かいしゃ] を [辞|や]めて [店|みせ] を [始|はじ]めた。",
            en: "Marriage was the turning point at which he left his company and started a shop.",
            alt: "[結婚|けっこん] を {[契機|けいき]} に、 [彼|かれ] は [会社|かいしゃ] を [辞|や]めて [店|みせ] を [始|はじ]めました。",
          },
          {
            jp: "[事故|じこ] を {[契機|けいき]} として、 [会社|かいしゃ] は [運転|うんてん] の ルール を [変|か]えました。",
            en: "The accident prompted the company to change its rules on driving.",
            alt: "[事故|じこ] を {[契機|けいき]} として、 [会社|かいしゃ] は [運転|うんてん] の ルール を [変|か]えた。",
          },
        ],
      },
      {
        type: "pair",
        title: "A direct cause, or a new start",
        a: { jp: "[雪|ゆき] の [事故|じこ] {によって}、 [電車|でんしゃ] が [止|と]まった。", en: "The trains were stopped by an accident in the snow." },
        b: { jp: "[雪|ゆき] の [事故|じこ] を {きっかけ} に、 [車|くるま] に [乗|の]らなく なった。", en: "An accident in the snow was what made me stop driving." },
        diff: "Two different results on purpose. によって gives the direct cause of what happened. をきっかけに names the event after which something new began.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Not for a plain effect",
        text: "✗ [雨|あめ]をきっかけに、[服|ふく]がぬれた ✓ [雨|あめ]で[服|ふく]がぬれた. Getting wet is what rain does, not something it started. をきっかけに needs a new habit, plan or change after it.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "[山田|やまだ]-さん は いつ から ピアノ を [習|なら]って いる ん です か？", en: "How long have you been learning the piano, Yamada-san?" },
          { speaker: "Yamada", jp: "[去年|きょねん] から です。 [娘|むすめ] が [習|なら]い[始|はじ]めた の が {きっかけ} で、 [私|わたし] も [始|はじ]めました。", en: "Since last year. My daughter taking it up was what got me started too." },
          { speaker: "Aya", jp: "[一緒|いっしょ] に [弾|ひ]ける の は いい です ね。", en: "It must be nice to be able to play together." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With をきっかけに (use [映画|えいが]): “A film was what got me learning Korean”: ＿、[韓国語|かんこくご]を[習|なら]い[始|はじ]めた。",
            answers: ["[映画|えいが] を きっかけ に", "[映画|えいが] を きっかけ に して", "[映画|えいが] を きっかけ として"],
            explanation: "Noun + をきっかけに, then the new start.",
          },
          {
            prompt: "Particle + きっかけ + particle, with が first: “My part-time job was what brought me and my girlfriend together”: アルバイト＿、[彼女|かのじょ]と[知|し]り[合|あ]った。",
            answers: ["が きっかけ で"],
            explanation: "With が, the second particle is で: アルバイトがきっかけで.",
          },
          {
            prompt: "With きっかけに, after a verb (use [引|ひ]っ[越|こ]す): “Moving house was what got me cooking”: ＿、[料理|りょうり]をするようになった。",
            answers: ["[引|ひ]っ[越|こ]した の を きっかけ に", "[引|ひ]っ[越|こ]した こと を きっかけ に", "[引|ひ]っ[越|こ]した の を きっかけ に して", "[引|ひ]っ[越|こ]した こと を きっかけ に して", "[引|ひ]っ[越|こ]した の を きっかけ として"],
            explanation: "A verb needs の (or こと) to stand before を: [引|ひ]っ[越|こ]したのをきっかけに.",
          },
          {
            prompt: "In newspaper style, with [契機|けいき]: “The fire prompted the town to make new rules”: [火事|かじ]＿、[町|まち]は[新|あたら]しいルールを[作|つく]った。",
            answers: ["を [契機|けいき] に", "を [契機|けいき] として", "を [契機|けいき] に して"],
            explanation: "Noun + を[契機|けいき]に.",
          },
          {
            prompt: "Fix it, keeping きっかけ (“Falling ill was what got me thinking about my food”): [病気|びょうき]がきっかけに、[食事|しょくじ]のことを[考|かんが]えるようになった。",
            answers: ["[病気|びょうき] が きっかけ で、 [食事|しょくじ] の こと を [考|かんが]える よう に なった。", "[病気|びょうき] を きっかけ に、 [食事|しょくじ] の こと を [考|かんが]える よう に なった。"],
            explanation: "The particles come in pairs: が … で, or を … に.",
          },
        ],
      },
    ],
  },
  {
    slug: "kekka-sue-ageku",
    title: "What it all came to: けっか, すえに and あげく",
    mark: "[結果|けっか]・[末|すえ]に・あげく",
    summary: "Report the outcome of something: neutrally, after a long struggle, or with a sigh.",
    source: "Bunpro, “結果・の結果”, “た末・の末” and “あげく”; JLPT Sensei, “結果”, “末に” and “あげく”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2", "JLPT Sensei lists 結果 at N3."),
    blocks: [
      {
        type: "idea",
        text: "After a た form or Noun + の, **[結果|けっか]** reports what came of something, **[末|すえ]に** gives the outcome of a long process (“at the end of …”), and **あげく** a disappointing one (“after all that …”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "[結果|けっか]", "[末|すえ]に", "あげく"],
        rows: [
          ["Verb た form", "[調|しら]べた [結果|けっか]", "[悩|なや]んだ [末|すえ] に", "[待|ま]たされた あげく"],
          ["Noun + の", "[検査|けんさ] の [結果|けっか]", "[話|はな]し[合|あ]い の [末|すえ] に", "けんか の あげく"],
        ],
      },
      {
        type: "text",
        text: "[結果|けっか] is the neutral one: you did A, and B is what it showed or led to. [末|すえ] is “the end”: A took a long time or a lot of effort, and B, often a decision, is where it finally landed, good or bad. あげく also needs a long or tiresome A, but B is a let-down or a nuisance, and さんざん (no end, thoroughly) often comes with it. Both に can drop: [悩|なや]んだ[末|すえ]、… and あげくに、… or あげく、….",
      },
      {
        type: "text",
        text: "All three look back on a finished process, so what follows is usually what happened or what was decided, not a request or an order. For “do A first, then B on the strength of it”, with a request or an intention, use [上|うえ]で.",
      },
      { type: "link", href: "/learn/n3-time/ue-de", label: "[上|うえ]で", text: "After, on that basis: a deliberate next step." },
      { type: "heading", text: "[結果|けっか]: as a result" },
      {
        type: "examples",
        items: [
          {
            jp: "[検査|けんさ] の {[結果|けっか]}、 [悪|わる]い ところ は ありません でした。",
            en: "The tests showed that nothing was wrong.",
            alt: "[検査|けんさ] の {[結果|けっか]}、 [悪|わる]い ところ は なかった。",
          },
          {
            jp: "よく [調|しら]べた {[結果|けっか]}、 [原因|げんいん] が [分|わ]かった。",
            en: "As a result of looking into it carefully, we found the cause.",
            alt: "よく [調|しら]べた {[結果|けっか]}、 [原因|げんいん] が [分|わ]かりました。",
          },
          {
            jp: "みんな で [話|はな]し[合|あ]った {[結果|けっか]}、 [旅行|りょこう] は [来年|らいねん] に なりました。",
            en: "We all talked it over, and as a result the trip has been put off till next year.",
            alt: "みんな で [話|はな]し[合|あ]った {[結果|けっか]}、 [旅行|りょこう] は [来年|らいねん] に なった。",
          },
          {
            jp: "[試験|しけん] の {[結果|けっか]}、 [妹|いもうと] は [一番|いちばん] [上|うえ] の クラス に [入|はい]った。",
            en: "As a result of the test, my little sister went into the top class.",
            alt: "[試験|しけん] の {[結果|けっか]}、 [妹|いもうと] は [一番|いちばん] [上|うえ] の クラス に [入|はい]りました。",
          },
        ],
      },
      { type: "heading", text: "[末|すえ]に: at the end of it all" },
      {
        type: "examples",
        items: [
          {
            jp: "[一年|いちねん] [悩|なや]んだ {[末|すえ]} に、 [会社|かいしゃ] を [辞|や]める こと に した。",
            en: "At the end of a year of agonising over it, I decided to leave the company.",
            alt: "[一年|いちねん] [悩|なや]んだ {[末|すえ]} に、 [会社|かいしゃ] を [辞|や]める こと に しました。",
          },
          {
            jp: "[長|なが]い [話|はな]し[合|あ]い の {[末|すえ]} に、 やっと みんな の [意見|いけん] が [同|おな]じ に なりました。",
            en: "At the end of long discussions, we finally all agreed.",
            alt: "[長|なが]い [話|はな]し[合|あ]い の {[末|すえ]} に、 やっと みんな の [意見|いけん] が [同|おな]じ に なった。",
          },
          {
            jp: "[何度|なんど] も [考|かんが]えた {[末|すえ]} に、 [国|くに] に [帰|かえ]る こと に しました。",
            en: "I went over it again and again, and in the end decided to go back to my own country.",
            alt: "[何度|なんど] も [考|かんが]えた {[末|すえ]} に、 [国|くに] に [帰|かえ]る こと に した。",
          },
          {
            jp: "[三時間|さんじかん] の [試合|しあい] の {[末|すえ]} に、 [青|あお] チーム が [勝|か]った。",
            en: "At the end of a three-hour match, the blue team won.",
            alt: "[三時間|さんじかん] の [試合|しあい] の {[末|すえ]} に、 [青|あお] チーム が [勝|か]ちました。",
          },
        ],
      },
      { type: "heading", text: "あげく: after all that" },
      {
        type: "examples",
        items: [
          {
            jp: "さんざん [待|ま]たされた {あげく}、 チケット は [買|か]えなかった。",
            en: "I was kept waiting for ages, and after all that I couldn't get a ticket.",
            alt: "さんざん [待|ま]たされた {あげく}、 チケット は [買|か]えません でした。",
          },
          {
            jp: "[一時間|いちじかん] も [迷|まよ]った {あげく} に、 [何|なに] も [買|か]わないで [帰|かえ]った。",
            en: "I dithered for a whole hour, only to go home without buying a thing.",
            alt: "[一時間|いちじかん] も [迷|まよ]った {あげく} に、 [何|なに] も [買|か]わないで [帰|かえ]りました。",
          },
          {
            jp: "さんざん [文句|もんく] を [言|い]った {あげく}、 [彼|かれ] は お[金|かね] を [払|はら]わないで [帰|かえ]って しまいました。",
            en: "He complained no end, and after all that went off without paying.",
            alt: "さんざん [文句|もんく] を [言|い]った {あげく}、 [彼|かれ] は お[金|かね] を [払|はら]わないで [帰|かえ]って しまった。",
          },
          {
            jp: "[長|なが]い けんか の {あげく} に、 [二人|ふたり] は [別|わか]れて しまいました。",
            en: "After a long quarrel, the two of them ended up splitting.",
            alt: "[長|なが]い けんか の {あげく} に、 [二人|ふたり] は [別|わか]れて しまった。",
          },
        ],
      },
      {
        type: "pair",
        title: "Worth it, or not",
        a: { jp: "[何日|なんにち] も [考|かんが]えた {[末|すえ]} に、 いい [名前|なまえ] を [決|き]めた。", en: "At the end of days of thinking, we decided on a good name." },
        b: { jp: "[何日|なんにち] も [考|かんが]えた {あげく}、 [何|なに] も [決|き]められなかった。", en: "We thought about it for days, and after all that couldn't decide on anything." },
        diff: "The same long thinking, with different outcomes. [末|すえ]に can end well or badly; あげく ends in something you'd rather it hadn't.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "No happy endings after あげく",
        text: "✗ [毎日|まいにち][練習|れんしゅう]したあげく、[上手|じょうず]になった ✓ [毎日|まいにち][練習|れんしゅう]した[結果|けっか]、[上手|じょうず]になった. あげく sighs over a let-down. For a good result, use [結果|けっか], or [末|すえ]に after a long struggle.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Kenta", jp: "[新|あたら]しい パソコン、 [買|か]った？", en: "Did you buy a new computer?" },
          { speaker: "Aya", jp: "ううん。 [三時間|さんじかん] も [迷|まよ]った {あげく} に、 [買|か]わなかった。", en: "No. I dithered for three hours, and after all that I didn't buy one." },
          { speaker: "Kenta", jp: "どうして？", en: "How come?" },
          { speaker: "Aya", jp: "お[店|みせ] が [閉|し]まっちゃった ん だ。", en: "The shop closed." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With あげく (use [待|ま]つ): “I waited two hours, and after all that he didn't come”: [二時間|にじかん]も＿、[彼|かれ]は[来|こ]なかった。",
            answers: ["[待|ま]った あげく", "[待|ま]った あげく に", "[待|ま]たされた あげく", "[待|ま]たされた あげく に"],
            explanation: "A tiresome wait, た form + あげく, and a let-down.",
          },
          {
            prompt: "With [末|すえ]に (use [話|はな]し[合|あ]う): “At the end of long discussions, my parents decided to sell the house”: [両親|りょうしん]は[長|なが]い[間|あいだ]＿、[家|いえ]を[売|う]ることにした。",
            answers: ["[話|はな]し[合|あ]った [末|すえ] に", "[話|はな]し[合|あ]った [末|すえ]"],
            explanation: "た form + [末|すえ]に: a long process, then the decision.",
          },
          {
            prompt: "あげく or [結果|けっか]? “I walked every day, and as a result I got healthy”: [毎日|まいにち][歩|ある]いた＿、[健康|けんこう]になった。",
            answers: ["[結果|けっか]"],
            explanation: "A good outcome, so not あげく.",
          },
          {
            prompt: "With [結果|けっか], after a noun: “As a result of the meeting, the plan was changed”: [会議|かいぎ]＿、[計画|けいかく]が[変|か]わった。",
            answers: ["の [結果|けっか]"],
            explanation: "A noun takes の: [会議|かいぎ]の[結果|けっか].",
          },
          {
            prompt: "Fix it, keeping あげく (“I dithered, and after all that bought the dearest one”): [迷|まよ]うあげく、[一番|いちばん][高|たか]いのを[買|か]ってしまった。",
            answers: ["[迷|まよ]った あげく、 [一番|いちばん] [高|たか]い の を [買|か]って しまった。", "[迷|まよ]った あげく に、 [一番|いちばん] [高|たか]い の を [買|か]って しまった。"],
            explanation: "The dithering is over, so the verb is in its た form.",
          },
        ],
      },
    ],
  },
  {
    slug: "kara-to-itte",
    title: "Just because …, it doesn't follow: からといって and ことにはならない",
    mark: "からといって",
    summary: "Stop someone, or yourself, from jumping to a conclusion.",
    source: "Bunpro, “からといって” and “ことにはならない”; JLPT Sensei, “からと言って” and “ことにはならない”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "A plain form + **からといって** says that a reason isn't enough (“just because …, it doesn't mean …”), and **ことにはならない** says that one thing doesn't amount to another (“that doesn't count as …”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "からといって", "ことにはならない"],
        rows: [
          ["Verb, plain form", "[謝|あやま]った からといって", "[分|わ]かった こと に は ならない"],
          ["い-adjective", "[高|たか]い からといって", "いい と いう こと に は ならない"],
          ["Noun or な-adjective + だ", "[日本人|にほんじん] だ からといって", "—"],
        ],
      },
      {
        type: "text",
        text: "Read からといって as “saying ‘because’”: someone might say A is a reason, and you answer that it isn't enough. So the sentence usually ends with a “not necessarily”: とは[限|かぎ]らない, わけではない, ことにはならない, or a “mustn't” or “isn't good” such as てはいけない and よくない. In speech it's often からって. だからといって opens a new sentence: “but that doesn't mean …”.",
      },
      {
        type: "text",
        text: "ことにはならない answers the question “does this count?”. It usually follows a た form, with だけでは (just by), ても or からといって before it. After a whole statement, put という in between: いいということにはならない.",
      },
      { type: "link", href: "/learn/n3-reasons/wake-dewa-nai", label: "わけではない", text: "It's not that …" },
      { type: "link", href: "/learn/n3-attitude/nai-koto-wa-nai", label: "とは[限|かぎ]らない", text: "Not necessarily." },
      { type: "heading", text: "からといって: just because" },
      {
        type: "examples",
        items: [
          {
            jp: "[高|たか]い {からといって}、 おいしい と は [限|かぎ]らない。",
            en: "Just because it's expensive doesn't mean it tastes good.",
            alt: "[高|たか]い {からといって}、 おいしい と は [限|かぎ]りません。",
          },
          {
            jp: "[日本人|にほんじん] だ {からといって}、 みんな [敬語|けいご] が [得意|とくい] な わけ で は ありません。",
            en: "Just because people are Japanese doesn't mean they're all good at keigo.",
            alt: "[日本人|にほんじん] だ {からといって}、 みんな [敬語|けいご] が [得意|とくい] な わけ じゃ ない。",
          },
          {
            jp: "[忙|いそが]しい {からといって}、 [朝|あさ]ご[飯|はん] を [食|た]べない の は よくない よ。",
            en: "Just because you're busy, it isn't good to skip breakfast.",
            alt: "[忙|いそが]しい {からといって}、 [朝|あさ]ご[飯|はん] を [食|た]べない の は よくない です よ。",
          },
          {
            jp: "[友達|ともだち] だ {から って}、 [何|なん] でも [言|い]って いい わけ じゃ ない。",
            en: "Just because we're friends doesn't mean you can say anything you like.",
            alt: "[友達|ともだち] だ {からといって}、 [何|なん] でも [言|い]って いい わけ で は ありません。",
          },
          {
            jp: "[一人|ひとり] で [住|す]む の は [寂|さび]しい。 {だからといって}、 [家族|かぞく] と [住|す]みたい わけ で は ない。",
            en: "Living on my own is lonely. But that doesn't mean I want to live with my family.",
            alt: "[一人|ひとり] で [住|す]む の は [寂|さび]しい です。 {だからといって}、 [家族|かぞく] と [住|す]みたい わけ で は ありません。",
          },
        ],
      },
      { type: "heading", text: "ことにはならない: it doesn't count as" },
      {
        type: "examples",
        items: [
          {
            jp: "[一度|いちど] [聞|き]いた だけ で は、 [分|わ]かった こと {に は ならない}。",
            en: "Hearing it just once doesn't mean you've understood it.",
            alt: "[一度|いちど] [聞|き]いた だけ で は、 [分|わ]かった こと {に は なりません}。",
          },
          {
            jp: "[謝|あやま]った からといって、 [許|ゆる]された こと {に は なりません}。",
            en: "Just because you've said sorry, it doesn't mean you've been forgiven.",
            alt: "[謝|あやま]った からといって、 [許|ゆる]された こと {に は ならない}。",
          },
          {
            jp: "[机|つくえ] の [前|まえ] に [座|すわ]って いる だけ で は、 [勉強|べんきょう] した こと {に は なりません} よ。",
            en: "Just sitting at your desk doesn't count as having studied, you know.",
            alt: "[机|つくえ] の [前|まえ] に [座|すわ]って いる だけ で は、 [勉強|べんきょう] した こと {に は ならない} よ。",
          },
          {
            jp: "[誰|だれ] も [見|み]て いなくて も、 ここ に [車|くるま] を [止|と]めて いい と いう こと {に は ならない}。",
            en: "Even if nobody's looking, that doesn't make it all right to park here.",
            alt: "[誰|だれ] も [見|み]て いなくて も、 ここ に [車|くるま] を [止|と]めて いい と いう こと {に は なりません}。",
          },
        ],
      },
      {
        type: "pair",
        title: "A good reason, or not good enough",
        a: { jp: "[安|やす]い {から}、 [買|か]う。", en: "It's cheap, so I'll buy it." },
        b: { jp: "[安|やす]い {からといって}、 [買|か]う わけ で は ない。", en: "Just because it's cheap doesn't mean I'll buy it." },
        diff: "から leads to the result. からといって brings the same reason up only to say that it doesn't lead there, so the ending turns negative.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "からといって usually wants a “not”",
        text: "✗ [頭|あたま]が[痛|いた]いからといって、[休|やす]んでください ✓ [頭|あたま]が[痛|いた]いから、[休|やす]んでください. If the reason does lead to what follows, it's plain から. からといって is for “that isn't reason enough”.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mum", jp: "[日曜日|にちようび] だ {からといって}、 [昼|ひる] まで [寝|ね]て いて は だめ だ よ。", en: "Just because it's Sunday doesn't mean you can sleep till noon." },
          { speaker: "Kenta", jp: "[昨日|きのう] は [夜中|よなか] まで [勉強|べんきょう] して いた ん だ。", en: "I was up studying till the middle of the night." },
          { speaker: "Mum", jp: "[教科書|きょうかしょ] を [見|み]て いた だけ で は、 [勉強|べんきょう] した こと {に は ならない} よ。", en: "Just looking at your textbook doesn't count as studying." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "With からといって (use [若|わか]い): “Just because you're young, you mustn't overdo it”: ＿、[無理|むり]をしてはいけない。",
            answers: ["[若|わか]い からといって", "[若|わか]い から って"],
            explanation: "The い-adjective goes straight before からといって, and a “mustn't” follows.",
          },
          {
            prompt: "With からといって, after a noun (use [先生|せんせい]): “Just because someone's a teacher doesn't mean they know everything”: ＿、[全部|ぜんぶ][知|し]っているわけではない。",
            answers: ["[先生|せんせい] だ からといって", "[先生|せんせい] だ から って"],
            explanation: "A noun keeps だ before から.",
          },
          {
            prompt: "Polite, with ことにはならない (use [読|よ]む): “Looking at the first page doesn't count as having read the book”: [最初|さいしょ]のページを[見|み]ただけでは、[本|ほん]を＿。",
            answers: ["[読|よ]んだ こと に は なりません", "[読|よ]んだ こと に なりません", "[読|よ]んだ こと に は ならない です", "[読|よ]んだ こと に ならない です"],
            explanation: "た form + ことにはなりません: it doesn't amount to having read it.",
          },
          {
            prompt: "から or からといって? “It's cold, so let's have some hot tea”: [寒|さむ]い＿、[温|あたた]かいお[茶|ちゃ]を[飲|の]もう。",
            answers: ["から"],
            explanation: "The reason does lead to the suggestion, so plain から.",
          },
          {
            prompt: "Fix it, keeping からといって (“Just because I'm a student doesn't mean I'm free every day”): [学生|がくせい]からといって、[毎日|まいにち][暇|ひま]なわけではない。",
            answers: ["[学生|がくせい] だ からといって、 [毎日|まいにち] [暇|ひま] な わけ で は ない。", "[学生|がくせい] だ からといって、 [毎日|まいにち] [暇|ひま] な わけ じゃ ない。"],
            explanation: "A noun needs だ before からといって.",
          },
        ],
      },
    ],
  },
  {
    slug: "kai-ga-aru",
    title: "Worth the trouble: かいがある and かいがない",
    mark: "かいがある",
    summary: "Say that an effort paid off, or that it was all for nothing.",
    source: "Bunpro, “甲斐がある”; JLPT Sensei, “甲斐がある”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2"),
    blocks: [
      {
        type: "idea",
        text: "A verb's た form or Noun + の + **かいがある** says an effort was rewarded (“it was worth …”), and **かいがない** or **かいもなく** that it wasn't (“for all my …, it was no good”).",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Before it", "It paid off", "It didn't"],
        rows: [
          ["Verb た form", "[待|ま]った かい が ある", "[急|いそ]いだ かい も なく"],
          ["Noun + の", "[努力|どりょく] の かい が あって", "[応援|おうえん] の かい も なく"],
        ],
      },
      {
        type: "text",
        text: "かい is a noun, “the reward you get for your trouble”. What comes before it is something you put effort, time or hope into. As a comment, end the sentence with かいがあった. To go on to the result, use かいがあって before a good one, and かいもなく (or かいがなく) before a bad one. かいもなく is rather written; a friend would say [頑張|がんば]ったのに.",
      },
      { type: "link", href: "/learn/n3-reasons/okage-sei", label: "おかげで", text: "Thanks to: credit, with no effort needed." },
      { type: "heading", text: "かいがある: it was worth it" },
      {
        type: "examples",
        items: [
          {
            jp: "[一時間|いちじかん] [待|ま]った {かい} が ありました。 ここ の ラーメン は [最高|さいこう] です。",
            en: "It was worth waiting an hour. The ramen here is the best.",
            alt: "[一時間|いちじかん] [待|ま]った {かい} が あった。 ここ の ラーメン は [最高|さいこう] だ。",
          },
          {
            jp: "[毎日|まいにち] [練習|れんしゅう] した {かい} が あって、 [大会|たいかい] で [勝|か]てた。",
            en: "Our daily practice paid off: we managed to win at the tournament.",
            alt: "[毎日|まいにち] [練習|れんしゅう] した {かい} が あって、 [大会|たいかい] で [勝|か]てました。",
          },
          {
            jp: "[努力|どりょく] の {かい} が あって、 [夢|ゆめ] だった [会社|かいしゃ] に [入|はい]れました。",
            en: "My efforts paid off, and I got into the company I'd dreamt of.",
            alt: "[努力|どりょく] の {かい} が あって、 [夢|ゆめ] だった [会社|かいしゃ] に [入|はい]れた。",
          },
          {
            jp: "ここ まで [登|のぼ]って きた {かい} が ある [景色|けしき] だ ね。",
            en: "With a view like this, it was worth climbing all the way up here.",
            alt: "ここ まで [登|のぼ]って きた {かい} が ある [景色|けしき] です ね。",
          },
        ],
      },
      { type: "heading", text: "かいがない, かいもなく: all for nothing" },
      {
        type: "examples",
        items: [
          {
            jp: "[急|いそ]いだ {かい} も なく、 [電車|でんしゃ] は もう [出|で]て いた。",
            en: "For all my hurrying, the train had already left.",
            alt: "[急|いそ]いだ {かい} も なく、 [電車|でんしゃ] は もう [出|で]て いました。",
          },
          {
            jp: "[薬|くすり] を [飲|の]んだ {かい} も なく、 [熱|ねつ] が [下|さ]がりません でした。",
            en: "I took the medicine, but all for nothing: my temperature didn't go down.",
            alt: "[薬|くすり] を [飲|の]んだ {かい} も なく、 [熱|ねつ] が [下|さ]がらなかった。",
          },
          {
            jp: "[応援|おうえん] の {かい} も なく、 [青|あお] チーム は [負|ま]けて しまった。",
            en: "For all our cheering, the blue team lost.",
            alt: "[応援|おうえん] の {かい} も なく、 [青|あお] チーム は [負|ま]けて しまいました。",
          },
          {
            jp: "[誰|だれ] も [食|た]べて くれない なら、 [作|つく]った {かい} が ない よ。",
            en: "If nobody's going to eat it, my cooking was all for nothing.",
            alt: "[誰|だれ] も [食|た]べて くれない なら、 [作|つく]った {かい} が ありません よ。",
          },
        ],
      },
      {
        type: "pair",
        title: "Someone else's help, or your own effort",
        a: { jp: "[先生|せんせい] が [教|おし]えて くれた {おかげ で}、 [合格|ごうかく] できた。", en: "Thanks to my teacher's lessons, I passed." },
        b: { jp: "[夜|よる] [遅|おそ]く まで [勉強|べんきょう] した {かい} が あって、 [合格|ごうかく] できた。", en: "Studying till late at night paid off: I passed." },
        diff: "Different first halves on purpose. おかげで thanks someone or something for the result. かいがあって says the trouble you took was rewarded.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "No effort, no かい",
        text: "✗ [雨|あめ]が[降|ふ]ったかいがあって、[涼|すず]しくなった ✓ [雨|あめ]が[降|ふ]ったおかげで、[涼|すず]しくなった. The rain didn't try. かい follows something a person worked at or waited for.",
      },
      {
        type: "callout",
        kind: "tip",
        title: "がい on a verb's stem",
        text: "Joined to a stem, it becomes がい, “worth doing”: やりがいのある[仕事|しごと] (a rewarding job), [教|おし]えがいがある (rewarding to teach). [生|い]きがい is what makes life worth living.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Mika", jp: "[山|やま] の [上|うえ] まで、 [三時間|さんじかん] も かかった ね。", en: "It took us three hours to get to the top." },
          { speaker: "Tom", jp: "でも、 [見|み]て。 [海|うみ] が [見|み]える よ。", en: "But look. You can see the sea." },
          { speaker: "Mika", jp: "ほんと だ。 [頑張|がんば]った {かい} が あった ね。", en: "So you can. All that effort was worth it." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "Polite past, with かいがある (use [作|つく]る): “It was worth making it. Everyone was delighted”: ＿。みんな[喜|よろこ]んでくれました。",
            answers: ["[作|つく]った かい が ありました"],
            explanation: "た form + かいがありました.",
          },
          {
            prompt: "With かいがあって (use [準備|じゅんび]する): “Our preparations paid off, and the party was a great time”: [先月|せんげつ]から＿、パーティーはとても[楽|たの]しかった。",
            answers: ["[準備|じゅんび] した かい が あって", "[準備|じゅんび] を した かい が あって", "[準備|じゅんび] して きた かい が あって", "[準備|じゅんび] を して きた かい が あって", "[準備|じゅんび] して いた かい が あって", "[準備|じゅんび] を して いた かい が あって"],
            explanation: "かいがあって leads on to the good result.",
          },
          {
            prompt: "With かいもなく (use [走|はし]る): “I ran, but all for nothing: I was late for class”: [駅|えき]から＿、[授業|じゅぎょう]に[遅|おく]れてしまった。",
            answers: ["[走|はし]った かい も なく", "[走|はし]って きた かい も なく", "[走|はし]った かい が なく", "[走|はし]った かい なく"],
            explanation: "た form + かいもなく, then the bad result.",
          },
          {
            prompt: "Fill in the particle: “The training paid off”: [練習|れんしゅう]＿かいがあった。",
            answers: ["の"],
            explanation: "A noun takes の before かい.",
          },
          {
            prompt: "Fix it, keeping かい (“Looking into it paid off: I found a good hotel”): [調|しら]べてかいがあって、いいホテルが[見|み]つかった。",
            answers: ["[調|しら]べた かい が あって、 いい ホテル が [見|み]つかった。"],
            explanation: "かい is a noun, and the effort before it is in the た form.",
          },
        ],
      },
    ],
  },
  {
    slug: "connectors-so",
    title: "Therefore, in short, so that means: したがって, ようするに and ということは",
    mark: "したがって・[要|よう]するに",
    summary: "Draw a formal conclusion, boil a long story down, or work out what something means.",
    source: "Bunpro, “したがって”, “要するに” and “ということは”; JLPT Sensei, “要するに” and “ということは”",
    register: "both",
    kinds: ["grammar"],
    jlpt: jlpt("N2", "JLPT Sensei has no entry for したがって."),
    blocks: [
      {
        type: "idea",
        text: "Three words that open the sentence with your conclusion: **したがって** (“therefore”) draws it by logic, in writing, **[要|よう]するに** (“in short”) boils a lot down to its point, and **ということは** (“so that means …”) works it out from what you've just learnt.",
      },
      {
        type: "table",
        caption: "How it connects",
        headers: ["Connector", "What comes after it", "Example"],
        rows: [
          ["したがって", "What logically follows", "[人口|じんこう] が [減|へ]った。 したがって、 [店|みせ] も [減|へ]った。"],
          ["[要|よう]するに", "The point of it all", "[要|よう]するに、 お[金|かね] が ない。"],
          ["と いう こと は", "What it must mean", "[車|くるま] が ある。 と いう こと は、 [父|ちち] は [家|いえ] だ。"],
        ],
      },
      {
        type: "text",
        text: "したがって is for essays, reports and lectures. It joins facts, so an invitation, a request or a feeling doesn't follow it. だから is the everyday “so”, and takes all of those: だから、[早|はや]く[来|き]て. Don't confuse it with にしたがって after a noun or verb, which is another pattern (“in accordance with”, “as …”).",
      },
      {
        type: "text",
        text: "つまり and [要|よう]するに overlap. つまり puts the same thing in other words, even a single word (“that is, …”), while [要|よう]するに skips the details and gives the gist, and can sound a little impatient, so take care when summing up what a superior has said. ということは reacts to new information: “if that's so, then …”. Friends say ってことは.",
      },
      { type: "link", href: "/learn/n3-reasons/wake-da", label: "わけだ", text: "So you mean: the same conclusion at the end of a sentence." },
      { type: "link", href: "/learn/n3-more/connectors-then", label: "そうすると", text: "In that case, and other linking words." },
      { type: "heading", text: "したがって: therefore" },
      {
        type: "examples",
        items: [
          {
            jp: "[子供|こども] の [数|かず] が [減|へ]って いる。 {したがって}、 [学校|がっこう] も [少|すく]なく なる だろう。",
            en: "The number of children is falling. Therefore there will probably be fewer schools too.",
            alt: "[子供|こども] の [数|かず] が [減|へ]って います。 {したがって}、 [学校|がっこう] も [少|すく]なく なる でしょう。",
          },
          {
            jp: "この [薬|くすり] を [飲|の]む と、 [眠|ねむ]く なります。 {したがって}、 [飲|の]んだ [後|あと] は [運転|うんてん] できません。",
            en: "This medicine makes you sleepy. Therefore you cannot drive after taking it.",
            alt: "この [薬|くすり] を [飲|の]む と、 [眠|ねむ]く なる。 {したがって}、 [飲|の]んだ [後|あと] は [運転|うんてん] できない。",
          },
          {
            jp: "[彼|かれ] は その [夜|よる]、 [大阪|おおさか] に いた。 {したがって}、 [東京|とうきょう] で [彼|かれ] を [見|み]た と いう [話|はなし] は [正|ただ]しくない。",
            en: "He was in Osaka that night. Therefore the story that he was seen in Tokyo is not correct.",
            alt: "[彼|かれ] は その [夜|よる]、 [大阪|おおさか] に いました。 {したがって}、 [東京|とうきょう] で [彼|かれ] を [見|み]た と いう [話|はなし] は [正|ただ]しく ありません。",
          },
          {
            jp: "[今年|ことし] の [夏|なつ] は [雨|あめ] が [少|すく]なかった。 {したがって}、 [野菜|やさい] の [値段|ねだん] が [上|あ]がって いる。",
            en: "There was little rain this summer. Consequently, the price of vegetables is going up.",
            alt: "[今年|ことし] の [夏|なつ] は [雨|あめ] が [少|すく]なかった です。 {したがって}、 [野菜|やさい] の [値段|ねだん] が [上|あ]がって います。",
          },
        ],
      },
      { type: "heading", text: "[要|よう]するに: in short" },
      {
        type: "examples",
        items: [
          {
            jp: "いろいろ [言|い]いました が、 {[要|よう]するに}、 お[金|かね] が [足|た]りない の です。",
            en: "I've said all sorts of things, but in short, there isn't enough money.",
            alt: "いろいろ [言|い]った けど、 {[要|よう]するに}、 お[金|かね] が [足|た]りない ん だ。",
          },
          {
            jp: "[忙|いそが]しい とか [遠|とお]い とか [言|い]って いる けど、 {[要|よう]するに}、 [行|い]きたくない ん だ ね。",
            en: "You say you're busy, it's a long way and so on, but what it boils down to is that you don't want to go.",
            alt: "[忙|いそが]しい とか [遠|とお]い とか [言|い]って います けど、 {[要|よう]するに}、 [行|い]きたくない ん です ね。",
          },
          {
            jp: "[駅|えき] に [近|ちか]い し、 [広|ひろ]い し、 [家賃|やちん] も [安|やす]い。 {[要|よう]するに}、 とても いい [部屋|へや] だ。",
            en: "It's near the station, it's big and the rent's low. In short, it's a very good flat.",
            alt: "[駅|えき] に [近|ちか]い し、 [広|ひろ]い し、 [家賃|やちん] も [安|やす]い です。 {[要|よう]するに}、 とても いい [部屋|へや] です。",
          },
          {
            jp: "[話|はなし] は [長|なが]かった が、 {[要|よう]するに}、 [彼|かれ] は [仕事|しごと] を [辞|や]めたい の だ。",
            en: "It was a long story, but the gist is that he wants to leave his job.",
            alt: "[話|はなし] は [長|なが]かった です が、 {[要|よう]するに}、 [彼|かれ] は [仕事|しごと] を [辞|や]めたい の です。",
          },
        ],
      },
      { type: "heading", text: "ということは: so that means" },
      {
        type: "examples",
        items: [
          {
            jp: "[車|くるま] が あります ね。 {と いう こと は}、 お[父|とう]さん は もう [帰|かえ]って いる ん です ね。",
            en: "The car's here. So that means your dad's home already.",
            alt: "[車|くるま] が ある ね。 {と いう こと は}、 お[父|とう]さん は もう [帰|かえ]って いる ん だ ね。",
          },
          {
            jp: "[今日|きょう] は [十日|とおか] です。 {と いう こと は}、 [試験|しけん] は もう [来週|らいしゅう] です ね。",
            en: "Today's the tenth. So that means the exam's already next week.",
            alt: "[今日|きょう] は [十日|とおか] だ。 {と いう こと は}、 [試験|しけん] は もう [来週|らいしゅう] だ ね。",
          },
          {
            jp: "[兄|あに] も [姉|あね] も [来|こ]られない。 {と いう こと は}、 [私|わたし]たち [二人|ふたり] だけ だ ね。",
            en: "Neither my brother nor my sister can come. So that means it's just the two of us.",
            alt: "[兄|あに] も [姉|あね] も [来|こ]られません。 {と いう こと は}、 [私|わたし]たち [二人|ふたり] だけ です ね。",
          },
          {
            jp: "この [時計|とけい] は [五分|ごふん] [遅|おく]れて いる。 {と いう こと は}、 バス は もう [出|で]た ん だ。",
            en: "This clock's five minutes slow. So that means the bus has already gone.",
            alt: "この [時計|とけい] は [五分|ごふん] [遅|おく]れて います。 {と いう こと は}、 バス は もう [出|で]た ん です。",
          },
        ],
      },
      {
        type: "pair",
        title: "To a friend, or in a report",
        a: { jp: "お[客|きゃく]さん が [減|へ]った。 {だから}、 [新|あたら]しい メニュー を [作|つく]ろう よ。", en: "We've got fewer customers. So let's make a new menu." },
        b: { jp: "[客|きゃく] の [数|かず] が [減|へ]った。 {したがって}、 [新|あたら]しい [計画|けいかく] が [必要|ひつよう] で ある。", en: "The number of customers has fallen. A new plan is therefore necessary." },
        diff: "だから can lead to “let's”, a request or a feeling. したがって leads to a statement, in writing or formal speech, so the whole second sentence changes.",
      },
      {
        type: "callout",
        kind: "mistake",
        title: "Too stiff for a suggestion",
        text: "✗ おなかがすいた。したがって、[何|なに]か[食|た]べよう ✓ おなかがすいた。だから、[何|なに]か[食|た]べよう. したがって leads to a logical statement, not a suggestion, a request or a wish.",
      },
      {
        type: "dialogue",
        lines: [
          { speaker: "Aya", jp: "[田中|たなか]-さん の [電車|でんしゃ]、 [止|と]まって いる ん だって。", en: "Apparently Tanaka-san's train has stopped." },
          { speaker: "Kenta", jp: "{と いう こと は}、 [会議|かいぎ] は まだ [始|はじ]まらない の？", en: "So that means the meeting won't start yet?" },
          { speaker: "Aya", jp: "うん、 [十時|じゅうじ] から に なった。", en: "Right, it's been moved to ten." },
          { speaker: "Kenta", jp: "{[要|よう]するに}、 コーヒー を [飲|の]む [時間|じかん] が ある って こと だ ね。", en: "In short, we've got time for a coffee." },
        ],
      },
      {
        type: "quiz",
        questions: [
          {
            prompt: "だから or したがって? “It's my birthday today. So let's go out for something nice!”: [今日|きょう]は[誕生日|たんじょうび]なんだ。＿、おいしいものを[食|た]べに[行|い]こうよ！",
            answers: ["だから"],
            explanation: "“Let's” follows, between friends: だから.",
          },
          {
            prompt: "In an essay, with the connector that starts with し: “Few people live here. Therefore there are few buses”: ここは[人口|じんこう]が[少|すく]ない。＿、バスも[少|すく]ない。",
            answers: ["したがって"],
            explanation: "A logical consequence in writing: したがって.",
          },
          {
            prompt: "[要|よう]するに or ということは? “The light's off. So that means nobody's home”: [電気|でんき]が[消|き]えている。＿、[誰|だれ]もいないんだね。",
            answers: ["と いう こと は", "って こと は"],
            explanation: "You've just seen something and work out what it means: ということは.",
          },
          {
            prompt: "[要|よう]するに or したがって? You boil down a friend's long complaint, “In short, you're tired”: ＿、[疲|つか]れているんだね。",
            answers: ["[要|よう]するに"],
            explanation: "A lot of talk, brought down to its point: [要|よう]するに.",
          },
          {
            prompt: "Fix it, for a friend (use だから): [外|そと]は[寒|さむ]いよ。したがって、[上着|うわぎ]を[着|き]て。",
            answers: ["[外|そと] は [寒|さむ]い よ。 だから、 [上着|うわぎ] を [着|き]て。"],
            explanation: "A request to a friend takes だから; したがって is stiff and joins facts.",
          },
        ],
      },
    ],
  },
];
