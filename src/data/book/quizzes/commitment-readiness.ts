import type { QuizConfig, QuizResultRange } from "@/lib/quiz-types";

// Commitment readiness axes:
// "emotional"   - מוכנות רגשית: האם אתה רגשית מוכן למחויבות
// "practical"   - מוכנות מעשית: כלים, חזון, יציבות לבניית קשר
// "relational"  - מוכנות זוגית: איכות הקשר הספציפי ויכולת ההיפתחות

const resultRanges: QuizResultRange[] = [
  {
    min: 1.0,
    max: 2.0,
    title: "עדיין יש הרבה שאלות פתוחות",
    emoji: "🌱",
    description:
      "לפי התשובות שלך כרגע, יש נושאים חשובים שעדיין לא מרגישים ברורים או בטוחים מספיק. מותר להמתין, לשאול עוד או לבחור לא להתחייב כרגע.",
    recommendation:
      "אפשר לחזור לפרקים 1–4 או לשוחח בגלוי על גבולות, ציפיות ובטיחות. מחויבות היא הסכם מתמשך שמתקיים רק מתוך רצון חופשי וכבוד.",
  },
  {
    min: 2.1,
    max: 3.0,
    title: "חלק מהתמונה ברורה, וחלק דורש בירור",
    emoji: "🚶",
    description:
      "יש יסודות טובים לצד שאלות פתוחות ששווה להציף לפני שמחליטים. שאלות כאלה הן סימן לכנות, לא לכישלון.",
    recommendation:
      "אפשר לבחור שאלה אחת או שתיים שבלטו ולברר אותן בשיחה פתוחה — בלי לחץ להחליט היום.",
  },
  {
    min: 3.1,
    max: 4.0,
    title: "בהירות טובה עם מקום לשיחת תיאום",
    emoji: "🔥",
    description:
      "ברוב התחומים יש תחושת בהירות, הדדיות וכבוד. ספקות קטנים לפני החלטה משמעותית הם טבעיים לגמרי.",
    recommendation:
      "פרק 13 (לבחור מחויבות — או לבחור אחרת) מציע שאלות לשיחת תיאום על מה ההסכם כולל ואיך שומרים על חופש וכבוד.",
  },
  {
    min: 4.1,
    max: 5.0,
    title: "בהירות גבוהה לגבי ההסכם והרצון",
    emoji: "💍",
    description:
      "לפי הרפלקציה שלך, יש בהירות גבוהה לגבי הרצון, הערכים, ההדדיות והבטיחות בקשר. גם כאן, ההסכם נשאר חי וניתן לעדכון לאורך זמן.",
    recommendation:
      "הצעד הבא יכול להיות שיחה ברורה על מה ההסכם כולל עבור שניכם — מתוך רצון חופשי, כבוד ובטיחות.",
  },
];

