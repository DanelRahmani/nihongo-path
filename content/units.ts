import { basics } from "@/content/lessons/basics";
import { hiragana } from "@/content/lessons/hiragana";
import { katakana } from "@/content/lessons/katakana";
import { n3Degree } from "@/content/lessons/n3-degree";
import { n3States } from "@/content/lessons/n3-states";
import { n3Attitude } from "@/content/lessons/n3-attitude";
import { n3More } from "@/content/lessons/n3-more";
import { n2Reasons } from "@/content/lessons/n2-reasons";
import { n2Time } from "@/content/lessons/n2-time";
import { n3Reasons } from "@/content/lessons/n3-reasons";
import { n3Relations } from "@/content/lessons/n3-relations";
import { n3Time } from "@/content/lessons/n3-time";
import { n4Conditions } from "@/content/lessons/n4-conditions";
import { n4GivingVoice } from "@/content/lessons/n4-giving-voice";
import { n4Plans } from "@/content/lessons/n4-plans";
import { n4Seeming } from "@/content/lessons/n4-seeming";
import { n5Essentials } from "@/content/lessons/n5-essentials";
import { culture } from "@/content/lessons/culture";
import { grammar } from "@/content/lessons/grammar";
import { particles } from "@/content/lessons/particles";
import { suffixes } from "@/content/lessons/suffixes";
import { verbs } from "@/content/lessons/verbs";
import { wordOrder } from "@/content/lessons/word-order";
import type { Lesson, Unit } from "@/content/types";

