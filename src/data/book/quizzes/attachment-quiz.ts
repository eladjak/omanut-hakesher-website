import type { QuizConfig, QuizResultRange } from "@/lib/quiz-types";

// Result range indices for 2-axis attachment model:
// 0 = Secure        (low anxiety,  low avoidance)
// 1 = Anxious       (high anxiety, low avoidance)
// 2 = Avoidant      (low anxiety,  high avoidance)
// 3 = Fearful       (high anxiety, high avoidance)
const ANXIETY_THRESHOLD = 3;
const AVOIDANCE_THRESHOLD = 3;

const resultRanges: QuizResultRange[] = [
  {
    // index 0 — Secure
    min: 0,
    max: 0,
    title: "נטייה לקרבה ולעצמאות מאוזנות",
    emoji: "💚",
    description:
      "לפי התשובות שלך כרגע, יש אצלך נוחות יחסית גם עם קרבה וגם עם עצמאות. זו תמונת מצב להתבוננות, לא תווית קבועה.",
    recommendation:
      "פרק 6 (תקשורת) מציע כלים להקשבה ולניסוח בקשות שיעזרו לשמור על בהירות כשהקשר מתפתח.",
  },
  {
    // index 1 — Anxious
    min: 1,
    max: 1,
    title: "רגישות גבוהה יותר לקרבה ולוודאות",
    emoji: "💛",
    description:
      "לפי התשובות שלך כרגע, קרבה ווודאות חשובות לך מאוד, ואי־ודאות עלולה לעורר דאגה. דפוסים כאלה משתנים לפי הקשר, ביטחון ותקופה — ואינם אבחנה.",
    recommendation:
      "פרק 2 (כשיש בי רצונות וקולות שונים) ופרק 4 (גבולות, בקשות ובחירה הדדית) מציעים כלים לעבודה עם דאגה ולוויסות.",
  },
  {
    // index 2 — Avoidant
    min: 2,
    max: 2,
    title: "העדפה חזקה יותר לעצמאות ולמרחב",
    emoji: "🧊",
    description:
      "לפי התשובות שלך כרגע, עצמאות ומרחב חשובים לך מאוד, והתקרבות מהירה עלולה להרגיש לוחצת. זו אינה תווית קבועה, אלא דפוס שאפשר להכיר ולכבד את הקצב שלו.",
    recommendation:
      "פרק 4 (גבולות, בקשות ובחירה הדדית) ופרק 12 (אינטימיות, בחירה ופרטיות) עוסקים בקרבה שנבנית בהדרגה ובהסכמה.",
  },
  {
    // index 3 — Fearful-Avoidant
    min: 3,
    max: 3,
    title: "משיכה לקרבה לצד זהירות ממנה",
    emoji: "🔴",
    description:
      "לפי התשובות שלך כרגע, מופיעים יחד רצון בקרבה ורצון להגן על עצמך ממרחק או מפגיעה. זו תגובה אנושית מובנת — לא אבחון ולא פגם.",
    recommendation:
      "פרק 1 (הסיפור שאנחנו מספרים לעצמנו) ופרק 4 (גבולות, בקשות ובחירה הדדית) מציעים צעדים קטנים ובטוחים לבדיקת קצב.",
  },
];