export const commitmentReadinessConfig: QuizConfig = {
  id: "commitment-readiness",
  title: "שאלות לרפלקציה לפני מחויבות",
  subtitle: "בירור עובדות, רצון, הדדיות ובטיחות לקראת החלטה",
  description:
    "12 שאלות להתבוננות אישית לקראת החלטה על מחויבות. אין כאן ציון עובר או נכשל — מותר לבחור כן, לא או עוד לא.",
  icon: "💍",

  questions: [
    // מוכנות רגשית
    {
      id: "cr1",
      text: "אני יכול/ה לשאת ספקות ולא לדעת ב-100% — ובכל זאת לבחור להישאר",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "emotional",
    },
    {
      id: "cr2",
      text: "כשאני מדמיין/ת את החיים עם הפרטנר הנוכחי/ה — אני מרגיש/ת תחושת בית, לא מלכודת",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "emotional",
    },
    {
      id: "cr3",
      text: "אני מסוגל/ת לבחור מישהו/י לא מפחד מבדידות, אלא כי אני רוצה אותו/ה בחיי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "emotional",
    },
    {
      id: "cr4",
      text: "אני שלם/ה יחסית עם מי שאני כרגע — לא מחכה ל'גרסה משופרת' של עצמי לפני שמתחייב/ת",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "emotional",
    },
    // מוכנות מעשית
    {
      id: "cr5",
      text: "יש לי חזון ברור (גם אם גמיש) לחיים שאני רוצה לבנות — ואיפה פרטנר מתאים בתוך החזון הזה",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "practical",
    },
    {
      id: "cr6",
      text: "אני יודע/ת לנהל קונפליקטים בצורה שמחזקת את הקשר — לא מפחד/ת מוויכוחים",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "practical",
    },
    {
      id: "cr7",
      text: "אני מסוגל/ת לאחד את הצרכים שלי עם צרכי הפרטנר מבלי לוותר על ה'אני' שלי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "practical",
    },
    {
      id: "cr8",
      text: "אני מוכן/ה להשקיע מאמץ גם בתקופות קשות — מחויבות היא לא רק לתקופות הטובות",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "practical",
    },
    // מוכנות זוגית
    {
      id: "cr9",
      text: "אני מרגיש/ת בטוח/ה ברמה הבסיסית עם הפרטנר — אין חרדת נטישה מתמדת",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "relational",
    },
    {
      id: "cr10",
      text: "אני יכול/ה לשתף את הפרטנר במה שמפחיד אותי — ולהרגיש שמקבלים אותי גם עם הפחדים",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "relational",
    },
    {
      id: "cr11",
      text: "כשאני מוחק/ת נפשית את הפרטנר ומדמיין/ת חיים בלעדיו/ה — אני מרגיש/ת אובדן אמיתי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "relational",
    },
    {
      id: "cr12",
      text: "הערכים הבסיסיים שלנו — כיצד מגדלים ילדים, מה חשוב בחיים, כיצד מנהלים כסף — מספיק דומים לי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "relational",
    },
  ],

  axes: [
    {
      id: "emotional",
      label: "מוכנות רגשית",
      description: "יכולת לשאת ספק, לבחור מתוך חיבור ולא מפחד, ולהיות שלם עם עצמך",
      color: "var(--primary)",
      maxScore: 5,
    },
    {
      id: "practical",
      label: "מוכנות מעשית",
      description: "חזון, כלים לניהול קונפליקטים, ויכולת לאחד צרכים",
      color: "var(--secondary)",
      maxScore: 5,
    },
    {
      id: "relational",
      label: "מוכנות זוגית",
      description: "איכות הקשר הספציפי, ביטחון, היפתחות ועמידה בערכים משותפים",
      color: "var(--accent)",
      maxScore: 5,
    },
  ],

  resultRanges,

  computeScores(answers: Record<string, number | string>): Record<string, number> {
    const axisQuestions: Record<string, string[]> = {
      emotional: ["cr1", "cr2", "cr3", "cr4"],
      practical: ["cr5", "cr6", "cr7", "cr8"],
      relational: ["cr9", "cr10", "cr11", "cr12"],
    };

    const scores: Record<string, number> = {};

    for (const [axisId, questionIds] of Object.entries(axisQuestions)) {
      const values = questionIds
        .map((qId) => {
          const val = answers[qId];
          return typeof val === "number" ? val : Number(val);
        })
        .filter((v) => !isNaN(v) && v > 0);

      scores[axisId] =
        values.length > 0
          ? values.reduce((sum, v) => sum + v, 0) / values.length
          : 0;
    }

    return scores;
  },

  interpretResult(scores: Record<string, number>): QuizResultRange {
    const axisValues = Object.values(scores).filter((v) => v > 0);
    const average =
      axisValues.length > 0
        ? axisValues.reduce((sum, v) => sum + v, 0) / axisValues.length
        : 0;

    const match = resultRanges.find((r) => average >= r.min && average <= r.max);
    if (match) return match;
    if (average < 1.0) return resultRanges[0];
    return resultRanges[resultRanges.length - 1];
  },
};
