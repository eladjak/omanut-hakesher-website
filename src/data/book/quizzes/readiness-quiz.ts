import type { QuizConfig, QuizResultRange } from "@/lib/quiz-types";

export const readinessQuizConfig: QuizConfig = {
  id: "readiness-quiz",
  title: "שאלות פתיחה לרפלקציה",
  subtitle: "איפה את/ה עומד/ת לפני שמתחילים",
  description:
    "10 שאלות פתיחה לרפלקציה לפני תחילת הקריאה. אין כאן ציון, סף או תוצאה רצויה — מותר לענות חלקית, להשאיר ריק או לדלג.",
  icon: "📋",

  questions: [
    {
      id: "q1",
      text: "אני יודע/ת מה באמת חשוב לי בזוגיות — מעבר לרשימה שטחית של תכונות",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "self-awareness",
    },
    {
      id: "q2",
      text: "אני מסוגל/ת לזהות את הרגשות שלי ולתת להם מקום, גם כשזה לא נוח",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "emotional-openness",
    },
    {
      id: "q3",
      text: "כשאני יוצא/ת לדייט, אני יודע/ת לנהל שיחה שיוצרת חיבור אמיתי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "practical-skills",
    },
    {
      id: "q4",
      text: "אני לא נבהל/ת מדחייה — אני מבין/ה שזה חלק מהתהליך",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "courage-action",
    },
    {
      id: "q5",
      text: "אני מוכן/ה להתפשר על דברים שפחות חשובים כדי לבנות קשר אמיתי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "relationship-readiness",
    },
    {
      id: "q6",
      text: "אני מכיר/ה את הדפוסים שחוזרים אצלי בזוגיות ויודע/ת לזהות אותם",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "self-awareness",
    },
    {
      id: "q7",
      text: "אני יכול/ה לשתף מישהו במה שמפחיד אותי בלי להרגיש שאני חלש/ה",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "emotional-openness",
    },
    {
      id: "q8",
      text: "אני יודע/ת להציב גבולות בריאים בלי להרגיש אשם/ה",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "practical-skills",
    },
    {
      id: "q9",
      text: "אני יוזם/ת באופן פעיל מפגשים ולא רק מחכה שדברים יקרו",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "courage-action",
    },
    {
      id: "q10",
      text: "אני מרגיש/ה שהגיע הזמן לבנות משהו אמיתי, ואני מוכן/ה להשקיע בזה",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מתאר אותי בכלל",
      scaleMaxLabel: "מתאר אותי בדיוק",
      axis: "relationship-readiness",
    },
  ],

  axes: [
    {
      id: "self-awareness",
      label: "הכרה עצמית",
      description: "עד כמה אתה מכיר את עצמך, את הדפוסים שלך ואת הצרכים שלך",
      color: "var(--primary)",
      maxScore: 5,
    },
    {
      id: "emotional-openness",
      label: "פתיחות רגשית",
      description: "הנכונות להיות פגיע, לבטא רגשות ולשתף במה שמפחיד",
      color: "var(--secondary)",
      maxScore: 5,
    },
    {
      id: "practical-skills",
      label: "כלים מעשיים",
      description: "מיומנויות תקשורת, דייטים וניהול קונפליקטים",
      color: "var(--accent)",
      maxScore: 5,
    },
    {
      id: "courage-action",
      label: "אומץ ופעולה",
      description: "נטילת יוזמה, התמודדות עם פחדים ויציאה לשטח",
      color: "var(--chart-4)",
      maxScore: 5,
    },
    {
      id: "relationship-readiness",
      label: "פניות ורצון לקשר",
      description: "תחושת פניות, עניין והרצון לבחון קשר בשלב הנוכחי — בלי ציון",
      color: "var(--chart-5)",
      maxScore: 5,
    },
  ],

  resultRanges: [
    {
      min: 1.0,
      max: 2.0,
      title: "נקודת פתיחה להתבוננות",
      emoji: "🌱",
      description:
        "זו תמונת מצב רגעית, לא ציון ולא אבחון. הספר מציע להתחיל לאט, מהמקום שבו נמצאים היום.",
      recommendation:
        "אפשר להתחיל מפרק 1 — ׳הסיפור שאנחנו מספרים לעצמנו — ואיך לבדוק אותו׳, או לבחור כל פרק אחר שמרגיש רלוונטי.",
    },
    {
      min: 2.1,
      max: 3.0,
      title: "כבר יש היכרות ראשונית",
      emoji: "🚶",
      description:
        "כמה תחומים כבר מרגישים מוכרים, ובאחרים יש מקום לעוד בהירות או תרגול. אפשר להתקדם בקצב שלך.",
      recommendation:
        "פרקים 2–4 (קולות פנימיים, עבר והחלמה, וגבולות ובקשות) יכולים להציע זוויות שימושיות להמשך.",
    },
    {
      min: 3.1,
      max: 4.0,
      title: "בסיס נוח לניסוי ותרגול",
      emoji: "🔥",
      description:
        "יש כאן שפה והיכרות עם חלק מהנושאים, ועכשיו אפשר לבדוק אילו כלים מעשיים יוסיפו לך בהירות.",
      recommendation:
        "פרקים 5–9 (העדפות ותקשורת ואפשרויות היכרות) יכולים לשמש נקודת כניסה טובה — ותמיד אפשר לדלג או לחזור.",
    },
    {
      min: 4.1,
      max: 5.0,
      title: "סקרנות להעמקה ולדיוק",
      emoji: "🚀",
      description:
        "נראה שחלק גדול מהנושאים כבר יושב אצלך בנוחות. תמונת המצב הזו עוזרת לזהות איפה באמת שווה להתמקד.",
      recommendation:
        "אפשר לפתוח בפרקים 7–10 (אפשרויות היכרות ודייט כבחירה הדדית) ולבחור רק את התרגילים שמרגישים מועילים כרגע.",
    },
  ],

  computeScores(answers: Record<string, number | string>): Record<string, number> {
    const axisQuestions: Record<string, string[]> = {
      "self-awareness": ["q1", "q6"],
      "emotional-openness": ["q2", "q7"],
      "practical-skills": ["q3", "q8"],
      "courage-action": ["q4", "q9"],
      "relationship-readiness": ["q5", "q10"],
    };

    const scores: Record<string, number> = {};

    for (const [axisId, questionIds] of Object.entries(axisQuestions)) {
      const values = questionIds
        .map((qId) => {
          const val = answers[qId];
          return typeof val === "number" ? val : Number(val);
        })
        .filter((v) => !isNaN(v) && v > 0);

      scores[axisId] = values.length > 0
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

    const ranges = readinessQuizConfig.resultRanges;
    const match = ranges.find((r) => average >= r.min && average <= r.max);

    if (match) return match;

    // Fallback: return the closest range
    if (average < 1.0) return ranges[0];
    return ranges[ranges.length - 1];
  },
};