export const attachmentQuizConfig: QuizConfig = {
  id: "attachment-quiz",
  title: "התבוננות בדפוסי קרבה ומרחק",
  subtitle: "20 שאלות רפלקציה בהשראת תיאוריית ההתקשרות",
  description:
    "20 שאלות לרפלקציה אישית על שני צירים — דאגה מקשר והעדפת מרחק — בהשראת תיאוריית ההתקשרות. זהו כלי למחשבה ולשיחה, לא אבחון, לא תווית קבועה ולא תחזית לקשר.",
  icon: "🔗",
  questions: [
    // ── Anxiety axis (questions 1–10) ──
    {
      id: "a1",
      text: "אני דואג/ת שבן/בת הזוג שלי לא באמת אוהב/ת אותי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a2",
      text: "אני צריך/ה הרבה אישורים וביטויי חיבה מבן/בת הזוג",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a3",
      text: "כשבן/בת הזוג לא עונה לי מהר, אני מתחיל/ה לדאוג",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a4",
      text: "אני חושש/ת שברגע שמישהו יכיר אותי באמת — הוא ירצה לעזוב",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a5",
      text: "אחרי ריב, אני לא מצליח/ה להירגע עד שהכל מסתדר",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a6",
      text: "אני נוטה לקנא ולהרגיש מאוים/ת כשבן/בת הזוג מבלה עם אחרים",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a7",
      text: "אני מרגיש/ה שאני רוצה יותר קרבה ממה שבן/בת הזוג שלי מוכן/ה לתת",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a8",
      text: "מחשבות על פרידה גורמות לי חרדה חזקה",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a9",
      text: "אני נוטה לפרש דברים קטנים כסימן שמשהו לא בסדר בקשר",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },
    {
      id: "a10",
      text: "כשאני לבד, אני מרגיש/ה חוסר שקט עד שאני מדבר/ת עם בן/בת הזוג",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "anxiety",
    },

    // ── Avoidance axis (questions 11–20) ──
    {
      id: "av1",
      text: "אני מעדיף/ה לשמור מרחק רגשי גם בקשר קרוב",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av2",
      text: "קשה לי לבקש עזרה, גם מבן/בת הזוג הכי קרוב/ה",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av3",
      text: "אני מרגיש/ה לא בנוח כשמישהו מתקרב אליי רגשית מדי מהר",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av4",
      text: "אני מעדיף/ה לפתור בעיות לבד מאשר לדבר עליהן",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av5",
      text: "כשהקשר נהיה רציני מדי, משהו בי רוצה לברוח",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av6",
      text: "אני שומר/ת את הרגשות העמוקים שלי לעצמי",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av7",
      text: "אני מעריך/ה עצמאות מעל הכל — גם בזוגיות",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av8",
      text: "כשבן/בת הזוג מבקש/ת יותר קרבה, אני נוטה להתרחק",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av9",
      text: "אני לא מרגיש/ה צורך חזק להיות בזוגיות",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
    {
      id: "av10",
      text: "קל לי יותר להראות אהבה במעשים מאשר במילים",
      type: "scale",
      scaleMin: 1,
      scaleMax: 5,
      scaleMinLabel: "לא מסכים/ה בכלל",
      scaleMaxLabel: "מסכים/ה לחלוטין",
      axis: "avoidance",
    },
  ],
  axes: [
    {
      id: "anxiety",
      label: "חרדה",
      description: "פחד מנטישה, צורך באישורים, דאגה לגבי רגשות בן/בת הזוג",
      color: "#E85D75",
      maxScore: 5,
    },
    {
      id: "avoidance",
      label: "הימנעות",
      description: "אי-נוחות עם קרבה, צורך בעצמאות, דיכוי רגשות",
      color: "#1E3A5F",
      maxScore: 5,
    },
  ],
  resultRanges,
  computeScores(answers) {
    const anxietyIds = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10"];
    const avoidanceIds = ["av1", "av2", "av3", "av4", "av5", "av6", "av7", "av8", "av9", "av10"];

    const sum = (ids: string[]) =>
      ids.reduce((acc, id) => acc + (Number(answers[id]) || 0), 0);

    const anxietyScore = sum(anxietyIds) / anxietyIds.length;
    const avoidanceScore = sum(avoidanceIds) / avoidanceIds.length;

    return { anxiety: anxietyScore, avoidance: avoidanceScore };
  },
  interpretResult(scores) {
    const highAnxiety = (scores.anxiety ?? 0) > ANXIETY_THRESHOLD;
    const highAvoidance = (scores.avoidance ?? 0) > AVOIDANCE_THRESHOLD;

    if (!highAnxiety && !highAvoidance) return resultRanges[0]; // Secure
    if (highAnxiety && !highAvoidance) return resultRanges[1];  // Anxious
    if (!highAnxiety && highAvoidance) return resultRanges[2];  // Avoidant
    return resultRanges[3];                                      // Fearful-Avoidant
  },
};
