import type { QuizConfig, QuizResultRange } from "@/lib/quiz-types";

// ── Result ranges ────────────────────────────────────────────────────────────
// This quiz uses 3 axes: self, others, relationship
// interpretResult finds which axis has the highest score and returns its result
// We encode results using the min/max fields as axis-index markers (0, 1, 2)

const resultRanges: QuizResultRange[] = [
  {
    // index 0 — סיפורים על עצמי (self)
    min: 0,
    max: 0,
    title: "הסיפור מתמקד בך",
    emoji: "🪞",
    description:
      "המחשבות שבלטו כאן פונות פנימה — כמו ״אולי משהו בי לא מספיק״ או ״תמיד אני הורס/ת״. פרשנויות כאלה נפוצות מאוד, אך הן אינן עובדה.",
    recommendation:
      "הצעד הראשון הוא לעצור ולשאול: מה העובדה, מה הפרשנות, ומה עדיין לא ידוע? פרק 1 מציע דרך מעשית לנסח מחשבה מאוזנת יותר.",
  },
  {
    // index 1 — סיפורים על הצד השני (others)
    min: 1,
    max: 1,
    title: "הסיפור מתמקד בצד השני",
    emoji: "👥",
    description:
      "המחשבות שבלטו כאן נוגעות להכללות על אנשים אחרים — כמו ״כולם רק רוצים...״ או ״אין עם מי לבנות קשר״. לפעמים הכללה מנסה להגן מאכזבה, אך עלולה לצמצם אפשרויות.",
    recommendation:
      "אפשר להפריד בין ניסיון עבר אמיתי לבין מסקנה גורפת. פרק 1 מציג כלי פשוט לבדיקה: מה ידוע בוודאות ומה עדיין חסר לי כדי לדעת.",
  },
  {
    // index 2 — סיפורים על זוגיות (relationship)
    min: 2,
    max: 2,
    title: "הסיפור מתמקד בזוגיות בכלל",
    emoji: "💔",
    description:
      "המחשבות שבלטו כאן נוגעות לקשרים בכלל — כמו ״בסוף כל קשר נגמר״ או ״זוגיות היא רק כאב״. לרוב מחשבות כאלה צומחות מחוויות ממשיות שהפכו לכלל גורף.",
    recommendation:
      "הסיפור הזה נבנה מניסיון אמיתי ולכן מרגיש משכנע. פרק 3 (עבר, החלמה ובחירה) עוסק בעיבוד חוויות קודמות ובבדיקה מה מתאים להווה.",
  },
];

// ── Quiz config ──────────────────────────────────────────────────────────────