/** The curriculum, in learning order. */
export const UNITS: Unit[] = [
  {
    slug: "start",
    kind: "basics",
    title: "Start here",
    titleJp: "[入門|にゅうもん]",
    description: "How Japanese is written, and the two ways every sentence can end.",
    lessons: basics,
  },
  {
    slug: "hiragana",
    kind: "kana",
    title: "Hiragana",
    titleJp: "ひらがな",
    description: "The core script: every sentence needs it.",
    lessons: hiragana,
  },
  {
    slug: "katakana",
    kind: "kana",
    title: "Katakana",
    titleJp: "カタカナ",
    description: "Same sounds, sharper shapes — for foreign words and names.",
    lessons: katakana,
  },
  {
    slug: "word-order",
    kind: "word-order",
    title: "Word order",
    titleJp: "[語順|ごじゅん]",
    description: "Verb last, topic first, and why the middle can move.",
    lessons: wordOrder,
  },
  {
    slug: "particles",
    kind: "particles",
    title: "Particles",
    titleJp: "[助詞|じょし]",
    description: "The little words that give every other word its job.",
    lessons: particles,
  },
  {
    slug: "grammar",
    kind: "grammar",
    title: "Core grammar",
    titleJp: "[文法|ぶんぽう]",
    description: "です, adjectives, existence, pointing words, questions and numbers.",
    lessons: grammar,
  },
  {
    slug: "verbs",
    kind: "verbs",
    title: "Verb conjugation",
    titleJp: "[動詞|どうし]",
    description: "Every everyday verb form, from ます to たら.",
    lessons: verbs,
  },
  {
    slug: "suffixes",
    kind: "suffixes",
    title: "Suffixes and prefixes",
    titleJp: "[接尾辞|せつびじ]",
    description: "Name suffixes, titles, and the little add-ons that build new words.",
    lessons: suffixes,
  },
  {
    slug: "culture",
    kind: "culture",
    title: "Culture in conversation",
    titleJp: "[文化|ぶんか]",
    description: "Politeness, avoiding “you”, soft refusals and the phrases people actually use.",
    lessons: culture,
  },
  {
    slug: "n5-essentials",
    kind: "grammar",
    title: "N5 essentials",
    titleJp: "[基本|きほん]",
    description: "Permission and rules, before and after, comparing, experiences: the rest of JLPT N5.",
    lessons: n5Essentials,
  },
  {
    slug: "n4-conditions",
    kind: "grammar",
    title: "If, even if, because",
    titleJp: "[条件|じょうけん]",
    description: "The four ways to say if, even if and even though, but, and listing reasons.",
    lessons: n4Conditions,
  },
  {
    slug: "n4-plans",
    kind: "grammar",
    title: "Plans, purpose and aspect",
    titleJp: "[予定|よてい]",
    description: "What it's for, so that, deciding and planning, can, and the て forms that finish, prepare and leave things done.",
    lessons: n4Plans,
  },
  {
    slug: "n4-giving-voice",
    kind: "grammar",
    title: "Giving, voice and polite speech",
    titleJp: "[敬語|けいご]",
    description: "Giving and receiving, favours and requests, the passive and causative, and honorific and humble speech.",
    lessons: n4GivingVoice,
  },
  {
    slug: "n4-seeming",
    kind: "grammar",
    title: "Seeming, hearsay and thinking",
    titleJp: "[推量|すいりょう]",
    description: "Looks like, I hear, seems and apparently; should be and might be; what you think and what was said.",
    lessons: n4Seeming,
  },
  {
    slug: "n3-reasons",
    kind: "grammar",
    title: "Purpose, cause and reasons",
    titleJp: "[理由|りゆう]",
    description: "In order to and because of, thanks to and the fault of, by and depending on, and what わけ explains, denies and rules out.",
    lessons: n3Reasons,
  },
  {
    slug: "n3-time",
    kind: "grammar",
    title: "Time and change",
    titleJp: "[時間|じかん]",
    description: "While you still can, the moment that, right in the middle of, every time and every other, more and more, as things change, only after, and after doing.",
    lessons: n3Time,
  },
  {
    slug: "n3-relations",
    kind: "grammar",
    title: "Relations, viewpoint and what's said",
    titleJp: "[関係|かんけい]",
    description: "About and towards, for and as, compared with and considering, instead of, casual って and what you heard, what a word means, speaking of, and rather than.",
    lessons: n3Relations,
  },
  {
    slug: "n3-degree",
    kind: "grammar",
    title: "Degree, limits and emphasis",
    titleJp: "[程度|ていど]",
    description: "Even and as long as, this one and no other, so much that and not as … as, the more the more, at least, not only but also, nothing but, the likes of, no choice but, never and rarely, and no matter how.",
    lessons: n3Degree,
  },
  {
    slug: "n3-states",
    kind: "grammar",
    title: "Tendencies, states and compound verbs",
    titleJp: "[様子|ようす]",
    description: "Childish and forgetful, tending to and a touch of, left just as it is, half done and nearly, all the way and too much to finish, doing it over, and each other.",
    lessons: n3States,
  },
  {
    slug: "n3-attitude",
    kind: "grammar",
    title: "Attitude, inference and intention",
    titleJp: "[態度|たいど]",
    description: "Trying to and refusing to, pretending, it must be, ought to and ought not to, that's how it is and how it used to be, the thing to do and no need to, without doing and can't help doing, getting to do it with thanks, the rule and your own rule, a half-hearted yes and not necessarily, just as if, how it looks and a vague feeling, even though with blame, and I don't mind if and whether or not.",
    lessons: n3Attitude,
  },
  {
    slug: "n3-more",
    kind: "grammar",
    title: "More N3: linking, places and written style",
    titleJp: "[補足|ほそく]",
    description: "Linking sentences with what happened next, what went against expectation and the reason why; exactly as you were told, what was it again, while you're at it, from A through to B, the formal in and at, and reading である; verbs that go into or deep into something, hard to believe, left on or never since, covered in mud, suited to or made for, I say that but it's only a little, from the fact that, and together with or at the same time.",
    lessons: n3More,
  },
  {
    slug: "n2-reasons",
    kind: "grammar",
    title: "Reasons, triggers and results",
    titleJp: "[原因|げんいん]",
    description: "Now that it's settled, it's just that and but …!, knowing them they will, just what you'd expect and all the more because, all because of one thing and perhaps because, the につき and にて of notices, what set it off, what it all came to, just because doesn't mean, worth the trouble or all for nothing, and therefore, in short and so that means.",
    lessons: n2Reasons,
  },
  {
    slug: "n2-time",
    kind: "grammar",
    title: "Occasions, order and change",
    titleJp: "[機会|きかい]",
    description: "The formal when of notices, at a big step and ahead of it, ever since and for the first time in years, as soon as it's ready, barely had it … when, just then along came …, on the way and partway through, the written while and even though, a change under way, in step with and following, and whenever I see it.",
    lessons: n2Time,
  },
];

export function findLesson(unitSlug: string, lessonSlug: string) {
  const unitIndex = UNITS.findIndex((u) => u.slug === unitSlug);
  const unit = UNITS[unitIndex];
  const lesson = unit?.lessons.find((l) => l.slug === lessonSlug);
  if (!unit || !lesson) return null;
  return { unit, unitIndex, lesson };
}

export interface LessonRef {
  unit: Unit;
  lesson: Lesson;
  key: string;
  href: string;
  /** "unit.lesson" number, e.g. "4.3". */
  number: string;
}

/** Every lesson in order, for numbering, prev/next links and "continue" on the dashboard. */
export const ALL_LESSONS: LessonRef[] = UNITS.flatMap((unit, u) =>
  unit.lessons.map((lesson, l) => ({
    unit,
    lesson,
    key: `${unit.slug}/${lesson.slug}`,
    href: `/learn/${unit.slug}/${lesson.slug}`,
    number: `${u}.${l + 1}`,
  })),
);

/** Unit numbers as kanji numerals: the path is a real sequence. */
export const KANJI_NUMERALS = ["〇", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "二十一", "二十二", "二十三", "二十四", "二十五", "二十六", "二十七"];
