/**
 * The polite ↔ casual drill's reviewed alternatives (E6), keyed by card id ("unit/lesson#hash" of the line to
 * convert, lib/register-cards.ts), each with its conversion beside it. Other conversions a learner gives that are
 * just as right as the lesson's own line: casual speech keeps or drops を, a noun or な-adjective ends bare or
 * with だ (STYLE §9), and よ stays when it was there. Written as typed. The engine's variants (ない です for
 * ありません) are added on top.
 */
export const REGISTER_ALSO: Record<string, string[]> = {
  // Into casual
  // [何|なに] を [飲|の]みます か？ → [何|なに] [飲|の]む？
  "start/polite-and-casual#1inls1d": ["何を飲む？"],
  // [週末|しゅうまつ] は [何|なに] を します か？ → [週末|しゅうまつ] は [何|なに] する？
  "word-order/verb-last#i5dkzq": ["週末は何をする？"],
  // コーヒー を [飲|の]みます か？ → コーヒー [飲|の]む？
  "particles/ka-question#pw6qb6": ["コーヒーを飲む？"],
  // [毎朝|まいあさ] コーヒー を [飲|の]みます。 → [毎朝|まいあさ] コーヒー を [飲|の]む。
  "start/polite-and-casual#1pfy86w": ["毎朝コーヒー飲む。"],
  // [毎朝|まいあさ] [駅|えき] で コーヒー を [買|か]います。 → … を [買|か]う。
  "word-order/verb-last#4wp2dk": ["毎朝駅でコーヒー買う。"],
  // [日本|にほん] は [電車|でんしゃ] が [便利|べんり] です。 → … [便利|べんり] だ よ。
  "word-order/topic-comment#6bsvj": ["日本は電車が便利。", "日本は電車が便利だ。", "日本は電車が便利だね。"],
  // [田中|たなか]-さん は [先生|せんせい] です。 → … [先生|せんせい] だ よ。
  "grammar/desu-da#xgkrjy": ["田中さんは先生。", "田中さんは先生だ。", "田中さんは先生だね。"],
  // [好|す]き な [食|た]べ[物|もの] は [何|なん] です か？ → … は [何|なに]？
  "grammar/na-adjectives#13t5ar7": ["好きな食べ物は？"],
  // [今|いま]、 [忙|いそが]しい です か？ → [今|いま]、 [忙|いそが]しい？
  "culture/polite-or-casual#1ttl731": ["今、忙しいの？"],
  // ここ で [写真|しゃしん] を [撮|と]って は いけません。 → … [撮|と]っちゃ だめ。 (いけない kept, ちゃ or not)
  "n5-essentials/temo-ii#1as63er": ["ここで写真を撮ってはいけない。", "ここで写真を撮っちゃいけない。"],
  // [図書館|としょかん] で [電話|でんわ] して は いけません。 → … [電話|でんわ] しちゃ だめ。
  "n5-essentials/temo-ii#4ibuf5": ["図書館で電話してはいけない。", "図書館で電話しちゃいけない。", "図書館で電話しちゃだめだよ。"],
  // [授業|じゅぎょう] に [遅|おく]れて は いけません よ。 → … [遅|おく]れて は いけない よ。
  "n5-essentials/temo-ii#1ianzb1": ["授業に遅れちゃいけないよ。", "授業に遅れちゃだめだよ。"],
  // [電気|でんき] を [消|け]さないで ください。 → [電気|でんき]、 [消|け]さないで。
  "n5-essentials/naide-kudasai#1pbnsrr": ["電気を消さないで。"],
  // この こと は [誰|だれ] に も [言|い]わないで ください ね。 → この こと、 … [言|い]わないで ね。
  "n5-essentials/naide-kudasai#eeqv1m": ["このことは誰にも言わないでね。"],
  // [私|わたし] の ケーキ を [食|た]べないで ください ね。 → [私|わたし] の ケーキ、 [食|た]べないで ね。
  "n5-essentials/naide-kudasai#1fkmsus": ["私のケーキを食べないでね。"],
  // [毎日|まいにち] [薬|くすり] を [飲|の]まなければ なりません。 → … [飲|の]まなければ ならない。 (and the lesson's casual forms)
  "n5-essentials/nakereba#1uswa1": ["毎日薬を飲まなければいけない。", "毎日薬を飲まなきゃ。", "毎日薬を飲まなきゃいけない。", "毎日薬を飲まなくちゃ。", "毎日薬を飲まないと。"],
  // [明日|あした] は [六時|ろくじ] に [起|お]きなくて は いけません。 → … [起|お]きなくて は いけない。
  "n5-essentials/nakereba#1ewh322": ["明日は六時に起きなくちゃいけない。", "明日は六時に起きなくちゃ。", "明日は六時に起きなきゃ。", "明日は六時に起きないと。"],
  // [今日|きょう] は [早|はや]く [帰|かえ]らなければ いけません。 → … [帰|かえ]らなければ いけない。
  "n5-essentials/nakereba#a3h50w": ["今日は早く帰らなきゃいけない。", "今日は早く帰らなきゃ。", "今日は早く帰らなくちゃ。", "今日は早く帰らないと。"],
  // [明日|あした] テスト です から、 [勉強|べんきょう] しない と いけません。 → … だ から、 [勉強|べんきょう] しなくちゃ。
  "n5-essentials/nakereba#3a24i2": ["明日テストだから、勉強しないと。", "明日テストだから、勉強しなきゃ。", "明日テストだから、勉強しないといけない。", "明日テストだから、勉強しなきゃいけない。", "明日テストだから、勉強しなくちゃいけない。"],
  // そろそろ [寝|ね]ない と いけません。 → そろそろ [寝|ね]ない と。
  "n5-essentials/nakereba#1ahoqim": ["そろそろ寝ないといけない。", "そろそろ寝なきゃ。", "そろそろ寝なくちゃ。"],
  // [今日|きょう] は [銀行|ぎんこう] に [行|い]かなくて は いけません。 → … [行|い]かなくて は いけない。
  "n5-essentials/nakereba#1s0cicg": ["今日は銀行に行かなくちゃいけない。", "今日は銀行に行かなくちゃ。", "今日は銀行に行かなきゃ。", "今日は銀行に行かないと。"],
  // [毎晩|まいばん] [犬|いぬ] の [散歩|さんぽ] を しなくて は いけません。 → … しなくて は いけない。
  "n5-essentials/nakereba#zbedg6": ["毎晩犬の散歩をしなくちゃいけない。", "毎晩犬の散歩をしなくちゃ。", "毎晩犬の散歩をしなきゃ。", "毎晩犬の散歩をしないと。"],
  // もう [遅|おそ]い です から、 [帰|かえ]らない と いけません。 → もう [遅|おそ]い から、 [帰|かえ]らない と。
  "n5-essentials/nakereba#1tapeov": ["もう遅いから、帰らなきゃ。", "もう遅いから、帰らなくちゃ。", "もう遅いから、帰らないといけない。"],
  // もう [少|すこ]し [野菜|やさい] を [食|た]べない と いけません よ。 → … [食|た]べない と いけない よ。
  "n5-essentials/nakereba#1kt39ow": ["もう少し野菜を食べなきゃいけないよ。", "もう少し野菜を食べなくちゃいけないよ。"],
  // [明日|あした] は [来|こ]なくて も いい です よ。 → … [来|こ]なくて も いい よ。 (casual speech drops the も)
  "n5-essentials/nakute-mo-ii#1yhiv96": ["明日は来なくていいよ。"],
  // [靴|くつ] を [脱|ぬ]がなくて も いい です か？ → [靴|くつ]、 [脱|ぬ]がなくて も いい？
  "n5-essentials/nakute-mo-ii#hxzh3i": ["靴を脱がなくてもいい？", "靴、脱がなくていい？", "靴を脱がなくていい？"],
  // [全部|ぜんぶ] [食|た]べなくて も いい です よ。 → … [食|た]べなくて も いい よ。
  "n5-essentials/nakute-mo-ii#wsv716": ["全部食べなくていいよ。"],
  // [急|いそ]がなくて も いい です。 まだ … あります から。 → [急|いそ]がなくて も いい よ。 まだ … ある から。
  "n5-essentials/nakute-mo-ii#f20xls": ["急がなくていいよ。まだ時間があるから。"],
  // テスト の [後|あと] で、 [何|なに] を します か？ → テスト の [後|あと] で、 [何|なに] する？
  "n5-essentials/mae-ato#1dqp1rq": ["テストの後で、何をする？"],
  // [暇|ひま] な とき、 [何|なに] を します か？ → [暇|ひま] な とき、 [何|なに] する？
  "n5-essentials/toki#yzkldm": ["暇なとき、何をする？"],
  // [私|わたし] は [絵|え] を [描|か]く の が [好|す]き です。 → … [好|す]き。
  "n5-essentials/no-nominaliser#qwe17l": ["私は絵を描くのが好きだ。"],
  // [兄|あに] は [歌|うた]う の が [上手|じょうず] です。 → … [上手|じょうず] だ よ。
  "n5-essentials/no-nominaliser#1n61q5u": ["兄は歌うのが上手。", "兄は歌うのが上手だ。"],
  // [朝|あさ] [早|はや]く [起|お]きる の は [大変|たいへん] です。 → … [大変|たいへん] だ よ。
  "n5-essentials/no-nominaliser#1ek3aac": ["朝早く起きるのは大変。", "朝早く起きるのは大変だ。"],
  // [肉|にく] と [魚|さかな] と、 どちら が [好|す]き です か？ → [肉|にく] と [魚|さかな]、 どっち が [好|す]き？
  "n5-essentials/comparing#n9yrsb": ["肉と魚と、どっちが好き？", "肉と魚、どちらが好き？"],
  // [山|やま] と [海|うみ] と、 どちら が [好|す]き です か？ → [山|やま] と [海|うみ]、 どっち が [好|す]き？
  "n5-essentials/comparing#dlpas5": ["山と海と、どっちが好き？", "山と海、どちらが好き？"],
  // この [水|みず] は [飲|の]まない ほう が いい です よ。 → この [水|みず]、 [飲|の]まない ほう が いい よ。
  "n5-essentials/hou-ga-ii#5lxgnh": ["この水は飲まないほうがいいよ。"],
  // この [漢字|かんじ] の [読|よ]み[方|かた] を [教|おし]えて ください。 → … [読|よ]み[方|かた]、 [教|おし]えて。
  "n5-essentials/kata#16tejs0": ["この漢字の読み方を教えて。"],
  // この カメラ の [使|つか]い[方|かた] は [簡単|かんたん] です よ。 → … [使|つか]い[方|かた]、 [簡単|かんたん] だ よ。
  "n5-essentials/kata#16oslki": ["このカメラの使い方は簡単だよ。"],

  // 納豆を食べたことがありますか？ → 納豆、食べたことある？
  "n5-essentials/ta-koto-ga-aru#h81ozl": ["納豆を食べたことある？", "納豆、食べたことがある？", "納豆を食べたことがある？"],
  // 一度着物を着たことがあります。 → … 着たことがあるよ。
  "n5-essentials/ta-koto-ga-aru#13tuyyb": ["一度着物を着たことがある。", "一度着物を着たことあるよ。"],
  // 飛行機に乗ったことがありません。 → … 乗ったことがない。
  "n5-essentials/ta-koto-ga-aru#1893nbk": ["飛行機に乗ったことない。"],
  // この映画は何度も見たことがありますよ。 → この映画、… あるよ。
  "n5-essentials/ta-koto-ga-aru#ta3oeo": ["この映画は何度も見たことがあるよ。", "この映画、何度も見たことあるよ。"],
  // もう昼ご飯を食べましたか？ → もう昼ご飯、食べた？
  "n5-essentials/mou-mada#y1f7y2": ["もう昼ご飯を食べた？", "もう昼ご飯食べた？"],
  // 雨はまだ降っていますか？ → 雨、まだ降ってる？
  "n5-essentials/mou-mada#1c7uyw1": ["雨はまだ降ってる？", "雨、まだ降っている？", "雨はまだ降っている？"],
  // 姉はまだ寝ています。 → 姉はまだ寝ている。
  "n5-essentials/mou-mada#15qpdbr": ["姉はまだ寝てる。"],
  // その映画はまだ見ていません。 → その映画、まだ見ていない。
  "n5-essentials/mou-mada#1mpbiy4": ["その映画はまだ見ていない。", "その映画、まだ見てない。", "その映画はまだ見てない。"],
  // この問題は簡単すぎますね。 → この問題、簡単すぎるね。
  "n5-essentials/sugiru#1k7ezbv": ["この問題は簡単すぎるね。"],
  // 来年、日本で勉強するつもりです。 → … つもり。
  "n5-essentials/tsumori#1vorygt": ["来年、日本で勉強するつもりだ。"],
  // 夏休みはどこにも行かないつもりです。 → … つもり。
  "n5-essentials/tsumori#i04848": ["夏休みはどこにも行かないつもりだ。"],
  // 何か質問はありますか？ → 何か質問ある？
  "n5-essentials/dareka-daremo#64x461": ["何か質問はある？"],
  // 学校まで自転車で十五分ぐらいです。 → … ぐらいだよ。
  "n5-essentials/gurai-goro#1gxvpsq": ["学校まで自転車で十五分ぐらい。", "学校まで自転車で十五分ぐらいだ。"],
  // 毎日二時間ぐらい勉強しています。 → … 勉強してる。
  "n5-essentials/gurai-goro#946h85": ["毎日二時間ぐらい勉強している。"],
  // この町には何人ぐらい住んでいますか？ → この町、… 住んでるの？
  "n5-essentials/gurai-goro#4gay05": ["この町には何人ぐらい住んでるの？", "この町、何人ぐらい住んでいるの？", "この町には何人ぐらい住んでいるの？", "この町、何人ぐらい住んでる？"],
  // お金を入れると、切符が出ます。 → … 出るよ。 (and the other n4-conditions lines whose casual side adds よ or ね)
  "n4-conditions/to-natural#gozfyt": ["お金を入れると、切符が出る。"],
  "n4-conditions/to-natural#18siot3": ["駅を出ると、前に公園がある。"],
  "n4-conditions/temo#wcc2vm": ["雨が降っても、自転車で行く。"],
  "n4-conditions/temo#1gkvp7r": ["日曜日でも、この店は開いている。", "日曜日でも、この店は開いてるよ。", "日曜日でも、この店は開いてる。"],
  "n4-conditions/temo#4ukec1": ["今出ても、間に合わない。"],
  "n4-conditions/shi#17h7f2t": ["この町は静かだし、人も優しい。"],
  "n4-conditions/noni#fj5be9": ["この店は安いのに、おいしい。"],
  "n4-conditions/temo#jcxfzg": ["誰が来ても、ドアを開けないで。"],
  "n4-conditions/conditionals-compared#138izq6": ["田中さんが来たら、呼んで。"],
  // casual てる for ている
  "n4-conditions/to-natural#16thmv2": ["外に出ると、雪が降ってた。"],
  "n4-conditions/nara#1ljam4l": ["疲れてるなら、少し休んで。"],
  "n4-conditions/noni#v0u2uo": ["傘を持ってるのに、使わないの？"],
  // 日曜日なのに、会社に行かなければなりません。 → … 行かなきゃ。 (and the casual must forms of n5-essentials/nakereba)
  "n4-conditions/noni#1a8cxjs": ["日曜日なのに、会社に行かなければならない。", "日曜日なのに、会社に行かなきゃいけない。", "日曜日なのに、会社に行かなくちゃ。", "日曜日なのに、会社に行かないと。", "日曜日なのに、会社に行かなくちゃいけない。", "日曜日なのに、会社に行かなければいけない。", "日曜日なのに、会社に行かないといけない。"],
  // すみません、駅に行きたいんですけど… → あの、… んだけど…
  "n4-conditions/kedo#x77ubs": ["すみません、駅に行きたいんだけど…"],
  // 病院に行ったらどうですか？ → 病院に行ったらどう？ (the lesson says casual speech stops at たら or ば)
  "n4-conditions/advice#1e8eqxi": ["病院に行ったら？", "病院に行けば？"],
  "n4-conditions/advice#i1pie6": ["窓を開けたら？", "窓を開ければ？"],
  "n4-conditions/advice#1wldqn5": ["一度先生に相談したら？", "一度先生に相談すれば？"],
  // n4-plans: casual keeps ている or contracts it to てる, and てしまう/ておく may stay full or contract (ちゃう, とく).
  "n4-plans/you-ni#l7cd4n": ["日本語が話せるように、毎日練習している。"],
  "n4-plans/you-ni-suru-naru#11z1bmo": ["毎日野菜を食べるようにしてる。"],
  "n4-plans/you-ni-suru-naru#1nvi1qp": ["夜はコーヒーを飲まないようにしてる。"],
  "n4-plans/you-to-omou#1iuf5zd": ["週末は部屋を掃除しようと思っている。"],
  "n4-plans/you-to-omou#f2zah6": ["来年、新しい車を買おうと思っている。"],
  "n4-plans/you-to-omou#ob28ce": ["昼ご飯は駅の前の店で食べようと思っているんだけど、一緒に行かない？"],
  "n4-plans/you-to-omou#1guem0l": ["明日は十時に東京に着く予定。"],
  "n4-plans/te-shimau#1nbg0o9": ["宿題はもう全部やってしまった。"],
  "n4-plans/te-shimau#q81gnk": ["この本、一日で読んでしまった。"],
  "n4-plans/te-shimau#zi42k3": ["今日中に洗濯をしちゃおう。"],
  "n4-plans/te-shimau#32ixa0": ["電車に傘を忘れてしまった。"],
  "n4-plans/te-shimau#1dkm7n1": ["友達のカップを割っちゃった。"],
  "n4-plans/te-shimau#1c59cx0": ["会議に遅れてしまって、ごめん。"],
  "n4-plans/te-shimau#1glnaqe": ["財布を落としてしまった。"],
  "n4-plans/te-shimau#sjinp4": ["ケーキを全部食べてしまった。"],
  "n4-plans/te-oku#7shu4f": ["旅行の前に、天気を調べとく。"],
  "n4-plans/te-oku#mf2i1d": ["授業の前に、このページを読んでおいてね。"],
  "n4-plans/te-oku#rt0jc3": ["ご飯を作っておくね。"],
  "n4-plans/te-oku#odssoi": ["パーティーの前に部屋を掃除しといた。"],
  "n4-plans/te-oku#1cn4yyl": ["暑いから、窓を開けておいて。"],
  "n4-plans/te-oku#1qcl650": ["そのままにしておいて。"],
  "n4-plans/te-aru#b6h0pp": ["ホテルはもう予約してある。"],
  "n4-plans/te-shimau#nvh0y2": ["週末に映画を三本見ちゃった。"],
  "n4-plans/te-oku#16bsjgw": ["使ったお皿は、後で洗うから、そこに置いといて。"],
  "n4-plans/te-oku#kfp7f4": ["寒いから、エアコンはつけておくね。"],
  // この辞書は漢字を調べるのに便利です。 → … 便利だよ。 (a な-adjective ends bare or with だ; よ optional)
  "n4-plans/noni-purpose#8x7cby": ["この辞書は漢字を調べるのに便利。", "この辞書は漢字を調べるのに便利だ。", "この辞書は漢字を調べるのに便利だね。"],
  // この仕事をするのに日本語が必要ですか？ → … 必要？
  "n4-plans/noni-purpose#w72roy": ["この仕事をするのに日本語が必要なの？"],
  // 私は漢字を百ぐらい書くことができます。 → … できるよ。
  "n4-plans/koto-ga-dekiru#1ra0hp0": ["私は漢字を百ぐらい書くことができる。"],
  // 遅れないようにしてください。 → 遅れないようにしてね。
  "n4-plans/you-ni-suru-naru#1exvksz": ["遅れないようにね。"],
  // Into polite
  // コーヒー [飲|の]む？ → コーヒー を [飲|の]みます か？
  "particles/ka-question#pn76pr": ["コーヒー飲みますか？"],
  // [日本|にほん] は [電車|でんしゃ] が [便利|べんり] だ よ。 → … [便利|べんり] です。
  "word-order/topic-comment#16i0ty1": ["日本は電車が便利ですよ。"],
  // [田中|たなか]-さん は [先生|せんせい] だ よ。 → … [先生|せんせい] です。
  "grammar/desu-da#pczdqy": ["田中さんは先生ですよ。"],
  // [元気|げんき]？ → [元気|げんき] です か？
  "grammar/na-adjectives#d9tbte": ["お元気ですか？"],
  // ここ で [写真|しゃしん] を [撮|と]っちゃ だめ。 → … [撮|と]って は いけません。
  "n5-essentials/temo-ii#1yra2zc": ["ここで写真を撮っちゃいけません。", "ここで写真を撮ってはだめです。"],
  // [図書館|としょかん] で [電話|でんわ] しちゃ だめ。 → … [電話|でんわ] して は いけません。
  "n5-essentials/temo-ii#95xdwm": ["図書館で電話しちゃいけません。", "図書館で電話してはだめです。"],
  // [授業|じゅぎょう] に [遅|おく]れて は いけない よ。 → … [遅|おく]れて は いけません よ。
  "n5-essentials/temo-ii#10cignp": ["授業に遅れちゃいけませんよ。"],
  // [電気|でんき]、 [消|け]さないで。 → [電気|でんき] を [消|け]さないで ください。
  "n5-essentials/naide-kudasai#1g9bxlo": ["電気、消さないでください。"],
  // この こと、 [誰|だれ] に も [言|い]わないで ね。 → この こと は … [言|い]わないで ください ね。
  "n5-essentials/naide-kudasai#r6ufmi": ["このこと、誰にも言わないでくださいね。"],
  // [私|わたし] の ケーキ、 [食|た]べないで ね。 → [私|わたし] の ケーキ を [食|た]べないで ください ね。
  "n5-essentials/naide-kudasai#16ew9bd": ["私のケーキ、食べないでくださいね。"],
  // [毎日|まいにち] [薬|くすり] を [飲|の]まなければ ならない。 → … [飲|の]まなければ なりません。
  "n5-essentials/nakereba#jcr9yq": ["毎日薬を飲まなければいけません。"],
  // [明日|あした] は [六時|ろくじ] に [起|お]きなくて は いけない。 → … [起|お]きなくて は いけません。
  "n5-essentials/nakereba#v1zekw": ["明日は六時に起きなくてはなりません。"],
  // [今日|きょう] は [早|はや]く [帰|かえ]らなければ いけない。 → … [帰|かえ]らなければ いけません。
  "n5-essentials/nakereba#iknqpm": ["今日は早く帰らなければなりません。"],
  // [明日|あした] テスト だ から、 [勉強|べんきょう] しなくちゃ。 → … です から、 [勉強|べんきょう] しない と いけません。
  "n5-essentials/nakereba#ezxelw": ["明日テストですから、勉強しなければいけません。", "明日テストですから、勉強しなくてはいけません。", "明日テストですから、勉強しなければなりません。"],
  // そろそろ [寝|ね]ない と。 → そろそろ [寝|ね]ない と いけません。
  "n5-essentials/nakereba#rsrkb1": ["そろそろ寝なければいけません。"],
  // [今日|きょう] は [銀行|ぎんこう] に [行|い]かなくて は いけない。 → … [行|い]かなくて は いけません。
  "n5-essentials/nakereba#xcv4kq": ["今日は銀行に行かなくてはなりません。"],
  // [毎晩|まいばん] [犬|いぬ] の [散歩|さんぽ] を しなくて は いけない。 → … しなくて は いけません。
  "n5-essentials/nakereba#6xpx2s": ["毎晩犬の散歩をしなくてはなりません。"],
  // もう [遅|おそ]い から、 [帰|かえ]らない と。 → もう [遅|おそ]い です から、 [帰|かえ]らない と いけません。
  "n5-essentials/nakereba#12ezwaq": ["もう遅いですから、帰らなければいけません。", "もう遅いですから、帰らなくてはいけません。", "もう遅いですから、帰らなければなりません。"],
  // もう [少|すこ]し [野菜|やさい] を [食|た]べない と いけない よ。 → … [食|た]べない と いけません よ。
  "n5-essentials/nakereba#123srnu": ["もう少し野菜を食べなければいけませんよ。", "もう少し野菜を食べなくてはいけませんよ。"],
  // [靴|くつ]、 [脱|ぬ]がなくて も いい？ → [靴|くつ] を [脱|ぬ]がなくて も いい です か？
  "n5-essentials/nakute-mo-ii#1wc5prk": ["靴、脱がなくてもいいですか？"],
  // テスト の [後|あと] で、 [何|なに] する？ → テスト の [後|あと] で、 [何|なに] を します か？
  "n5-essentials/mae-ato#1sut6q7": ["テストの後で、何しますか？"],
  // [暇|ひま] な とき、 [何|なに] する？ → [暇|ひま] な とき、 [何|なに] を します か？
  "n5-essentials/toki#7cud57": ["暇なとき、何しますか？"],
  // [兄|あに] は [歌|うた]う の が [上手|じょうず] だ よ。 → … [上手|じょうず] です。
  "n5-essentials/no-nominaliser#znnrvi": ["兄は歌うのが上手ですよ。"],
  // [朝|あさ] [早|はや]く [起|お]きる の は [大変|たいへん] だ よ。 → … [大変|たいへん] です。
  "n5-essentials/no-nominaliser#8p9uq0": ["朝早く起きるのは大変ですよ。"],
  // [肉|にく] と [魚|さかな]、 どっち が [好|す]き？ → [肉|にく] と [魚|さかな] と、 どちら が [好|す]き です か？
  "n5-essentials/comparing#1n3bvws": ["肉と魚、どちらが好きですか？", "肉と魚と、どっちが好きですか？"],
  // [山|やま] と [海|うみ]、 どっち が [好|す]き？ → [山|やま] と [海|うみ] と、 どちら が [好|す]き です か？
  "n5-essentials/comparing#bnz9j2": ["山と海、どちらが好きですか？", "山と海と、どっちが好きですか？"],
  // この [水|みず]、 [飲|の]まない ほう が いい よ。 → この [水|みず] は [飲|の]まない ほう が いい です よ。
  "n5-essentials/hou-ga-ii#182az6z": ["この水、飲まないほうがいいですよ。"],
  // この [漢字|かんじ] の [読|よ]み[方|かた]、 [教|おし]えて。 → … [読|よ]み[方|かた] を [教|おし]えて ください。
  "n5-essentials/kata#ikuznv": ["この漢字の読み方、教えてください。"],
  // この カメラ の [使|つか]い[方|かた]、 [簡単|かんたん] だ よ。 → … [使|つか]い[方|かた] は [簡単|かんたん] です よ。
  "n5-essentials/kata#fwe68g": ["このカメラの使い方、簡単ですよ。"],
  // 納豆、食べたことある？ → 納豆を食べたことがありますか？
  "n5-essentials/ta-koto-ga-aru#1afcm71": ["納豆、食べたことがありますか？", "納豆は食べたことがありますか？"],
  // この映画、何度も見たことがあるよ。 → この映画は … ありますよ。
  "n5-essentials/ta-koto-ga-aru#pb02a": ["この映画、何度も見たことがありますよ。"],
  // もう昼ご飯、食べた？ → もう昼ご飯を食べましたか？
  "n5-essentials/mou-mada#yvehzv": ["もう昼ご飯、食べましたか？"],
  // おなかいっぱい。もう食べられない。 → おなかがいっぱいです。…
  "n5-essentials/mou-mada#1a8wcuk": ["おなかいっぱいです。もう食べられません。"],
  // 雨、まだ降ってる？ → 雨はまだ降っていますか？
  "n5-essentials/mou-mada#10jtrkc": ["雨、まだ降っていますか？"],
  // その映画、まだ見ていない。 → その映画はまだ見ていません。
  "n5-essentials/mou-mada#1mwsqx6": ["その映画、まだ見ていません。"],
  // この問題、簡単すぎるね。 → この問題は簡単すぎますね。
  "n5-essentials/sugiru#da0mwj": ["この問題、簡単すぎますね。"],
  // この町、何人ぐらい住んでるの？ → この町には … 住んでいますか？
  "n5-essentials/gurai-goro#1mlyu75": ["この町、何人ぐらい住んでいますか？"],
  // どれくらい日本にいるの？ → どれくらい日本にいるんですか？
  "n5-essentials/gurai-goro#1chpbj": ["どれくらい日本にいますか？"],
  // 日曜日なのに、会社に行かなきゃ。 → … 行かなければなりません。
  "n4-conditions/noni#iclkij": ["日曜日なのに、会社に行かなければいけません。", "日曜日なのに、会社に行かなくてはいけません。", "日曜日なのに、会社に行かないといけません。", "日曜日なのに、会社に行かなくてはなりません。"],
  // あの、駅に行きたいんだけど… → すみません、… んですけど…
  "n4-conditions/kedo#1leoncm": ["あの、駅に行きたいんですけど…"],
  // 雨が降っても、自転車で行くよ。 → … 行きます。 (and the other n4-conditions lines whose よ or ね can stay)
  "n4-conditions/temo#bil48j": ["雨が降っても、自転車で行きますよ。"],
  "n4-conditions/temo#msiern": ["日曜日でも、この店は開いていますよ。"],
  "n4-conditions/shi#1l0ua5p": ["この町は静かですし、人も優しいですよ。"],
  "n4-conditions/to-natural#1xurpql": ["お金を入れると、切符が出ますよ。"],
  "n4-conditions/to-natural#173b99": ["駅を出ると、前に公園がありますよ。"],
  "n4-conditions/noni#17bbu6i": ["この店は安いのに、おいしいですね。"],
  "n4-conditions/temo#1874ocf": ["誰が来ても、ドアを開けないでくださいね。"],
  "n4-conditions/conditionals-compared#bsxfjt": ["田中さんが来たら、呼んでくださいね。"],
  // この料理は高いけど、おいしい。 → … 高いですが、… (the lesson teaches が after です as the polite “but”)
  "n4-conditions/kedo#1v7yv7z": ["この料理は高いですが、おいしいです。"],
  "n4-conditions/kedo#16vje7h": ["行きたいですが、時間がありません。"],
  // 兄は背も高いし、頭もいい。 → … 高いですし、… (the clause before し needn't be polite)
  "n4-conditions/shi#1kqj66": ["兄は背も高いし、頭もいいです。"],
  // n4-plans: the lessons say 〜ちゃいました is heard in friendly polite talk; the full form is the line.
  "n4-plans/te-shimau#lx9lfu": ["宿題はもう全部やっちゃいました。"],
  "n4-plans/te-shimau#fn3fm3": ["この本、一日で読んじゃいました。"],
  "n4-plans/te-shimau#xjz81n": ["電車に傘を忘れちゃいました。"],
  "n4-plans/te-shimau#26r4r1": ["財布を落としちゃいました。"],
  "n4-plans/te-shimau#e8mf3v": ["ケーキを全部食べちゃいました。"],
  "n4-plans/te-aru#uqh71z": ["ホテルはもう予約してありますよ。"],
  "n4-plans/te-shimau#i1z36g": ["週末に映画を三本見ちゃいました。"],
  "n4-plans/te-shimau#5iiz5f": ["会議に遅れちゃって、すみません。"],
  // n4-plans lines whose よ or ね can stay, and a から clause that needn't be polite
  "n4-plans/noni-purpose#4jdwne": ["この辞書は漢字を調べるのに便利ですよ。"],
  "n4-plans/koto-ga-dekiru#7f5d42": ["私は漢字を百ぐらい書くことができますよ。"],
  "n4-plans/te-oku#1405syo": ["授業の前に、このページを読んでおいてくださいね。"],
  "n4-plans/you-ni-suru-naru#1p8g0qe": ["遅れないようにしてくださいね。"],
  "n4-plans/te-oku#ouuldh": ["使ったお皿は、後で洗うから、そこに置いておいてください。"],
  // n4-plans, te-miru to hajimeru. Into casual: bare plain endings, ている → てる, ていく → てく.
  "n4-plans/te-iku-kuru#1nncblp": ["ピクニックにはお弁当を持ってく。"],
  "n4-plans/te-iku-kuru#15btd1j": ["友達の家には花を持ってく。"],
  "n4-plans/te-iku-kuru#1icl0o1": ["飲み物を買ってくる。"],
  "n4-plans/te-iku-kuru#bq2ghx": ["ちょっと郵便局に行ってくる。", "ちょっと郵便局に行ってくるよ。"],
  "n4-plans/te-iku-kuru#1thp0jk": ["夕方には帰ってくる。"],
  "n4-plans/tokoro#1i7t9wd": ["これから晩ご飯を作るところ。", "これから晩ご飯を作るところだ。"],
  "n4-plans/tokoro#11i68n9": ["ちょうど今、家を出るところ。", "ちょうど今、家を出るところだ。"],
  "n4-plans/tokoro#1u90d73": ["もう寝るところだったけど、大丈夫。"],
  "n4-plans/tokoro#14ub69s": ["今、宿題をしているところ。", "今、宿題をしてるところだ。", "今、宿題をしてるところだよ。", "今、宿題をしているところだ。", "今、宿題をしているところだよ。"],
  "n4-plans/tokoro#14k9teh": ["今、調べてるところだから、ちょっと待って。"],
  "n4-plans/tokoro#1awh64m": ["駅に向かっているところ。", "駅に向かってるところだ。", "駅に向かってるところだよ。", "駅に向かっているところだ。", "駅に向かっているところだよ。"],
  "n4-plans/tokoro#pjkl7a": ["今、家に着いたところ。", "今、家に着いたところだ。"],
  "n4-plans/tokoro#11cpbu1": ["ちょうど昼ご飯を食べたところだから、今は大丈夫だよ。"],
  "n4-plans/tokoro#ebfqku": ["今、仕事が終わったところ。", "今、仕事が終わったところだ。"],
  "n4-plans/ta-bakari#1gly4as": ["先月日本に来たばかり。", "先月日本に来たばかりだ。", "先月日本に来たばかりだよ。"],
  "n4-plans/ta-bakari#2lueg5": ["このパソコン、買ったばかりなのに、もう壊れちゃった。"],
  "n4-plans/nagara#1juz6hh": ["テレビを見ながら食べないでね。"],
  "n4-plans/made-ni-aida#eyi19m": ["金曜日までにレポートを出して。"],
  "n4-plans/made-ni-aida#1r7akcq": ["七時までに帰る。"],
  "n4-plans/made-ni-aida#1o1dbsv": ["私が料理を作ってる間、子供たちはテレビを見てた。", "私が料理を作っている間、子供たちはテレビを見てた。", "私が料理を作ってる間、子供たちはテレビを見ていた。"],
  "n4-plans/made-ni-aida#723qzz": ["電車に乗ってる間、ずっと寝てた。", "電車に乗っている間、ずっと寝てた。", "電車に乗ってる間、ずっと寝ていた。"],
  "n4-plans/made-ni-aida#dv7u11": ["待っている間、この雑誌を読んでいてね。", "待ってる間、この雑誌を読んでいて。", "待ってる間、この雑誌を読んでて。", "待っている間、この雑誌を読んでて。", "待ってる間、この雑誌を読んでてね。"],
  "n4-plans/made-ni-aida#3q5ae": ["休みの間に、髪を切ってくる。", "休みの間に、髪を切ってくるよ。"],
  "n4-plans/made-ni-aida#1iw278": ["弟がいない間に、弟のケーキを食べてしまった。"],
  "n4-plans/naide-zuni#12p517s": ["傘を持たないで出かけちゃった。"],
  "n4-plans/naide-zuni#1px7v83": ["辞書を使わないで読んでみてね。"],
  "n4-plans/te-miru#156k86e": ["分からない言葉は、辞書で調べてみてね。"],
  "n4-plans/hajimeru#o77ath": ["彼は十年同じ会社で働き続けてる。"],
  "n4-plans/hajimeru#1k2l48g": ["分からなくても、聞き続けてね。"],
  "n4-plans/hajimeru#42kj6i": ["みんなが食べ終わるまで、待って。"],
  // Into polite: ですよ kept, なんです for なんだ, ちゃいました, ている contracted.
  "n4-plans/te-iku-kuru#g1pr16": ["ちょっと郵便局に行ってきますね。"],
  "n4-plans/te-iku-kuru#1du191o": ["夕方には帰ってきますよ。"],
  "n4-plans/tokoro#18207on": ["これから晩ご飯を作るところですよ。"],
  "n4-plans/tokoro#13cutbz": ["ちょうど今、家を出るところですよ。"],
  "n4-plans/tokoro#cisz4y": ["今、家に着いたところですよ。"],
  "n4-plans/tokoro#16r4dyi": ["今、仕事が終わったところですよ。"],
  "n4-plans/tokoro#9hownc": ["今、宿題をしてるところです。"],
  "n4-plans/tokoro#z5fdmn": ["今、調べてるところですから、ちょっと待ってください。"],
  "n4-plans/tokoro#30xfli": ["駅に向かってるところです。"],
  "n4-plans/ta-bakari#3aq4t9": ["先月日本に来たばかりなんです。"],
  "n4-plans/ta-bakari#1fx5mcn": ["このパソコン、買ったばかりなのに、もう壊れちゃいました。"],
  "n4-plans/made-ni-aida#1uq14zg": ["七時までに帰りますよ。"],
  "n4-plans/made-ni-aida#1vlnxfo": ["私が料理を作ってる間、子供たちはテレビを見てました。", "私が料理を作っている間、子供たちはテレビを見てました。", "私が料理を作ってる間、子供たちはテレビを見ていました。"],
  "n4-plans/made-ni-aida#tfuwvo": ["電車に乗ってる間、ずっと寝てました。", "電車に乗っている間、ずっと寝てました。", "電車に乗ってる間、ずっと寝ていました。"],
  "n4-plans/made-ni-aida#w2awgh": ["待っている間、この雑誌を読んでてください。", "待ってる間、この雑誌を読んでいてください。", "待ってる間、この雑誌を読んでてください。"],
  "n4-plans/made-ni-aida#1yw9cdv": ["休みの間に、髪を切ってきますね。"],
  "n4-plans/made-ni-aida#1v1ck2f": ["弟がいない間に、弟のケーキを食べちゃいました。"],
  "n4-plans/naide-zuni#1le7c2y": ["傘を持たないで出かけちゃいました。"],
  "n4-plans/hajimeru#xzyp99": ["彼は十年同じ会社で働き続けてます。"],
  // n4-giving-voice, into casual: を kept or dropped in questions, the long causative passive.
  "n4-giving-voice/ageru-kureru-morau#19ovck6": ["猫にご飯をあげた？"],
  "n4-giving-voice/ageru-kureru-morau#1jnwqb2": ["誰がこのお菓子くれたの？"],
  "n4-giving-voice/ageru-kureru-morau#lb63l0": ["誕生日に何をもらった？"],
  "n4-giving-voice/requests#tciy9x": ["その塩を取ってくれる？", "その塩取ってくれる？"],
  "n4-giving-voice/requests#1i32fba": ["ちょっと手伝ってくれる？"],
  "n4-giving-voice/requests#1wbwg9k": ["帰りに牛乳を買ってきてもらえない？", "帰りに牛乳買ってきてもらえる？"],
  "n4-giving-voice/requests#d0c6k0": ["駅に着いたら、電話してもらえる？"],
  "n4-giving-voice/requests#19hxrl3": ["もう少しゆっくり話してくれる？"],
  "n4-giving-voice/te-ageru-kureru-morau#1udcgdc": ["子供に本を読んであげるのが好きだ。", "子供に本を読んであげるのが好きだよ。"],
  // The same cards with を dropped, as in speech.
  "n4-giving-voice/ageru-kureru-morau#1x8z6co": ["友達に花あげた。"],
  "n4-giving-voice/ageru-kureru-morau#gzxe8t": ["弟に古いゲームあげた。"],
  "n4-giving-voice/ageru-kureru-morau#lwm225": ["母がこの時計くれた。"],
  "n4-giving-voice/ageru-kureru-morau#ndi83k": ["父に自転車もらった。"],
  "n4-giving-voice/te-ageru-kureru-morau#1jgpyvv": ["妹に宿題教えてあげた。"],
  "n4-giving-voice/te-ageru-kureru-morau#yoax6s": ["母が毎朝お弁当作ってくれる。"],
  "n4-giving-voice/te-ageru-kureru-morau#1sle6fr": ["友達に部屋の掃除手伝ってもらった。"],
  "n4-giving-voice/causative-passive#12ywvob": ["子供のとき、毎日牛乳を飲ませられた。"],
  "n4-giving-voice/causative-passive#1u737cw": ["先輩に重い荷物を運ばせられた。"],
  "n4-giving-voice/causative-passive#nm818j": ["駅で一時間も待たせられた。"],
  // n4-giving-voice, into polite: the casual line's word order kept, the long causative passive.
  "n4-giving-voice/ageru-kureru-morau#q5g4bo": ["猫にご飯あげましたか？"],
  "n4-giving-voice/ageru-kureru-morau#h90mz3": ["誕生日に何もらいましたか？"],
  "n4-giving-voice/ageru-kureru-morau#10ccm48": ["誰がこのお菓子をくれましたか？"],
  "n4-giving-voice/requests#k0vach": ["その塩、取ってくれますか？", "その塩を取ってくれませんか？", "その塩、取ってくれませんか？"],
  "n4-giving-voice/requests#1mklorr": ["ちょっと手伝ってくれますか？"],
  "n4-giving-voice/requests#1o5j1yl": ["帰りに牛乳を買ってきてもらえませんか？"],
  "n4-giving-voice/requests#1qep9qp": ["駅に着いたら、電話してもらえますか？"],
  "n4-giving-voice/requests#8ni4s4": ["もう少しゆっくり話してくれますか？"],
  "n4-giving-voice/sasete-kudasai#1ey8cyn": ["ごめんなさい、少し考えさせてください。"],
  "n4-giving-voice/causative-passive#1xxlxds": ["子供のとき、毎日牛乳を飲ませられました。"],
  "n4-giving-voice/causative-passive#12qwk33": ["先輩に重い荷物を運ばせられました。"],
  "n4-giving-voice/causative-passive#10bjkk8": ["駅で一時間も待たせられました。"],
  // Purpose, cause and reasons (unit 十四)
  // [日本|にほん] の [大学|だいがく] に [入|はい]る ため に、 … [勉強|べんきょう] して います。 → … してる。 (している, not contracted)
  "n3-reasons/tame-ni#1sx903q": ["日本の大学に入るために、毎日勉強している。"],
  // [新|あたら]しい [車|くるま] を [買|か]う ため に、 [貯金|ちょきん] して います。 → … してる。
  "n3-reasons/tame-ni#ve7dfm": ["新しい車を買うために、貯金している。"],
  // [田中|たなか]-さん に [電話|でんわ] を くれる よう に [伝|つた]えて ください。 → … [電話|でんわ] くれる … [伝|つた]えて。 (casual keeps or drops を)
  "n3-reasons/you-ni-iu#3663ls": ["田中さんに電話をくれるように伝えて。"],
  // Into polite: [田中|たなか]-さん に [電話|でんわ] くれる よう に [伝|つた]えて。 → … [電話|でんわ] を くれる … [伝|つた]えて ください。
  "n3-reasons/you-ni-iu#127z5ak": ["田中さんに電話くれるように伝えてください。"],
  // [彼|かれ] は [十年|じゅうねん] も … [住|す]んで いた ん です か？ … → … [住|す]んで いた の？ … (住んでた)
  "n3-reasons/wake-da#17g8yln": ["彼は十年も日本に住んでたの？日本語が上手なわけだね。"],
  // Time and change (unit 十五)
  // [覚|おぼ]えて いる うち に、 メモ して おきます。 → … おこう。 (or the plain おく)
  "n3-time/uchi-ni#6l7x5t": ["覚えているうちに、メモしておく。"],
  // Into polite: … メモ して おこう。 → … おきます。 (or the polite volitional)
  "n3-time/uchi-ni#1qlwwn6": ["覚えているうちに、メモしておきましょう。"],
  // [忘|わす]れない うち に、 [今|いま] [払|はら]って おきます。 → … おく ね。 (ね is optional)
  "n3-time/uchi-ni#qu2j7u": ["忘れないうちに、今払っておく。"],
  // Into polite: … [払|はら]って おく ね。 → … おきます。 (ね kept)
  "n3-time/uchi-ni#2ydvfm": ["忘れないうちに、今払っておきますね。"],
  // ベッド に [入|はい]った とたん、 [寝|ね]て しまいました。 → … しまった。 (ちゃった in speech)
  "n3-time/ta-totan#1f7a1zx": ["ベッドに入ったとたん、寝ちゃった。"],
  // [会議|かいぎ] の [最中|さいちゅう] に、 [電話|でんわ] が [鳴|な]って しまいました。 → … しまった。 (ちゃった)
  "n3-time/saichuu-ni#a5hx7d": ["会議の最中に、電話が鳴っちゃった。"],
  // [今|いま]、 [会議|かいぎ] の [準備|じゅんび] の [最中|さいちゅう] です。 → … なん だ。 (or だ, だ よ, or bare)
  "n3-time/saichuu-ni#1nosg6r": ["今、会議の準備の最中だ。", "今、会議の準備の最中だよ。", "今、会議の準備の最中。"],
  // Into polite: … [最中|さいちゅう] なん だ。 → … [最中|さいちゅう] です。 (or なんです)
  "n3-time/saichuu-ni#mqrkrm": ["今、会議の準備の最中なんです。"],
  // [旅行|りょこう] の たび に、 … [撮|と]って しまいます。 → … しまう。 (ちゃう)
  "n3-time/tabi-ni#119gypq": ["旅行のたびに、写真を何百枚も撮っちゃう。"],
  // この バス は [十五分|じゅうごふん]ごと に [来|き]ます。 → … [来|く]る よ。 (よ is optional)
  "n3-time/goto-oki-ni#xxlnrg": ["このバスは十五分ごとに来る。"],
  // Into polite: … [来|く]る よ。 → … [来|き]ます。 (よ kept)
  "n3-time/goto-oki-ni#nqtyak": ["このバスは十五分ごとに来ますよ。"],
  // [席|せき] は [一|ひと]つおき に [座|すわ]って ください。 → … [座|すわ]って ね。 (ね is optional)
  "n3-time/goto-oki-ni#z4gvkz": ["席は一つおきに座って。"],
  // よく [考|かんが]えた [上|うえ] で、 [決|き]めます。 → … [決|き]める よ。 (よ is optional)
  "n3-time/ue-de#1oifbdr": ["よく考えた上で、決める。"],
  // [家族|かぞく] と [相談|そうだん] の [上|うえ] で、 [返事|へんじ] します。 → … [返事|へんじ] する ね。 (ね is optional)
  "n3-time/ue-de#11wfqbt": ["家族と相談の上で、返事する。"],
  // Into polite: … [返事|へんじ] する ね。 → … [返事|へんじ] します。 (ね may stay)
  "n3-time/ue-de#1jmjgwi": ["家族と相談の上で、返事しますね。"],
  // [部屋|へや] を [探|さが]す [上|うえ] で、 … [大事|だいじ] です。 → … [大事|だいじ] だ よ。 (よ is optional)
  "n3-time/ue-de#1ansziw": ["部屋を探す上で、駅に近いかどうかは大事だ。"],
  // Into polite: … [大事|だいじ] だ よ。 → … [大事|だいじ] です。 (よ kept)
  "n3-time/ue-de#fpcmbg": ["部屋を探す上で、駅に近いかどうかは大事ですよ。"],
  // Relations, viewpoint and what's said (unit 十六)
  // … [計画|けいかく] について [話|はな]します。 → … [話|はな]す よ。 (よ is optional)
  "n3-relations/ni-tsuite#1fj0a1l": ["明日の会議で、新しい計画について話す。"],
  // Into polite: … [話|はな]す よ。 → … [話|はな]します。 (よ kept)
  "n3-relations/ni-tsuite#1hc1wyg": ["明日の会議で、新しい計画について話しますよ。"],
  // [事故|じこ] に[関|かん]する ニュース を [見|み]ました か？ → … ニュース、 [見|み]た？ (を kept)
  "n3-relations/ni-tsuite#12ye8pc": ["事故に関するニュースを見た？"],
  // Into polite: … ニュース、 [見|み]た？ → … を [見|み]ました か？ (を dropped)
  "n3-relations/ni-tsuite#13ybuhl": ["事故に関するニュース、見ましたか？"],
  // … いつも [丁寧|ていねい] です。 → … [丁寧|ていねい] だ よ。 (or だ, or bare)
  "n3-relations/ni-taishite#1p7rerw": ["田中さんはお客様に対していつも丁寧だ。", "田中さんはお客様に対していつも丁寧。"],
  // … [会議|かいぎ] に [出|で]ます。 → … [出|で]る よ。 (よ is optional)
  "n3-relations/toshite#zp8ysw": ["田中さんはチームの代表として会議に出る。"],
  // … お[菓子|かし] です。 → … お[菓子|かし] だ よ。 (or だ, or bare)
  "n3-relations/toshite#fgptnx": ["これはお土産として人気があるお菓子だ。", "これはお土産として人気があるお菓子。"],
  // … [安|やす]い [割|わり] に [便利|べんり] です よ。 → … [便利|べんり] だ よ。 (or だ, or bare)
  "n3-relations/ni-shite-wa#191p0z7": ["このかばんは安い割に便利だ。", "このかばんは安い割に便利。"],
  // 「[花見|はなみ]」 と いう の は … です。 → って いう の は … だ よ。 (という kept, or よ dropped)
  "n3-relations/to-iu-no-wa#1gk7hym": ["「花見」というのは、桜を見ながら食べたり飲んだりすることだよ。", "「花見」っていうのは、桜を見ながら食べたり飲んだりすることだ。"],
  // Into polite: って いう の は … だ よ。 → と いう の は … です。 (っていう kept, or よ kept)
  "n3-relations/to-iu-no-wa#kqcivx": ["「花見」っていうのは、桜を見ながら食べたり飲んだりすることです。", "「花見」というのは、桜を見ながら食べたり飲んだりすることですよ。"],
  // … と いう の は、 … [意味|いみ] です よ。 → って いう の は … だ よ。 (という kept)
  "n3-relations/to-iu-no-wa#12ghhk4": ["部長の「検討します」というのは、たぶん「だめ」という意味だよ。"],
  // Into polite: (っていう kept)
  "n3-relations/to-iu-no-wa#12kmacl": ["部長の「検討します」っていうのは、たぶん「だめ」という意味ですよ。"],
  // [友達|ともだち] と いう の は … [思|おも]います。 → って いう の は … [思|おも]う。 (という kept)
  "n3-relations/to-iu-no-wa#1ullxcl": ["友達というのは、困ったときに助けてくれる人のことだと思う。"],
  // Into polite: (っていう kept)
  "n3-relations/to-iu-no-wa#qen2jb": ["友達っていうのは、困ったときに助けてくれる人のことだと思います。"],
  // 「[田中|たなか]-さん」 と いう と … です か？ → って いう と … ？ (という kept)
  "n3-relations/to-ieba#1e5n0w9": ["「田中さん」というと、営業の田中さん？"],
  // Into polite: (っていう kept)
  "n3-relations/to-ieba#qt0ol1": ["「田中さん」っていうと、営業の田中さんですか？"],
  // … [趣味|しゅみ] です。 → … [趣味|しゅみ] だ ね。 (or だ, or bare)
  "n3-relations/to-iu-yori#1ozlc1s": ["今の仕事は、仕事というより趣味だ。", "今の仕事は、仕事というより趣味。"],
  // … むしろ [好|す]き です。 → … むしろ [好|す]き だ よ。 (or だ, or bare)
  "n3-relations/to-iu-yori#1nt8v8m": ["雨の日は嫌いじゃない。むしろ好きだ。", "雨の日は嫌いじゃない。むしろ好き。"],
  // Degree, limits and emphasis (unit 十七)
  // … [山|やま] に [登|のぼ]る つもり です。 → … つもり だ。 (or bare)
  "n3-degree/sae#1cej32i": ["天気さえよければ、明日は山に登るつもり。"],
  // … [探|さが]して いた [本|ほん] です。 → … [本|ほん] だ。 (or bare)
  "n3-degree/koso#k28o03": ["これこそ私が探していた本。"],
  // … [言|い]う ん です。 → … [言|い]う ん だ よ。 (よ is optional)
  "n3-degree/koso#1e85re7": ["好きだからこそ、厳しいことを言うんだ。"],
  // Into polite: … ん だ よ。 → … ん です。 (よ kept)
  "n3-degree/koso#ptnno9": ["好きだからこそ、厳しいことを言うんですよ。"],
  // … [勝|か]てた ん です。 → … ん だ。 (よ added)
  "n3-degree/koso#bi9h90": ["毎日練習したからこそ、試合に勝てたんだよ。"],
  // … [面白|おもしろ]く なります。 → … なる よ。 (よ is optional)
  "n3-degree/ba-hodo#3il9xc": ["日本語は勉強すればするほど面白くなる。"],
  // Into polite: (よ kept)
  "n3-degree/ba-hodo#aerdk6": ["日本語は勉強すればするほど面白くなりますよ。"],
  // … いい です。 → … いい よ。 (よ is optional)
  "n3-degree/ba-hodo#12m94s2": ["返事は早いほどいい。"],
  // Into polite: (よ kept)
  "n3-degree/ba-hodo#1iubyla": ["返事は早いほどいいですよ。"],
  // … [上手|じょうず] です。 → … [上手|じょうず] だ よ。 (or だ, or bare)
  "n3-degree/kurai-extent#zhxwts": ["彼女はプロと同じくらい歌が上手だ。","彼女はプロと同じくらい歌が上手。"],
  // Into polite: (よ kept)
  "n3-degree/kurai-extent#meqzus": ["彼女はプロと同じくらい歌が上手ですよ。"],
  // … して ください。 → … して よ。 (よ is optional)
  "n3-degree/kurai-extent#16qjy5w": ["遅れるなら、電話くらいして。"],
  // Into polite: (よ kept)
  "n3-degree/kurai-extent#1pmrw5y": ["遅れるなら、電話くらいしてくださいよ。"],
  // … [母|はは] くらい です。 → … くらい だ。 (or bare, or よ)
  "n3-degree/kurai-extent#1msxw6x": ["こんな時間に電話してくるのは母くらい。","こんな時間に電話してくるのは母くらいだよ。"],
  // … コンビニ くらい です。 → … くらい だ。 (or bare)
  "n3-degree/kurai-extent#15k00at": ["この町で遅くまで開いているのはコンビニくらい。"],
  // … [卵|たまご] くらい です。 → … くらい だ よ。 (or だ, or bare)
  "n3-degree/kurai-extent#149rhs0": ["冷蔵庫にあるのは卵くらいだ。","冷蔵庫にあるのは卵くらい。"],
  // Into polite: (よ kept)
  "n3-degree/kurai-extent#z7b4no": ["冷蔵庫にあるのは卵くらいですよ。"],
  // … だけ で なく … [話|はな]せます。 → だけ じゃ なくて … [話|はな]せる よ。 (either form, よ optional)
  "n3-degree/dake-de-naku#1hfid78": ["田中さんは英語だけでなく、中国語も話せる。","田中さんは英語だけでなく、中国語も話せるよ。","田中さんは英語だけじゃなくて、中国語も話せる。"],
  // Into polite: (either form, よ kept)
  "n3-degree/dake-de-naku#vhwuwk": ["田中さんは英語だけじゃなくて、中国語も話せます。","田中さんは英語だけでなく、中国語も話せますよ。","田中さんは英語だけじゃなくて、中国語も話せますよ。"],
  // … だけ で なく … [映画|えいが] です。 → だけ じゃ なくて … [映画|えいが] だ よ。 (either form, だ or bare)
  "n3-degree/dake-de-naku#1ykg7nx": ["子供だけでなく、大人も楽しめる映画だよ。","子供だけでなく、大人も楽しめる映画だ。","子供だけじゃなくて、大人も楽しめる映画だ。","子供だけじゃなくて、大人も楽しめる映画。"],
  // Into polite: (either form, よ kept)
  "n3-degree/dake-de-naku#1fezt39": ["子供だけじゃなくて、大人も楽しめる映画です。","子供だけでなく、大人も楽しめる映画ですよ。","子供だけじゃなくて、大人も楽しめる映画ですよ。"],
  // … [得意|とくい] です。 → … [得意|とくい] だ。 (or bare)
  "n3-degree/dake-de-naku#reztn1": ["兄は料理はもちろん、掃除も得意。"],
  // … [男|おとこ]の[子|こ] ばかり です。 → … ばかり だ。 (or bare)
  "n3-degree/bakari#1yd6yhm": ["このクラスは男の子ばかり。"],
  // … [手伝|てつだ]って ください。 → … [手伝|てつだ]って よ。 (よ is optional)
  "n3-degree/bakari#avhjsa": ["寝てばかりいないで、少しは手伝って。"],
  // Into polite: (よ kept)
  "n3-degree/bakari#1rtabn8": ["寝てばかりいないで、少しは手伝ってくださいよ。"],
  // … まだ まだ です。 → … まだ まだ だ よ。 (or だ, or bare)
  "n3-degree/nanka-nante#1cmdtue": ["私なんか、まだまだだ。","私なんか、まだまだ。"],
  // Into polite: (よ kept)
  "n3-degree/nanka-nante#1akmrc2": ["私なんか、まだまだですよ。"],
  // … けっして [忘|わす]れません。 → … [忘|わす]れない よ。 (よ is optional)
  "n3-degree/negative-adverbs#1gtdq03": ["今日のことはけっして忘れない。"],
  // Into polite: (よ kept)
  "n3-degree/negative-adverbs#1faa8zr": ["今日のことはけっして忘れませんよ。"],
  // … [行|おこな]われます。 → … [行|おこな]われる よ。 (よ is optional)
  "n3-degree/tatoe-temo#1epjhw0": ["たとえ雨が降っても、試合は行われる。"],
  // Into polite: (よ kept)
  "n3-degree/tatoe-temo#269cji": ["たとえ雨が降っても、試合は行われますよ。"],
  // … [大切|たいせつ] です。 → … [大切|たいせつ] だ よ。 (or だ, or bare)
  "n3-degree/tatoe-temo#1k9bpmj": ["たとえ一日五分でも、毎日続けることが大切だ。","たとえ一日五分でも、毎日続けることが大切。"],
  // Into polite: (よ kept)
  "n3-degree/tatoe-temo#p7enkl": ["たとえ一日五分でも、毎日続けることが大切ですよ。"],
  // Into casual: [今朝|けさ] から [熱|ねつ]っぽい ので、 [今日|きょう] は [早|はや]く [帰|かえ]ります。
  "n3-states/ppoi#18llzmv": ["今朝から熱っぽいので、今日は早く帰る。"],
  // Into casual: [父|ちち] は [怒|おこ]りっぽい けど、 [本当|ほんとう] は [優|やさ]しい [人|ひと] です。
  "n3-states/ppoi#11rtybg": ["父は怒りっぽいけど、本当は優しい人。", "父は怒りっぽいけど、本当は優しい人だ。"],
  // Into casual: [冬|ふゆ] は [運動不足|うんどうぶそく] に なりがち です。
  "n3-states/gachi-gimi#12ht0hp": ["冬は運動不足になりがち。", "冬は運動不足になりがちだよ。"],
  // Into casual: [一人|ひとり] で [住|す]んで いる と、 [野菜|やさい] が [足|た]りなく なりがち です。
  "n3-states/gachi-gimi#oxla8p": ["一人で住んでいると、野菜が足りなくなりがち。", "一人で住んでいると、野菜が足りなくなりがちだよ。"],
  // Into casual: [雪|ゆき] の [日|ひ] は、 バス が [遅|おく]れがち です。
  "n3-states/gachi-gimi#1qygvbb": ["雪の日は、バスが遅れがち。", "雪の日は、バスが遅れがちだ。"],
  // Into casual: これ は [初心者|しょしんしゃ] が しがち な ミス です。
  "n3-states/gachi-gimi#1xhzt26": ["これは初心者がしがちなミス。", "これは初心者がしがちなミスだよ。"],
  // Into casual: [今日|きょう] は ちょっと [風邪|かぜ][気味|ぎみ] です。
  "n3-states/gachi-gimi#1ux94ak": ["今日はちょっと風邪気味。", "今日はちょっと風邪気味だよ。"],
  // Into casual: [最近|さいきん] [疲|つか]れ[気味|ぎみ] な ので、 [週末|しゅうまつ] は ゆっくり [休|やす]みたい です。
  "n3-states/gachi-gimi#12uletc": ["最近疲れ気味なので、週末はゆっくり休みたい。"],
  // Into casual: [最近|さいきん]、 [少|すこ]し [太|ふと]り[気味|ぎみ] です。
  "n3-states/gachi-gimi#ajdbig": ["最近、少し太り気味。", "最近、少し太り気味だよ。"],
  // Into casual: [祖母|そぼ] は [今|いま] も [元気|げんき] な まま です。
  "n3-states/mama#wajrro": ["祖母は今も元気なまま。", "祖母は今も元気なままだよ。"],
  // Into casual: [仕事|しごと] は [予定|よてい] より [少|すこ]し [遅|おく]れ[気味|ぎみ] です。
  "n3-states/gachi-gimi#1b6aoc2": ["仕事は予定より少し遅れ気味。", "仕事は予定より少し遅れ気味だよ。"],
  // Into casual: この [町|まち] は [昔|むかし] の まま です。
  "n3-states/mama#p7yov0": ["この町は昔のまま。", "この町は昔のままだよ。"],
  // Into casual: この [魚|さかな] は [生|なま] の まま [食|た]べられます。
  "n3-states/mama#1tegkyj": ["この魚は生のまま食べられる。"],
  // Into casual: [片付|かたづ]けなくて いい です よ。 その まま で [大丈夫|だいじょうぶ] です。
  "n3-states/mama#1uol4my": ["片付けなくていいよ。そのままで大丈夫だよ。"],
  // Into casual: この まま [行|い]く と、 [右|みぎ] に [駅|えき] が あります。
  "n3-states/mama#1x6qozc": ["このまま行くと、右に駅がある。"],
  // Into casual: [野菜|やさい] の [値段|ねだん] は [高|たか]い まま です。
  "n3-states/mama#15pbys": ["野菜の値段は高いまま。", "野菜の値段は高いままだよ。"],
  // Into casual: この [小説|しょうせつ] は まだ [読|よ]みかけ です。
  "n3-states/stem-kakeru#vz3041": ["この小説はまだ読みかけ。", "この小説はまだ読みかけだよ。"],
  // Into casual: [仕事|しごと] が やりかけ な ので、 まだ [帰|かえ]れません。
  "n3-states/stem-kakeru#1efp6n3": ["仕事がやりかけなので、まだ帰れない。"],
  // Into casual: [字|じ] を [間違|まちが]えた ので、 [書|か]き[直|なお]しました。
  "n3-states/stem-naosu#19phv8l": ["字を間違えたので、書き直した。"],
  // Into casual: [答|こた]え が [違|ちが]います。 もう [一度|いちど] [計算|けいさん] し[直|なお]して ください。
  "n3-states/stem-naosu#c1ed8m": ["答えが違う。もう一度計算し直して。"],
  // Into casual: [味|あじ] が [変|へん] だった ので、 スープ を [作|つく]り[直|なお]しました。
  "n3-states/stem-naosu#1tt83k8": ["味が変だったので、スープを作り直した。"],
  // Into casual: よく [分|わ]からなかった ので、 [説明|せつめい] を [読|よ]み[直|なお]しました。
  "n3-states/stem-naosu#zjp3vj": ["よく分からなかったので、説明を読み直した。"],
  // Into casual: [大変|たいへん] な とき こそ、 [家族|かぞく] で [支|ささ]え[合|あ]う こと が [大切|たいせつ] です。
  "n3-states/stem-au#5wbzqd": ["大変なときこそ、家族で支え合うことが大切。", "大変なときこそ、家族で支え合うことが大切だよ。"],
  // Into polite: この かばん、 [安|やす]っぽく [見|み]えない？
  "n3-states/ppoi#c5nmtt": ["このかばん、安っぽく見えないですか？"],
  // Into polite: [今朝|けさ] から [熱|ねつ]っぽい から、 [今日|きょう] は [早|はや]く [帰|かえ]る。
  "n3-states/ppoi#11bykek": ["今朝から熱っぽいから、今日は早く帰ります。"],
  // Into polite: [父|ちち] は [怒|おこ]りっぽい けど、 [本当|ほんとう] は [優|やさ]しい [人|ひと] だ よ。
  "n3-states/ppoi#1ef6fgg": ["父は怒りっぽいけど、本当は優しい人ですよ。"],
  // Into polite: [雪|ゆき] の [日|ひ] は、 バス が [遅|おく]れがち だ よ。
  "n3-states/gachi-gimi#1j7rw75": ["雪の日は、バスが遅れがちですよ。"],
  // Into polite: [最近|さいきん] [疲|つか]れ[気味|ぎみ] だ から、 [週末|しゅうまつ] は ゆっくり [休|やす]みたい。
  "n3-states/gachi-gimi#s9kfe9": ["最近疲れ気味だから、週末はゆっくり休みたいです。", "最近疲れ気味ですから、週末はゆっくり休みたいです。"],
  // Into polite: この [魚|さかな] は [生|なま] の まま [食|た]べられる よ。
  "n3-states/mama#876ud3": ["この魚は生のまま食べられますよ。"],
  // Into polite: [片付|かたづ]けなくて いい よ。 その まま で [大丈夫|だいじょうぶ]。
  "n3-states/mama#pncnoc": ["片付けなくていいですよ。そのままで大丈夫ですよ。"],
  // Into polite: この まま [行|い]く と、 [右|みぎ] に [駅|えき] が ある よ。
  "n3-states/mama#1q1mcu": ["このまま行くと、右に駅がありますよ。"],
  // Into polite: [仕事|しごと] が やりかけ だ から、 まだ [帰|かえ]れない。
  "n3-states/stem-kakeru#1btiiog": ["仕事がやりかけだから、まだ帰れません。", "仕事がやりかけですから、まだ帰れません。"],
  // Into polite: [字|じ] を [間違|まちが]えた から、 [書|か]き[直|なお]した。
  "n3-states/stem-naosu#1nb70uf": ["字を間違えたから、書き直しました。"],
  // Into polite: [答|こた]え が [違|ちが]う よ。 もう [一度|いちど] [計算|けいさん] し[直|なお]して。
  "n3-states/stem-naosu#19jldun": ["答えが違いますよ。もう一度計算し直してください。"],
  // Into polite: [味|あじ] が [変|へん] だった から、 スープ を [作|つく]り[直|なお]した。
  "n3-states/stem-naosu#1ogaq60": ["味が変だったから、スープを作り直しました。"],
  // Into polite: もう [一度|いちど] [考|かんが]え[直|なお]して もらえない？
  "n3-states/stem-naosu#1tutg5h": ["もう一度考え直してもらえないですか？"],
  // Into polite: よく [分|わ]からなかった から、 [説明|せつめい] を [読|よ]み[直|なお]した。
  "n3-states/stem-naosu#1gqtx31": ["よく分からなかったから、説明を読み直しました。"],
  // Into casual: [朝|あさ] [五時|ごじ] に [起|お]きよう と しました が、 [起|お]きられません でした。
  "n3-attitude/you-to-suru#q40u1y": ["朝五時に起きようとしたが、起きられなかった。"],
  // Into casual: [電車|でんしゃ] で [本|ほん] を [読|よ]もう と しました が、 [人|ひと] が [多|おお]くて [読|よ]めません でした。
  "n3-attitude/you-to-suru#1awrv6y": ["電車で本を読もうとしたが、人が多くて読めなかった。"],
  // Into casual: [友達|ともだち] に [電話|でんわ] しよう と しました が、 スマホ が [見|み]つかりません でした。
  "n3-attitude/you-to-suru#1l1ccow": ["友達に電話しようとしたが、スマホが見つからなかった。"],
  // Into casual: [妹|いもうと] は [一人|ひとり] で [着物|きもの] を [着|き]よう と して います。
  "n3-attitude/you-to-suru#1phvxwf": ["妹は一人で着物を着ようとしている。"],
  // Into casual: [大丈夫|だいじょうぶ] な ふり を して いました が、 [本当|ほんとう] は とても [寂|さび]しかった です。
  "n3-attitude/furi-wo-suru#9q4kjx": ["大丈夫なふりをしていたが、本当はとても寂しかった。"],
  // Into casual: [大事|だいじ] な こと は、 [家族|かぞく] に [相談|そうだん] すべき です。
  "n3-attitude/beki#17edq8k": ["大事なことは、家族に相談すべきだよ。", "大事なことは、家族に相談すべき。"],
  // Into casual: これ は [若|わか]い うち に [読|よ]む べき [本|ほん] です。
  "n3-attitude/beki#ht4l2j": ["これは若いうちに読むべき本。", "これは若いうちに読むべき本だよ。"],
  // Into casual: この こと は [先生|せんせい] に も [話|はな]す べき でしょう か？
  "n3-attitude/beki#14umjqb": ["このことは先生にも話すべき？", "このことは先生にも話すべきだろうか？", "このことは先生にも話すべきなのかな？"],
  // Into casual: [会社|かいしゃ] は [給料|きゅうりょう] を もっと [上|あ]げる べき です。
  "n3-attitude/beki#1tm8v0p": ["会社は給料をもっと上げるべきだよ。", "会社は給料をもっと上げるべき。"],
  // Into casual: すみません。 もっと [早|はや]く [言|い]う べき でした。
  "n3-attitude/beki#1v239ju": ["ごめん。もっと早く言うべきだった。"],
  // Into casual: [彼女|かのじょ] の [秘密|ひみつ] を [誰|だれ]か に [話|はな]す べき で は ありません よ。
  "n3-attitude/beki#lqvp5y": ["彼女の秘密を誰かに話すべきじゃないよ。"],
  // Into casual: [彼|かれ] に お[金|かね] を [貸|か]す べき で は ない と [思|おも]います。
  "n3-attitude/beki#cki4q8": ["彼にお金を貸すべきではないと思う。"],
  // Into casual: [子供|こども] の [前|まえ] で そんな [話|はなし] を する べき で は ありません。
  "n3-attitude/beki#f7kefd": ["子供の前でそんな話をするべきではない。"],
  // Into casual: あんな ひどい こと を [言|い]う べき じゃ ありません でした。
  "n3-attitude/beki#17stc0m": ["あんなひどいことを言うべきではなかった。"],
  // Into casual: [人|ひと] の [心|こころ] は [変|か]わる もの です。
  "n3-attitude/mono-da#wevgu8": ["人の心は変わるものだよ。", "人の心は変わるもんだ。", "人の心は変わるもんだよ。"],
  // Into casual: [子供|こども] は すぐ [大|おお]きく なる もの です ね。
  "n3-attitude/mono-da#vm12d5": ["子供はすぐ大きくなるもんだね。"],
  // Into casual: [新|あたら]しい [言葉|ことば] は、 すぐ に は [覚|おぼ]えられない もの です。
  "n3-attitude/mono-da#10o3gku": ["新しい言葉は、すぐには覚えられないものだよ。", "新しい言葉は、すぐには覚えられないもんだ。", "新しい言葉は、すぐには覚えられないもんだよ。"],
  // Into casual: [一年|いちねん] は [早|はや]い もの です ね。
  "n3-attitude/mono-da#1hw5rye": ["一年は早いもんだね。"],
  // Into casual: [初|はじ]めて の [仕事|しごと] は [大変|たいへん] な もの です よ。
  "n3-attitude/mono-da#rqkbnc": ["初めての仕事は大変なもんだよ。"],
  // Into casual: [困|こま]って いる [人|ひと] が いたら、 [助|たす]ける もの です。
  "n3-attitude/mono-da#11ncl10": ["困っている人がいたら、助けるものだよ。", "困っている人がいたら、助けるもんだ。", "困っている人がいたら、助けるもんだよ。"],
  // Into casual: [約束|やくそく] は [守|まも]る もの です。
  "n3-attitude/mono-da#1qe4jwz": ["約束は守るものだよ。", "約束は守るもんだ。", "約束は守るもんだよ。"],
  // Into casual: [食|た]べる [前|まえ] に は、 [手|て] を [洗|あら]う もの です よ。
  "n3-attitude/mono-da#15uut86": ["食べる前には、手を洗うもんだよ。"],
  // Into casual: [先輩|せんぱい] に は [先|さき] に [挨拶|あいさつ] する もの だ と [言|い]われました。
  "n3-attitude/mono-da#1wp41b4": ["先輩には先に挨拶するもんだと言われた。"],
  // Into casual: [子供|こども] の とき は、 よく この [川|かわ] で [泳|およ]いだ もの です。
  "n3-attitude/mono-da#orh724": ["子供のときは、よくこの川で泳いだものだよ。", "子供のときは、よくこの川で泳いだもんだ。", "子供のときは、よくこの川で泳いだもんだよ。"],
  // Into casual: [昔|むかし] は、 [父|ちち] と よく [山|やま] に [登|のぼ]った もの です。
  "n3-attitude/mono-da#k092ht": ["昔は、父とよく山に登ったものだよ。", "昔は、父とよく山に登ったもんだ。", "昔は、父とよく山に登ったもんだよ。"],
  // Into casual: [大学|だいがく] の とき は、 [友達|ともだち] と [朝|あさ] まで [話|はな]した もの です よ。
  "n3-attitude/mono-da#am3i9l": ["大学のときは、友達と朝まで話したもんだよ。"],
  // Into casual: [冬|ふゆ] に なる と、 [祖母|そぼ] が [手袋|てぶくろ] を [編|あ]んで くれた もの です。
  "n3-attitude/mono-da#ibufmf": ["冬になると、祖母が手袋を編んでくれたものだよ。", "冬になると、祖母が手袋を編んでくれたもんだ。", "冬になると、祖母が手袋を編んでくれたもんだよ。"],
  // Into casual: [風邪|かぜ] の とき は、 ゆっくり [休|やす]む こと です。
  "n3-attitude/koto-da#1xt1vqs": ["風邪のときは、ゆっくり休むことだよ。", "風邪のときは、ゆっくり休むこと。"],
  // Into casual: [疲|つか]れて いる とき は、 [無理|むり] を しない こと です。
  "n3-attitude/koto-da#10fjoct": ["疲れているときは、無理をしないことだよ。", "疲れているときは、無理をしないこと。"],
  // Into casual: [心配|しんぱい] する こと は ありません よ。 みんな [初|はじ]めて なん です から。
  "n3-attitude/koto-da#10o48dq": ["心配することないよ。みんな初めてなんだから。"],
  // Into casual: [時間|じかん] は まだ あります から、 [急|いそ]ぐ こと は ありません。
  "n3-attitude/koto-da#4jshi9": ["時間はまだあるから、急ぐことない。"],
  // Into casual: [一度|いちど] [失敗|しっぱい] した だけ で、 [諦|あきら]める こと は ありません よ。
  "n3-attitude/koto-da#1rp3asl": ["一度失敗しただけで、諦めることないよ。"],
  // Into casual: わざわざ [会社|かいしゃ] まで [行|い]く こと は ありません。 [電話|でんわ] で [大丈夫|だいじょうぶ] です。
  "n3-attitude/koto-da#1k2p8a3": ["わざわざ会社まで行くことない。電話で大丈夫だよ。", "わざわざ会社まで行くことはない。電話で大丈夫。", "わざわざ会社まで行くことはない。電話で大丈夫だ。", "わざわざ会社まで行くことない。電話で大丈夫。", "わざわざ会社まで行くことない。電話で大丈夫だ。"],
  // Into casual: そんな に [怒|おこ]る こと は ない でしょう？
  "n3-attitude/koto-da#a1chns": ["そんなに怒ることはないでしょ？"],
  // Into casual: [疲|つか]れて いた ので、 [何|なに] も [食|た]べずに [寝|ね]ました。
  "n3-attitude/zuni#cqcjkz": ["疲れていたので、何も食べずに寝た。"],
  // Into casual: [母|はは] は、 [困|こま]って いる [人|ひと] を [見|み]る と、 [助|たす]けずに は いられない [人|ひと] です。
  "n3-attitude/zuni#1e1tnj8": ["母は、困っている人を見ると、助けずにはいられない人。", "母は、困っている人を見ると、助けずにはいられない人だよ。"],
  // Into polite: [朝|あさ] [五時|ごじ] に [起|お]きよう と した けど、 [起|お]きられなかった。
  "n3-attitude/you-to-suru#8kmvqb": ["朝五時に起きようとしましたけど、起きられませんでした。", "朝五時に起きようとしたけど、起きられませんでした。"],
  // Into polite: [電車|でんしゃ] で [本|ほん] を [読|よ]もう と した けど、 [人|ひと] が [多|おお]くて [読|よ]めなかった。
  "n3-attitude/you-to-suru#5l611v": ["電車で本を読もうとしましたけど、人が多くて読めませんでした。", "電車で本を読もうとしたけど、人が多くて読めませんでした。"],
  // Into polite: [友達|ともだち] に [電話|でんわ] しよう と した けど、 スマホ が [見|み]つからなかった。
  "n3-attitude/you-to-suru#1xvjasq": ["友達に電話しようとしましたけど、スマホが見つかりませんでした。", "友達に電話しようとしたけど、スマホが見つかりませんでした。"],
  // Into polite: [大丈夫|だいじょうぶ] な ふり を して いた けど、 [本当|ほんとう] は とても [寂|さび]しかった。
  "n3-attitude/furi-wo-suru#1h2wt34": ["大丈夫なふりをしていましたけど、本当はとても寂しかったです。", "大丈夫なふりをしていたけど、本当はとても寂しかったです。"],
  // Into polite: [駅|えき] の すぐ [前|まえ] だ から、 [家賃|やちん] は [高|たか]い に [違|ちが]い ない。
  "n3-attitude/ni-chigainai#12vkbzr": ["駅のすぐ前だから、家賃は高いに違いありません。", "駅のすぐ前だから、家賃は高いに違いないです。"],
  // Into polite: [顔|かお] が [同|おな]じ だ から、 あの [人|ひと] は [田中|たなか]-さん の お[兄|にい]さん に [違|ちが]い ない。
  "n3-attitude/ni-chigainai#334doe": ["顔が同じだから、あの人は田中さんのお兄さんに違いありません。", "顔が同じだから、あの人は田中さんのお兄さんに違いないです。"],
  // Into polite: [悪|わる]い の は [彼|かれ] だ から、 [彼|かれ] が [謝|あやま]る べき だ と [思|おも]う。
  "n3-attitude/beki#1n89010": ["悪いのは彼だから、彼が謝るべきだと思います。"],
  // Into polite: この こと は [先生|せんせい] に も [話|はな]す べき かな？
  "n3-attitude/beki#1vno9mu": ["このことは先生にも話すべきですか？"],
  // Into polite: ごめん ね。 もっと [早|はや]く [言|い]う べき だった。
  "n3-attitude/beki#1r8ej92": ["ごめんなさい。もっと早く言うべきでした。"],
  // Into polite: [彼女|かのじょ] の [秘密|ひみつ] を [誰|だれ]か に [話|はな]す べき で は ない よ。
  "n3-attitude/beki#jkyhog": ["彼女の秘密を誰かに話すべきじゃありませんよ。", "彼女の秘密を誰かに話すべきじゃないですよ。"],
  // Into polite: [彼|かれ] に お[金|かね] を [貸|か]す べき じゃ ない と [思|おも]う。
  "n3-attitude/beki#14swucs": ["彼にお金を貸すべきじゃないと思います。"],
  // Into polite: [子供|こども] の [前|まえ] で そんな [話|はなし] を する べき じゃ ない。
  "n3-attitude/beki#ngagwe": ["子供の前でそんな話をするべきじゃありません。", "子供の前でそんな話をするべきじゃないです。"],
  // Into polite: あんな ひどい こと を [言|い]う べき じゃ なかった。
  "n3-attitude/beki#1bm5m5a": ["あんなひどいことを言うべきではありませんでした。", "あんなひどいことを言うべきではなかったです。"],
  // Into polite: [人|ひと] の [心|こころ] は [変|か]わる もの だ。
  "n3-attitude/mono-da#zirty4": ["人の心は変わるもんです。"],
  // Into polite: [子供|こども] は すぐ [大|おお]きく なる もの だ ね。
  "n3-attitude/mono-da#1a70u65": ["子供はすぐ大きくなるもんですね。"],
  // Into polite: [新|あたら]しい [言葉|ことば] は、 すぐ に は [覚|おぼ]えられない もの だ。
  "n3-attitude/mono-da#x8hi6q": ["新しい言葉は、すぐには覚えられないもんです。"],
  // Into polite: [一年|いちねん] は [早|はや]い もの だ ね。
  "n3-attitude/mono-da#m4ifkg": ["一年は早いもんですね。"],
  // Into polite: [初|はじ]めて の [仕事|しごと] は [大変|たいへん] な もの だ よ。
  "n3-attitude/mono-da#yn4gtw": ["初めての仕事は大変なもんですよ。"],
  // Into polite: [困|こま]って いる [人|ひと] が いたら、 [助|たす]ける もの だ。
  "n3-attitude/mono-da#1h7u0pc": ["困っている人がいたら、助けるもんです。"],
  // Into polite: [約束|やくそく] は [守|まも]る もの だ。
  "n3-attitude/mono-da#nifdct": ["約束は守るもんです。"],
  // Into polite: [食|た]べる [前|まえ] に は、 [手|て] を [洗|あら]う もの だ よ。
  "n3-attitude/mono-da#3965h6": ["食べる前には、手を洗うもんですよ。"],
  // Into polite: [子供|こども] の とき は、 よく この [川|かわ] で [泳|およ]いだ もの だ。
  "n3-attitude/mono-da#1jp9ad4": ["子供のときは、よくこの川で泳いだもんです。"],
  // Into polite: [昔|むかし] は、 [父|ちち] と よく [山|やま] に [登|のぼ]った もの だ。
  "n3-attitude/mono-da#3ajy7v": ["昔は、父とよく山に登ったもんです。"],
  // Into polite: [大学|だいがく] の とき は、 [友達|ともだち] と [朝|あさ] まで [話|はな]した もの だ よ。
  "n3-attitude/mono-da#10c8ntf": ["大学のときは、友達と朝まで話したもんですよ。"],
  // Into polite: [冬|ふゆ] に なる と、 [祖母|そぼ] が [手袋|てぶくろ] を [編|あ]んで くれた もの だ。
  "n3-attitude/mono-da#qr7h6p": ["冬になると、祖母が手袋を編んでくれたもんです。"],
  // Into polite: [心配|しんぱい] する こと は ない よ。 みんな [初|はじ]めて なん だ から。
  "n3-attitude/koto-da#1uwyg2w": ["心配することありませんよ。みんな初めてなんですから。"],
  // Into polite: [時間|じかん] は まだ ある から、 [急|いそ]ぐ こと は ない。
  "n3-attitude/koto-da#ccnypz": ["時間はまだあるから、急ぐことはありません。", "時間はまだありますから、急ぐことありません。", "時間はまだあるから、急ぐことはないです。", "時間はまだあるから、急ぐことありません。"],
  // Into polite: [一度|いちど] [失敗|しっぱい] した だけ で、 [諦|あきら]める こと は ない よ。
  "n3-attitude/koto-da#1e780n9": ["一度失敗しただけで、諦めることありませんよ。"],
  // Into polite: わざわざ [会社|かいしゃ] まで [行|い]く こと は ない。 [電話|でんわ] で [大丈夫|だいじょうぶ] だ よ。
  "n3-attitude/koto-da#1xcj0xj": ["わざわざ会社まで行くことありません。電話で大丈夫です。", "わざわざ会社まで行くことはありません。電話で大丈夫ですよ。", "わざわざ会社まで行くことはないです。電話で大丈夫ですよ。", "わざわざ会社まで行くことありません。電話で大丈夫ですよ。"],
  // Into polite: そんな に [怒|おこ]る こと ない でしょ？
  "n3-attitude/koto-da#l389tt": ["そんなに怒ることないでしょう？"],
  // Into polite: [疲|つか]れて いた から、 [何|なに] も [食|た]べずに [寝|ね]た。
  "n3-attitude/zuni#174lvx1": ["疲れていたから、何も食べずに寝ました。"],
  // Into casual: [雪|ゆき] の [町|まち] は、 まるで [絵|え] の よう です。
  "n3-attitude/marude#1m757l4": ["雪の町は、まるで絵のよう。"],
  // Into casual: [今日|きょう] は [暖|あたた]かくて、 まるで [春|はる] が [来|き]た みたい です。
  "n3-attitude/marude#1p2g9v2": ["今日は暖かくて、まるで春が来たみたい。"],
  // Into casual: まるで [映画|えいが] の よう な [話|はなし] です ね。
  "n3-attitude/marude#oapd9m": ["まるで映画のような話だね。"],
  // Into casual: [京都|きょうと] で の [一週間|いっしゅうかん] は、 まるで [夢|ゆめ] の よう な [時間|じかん] でした。
  "n3-attitude/marude#116uuz3": ["京都での一週間は、まるで夢のような時間だった。"],
  // Into casual: [彼|かれ] は、 まるで [何|なに] も なかった よう に [笑|わら]って いました。
  "n3-attitude/marude#18eitpg": ["彼は、まるで何もなかったように笑っていた。"],
  // Into casual: [彼女|かのじょ] は、 まるで [全部|ぜんぶ] [見|み]て いた よう に [話|はな]します ね。
  "n3-attitude/marude#1gecgek": ["彼女は、まるで全部見ていたように話すね。"],
  // Into casual: [夜|よる] な のに、 [外|そと] は まるで [昼|ひる] の よう に [明|あか]るい です。
  "n3-attitude/marude#9v1bp6": ["夜なのに、外はまるで昼のように明るい。"],
  // Into casual: [簡単|かんたん] な よう に [見|み]えます が、 やって みる と [難|むずか]しい です。
  "n3-attitude/you-ni-mieru#10y46sd": ["簡単なように見えるが、やってみると難しい。"],
  // Into casual: [二人|ふたり] は [夫婦|ふうふ] の よう に [見|み]えます が、 [本当|ほんとう] は [友達|ともだち] です。
  "n3-attitude/you-ni-mieru#rv5gpe": ["二人は夫婦のように見えるが、本当は友達だ。", "二人は夫婦のように見えるけど、本当は友達。", "二人は夫婦のように見えるが、本当は友達。"],
  // Into casual: [父|ちち] は [歌|うた] が [下手|へた] な くせ に、 カラオケ が [大好|だいす]き です。
  "n3-attitude/kuse-ni#1hkvwm1": ["父は歌が下手なくせに、カラオケが大好き。"],
  // Into casual: [彼|かれ] が [来|き]て も [来|こ]なくて も、 [六時|ろくじ] に [始|はじ]めます。
  "n3-attitude/temo-kamawanai#pxvd72": ["彼が来ても来なくても、六時に始める。"],
  // Into casual: [学生|がくせい] で も [学生|がくせい] じゃ なくて も、 この [図書館|としょかん] を [使|つか]えます。
  "n3-attitude/temo-kamawanai#11ch0ku": ["学生でも学生じゃなくても、この図書館を使える。"],
  // Into casual: [住所|じゅうしょ] は [書|か]いて も [書|か]かなくて も かまいません。
  "n3-attitude/temo-kamawanai#p61lox": ["住所は書いても書かなくてもかまわない。"],
  // Into polite: [辛|から]い もの は [食|た]べられない こと は ない けど、 あまり [好|す]き じゃ ない。
  "n3-attitude/nai-koto-wa-nai#sajaw8": ["辛いものは食べられないことはないけど、あまり好きじゃありません。", "辛いものは食べられないことはないけど、あまり好きではありません。", "辛いものは食べられないことはないけど、あまり好きじゃないです。", "辛いものは食べられないことはないけど、あまり好きではないです。"],
  // Into polite: この [漢字|かんじ] は、 [読|よ]めない こと は ない けど、 [書|か]けない。
  "n3-attitude/nai-koto-wa-nai#lg05la": ["この漢字は、読めないことはないけど、書けません。"],
  // Into polite: [痛|いた]くない こと は ない けど、 [心配|しんぱい] しないで。
  "n3-attitude/nai-koto-wa-nai#16me6pe": ["痛くないことはないけど、心配しないでください。", "痛くないことはありませんけど、心配しないでください。"],
  // Into polite: [失敗|しっぱい] しない と は [限|かぎ]らない から、 よく [準備|じゅんび] しよう。
  "n3-attitude/nai-koto-wa-nai#1jf2wg9": ["失敗しないとは限りませんから、よく準備しましょう。", "失敗しないとは限らないですから、よく準備しましょう。"],
  // Into polite: まるで [映画|えいが] みたい な [話|はなし] だ ね。
  "n3-attitude/marude#228e2e": ["まるで映画みたいな話ですね。"],
  // Into polite: [京都|きょうと] で の [一週間|いっしゅうかん] は、 まるで [夢|ゆめ] みたい な [時間|じかん] だった。
  "n3-attitude/marude#rhg8k8": ["京都での一週間は、まるで夢みたいな時間でした。"],
  // Into polite: [彼|かれ] は、 まるで [何|なに] も なかった みたい に [笑|わら]って いた。
  "n3-attitude/marude#1pp7e05": ["彼は、まるで何もなかったみたいに笑っていました。"],
  // Into polite: [彼女|かのじょ] は、 まるで [全部|ぜんぶ] [見|み]て いた みたい に [話|はな]す ね。
  "n3-attitude/marude#1r9brrl": ["彼女は、まるで全部見ていたみたいに話しますね。"],
  // Into polite: [夜|よる] な のに、 [外|そと] は まるで [昼|ひる] みたい に [明|あか]るい。
  "n3-attitude/marude#ipldce": ["夜なのに、外はまるで昼みたいに明るいです。"],
  // Into polite: [簡単|かんたん] な よう に [見|み]える けど、 やって みる と [難|むずか]しい。
  "n3-attitude/you-ni-mieru#1pay8nj": ["簡単なように見えますけど、やってみると難しいです。", "簡単なように見えるけど、やってみると難しいです。"],
  // Into polite: [二人|ふたり] は [夫婦|ふうふ] の よう に [見|み]える けど、 [本当|ほんとう] は [友達|ともだち] だ。
  "n3-attitude/you-ni-mieru#itf4se": ["二人は夫婦のように見えますけど、本当は友達です。", "二人は夫婦のように見えるけど、本当は友達です。"],
  // Into polite: [少|すこ]し [古|ふる]くて も かまわない から、 [安|やす]い [自転車|じてんしゃ] が [欲|ほ]しい。
  "n3-attitude/temo-kamawanai#kr3eha": ["少し古くてもかまわないから、安い自転車が欲しいです。"],
  // Into polite: [彼|かれ] が [来|き]て も [来|こ]なくて も、 [六時|ろくじ] に [始|はじ]める よ。
  "n3-attitude/temo-kamawanai#1fhua0g": ["彼が来ても来なくても、六時に始めますよ。"],
  // Into polite: [学生|がくせい] で も [学生|がくせい] じゃ なくて も、 この [図書館|としょかん] を [使|つか]える よ。
  "n3-attitude/temo-kamawanai#174mts": ["学生でも学生じゃなくても、この図書館を使えますよ。"],
  // Into polite: [住所|じゅうしょ] は [書|か]いて も [書|か]かなくて も かまわない よ。
  "n3-attitude/temo-kamawanai#vm1tiy": ["住所は書いても書かなくてもかまいませんよ。", "住所は書いても書かなくてもかまわないですよ。"],
  // More N3 (unit 二十)
  // Into casual: [今日|きょう] は [寒|さむ]い です ね。 ところで、 [冬休|ふゆやす]み は どこ か に [行|い]きます か？
  "n3-more/connectors-but#134bho6": ["今日は寒いね。ところで、冬休みはどこか行く？"],
  // Into casual: [私|わたし] は この [町|まち] が [好|す]き です。 なぜなら、 [人|ひと] が みんな [優|やさ]しい から です。
  "n3-more/connectors-but#30mp73": ["私はこの町が好き。なぜなら、人がみんな優しいから。", "私はこの町が好きだ。なぜなら、人がみんな優しいから。", "私はこの町が好きだよ。なぜなら、人がみんな優しいからだよ。"],
  // Into casual: [今年|ことし] は [旅行|りょこう] に [行|い]きません。 なぜなら、 [貯金|ちょきん] を [始|はじ]めた から です。
  "n3-more/connectors-but#12n8z71": ["今年は旅行に行かない。なぜなら、貯金を始めたから。", "今年は旅行に行かないよ。なぜなら、貯金を始めたからだよ。"],
  // Into casual: [外国|がいこく] の [言葉|ことば] を [習|なら]う の は [大切|たいせつ] です。 なぜなら、 [違|ちが]う [考|かんが]え[方|かた] が [分|わ]かる から です。
  "n3-more/connectors-but#1ssb6gd": ["外国の言葉を習うのは大切だ。なぜなら、違う考え方が分かるから。", "外国の言葉を習うのは大切。なぜなら、違う考え方が分かるから。"],
  // Into casual: [彼|かれ] の [話|はなし] は [信|しん]じられません。 なぜなら、 [前|まえ] に も うそ を [言|い]った から です。
  "n3-more/connectors-but#13fmv15": ["彼の話は信じられない。なぜなら、前にもうそを言ったから。"],
  // Into casual: [初|はじ]めて [会|あ]いました が、 [彼女|かのじょ] は [思|おも]って いた とおり の [人|ひと] でした。
  "n3-more/toori#tzp6bx": ["初めて会ったが、彼女は思っていたとおりの人だった。"],
  // Into casual: [説明書|せつめいしょ] の とおり に ボタン を [押|お]しました が、 [音|おと] が [出|で]ません。
  "n3-more/toori#1b68q3c": ["説明書のとおりにボタンを押したが、音が出ない。"],
  // Into casual: はい、 その とおり です。 [店|みせ] は [九時|くじ] から です。
  "n3-more/toori#64j6oa": ["はい、そのとおりだよ。店は九時からだ。", "はい、そのとおりだ。店は九時からだ。", "はい、そのとおり。店は九時から。", "うん、そのとおり。店は九時から。", "うん、そのとおりだ。店は九時からだ。", "うん、そのとおりだよ。店は九時からだよ。", "うん、そのとおり。店は九時からだよ。", "はい、そのとおりだよ。店は九時からだよ。"],
  // Into casual: あの [歌手|かしゅ] の [名前|なまえ]、 [何|なん] でした っけ？
  "n3-more/kke#df2c90": ["あの歌手の名前、何だったっけ？"],
  // Into casual: [次|つぎ] の テスト は いつ でした っけ？
  "n3-more/kke#csyt16": ["次のテストはいつだったっけ？"],
  // Into casual: [会議|かいぎ] は [何時|なんじ] から でした っけ？
  "n3-more/kke#pto0fz": ["会議は何時からだったっけ？"],
  // Into casual: [田中|たなか]-さん の [家|いえ] は どこ でした っけ？
  "n3-more/kke#1ik240o": ["田中さんの家はどこだったっけ？"],
  // Into casual: この [漢字|かんじ]、 どう [読|よ]む ん でした っけ？
  "n3-more/kke#17fpgtt": ["この漢字、どう読むんだったっけ？"],
  // Into casual: [明日|あした] は [誰|だれ] が [来|く]る ん でした っけ？
  "n3-more/kke#1i8mdn1": ["明日は誰が来るんだったっけ？"],
  // Into casual: [次|つぎ] の [駅|えき] で [降|お]りる ん でした っけ？
  "n3-more/kke#1xdldcs": ["次の駅で降りるんだったっけ？"],
  // Into casual: [彼|かれ] は [納豆|なっとう] が [嫌|きら]い なん でした っけ？
  "n3-more/kke#eo7dga": ["彼は納豆が嫌いなんだったっけ？"],
  // Into casual: [三月|さんがつ] の [終|お]わり から [四月|しがつ] にかけて、 [桜|さくら] が とても きれい です。
  "n3-more/ni-kakete#18unt9": ["三月の終わりから四月にかけて、桜がとてもきれい。", "三月の終わりから四月にかけて、桜がとてもきれいだよ。"],
  // Into casual: [北海道|ほっかいどう] から [東北|とうほく] にかけて、 [今週|こんしゅう] は とても [寒|さむ]く なりそう です。
  "n3-more/ni-kakete#6yxikj": ["北海道から東北にかけて、今週はとても寒くなりそう。", "北海道から東北にかけて、今週はとても寒くなりそうだよ。"],
  // Into polite: [今日|きょう] は [寒|さむ]い ね。 ところで、 [冬休|ふゆやす]み は どこ か に [行|い]く？
  "n3-more/connectors-but#439hao": ["今日は寒いですね。ところで、冬休みはどこか行きますか？"],
  // Into polite: [初|はじ]めて [会|あ]った けど、 [彼女|かのじょ] は [思|おも]って いた とおり の [人|ひと] だった。
  "n3-more/toori#80780a": ["初めて会いましたけど、彼女は思っていたとおりの人でした。", "初めて会ったけど、彼女は思っていたとおりの人でした。"],
  // Into polite: [説明書|せつめいしょ] の とおり に ボタン を [押|お]した けど、 [音|おと] が [出|で]ない。
  "n3-more/toori#1n6xuub": ["説明書のとおりにボタンを押しましたけど、音が出ません。", "説明書のとおりにボタンを押したけど、音が出ません。"],
  // Into polite: [有名|ゆうめい] な [店|みせ] だ から、 [楽|たの]しみ に して いた。 ところが、 [全然|ぜんぜん] おいしくなかった。
  "n3-more/connectors-but#1i2eqfh": ["有名な店ですから、楽しみにしていました。ところが、全然おいしくなかったです。"],
  // Into polite: うん、 その とおり だ よ。 [店|みせ] は [九時|くじ] から だ。
  "n3-more/toori#f66ml6": ["ええ、そのとおりです。店は九時からです。", "はい、そのとおりですよ。店は九時からです。", "ええ、そのとおりですよ。店は九時からです。", "うん、そのとおりです。店は九時からです。"],
  // Into polite: [仕事|しごと] の ついで に [寄|よ]った だけ だ から、 すぐ [帰|かえ]る よ。
  "n3-more/tsuide-ni#1ygg2ib": ["仕事のついでに寄っただけだから、すぐ帰りますよ。"],
  // Into polite: コンビニ に [行|い]く ついで に、 この [手紙|てがみ] を [出|だ]して くれる？
  "n3-more/tsuide-ni#1jxdkuo": ["コンビニに行くついでに、この手紙を出してくれませんか？", "コンビニに行くついでに、この手紙を出してもらえますか？"],
  // Into casual: [暑|あつ]かった ので、 みんな で [川|かわ] に [飛|と]び[込|こ]みました。
  "n3-more/stem-komu#owyeaq": ["暑かったので、みんなで川に飛び込んだ。"],
  // Into casual: この [図書館|としょかん] に は、 [食|た]べ[物|もの] を [持|も]ち[込|こ]めません。
  "n3-more/stem-komu#v8bnwm": ["この図書館には、食べ物を持ち込めない。"],
  // Into casual: それ は [信|しん]じがたい [話|はなし] です。
  "n3-more/stem-gatai#ce92na": ["それは信じがたい話だよ。", "それは信じがたい話。"],
  // Into casual: [人|ひと] の お[金|かね] を [盗|ぬす]む の は、 [許|ゆる]しがたい こと です。
  "n3-more/stem-gatai#tjpu6d": ["人のお金を盗むのは、許しがたいことだよ。", "人のお金を盗むのは、許しがたいこと。"],
  // Into casual: [今日|きょう] は [朝|あさ] から [電話|でんわ] が [鳴|な]りっぱなし です。
  "n3-more/ppanashi#s2mr8h": ["今日は朝から電話が鳴りっぱなしだよ。", "今日は朝から電話が鳴りっぱなし。"],
  // Into casual: うち の チーム は、 [今年|ことし] ずっと [負|ま]けっぱなし です。
  "n3-more/ppanashi#t0zlok": ["うちのチームは、今年ずっと負けっぱなしだよ。", "うちのチームは、今年ずっと負けっぱなし。"],
  // Into casual: [二人|ふたり]きり で [話|はな]したい こと が あります。
  "n3-more/ppanashi#yg70nl": ["二人きりで話したいことがある。", "二人きりで話したいことがあるんだけど。"],
  // Into casual: [彼|かれ] と [話|はな]した の は、 [一度|いちど]きり です。
  "n3-more/ppanashi#1a8ggcd": ["彼と話したのは、一度きりだよ。", "彼と話したのは、一度きり。"],
  // Into casual: [残|のこ]って いる お[金|かね] は、 これきり です。
  "n3-more/ppanashi#1qobks6": ["残っているお金は、これきりだよ。", "残っているお金は、これきり。"],
  // Into casual: [先輩|せんぱい] と は、 [去年|きょねん] の [夏|なつ] に [会|あ]った きり です。
  "n3-more/ppanashi#1itw2c1": ["先輩とは、去年の夏に会ったきりだよ。", "先輩とは、去年の夏に会ったきり。"],
  // Into casual: あの [喫茶店|きっさてん] に は、 [学生|がくせい] の とき に [行|い]った きり です。
  "n3-more/ppanashi#1ju32c6": ["あの喫茶店には、学生のときに行ったきりだよ。", "あの喫茶店には、学生のときに行ったきり。"],
  // Into casual: このごろ [掃除|そうじ] を して いない ので、 [本|ほん] が ほこりだらけ です。
  "n3-more/darake#ghjbd0": ["このごろ掃除をしていないので、本がほこりだらけだ。", "このごろ掃除をしていないから、本がほこりだらけだよ。", "このごろ掃除をしていないので、本がほこりだらけだよ。", "このごろ掃除をしていないから、本がほこりだらけ。", "このごろ掃除をしていないので、本がほこりだらけ。"],
  // Into casual: この レポート は [間違|まちが]いだらけ です。
  "n3-more/darake#1cr3j5r": ["このレポートは間違いだらけだよ。", "このレポートは間違いだらけ。"],
  // Into casual: この ゲーム は ルール が [簡単|かんたん] で、 [初心者|しょしんしゃ][向|む]き です。
  "n3-more/muki-muke#173irs5": ["このゲームはルールが簡単で、初心者向きだ。", "このゲームはルールが簡単で、初心者向き。"],
  // Into casual: これ は [小学生|しょうがくせい][向|む]け の [辞書|じしょ] です。
  "n3-more/muki-muke#14dvpdl": ["これは小学生向けの辞書だ。", "これは小学生向けの辞書。"],
  // Into casual: [料理|りょうり] が できる と いっても、 カレー と ラーメン だけ です。
  "n3-more/to-ittemo#btx0g9": ["料理ができるといっても、カレーとラーメンだけだ。", "料理ができるといっても、カレーとラーメンだけ。"],
  // Into casual: [庭|にわ] が ある と いっても、 [花|はな] が [少|すこ]し ある だけ です。
  "n3-more/to-ittemo#407sm9": ["庭があるといっても、花が少しあるだけだよ。", "庭があるといっても、花が少しあるだけ。"],
  // Into casual: [春|はる] に [会社|かいしゃ] を [作|つく]りました。 と いっても、 [働|はたら]いて いる の は [私|わたし] [一人|ひとり] です。
  "n3-more/to-ittemo#1uw6mjd": ["春に会社を作った。といっても、働いているのは私一人だよ。", "春に会社を作った。といっても、働いているのは私一人。"],
  // Into casual: [来週|らいしゅう] から [旅行|りょこう] です。 と いっても、 [隣|となり] の [町|まち] に [一晩|ひとばん] [泊|と]まる だけ です。
  "n3-more/to-ittemo#e1c37k": ["来週から旅行なんだ。といっても、隣の町に一晩泊まるだけだ。", "来週から旅行なんだ。といっても、隣の町に一晩泊まるだけ。", "来週から旅行だ。といっても、隣の町に一晩泊まるだけだよ。", "来週から旅行だ。といっても、隣の町に一晩泊まるだけだ。", "来週から旅行だ。といっても、隣の町に一晩泊まるだけ。", "来週から旅行だよ。といっても、隣の町に一晩泊まるだけだよ。", "来週から旅行だよ。といっても、隣の町に一晩泊まるだけだ。", "来週から旅行だよ。といっても、隣の町に一晩泊まるだけ。", "来週から旅行。といっても、隣の町に一晩泊まるだけだよ。", "来週から旅行。といっても、隣の町に一晩泊まるだけだ。", "来週から旅行。といっても、隣の町に一晩泊まるだけ。"],
  // Into casual: [毎日|まいにち] [日記|にっき] を [書|か]いて います。 と いっても、 [短|みじか]い メモ です。
  "n3-more/to-ittemo#1c2o0n2": ["毎日日記を書いている。といっても、短いメモだよ。", "毎日日記を書いている。といっても、短いメモ。"],
  // Into polite: [暑|あつ]かった から、 みんな で [川|かわ] に [飛|と]び[込|こ]んだ。
  "n3-more/stem-komu#17z160v": ["暑かったから、みんなで川に飛び込みました。"],
  // Into polite: この [図書館|としょかん] に は、 [食|た]べ[物|もの] を [持|も]ち[込|こ]めない よ。
  "n3-more/stem-komu#6rtfnw": ["この図書館には、食べ物を持ち込めませんよ。"],
  // Into polite: [二人|ふたり]きり で [話|はな]したい こと が ある ん だ。
  "n3-more/ppanashi#1v297hg": ["二人きりで話したいことがあるんです。", "二人きりで話したいことがあるんですが。"],
  // Into polite: このごろ [掃除|そうじ] を して いない から、 [本|ほん] が ほこりだらけ だ。
  "n3-more/darake#j0j3h3": ["このごろ掃除をしていないから、本がほこりだらけです。"],
  // Into polite: この ゲーム は ルール が [簡単|かんたん] で、 [初心者|しょしんしゃ][向|む]き だ よ。
  "n3-more/muki-muke#1h7lppb": ["このゲームはルールが簡単で、初心者向きですよ。"],
  // Into polite: これ は [小学生|しょうがくせい][向|む]け の [辞書|じしょ] だ よ。
  "n3-more/muki-muke#jlrd0z": ["これは小学生向けの辞書ですよ。"],
  // Into polite: [料理|りょうり] が できる と いっても、 カレー と ラーメン だけ だ よ。
  "n3-more/to-ittemo#1545lqb": ["料理ができるといっても、カレーとラーメンだけですよ。"],
  // Into polite: [来週|らいしゅう] から [旅行|りょこう] なん だ。 と いっても、 [隣|となり] の [町|まち] に [一晩|ひとばん] [泊|と]まる だけ だ よ。
  "n3-more/to-ittemo#1mufsrf": ["来週から旅行です。といっても、隣の町に一晩泊まるだけですよ。", "来週から旅行なんです。といっても、隣の町に一晩泊まるだけです。", "来週から旅行なんです。といっても、隣の町に一晩泊まるだけですよ。"],
  // Reasons, triggers and results (unit 二十一)
  // Into casual: [約束|やくそく] した から に は、 [守|まも]らなければ なりません。
  "n2-reasons/kara-ni-wa#9sbhuc": ["約束したからには、守らなきゃならない。", "約束したからには、守らなければいけない。", "約束したからには、守らなきゃいけない。"],
  // Into casual: やる と [言|い]った から に は、 [最後|さいご] まで やります。
  "n2-reasons/kara-ni-wa#w7lqko": ["やると言ったからには、最後までやる。"],
  // Into casual: [学生|がくせい] で ある から に は、 [勉強|べんきょう] を [一番|いちばん] に [考|かんが]える べき です。
  "n2-reasons/kara-ni-wa#vrow6c": ["学生であるからには、勉強を一番に考えるべきだよ。", "学生であるからには、勉強を一番に考えるべき。"],
  // Into casual: [会社|かいしゃ] の お[金|かね] を [使|つか]う [以上|いじょう] は、 レポート を [出|だ]さなければ なりません。
  "n2-reasons/kara-ni-wa#1nhgpto": ["会社のお金を使う以上は、レポートを出さなきゃならない。", "会社のお金を使う以上は、レポートを出さなければいけない。", "会社のお金を使う以上は、レポートを出さなきゃいけない。"],
  // Into casual: みなさん の [意見|いけん] を [聞|き]いた [以上|いじょう] は、 [計画|けいかく] を [変|か]える つもり です。
  "n2-reasons/kara-ni-wa#15hbq2j": ["みなさんの意見を聞いた以上は、計画を変えるつもりだ。", "みんなの意見を聞いた以上は、計画を変えるつもりだよ。", "みなさんの意見を聞いた以上は、計画を変えるつもりだよ。", "みんなの意見を聞いた以上は、計画を変えるつもり。", "みなさんの意見を聞いた以上は、計画を変えるつもり。"],
  // Into casual: [社長|しゃちょう] が [決|き]めた [上|うえ] は、 すぐ に [準備|じゅんび] を [始|はじ]めなければ なりません。
  "n2-reasons/kara-ni-wa#ycbpxv": ["社長が決めた上は、すぐに準備を始めなきゃならない。", "社長が決めた上は、すぐに準備を始めなければいけない。", "社長が決めた上は、すぐに準備を始めなきゃいけない。"],
  // Into casual: [本当|ほんとう] の こと を [知|し]られた [上|うえ] は、 [全部|ぜんぶ] [話|はな]します。
  "n2-reasons/kara-ni-wa#lhoj1w": ["本当のことを知られた上は、全部話すよ。"],
  // Into casual: [道|みち] が [混|こ]んで いた もの です から、 [遅|おく]れて しまいました。
  "n2-reasons/mono-dakara#nl4jpv": ["道が混んでいたもんだから、遅れてしまった。", "道が混んでいたものだから、遅れちゃった。", "道が混んでいたもんだから、遅れちゃった。"],
  // Into casual: とても [安|やす]かった もの です から、 [三|みっ]つ も [買|か]って しまいました。
  "n2-reasons/mono-dakara#1w8ozka": ["とても安かったもんだから、三つも買ってしまった。", "とても安かったものだから、三つも買っちゃった。", "とても安かったもんだから、三つも買っちゃった。"],
  // Into casual: [猫|ねこ] が [好|す]き な もの です から、 また [写真|しゃしん] を [撮|と]って しまいました。
  "n2-reasons/mono-dakara#hckpab": ["猫が好きなもんだから、また写真を撮ってしまった。", "猫が好きなものだから、また写真を撮っちゃった。", "猫が好きなもんだから、また写真を撮っちゃった。"],
  // Into casual: [日本|にほん] は [初|はじ]めて な もの です から、 まだ [何|なに] も [分|わ]かりません。
  "n2-reasons/mono-dakara#897bw0": ["日本は初めてなもんだから、まだ何も分からない。"],
  // Into casual: [風邪|かぜ] を [引|ひ]いて いた もの で、 [電話|でんわ] に [出|で]られません でした。
  "n2-reasons/mono-dakara#1k38lf1": ["風邪を引いていたもんで、電話に出られなかった。"],
  // Into casual: [急|いそ]いで いた もの で、 [挨拶|あいさつ] も しないで [帰|かえ]って しまいました。
  "n2-reasons/mono-dakara#1jioh5x": ["急いでいたもので、挨拶もしないで帰っちゃった。", "急いでいたもんで、挨拶もしないで帰ってしまった。", "急いでいたもんで、挨拶もしないで帰っちゃった。"],
  // Into casual: すみません、 [目|め] が [悪|わる]い もの で、 よく [見|み]えない ん です。
  "n2-reasons/mono-dakara#1v64xi3": ["ごめんね、目が悪いもので、よく見えないんだ。", "すみません、目が悪いもので、よく見えないんだ。", "ごめん、目が悪いもので、よく見えないんだよ。", "ごめんね、目が悪いもので、よく見えないんだよ。", "すみません、目が悪いもので、よく見えないんだよ。", "ごめん、目が悪いもんで、よく見えないんだ。", "ごめんね、目が悪いもんで、よく見えないんだ。", "すみません、目が悪いもんで、よく見えないんだ。", "ごめん、目が悪いもんで、よく見えないんだよ。", "ごめんね、目が悪いもんで、よく見えないんだよ。", "すみません、目が悪いもんで、よく見えないんだよ。"],
  // Into casual: さすが プロ です ね。 [歌|うた] が とても [上手|じょうず] です。
  "n2-reasons/dake-atte#2795h9": ["さすがプロだね。歌がとても上手だよ。", "さすがプロだね。歌がとても上手。"],
  // Into casual: [速|はや]い です ね！ さすが [日本|にほん] の [電車|でんしゃ] です ね。
  "n2-reasons/dake-atte#1pmtnqd": ["速いね！さすが日本の電車だね。"],
  // Into casual: さすが [十年|じゅうねん] も [日本|にほん] に [住|す]んで いた だけ あって、 [彼|かれ] は [日本語|にほんご] が [上手|じょうず] です。
  "n2-reasons/dake-atte#qln8u8": ["さすが十年も日本に住んでいただけあって、彼は日本語が上手だよ。", "さすが十年も日本に住んでいただけあって、彼は日本語が上手。"],
  // Into casual: [京都|きょうと] で [一番|いちばん] [有名|ゆうめい] な お[寺|てら] だけ あって、 いつも [人|ひと] が いっぱい です。
  "n2-reasons/dake-atte#1dhxxku": ["京都で一番有名なお寺だけあって、いつも人がいっぱいだよ。", "京都で一番有名なお寺だけあって、いつも人がいっぱい。"],
  // Into casual: [期待|きたい] して いた だけ に、 [負|ま]けた の は とても [残念|ざんねん] です。
  "n2-reasons/dake-atte#dvtcnw": ["期待していただけに、負けたのはとても残念だよ。", "期待していただけに、負けたのはとても残念。"],
  // Into casual: [本当|ほんとう] の こと を [言|い]った ばかり に、 [友達|ともだち] を なくして しまいました。
  "n2-reasons/bakari-ni#1ibn7ot": ["本当のことを言ったばかりに、友達をなくしちゃった。"],
  // Into casual: [暑|あつ]い せい か、 [犬|いぬ] が ご[飯|はん] を [食|た]べない ん です。
  "n2-reasons/bakari-ni#d7pwvu": ["暑いせいか、犬がご飯を食べないんだよ。"],
  // Into casual: お[二人|ふたり] が [知|し]り[合|あ]った きっかけ は [何|なん] です か？
  "n2-reasons/kikkake#pbpojm": ["二人が知り合ったきっかけは何なの？"],
  // Into casual: さんざん [文句|もんく] を [言|い]った あげく、 [彼|かれ] は お[金|かね] を [払|はら]わないで [帰|かえ]って しまいました。
  "n2-reasons/kekka-sue-ageku#ta2m3j": ["さんざん文句を言ったあげく、彼はお金を払わないで帰っちゃった。"],
  // Into casual: [長|なが]い けんか の あげく に、 [二人|ふたり] は [別|わか]れて しまいました。
  "n2-reasons/kekka-sue-ageku#4fbc7t": ["長いけんかのあげくに、二人は別れちゃった。"],
  // Into casual: [友達|ともだち] だ からといって、 [何|なん] でも [言|い]って いい わけ で は ありません。
  "n2-reasons/kara-to-itte#6cht91": ["友達だからといって、何でも言っていいわけじゃない。"],
  // Into casual: [一人|ひとり] で [住|す]む の は [寂|さび]しい です。 だからといって、 [家族|かぞく] と [住|す]みたい わけ で は ありません。
  "n2-reasons/kara-to-itte#11r7ap1": ["一人で住むのは寂しい。だからといって、家族と住みたいわけじゃない。"],
  // Into casual: [一時間|いちじかん] [待|ま]った かい が ありました。 ここ の ラーメン は [最高|さいこう] です。
  "n2-reasons/kai-ga-aru#krad1d": ["一時間待ったかいがあった。ここのラーメンは最高だよ。", "一時間待ったかいがあった。ここのラーメンは最高。"],
  // Into casual: [応援|おうえん] の かい も なく、 [青|あお] チーム は [負|ま]けて しまいました。
  "n2-reasons/kai-ga-aru#z3d2xb": ["応援のかいもなく、青チームは負けちゃった。"],
  // Into casual: いろいろ [言|い]いました が、 [要|よう]するに、 お[金|かね] が [足|た]りない の です。
  "n2-reasons/connectors-so#12ncvoo": ["いろいろ言ったが、要するに、お金が足りないんだ。", "いろいろ言ったけど、要するに、お金が足りないんだよ。", "いろいろ言ったが、要するに、お金が足りないんだよ。"],
  // Into casual: [駅|えき] に [近|ちか]い し、 [広|ひろ]い し、 [家賃|やちん] も [安|やす]い です。 [要|よう]するに、 とても いい [部屋|へや] です。
  "n2-reasons/connectors-so#18e63oe": ["駅に近いし、広いし、家賃も安い。要するに、とてもいい部屋だよ。", "駅に近いし、広いし、家賃も安い。要するに、とてもいい部屋。"],
  // Into casual: [話|はなし] は [長|なが]かった です が、 [要|よう]するに、 [彼|かれ] は [仕事|しごと] を [辞|や]めたい の です。
  "n2-reasons/connectors-so#x12dju": ["話は長かったけど、要するに、彼は仕事を辞めたいのだ。", "話は長かったが、要するに、彼は仕事を辞めたいんだ。", "話は長かったけど、要するに、彼は仕事を辞めたいんだ。"],
  // Into casual: [今日|きょう] は [十日|とおか] です。 と いう こと は、 [試験|しけん] は もう [来週|らいしゅう] です ね。
  "n2-reasons/connectors-so#6k20de": ["今日は十日。ということは、試験はもう来週だね。"],
  // Into casual: この [時計|とけい] は [五分|ごふん] [遅|おく]れて います。 と いう こと は、 バス は もう [出|で]た ん です。
  "n2-reasons/connectors-so#1obv45f": ["この時計は五分遅れている。ということは、バスはもう出たんだよ。"],
  // Into polite: やる と [言|い]った から に は、 [最後|さいご] まで やる よ。
  "n2-reasons/kara-ni-wa#1ttlx4u": ["やると言ったからには、最後までやりますよ。"],
  // Into polite: みんな の [意見|いけん] を [聞|き]いた [以上|いじょう] は、 [計画|けいかく] を [変|か]える つもり だ。
  "n2-reasons/kara-ni-wa#19s05ks": ["みんなの意見を聞いた以上は、計画を変えるつもりです。"],
  // Into polite: [道|みち] が [混|こ]んで いた もの だ から、 [遅|おく]れて しまった。
  "n2-reasons/mono-dakara#1mekkvb": ["道が混んでいたものですから、遅れちゃいました。", "道が混んでいたものだから、遅れてしまいました。", "道が混んでいたものだから、遅れちゃいました。"],
  // Into polite: とても [安|やす]かった もの だ から、 [三|みっ]つ も [買|か]って しまった。
  "n2-reasons/mono-dakara#1nmf1t0": ["とても安かったものですから、三つも買っちゃいました。", "とても安かったものだから、三つも買ってしまいました。", "とても安かったものだから、三つも買っちゃいました。"],
  // Into polite: [猫|ねこ] が [好|す]き な もの だ から、 また [写真|しゃしん] を [撮|と]って しまった。
  "n2-reasons/mono-dakara#3ktrhf": ["猫が好きなものですから、また写真を撮っちゃいました。", "猫が好きなものだから、また写真を撮ってしまいました。", "猫が好きなものだから、また写真を撮っちゃいました。"],
  // Into polite: [日本|にほん] は [初|はじ]めて な もの だ から、 まだ [何|なに] も [分|わ]からない。
  "n2-reasons/mono-dakara#1k003of": ["日本は初めてなものだから、まだ何も分かりません。"],
  // Into polite: [急|いそ]いで いた もの で、 [挨拶|あいさつ] も しないで [帰|かえ]って しまった。
  "n2-reasons/mono-dakara#rg04o7": ["急いでいたもので、挨拶もしないで帰っちゃいました。"],
  // Into polite: [父|ちち] の こと だ から、 また [傘|かさ] を [忘|わす]れた ん だろう。
  "n2-reasons/koto-dakara#1odrah9": ["父のことだから、また傘を忘れたんでしょう。"],
  // Into polite: [真面目|まじめ] な [彼女|かのじょ] の こと だ から、 きっと もう [終|お]わって いる だろう。
  "n2-reasons/koto-dakara#jb1v04": ["真面目な彼女のことだから、きっともう終わっているでしょう。"],
  // Into polite: [優|やさ]しい [森|もり]-[先生|せんせい] の こと だ から、 [許|ゆる]して くれる と [思|おも]う よ。
  "n2-reasons/koto-dakara#1vkzr2w": ["優しい森先生のことだから、許してくれると思いますよ。"],
  // Into polite: あの [二人|ふたり] の こと だ から、 [今|いま] も どこ か で [話|はな]して いる だろう。
  "n2-reasons/koto-dakara#lakhlu": ["あの二人のことだから、今もどこかで話しているでしょう。"],
  // Into polite: いつも [混|こ]んで いる あの [店|みせ] の こと だ から、 [予約|よやく] した ほう が いい よ。
  "n2-reasons/koto-dakara#yvdcbd": ["いつも混んでいるあの店のことだから、予約したほうがいいですよ。"],
  // Into polite: あの [強|つよ]い チーム の こと だ から、 [今年|ことし] も [勝|か]つ に [違|ちが]い ない。
  "n2-reasons/koto-dakara#3vwsms": ["あの強いチームのことだから、今年も勝つに違いありません。"],
  // Into polite: [速|はや]い！ さすが [日本|にほん] の [電車|でんしゃ] だ ね。
  "n2-reasons/dake-atte#xmjjhm": ["速いです！さすが日本の電車ですね。"],
  // Into polite: [静|しず]か で きれい だ し、 この ホテル は [高|たか]い だけ の こと は ある ね。
  "n2-reasons/dake-atte#3kmw6j": ["静かできれいだし、このホテルは高いだけのことはありますね。"],
  // Into polite: [本当|ほんとう] の こと を [言|い]った ばかり に、 [友達|ともだち] を なくして しまった。
  "n2-reasons/bakari-ni#1lyp64f": ["本当のことを言ったばかりに、友達をなくしちゃいました。"],
  // Into polite: [二人|ふたり] が [知|し]り[合|あ]った きっかけ は [何|なに]？
  "n2-reasons/kikkake#1538m0x": ["二人が知り合ったきっかけは何ですか？"],
  // Into polite: さんざん [文句|もんく] を [言|い]った あげく、 [彼|かれ] は お[金|かね] を [払|はら]わないで [帰|かえ]って しまった。
  "n2-reasons/kekka-sue-ageku#1w9lp25": ["さんざん文句を言ったあげく、彼はお金を払わないで帰っちゃいました。"],
  // Into polite: [長|なが]い けんか の あげく に、 [二人|ふたり] は [別|わか]れて しまった。
  "n2-reasons/kekka-sue-ageku#cwltqr": ["長いけんかのあげくに、二人は別れちゃいました。"],
  // Into polite: [日本人|にほんじん] だ からといって、 みんな [敬語|けいご] が [得意|とくい] な わけ じゃ ない。
  "n2-reasons/kara-to-itte#2b1idx": ["日本人だからといって、みんな敬語が得意なわけじゃありません。", "日本人だからといって、みんな敬語が得意なわけじゃないです。"],
  // Into polite: [友達|ともだち] だ から って、 [何|なん] でも [言|い]って いい わけ じゃ ない。
  "n2-reasons/kara-to-itte#1l7javg": ["友達だからって、何でも言っていいわけではありません。", "友達だからといって、何でも言っていいわけじゃありません。", "友達だからって、何でも言っていいわけじゃありません。", "友達だからといって、何でも言っていいわけじゃないです。", "友達だからって、何でも言っていいわけじゃないです。"],
  // Into polite: [一人|ひとり] で [住|す]む の は [寂|さび]しい。 だからといって、 [家族|かぞく] と [住|す]みたい わけ で は ない。
  "n2-reasons/kara-to-itte#g31e0h": ["一人で住むのは寂しいです。だからといって、家族と住みたいわけじゃありません。", "一人で住むのは寂しいです。だからといって、家族と住みたいわけじゃないです。"],
  // Into polite: [応援|おうえん] の かい も なく、 [青|あお] チーム は [負|ま]けて しまった。
  "n2-reasons/kai-ga-aru#1rpscr1": ["応援のかいもなく、青チームは負けちゃいました。"],
  // Into polite: いろいろ [言|い]った けど、 [要|よう]するに、 お[金|かね] が [足|た]りない ん だ。
  "n2-reasons/connectors-so#1vibu8j": ["いろいろ言いましたが、要するに、お金が足りないんです。", "いろいろ言いましたけど、要するに、お金が足りないのです。", "いろいろ言いましたけど、要するに、お金が足りないんです。", "いろいろ言ったけど、要するに、お金が足りないのです。", "いろいろ言ったけど、要するに、お金が足りないんです。"],
  // Into polite: [忙|いそが]しい とか [遠|とお]い とか [言|い]って いる けど、 [要|よう]するに、 [行|い]きたくない ん だ ね。
  "n2-reasons/connectors-so#749e0x": ["忙しいとか遠いとか言っているけど、要するに、行きたくないんですね。"],
  // Into polite: [話|はなし] は [長|なが]かった が、 [要|よう]するに、 [彼|かれ] は [仕事|しごと] を [辞|や]めたい の だ。
  "n2-reasons/connectors-so#hdqzq0": ["話は長かったですが、要するに、彼は仕事を辞めたいんです。", "話は長かったですけど、要するに、彼は仕事を辞めたいのです。", "話は長かったですけど、要するに、彼は仕事を辞めたいんです。", "話は長かったが、要するに、彼は仕事を辞めたいのです。", "話は長かったが、要するに、彼は仕事を辞めたいんです。"],
  // Into casual: この カード は、 [本|ほん] を [借|か]りる [際|さい] に [必要|ひつよう] です。
  "n2-time/sai-ni#o58wuk": ["このカードは、本を借りる際に必要。", "このカードは、本を借りる際に必要だよ。"],
  // Into casual: [一年|いちねん]ぶり の [旅行|りょこう] な ので、 とても [楽|たの]しみ です。
  "n2-time/irai-buri#1kbe2w5": ["一年ぶりの旅行だから、とても楽しみだ。", "一年ぶりの旅行だから、とても楽しみだよ。", "一年ぶりの旅行なので、とても楽しみ。", "一年ぶりの旅行なので、とても楽しみだ。"],
  // Into casual: [詳|くわ]しい こと が [分|わ]かり [次第|しだい]、 ご[連絡|れんらく] します。
  "n2-time/shidai#1jx3p38": ["詳しいことが分かり次第、連絡するね。", "詳しいことが分かり次第、連絡するよ。"],
  // Into casual: [会議|かいぎ] が [終|お]わり [次第|しだい]、 そちら に [向|む]かいます。
  "n2-time/shidai#1qwk6hb": ["会議が終わり次第、そちらに向かう。", "会議が終わり次第、そっちに向かうよ。", "会議が終わり次第、そっちに向かうね。"],
  // Into casual: [読|よ]み[終|お]わり [次第|しだい]、 [返|かえ]して ください。
  "n2-time/shidai#1tiw675": ["読み終わり次第、返してね。"],
  // Into casual: [時間|じかん] と [場所|ばしょ] が [決|き]まり [次第|しだい]、 [教|おし]えて ください ね。
  "n2-time/shidai#1vlro2v": ["時間と場所が決まり次第、教えて。"],
  // Into casual: ちょうど いい ところ に [来|き]ました ね。 [今|いま] ケーキ を [切|き]ります よ。
  "n2-time/tokoro-ni#1puunc9": ["ちょうどいいところに来たね。今ケーキを切るね。"],
  // Into casual: [行|い]きがけ に、 この [手紙|てがみ] を [出|だ]して くれません か？
  "n2-time/tochuu-de#1sesnzl": ["行きがけに、この手紙出してくれない？"],
  // Into casual: みなさん の [意見|いけん] を [聞|き]き つつ、 [計画|けいかく] を [進|すす]めます。
  "n2-time/tsutsu#9gouxn": ["みなさんの意見を聞きつつ、計画を進める。"],
  // Into casual: [大変|たいへん] だ と [言|い]い つつ も、 [彼女|かのじょ] は [楽|たの]しそう です。
  "n2-time/tsutsu#1malurk": ["大変だと言いつつも、彼女は楽しそう。", "大変だと言いつつも、彼女は楽しそうだよ。"],
  // Into polite: [一年|いちねん]ぶり の [旅行|りょこう] だ から、 とても [楽|たの]しみ。
  "n2-time/irai-buri#szy65g": ["一年ぶりの旅行だから、とても楽しみです。", "一年ぶりの旅行ですから、とても楽しみです。"],
  // Into polite: [詳|くわ]しい こと が [分|わ]かり [次第|しだい]、 [連絡|れんらく] する。
  "n2-time/shidai#1tmpx3y": ["詳しいことが分かり次第、連絡します。", "詳しいことが分かり次第、ご連絡いたします。"],
  // Into polite: [会議|かいぎ] が [終|お]わり [次第|しだい]、 そっち に [向|む]かう。
  "n2-time/shidai#1n0t03g": ["会議が終わり次第、そっちに向かいます。"],
  // Into polite: ちょうど いい ところ に [来|き]た ね。 [今|いま] ケーキ を [切|き]る よ。
  "n2-time/tokoro-ni#1kyhoqq": ["ちょうどいいところに来ましたね。今ケーキを切りますね。"],
  // Into polite: [行|い]きがけ に、 この [手紙|てがみ] を [出|だ]して くれない？
  "n2-time/tochuu-de#1dc65u6": ["行きがけに、この手紙を出してくれないですか？"],
  // Into polite: みんな の [意見|いけん] を [聞|き]き つつ、 [計画|けいかく] を [進|すす]める。
  "n2-time/tsutsu#1yo78c": ["みんなの意見を聞きつつ、計画を進めます。"],
  // Into casual: [息子|むすこ] は [帰|かえ]って きた か と [思|おも]う と、 すぐ [遊|あそ]び に [行|い]って しまいました。
  "n2-time/ka-nai-ka#1duonni": ["息子は帰ってきたかと思うと、すぐ遊びに行っちゃった。"],
  // Into casual: [映画|えいが] の [途中|とちゅう] で、 [眠|ねむ]って しまいました。
  "n2-time/tochuu-de#r2on0y": ["映画の途中で、眠っちゃった。"],
  // Into casual: マラソン は [大変|たいへん] で、 [途中|とちゅう] で やめて しまいました。
  "n2-time/tochuu-de#1o8jelx": ["マラソンは大変で、途中でやめちゃった。"],
  // Into casual: [出|で]がけ に [電話|でんわ] が かかって きて、 バス に [遅|おく]れて しまいました。
  "n2-time/tochuu-de#r5kfqf": ["出がけに電話がかかってきて、バスに遅れちゃった。"],
  // Into casual: [体|からだ] に [悪|わる]い と [知|し]り つつ も、 [毎晩|まいばん] ラーメン を [食|た]べて しまいます。
  "n2-time/tsutsu#xprt7m": ["体に悪いと知りつつも、毎晩ラーメンを食べちゃう。"],
  // Into casual: [悪|わる]い と [思|おも]い つつ も、 [妹|いもうと] の [日記|にっき] を [読|よ]んで しまいました。
  "n2-time/tsutsu#1qynk6a": ["悪いと思いつつも、妹の日記を読んじゃった。"],
  // Into casual: [早|はや]く [寝|ね]よう と [思|おも]い つつ、 [三時|さんじ] まで [映画|えいが] を [見|み]て しまいました。
  "n2-time/tsutsu#1u8l1g": ["早く寝ようと思いつつ、三時まで映画を見ちゃった。"],
  // Into polite: [息子|むすこ] は [帰|かえ]って きた か と [思|おも]う と、 すぐ [遊|あそ]び に [行|い]って しまった。
  "n2-time/ka-nai-ka#kesc9g": ["息子は帰ってきたかと思うと、すぐ遊びに行っちゃいました。"],
  // Into polite: [映画|えいが] の [途中|とちゅう] で、 [眠|ねむ]って しまった。
  "n2-time/tochuu-de#4i2xww": ["映画の途中で、眠っちゃいました。"],
  // Into polite: マラソン は [大変|たいへん] で、 [途中|とちゅう] で やめて しまった。
  "n2-time/tochuu-de#1ccy65z": ["マラソンは大変で、途中でやめちゃいました。"],
  // Into polite: [出|で]がけ に [電話|でんわ] が かかって きて、 バス に [遅|おく]れて しまった。
  "n2-time/tochuu-de#enpxed": ["出がけに電話がかかってきて、バスに遅れちゃいました。"],
  // Into polite: [体|からだ] に [悪|わる]い と [知|し]り つつ も、 [毎晩|まいばん] ラーメン を [食|た]べて しまう。
  "n2-time/tsutsu#1rw1etf": ["体に悪いと知りつつも、毎晩ラーメンを食べちゃいます。"],
  // Into polite: [悪|わる]い と [思|おも]い つつ も、 [妹|いもうと] の [日記|にっき] を [読|よ]んで しまった。
  "n2-time/tsutsu#1oa2dc0": ["悪いと思いつつも、妹の日記を読んじゃいました。"],
  // Into polite: [早|はや]く [寝|ね]よう と [思|おも]い つつ、 [三時|さんじ] まで [映画|えいが] を [見|み]て しまった。
  "n2-time/tsutsu#fmzfmm": ["早く寝ようと思いつつ、三時まで映画を見ちゃいました。"],
};