export const storyQuizConfig: QuizConfig = {
  id: "story-quiz",
  title: "מה הסיפור שלך?",
  subtitle: "10 שאלות רפלקציה לזיהוי פרשנויות חוזרות",
  description:
    "אחרי דייט או אכזבה עולות לפעמים פרשנויות אוטומטיות — על עצמנו, על אחרים או על קשרים בכלל. 10 שאלות להתבוננות, ללא אבחון וללא תשובה נכונה אחת.",
  icon: "📖",

  questions: [
    {
      id: "sq1",
      text: "כשדייט לא יוצא כמו שציפית, המחשבה הראשונה שלך היא:",
      type: "multiple-choice",
      axis: "self",
      options: [
        { value: "self", label: "בטח עשיתי משהו לא בסדר" },
        { value: "others", label: "הוא/היא פשוט לא בשל/ה לקשר" },
        { value: "relationship", label: "זה תמיד ככה, דייטים אף פעם לא מובילים לשום מקום" },
        { value: "neutral", label: "זה פשוט לא הלך — הבא" },
      ],
    },
    {
      id: "sq2",
      text: "כשאתה חושב על הגיל שלך ועל הסטטוס שלך כרגע, מה עולה לך?",
      type: "multiple-choice",
      axis: "self",
      options: [
        { value: "self", label: "אולי יש בי משהו שדוחף אנשים הרחק" },
        { value: "others", label: "בגיל שלי, הגרסאות הטובות כבר תפוסות" },
        { value: "relationship", label: "זוגיות ארוכת טווח היא מיתוס ממילא" },
        { value: "neutral", label: "אני במקום טוב, פשוט עדיין לא מצאתי את המתאים/ה" },
      ],
    },
    {
      id: "sq3",
      text: "חבר/ה מספרים שפגשו מישהו נהדר. מה עובר לך בראש?",
      type: "multiple-choice",
      axis: "others",
      options: [
        { value: "self", label: "למה לא לי? אולי אני מפחיד/ה אנשים" },
        { value: "others", label: "בטוח שיצא שזה לא מה שזה נראה" },
        { value: "relationship", label: "שמח/ה להם, אבל בסוף גם זה ייגמר" },
        { value: "neutral", label: "כיף להם! אני מקווה שלי יהיה משהו כזה גם" },
      ],
    },
    {
      id: "sq4",
      text: "מישהו שמתאים לך מחפש קשר רציני — אבל גר/ה בעיר אחרת. מה עולה לך?",
      type: "multiple-choice",
      axis: "relationship",
      options: [
        { value: "self", label: "כשיראו כמה אני מסובך/ת, הם יתרחקו ממילא" },
        { value: "others", label: "אף אחד לא באמת מוכן לעשות מאמץ לקשר" },
        { value: "relationship", label: "מרחק לא עובד. קשרים לא שורדים מרחק" },
        { value: "neutral", label: "מרחק הוא אתגר, אבל אפשר לבדוק ולראות" },
      ],
    },
    {
      id: "sq5",
      text: "עם איזה משפט הכי קל לך להזדהות?",
      type: "multiple-choice",
      axis: "self",
      options: [
        { value: "self", label: "אני יודע/ת שאני קצת יותר מסובך/ת מרוב האנשים" },
        { value: "others", label: "אנשים בגיל שלי כבר עמוסים במטען רגשי — לא שווה" },
        { value: "relationship", label: "אהבה אמיתית היא כמו חד־קרן — לא ממש קיימת" },
        { value: "neutral", label: "אני מאמין/ה שאפשר לפגוש אדם שמתאים לי" },
      ],
    },
    {
      id: "sq6",
      text: "היה לך קשר שנגמר בצורה כואבת. מה אתה אומר לעצמך עכשיו?",
      type: "multiple-choice",
      axis: "relationship",
      options: [
        { value: "self", label: "בטח עשיתי משהו שגרם לזה להתפרק" },
        { value: "others", label: "הצד השני לא היה מוכן לקשר אמיתי" },
        { value: "relationship", label: "בסוף כולם הולכים — אין טעם להיקשר" },
        { value: "neutral", label: "זה כאב, אבל למדתי מזה משהו חשוב" },
      ],
    },
    {
      id: "sq7",
      text: "יש לך דייט שני עם מישהו שנראה מעניין. מה המחשבה שמפריעה לך הכי הרבה?",
      type: "multiple-choice",
      axis: "self",
      options: [
        { value: "self", label: "כשיכיר אותי טוב יותר, הוא/היא ירצה ללכת" },
        { value: "others", label: "בטוח שהוא/היא עוד מישהו/ת שמחפש/ת לא-נכון" },
        { value: "relationship", label: "גם אם יצא טוב, בסוף ייגמר" },
        { value: "neutral", label: "אני סקרן/ית — אראה לאן זה הולך" },
      ],
    },
    {
      id: "sq8",
      text: "חבר טוב שואל אותך ״למה עדיין לא בזוגיות?״ מה תשיב באמת?",
      type: "multiple-choice",
      axis: "others",
      options: [
        { value: "self", label: "כנראה יש בי משהו שמפחיד אנשים או שלא מושך" },
        { value: "others", label: "כי האנשים שפוגש/ת לא מחפשים דבר רציני" },
        { value: "relationship", label: "כי זוגיות בריאה ואמיתית — פשוט לא מציאותי" },
        { value: "neutral", label: "עדיין לא פגשתי את המתאים/ה — פשוט צירוף נסיבות" },
      ],
    },
    {
      id: "sq9",
      text: "אתה רואה זוג מבוגר שנראה מאושר ואוהב. מה אתה חושב?",
      type: "multiple-choice",
      axis: "relationship",
      options: [
        { value: "self", label: "יפה לראות, אבל אני לא הסוג שזה עובד לו" },
        { value: "others", label: "כנראה שאחד מהם פשרן בצורה לא בריאה" },
        { value: "relationship", label: "נדיר מאוד — ולא משהו שאפשר לסמוך עליו" },
        { value: "neutral", label: "נותן לי תקווה שזה אפשרי" },
      ],
    },
    {
      id: "sq10",
      text: "אחרי סדרה של אכזבות בדייטים, מה הסיכום שלך?",
      type: "multiple-choice",
      axis: "self",
      options: [
        { value: "self", label: "כנראה אני עושה משהו עקבי שלא עובד — צריך לשנות אותי" },
        { value: "others", label: "הבעיה היא שרוב האנשים לא מחפשים דבר אמיתי" },
        { value: "relationship", label: "כנראה שזוגיות פשוט לא בשבילי" },
        { value: "neutral", label: "לא מצאתי עדיין את הנכון/ה — אמשיך לנסות" },
      ],
    },
  ],

  axes: [
    {
      id: "self",
      label: "סיפורים על עצמי",
      description: "נרטיבים על חוסר ערך עצמי, אינטנסיביות, או פחד שמשהו פגום בי",
      color: "#E85D75",
      maxScore: 10,
    },
    {
      id: "others",
      label: "סיפורים על הצד השני",
      description: "נרטיבים על שהאחר/ת לא מוכן/ת, לא בשל/ה, או מחפש/ת לא-נכון",
      color: "#1E3A5F",
      maxScore: 10,
    },
    {
      id: "relationship",
      label: "סיפורים על זוגיות בכלל",
      description: "נרטיבים על זוגיות כמוסד — שהיא מיתוס, שהיא בלתי אפשרית, שהיא תמיד נגמרת",
      color: "#D4A853",
      maxScore: 10,
    },
  ],

  resultRanges,

  computeScores(answers: Record<string, number | string>): Record<string, number> {
    const scores: Record<string, number> = { self: 0, others: 0, relationship: 0 };

    for (const value of Object.values(answers)) {
      const category = value as string;
      if (category in scores) {
        scores[category] = (scores[category] ?? 0) + 1;
      }
    }

    return scores;
  },

  interpretResult(scores: Record<string, number>): QuizResultRange {
    const selfScore = scores.self ?? 0;
    const othersScore = scores.others ?? 0;
    const relationshipScore = scores.relationship ?? 0;

    // Find dominant story type
    if (selfScore >= othersScore && selfScore >= relationshipScore) {
      return resultRanges[0]; // self
    }
    if (othersScore >= selfScore && othersScore >= relationshipScore) {
      return resultRanges[1]; // others
    }
    return resultRanges[2]; // relationship
  },
};
