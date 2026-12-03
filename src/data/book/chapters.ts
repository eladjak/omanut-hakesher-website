export interface ChapterTool {
  slug: string;
  title: string;
  description: string;
  type: "quiz" | "audio" | "video" | "pdf" | "interactive";
  icon: string; // emoji
  comingSoon?: boolean;
}

export interface ChapterData {
  slug: string; // "intro", "1", "2", ..., "13", "closing"
  number: number | null; // null for intro/closing
  title: string;
  subtitle: string;
  description: string;
  story?: string;
  tools: ChapterTool[];
  part: 1 | 2 | 3 | 4 | 5;
  partTitle: string;
}

export const chapters: ChapterData[] = [
  {
    slug: "intro",
    number: null,
    title: "פתח דבר",
    subtitle: "למה עוד ספר על קשר — ואיך לבחור מה מתאים לך",
    description:
      "היכרות עם מבנה הספר, מפת הכניסה לפי צורך נוכחי, והבחירה מה לקחת, מה להתאים ועל מה לדלג.",
    part: 1,
    partTitle: "מחשבות, חוויות וגבולות",
    tools: [
      {
        slug: "readiness-quiz",
        title: "שאלות פתיחה לרפלקציה",
        description:
          "10 שאלות פתיחה להתבוננות אישית לפני שמתחילים — בלי ציון, בלי סף ובלי תשובה נכונה אחת",
        type: "quiz",
        icon: "📋",
      },
      {
        slug: "commitment",
        title: "הסכם אישי לדרך",
        description: "דף כוונה אישי לקצב ולבחירות שלך לאורך הקריאה — להורדה",
        type: "pdf",
        icon: "📝",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "1",
    number: 1,
    title: "הסיפור שאנחנו מספרים לעצמנו",
    subtitle: "ואיך לבדוק אותו",
    description:
      "מחשבות אוטומטיות אחרי דייט או אכזבה, ואיך מפרידים בין עובדה, פרשנות ומה שעדיין לא ידוע.",
    story: "דוגמה מורכבת: נועם, 34 — שבדק מסקנה מכאיבה על עצמו מול העובדות",
    part: 1,
    partTitle: "מחשבות, חוויות וגבולות",
    tools: [
      {
        slug: "story-quiz",
        title: "מה הסיפור שלך?",
        description:
          "שאלות רפלקציה לזיהוי פרשנויות חוזרות ולהפרדה בין עובדה לפרשנות",
        type: "quiz",
        icon: "📖",
      },
      {
        slug: "four-a-day",
        title: "4 משפטים ביום",
        description:
          "תרגיל ליבה מוצע לניסוח מחשבה מאוזנת יותר — אפשר להתאים או לדלג",
        type: "interactive",
        icon: "💬",
      },
    ],
  },
  {
    slug: "2",
    number: 2,
    title: "כשיש בי רצונות וקולות שונים",
    subtitle: "פחדים וחששות סביב קשר",
    description:
      "היכרות עם קולות פנימיים סותרים ופחדים וחששות סביב קשר, ועבודה איתם בלי מאבק עצמי ובלי אבחון.",
    story: "דוגמה מורכבת: רוני, 29 — שזיהתה איך החשש מדחייה השפיע על הבחירות שלה",
    part: 1,
    partTitle: "מחשבות, חוויות וגבולות",
    tools: [
      {
        slug: "fear-map",
        title: "פחדים וחששות סביב קשר",
        description:
          "שאלות לרפלקציה על חששות נפוצים סביב קשר — רשימת אפשרויות, לא אבחון",
        type: "quiz",
        icon: "🗺️",
      },
      {
        slug: "inner-dialogue",
        title: "תרגיל דיאלוג פנימי",
        description: "הקלטה מודרכת להקשבה לקולות שונים בתוכנו",
        type: "audio",
        icon: "🎧",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "3",
    number: 3,
    title: "עבר, החלמה ובחירה",
    subtitle: "פעולה שקולה ומקום להחלמה",
    description:
      "איך נותנים מקום להשפעת העבר, מתייחסים לסליחה כאפשרות ולא כתנאי, ובוחרים צעד שקול ובטוח.",
    story: "דוגמה מורכבת: יואב, 38 — שבדק אילו דפוסים מקשר קודם עדיין מלווים אותו",
    part: 1,
    partTitle: "מחשבות, חוויות וגבולות",
    tools: [
      {
        slug: "stop-rushing",
        title: "להאט את הקצב",
        description: "סרטון על בחירת קצב שמתאים למצב הנוכחי, כולל אפשרות להפסקה מדייטים",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
      {
        slug: "release-letter",
        title: "מכתב לעצמי על העבר",
        description: "תרגיל מודרך לעיבוד אישי ופרטי של חוויה מהעבר — ללא חובת סליחה או פנייה",
        type: "audio",
        icon: "🎧",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "4",
    number: 4,
    title: "גבולות, בקשות ובחירה הדדית",
    subtitle: "אמירת ״לא״ וחמלה עצמית",
    description:
      "איך מציבים גבולות ברורים, מנסחים בקשה שמאפשרת סירוב, ומטפחים חמלה עצמית ויחס תומך לעצמנו.",
    story: "דוגמה מורכבת: עידו, 36 — שתרגל בקשה ברורה ושמירה על גבול אישי",
    part: 1,
    partTitle: "מחשבות, חוויות וגבולות",
    tools: [
      {
        slug: "body-scan",
        title: "סריקת גוף לפני מפגש",
        description: "5 דקות של נשימה, האטה והקשבה לתחושות לפני דייט",
        type: "audio",
        icon: "🎧",
        comingSoon: true,
      },
      {
        slug: "boundary-talk",
        title: "שיחת גבולות ובקשות",
        description: "הדגמה של ניסוח גבול ובקשה מתוך בחירה הדדית",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "5",
    number: 5,
    title: "מה חשוב לך בקשר — בלי תוויות",
    subtitle: "העדפות גמישות ודרכי חיבה",
    description:
      "בירור העדפות וצרכים בעזרת ארבע עדשות בהשראת DISC ודרכים לבטא ולקבל חיבה — מסגרת לשיחה, לא אבחון או תווית קבועה.",
    story: "דוגמה מורכבת: דנה, 33 — שהבחינה בין רשימת דרישות לבין מה שבאמת חשוב לה בקשר",
    part: 2,
    partTitle: "העדפות ותקשורת",
    tools: [
      {
        slug: "attachment-quiz",
        title: "התבוננות בדפוסי קרבה ומרחק",
        description:
          "20 שאלות לרפלקציה על קרבה ועצמאות בקשר — מסגרת להתבוננות, לא אבחון",
        type: "quiz",
        icon: "🔗",
      },
      {
        slug: "who-am-i",
        title: "מדריך למשתמש — מה חשוב לי?",
        description:
          "12 שאלות רפלקציה על צרכים, העדפות ודרכים לבטא ולקבל חיבה",
        type: "quiz",
        icon: "📋",
      },
    ],
  },
  {
    slug: "6",
    number: 6,
    title: "תקשורת. או: למה הדייט הרגיש כמו ראיון עבודה?",
    subtitle: "רגשות, צרכים ותקשורת מקרבת (NVC)",
    description:
      "כלים להקשבה, להבעת רגשות וצרכים ולתקשורת מקרבת (NVC) בתוך קשר בטוח ומכבד, עם מקום אמיתי לאי־הסכמה.",
    story: "דוגמה מורכבת: שירה, 27 — שעברה מרשימת שאלות לשיחה פתוחה וסקרנית",
    part: 2,
    partTitle: "העדפות ותקשורת",
    tools: [
      {
        slug: "emotion-wheel",
        title: "גלגל הרגשות",
        description: "כלי אינטראקטיבי לזיהוי ולדיוק של רגשות וצרכים",
        type: "interactive",
        icon: "🎡",
      },
      {
        slug: "active-listening",
        title: "הקשבה פעילה",
        description: "סרטון הדגמה של הקשבה סקרנית שיוצרת מרחב לשיחה",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "7",
    number: 7,
    title: "רושם ראשון הוא התחלה, לא פסק דין",
    subtitle: "הכנה נגישה ונוכחות",
    description:
      "רושם ראשוני מתגבש לעיתים מהר, אך הוא מידע חלקי וניתן לשינוי. איך מגיעים למפגש ביציבה נוחה ובנוכחות רגועה.",
    story: "דוגמה מורכבת: רון, 30 — שלמד להוריד לחץ מרגעי הפתיחה ולהגיע בנינוחות",
    part: 3,
    partTitle: "אפשרויות היכרות",
    tools: [
      {
        slug: "body-language",
        title: "יציבה נוחה ונוכחות",
        description: "סרטון על נוכחות נינוחה לפני מפגש — בלי קריאת אופי משפת גוף",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
      {
        slug: "first-date-demo",
        title: "הדגמת דייט ראשון",
        description: "סרטון הדגמה של פתיחת שיחה נינוחה ומכבדת במפגש ראשון",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "8",
    number: 8,
    title: "בחירה, גבול ומשיכה",
    subtitle: "יוזמה שקולה והזדמנויות חברתיות",
    description:
      "משיכה היא מידע חלקי ולא הוכחה להתאמה. איך משלבים בחירה, גבולות ברורים ואומץ מדורג בהזדמנויות היכרות.",
    part: 3,
    partTitle: "אפשרויות היכרות",
    tools: [
      {
        slug: "attraction-map",
        title: "מפת המשיכה",
        description: "שאלות רפלקציה על רובדי המשיכה והעניין — להתבוננות אישית",
        type: "quiz",
        icon: "🧲",
      },
      {
        slug: "courage-tracker",
        title: "יומן צעדים קטנים",
        description: "תרגיל ליבה מוצע למעקב אישי אחרי צעדי יוזמה שקולים ובטוחים",
        type: "interactive",
        icon: "🦁",
      },
    ],
  },
  {
    slug: "9",
    number: 9,
    title: "היכרויות אונליין",
    subtitle: "פרופיל ברור, פרטיות וקצב מוסכם",
    description:
      "איך מציגים פרופיל ברור תוך שמירה על פרטיות, מתכתבים בקצב מוסכם, שומרים על גבולות ועוברים למפגש רק כשיש רצון ובטיחות.",
    part: 3,
    partTitle: "אפשרויות היכרות",
    tools: [
      {
        slug: "profile-photo",
        title: "מדריך תמונת פרופיל",
        description: "הצעות לתמונות ברורות ואותנטיות לפרופיל היכרויות",
        type: "interactive",
        icon: "📸",
      },
      {
        slug: "date-report",
        title: "רפלקציה פרטית אחרי דייט",
        description:
          "12 שאלות להתבוננות אישית אחרי מפגש — מה בחרתי, מה קרה ומה ארצה לשמור או לשנות",
        type: "quiz",
        icon: "📊",
      },
    ],
  },
  {
    slug: "10",
    number: 10,
    title: "דייט כבחירה הדדית",
    subtitle: "אומנות המפגש",
    description:
      "מסגרת נגישה לדייט בלי תסריט קשיח: הכנה רגועה, שיחה סקרנית, סיום מכבד ורפלקציה פרטית אחרי המפגש.",
    story: "דוגמה מורכבת: אורי ולירון — שבנו היכרות הדדית ונינוחה מעבר לרושם הראשון",
    part: 4,
    partTitle: "אומנות הדייט",
    tools: [
      {
        slug: "golden-rules",
        title: "עקרונות לדייט מכבד",
        description: "דף עזר להורדה עם עקרונות לנוכחות, הקשבה ובחירה הדדית במפגש",
        type: "pdf",
        icon: "🏆",
        comingSoon: true,
      },
      {
        slug: "date-mastery",
        title: "אומנות הדייט",
        description: "סרטון מרכזי על מפגש מתוך סקרנות, הקשבה וגבולות",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
      {
        slug: "pre-date-audio",
        title: "5 דקות לפני הדייט",
        description: "תרגיל הרגעה והכנה אישית לפני מפגש",
        type: "audio",
        icon: "🎧",
        comingSoon: true,
      },
      {
        slug: "date-debrief-worksheet",
        title: "רפלקציה פרטית אחרי דייט",
        description:
          "דף שאלות פרטי להתבוננות אחרי מפגש — ללא אבחון או מתן ציון לאדם האחר",
        type: "pdf",
        icon: "📝",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "11",
    number: 11,
    title: "כימיה — תחושה, רצון והתאמה",
    subtitle: "להפריד בין ריגוש, התאמה ובטיחות",
    description:
      "כימיה היא מידע חלקי, לא הוכחה להתאמה או לבטיחות. בודקים בנפרד תחושה, רצון, התנהגות, ערכים והדדיות — ומותר לומר כן, לא או עוד לא.",
    part: 4,
    partTitle: "אומנות הדייט",
    tools: [
      {
        slug: "connection-score",
        title: "בדיקת חיבור והתאמה",
        description: "שאלות רפלקציה בארבעה צירים — אינטלקטואלי, רגשי, פיזי וערכי",
        type: "quiz",
        icon: "💯",
      },
      {
        slug: "chemistry-quiz",
        title: "מפת הכימיה והעניין",
        description: "15 שאלות להתבוננות בתחושה, ברצון ובחיבור — ללא אבחון",
        type: "quiz",
        icon: "⚗️",
      },
      {
        slug: "real-chemistry",
        title: "כימיה, רצון והתאמה",
        description: "סרטון על ההבחנה בין ריגוש רגעי לבין התאמה, הדדיות ובטיחות",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
      {
        slug: "chance-calculator",
        title: "בדיקת הצעד הבא",
        description: "כלי עזר לחשיבה לפני החלטה אם להמשיך, להאט או לעצור",
        type: "interactive",
        icon: "🚦",
      },
      {
        slug: "butterflies-audio",
        title: "ריגוש או חרדה?",
        description: "תרגיל גוף ונשימה של 8 דקות להקשבה פנימית — חרדה אינה מדד לכימיה",
        type: "audio",
        icon: "🎧",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "12",
    number: 12,
    title: "אינטימיות, בחירה ופרטיות",
    subtitle: "קרבה בהדרגה ובהסכמה",
    description:
      "קרבה נבנית בדרכים ובקצב שונים. כל שיתוף הוא הפיך, רצוני ומוגבל למה שנוח לחשוף — עם מקום לפרטיות ולאפשרות לעצור.",
    part: 4,
    partTitle: "אומנות הדייט",
    tools: [
      {
        slug: "vulnerability-stage",
        title: "איפה נוח לי להיפתח?",
        description: "שאלות רפלקציה על קצב שיתוף, פרטיות וגבולות בקשר",
        type: "quiz",
        icon: "🏊",
      },
      {
        slug: "36-questions",
        title: "36 השאלות ליצירת קרבה",
        description:
          "קלפי שאלות דיגיטליים ליצירת קרבה — בתצוגה מראש, בהסכמה ובאפשרות לדלג או לעצור",
        type: "interactive",
        icon: "🃏",
      },
      {
        slug: "vulnerability-art",
        title: "אינטימיות, בחירה ופרטיות",
        description: "סרטון על בניית קרבה בקצב בטוח ומתוך בחירה הדדית",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
      {
        slug: "vulnerable-sentence-audio",
        title: "הכנה לשיחה אישית",
        description: "הקלטה של 6 דקות לנשימה, כוונה ובחירה מה נוח לך לשתף",
        type: "audio",
        icon: "🎧",
        comingSoon: true,
      },
      {
        slug: "vulnerability-ladder",
        title: "קצב השיתוף שלי",
        description: "דף עבודה אישי למיפוי מה נוח לשתף ומתי — ללא חובת חשיפה",
        type: "pdf",
        icon: "📄",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "13",
    number: 13,
    title: "לבחור מחויבות — או לבחור אחרת",
    subtitle: "מחויבות כהסכם מתמשך",
    description:
      "בחינת עובדות, רצון, הדדיות ובטיחות ברגע ההחלטה. מחויבות היא הסכם שתקף כל עוד יש רצון חופשי, כבוד ובטיחות — ומותר לומר כן, לא או עוד לא.",
    story: "דוגמה מורכבת: תמר ואיתי — שביררו יחד מה ההסכם שלהם כולל לפני שקיבלו החלטה",
    part: 5,
    partTitle: "קרבה והחלטה",
    tools: [
      {
        slug: "fear-map",
        title: "חששות סביב מחויבות",
        description: "התבוננות בחששות נפוצים סביב החלטה ומחויבות — ללא אבחון",
        type: "quiz",
        icon: "🗺️",
      },
      {
        slug: "readiness-quiz",
        title: "שאלות לרפלקציה לפני מחויבות",
        description:
          "12 שאלות לבירור עובדות, רצון והדדיות לקראת החלטה — בלי ציון עובר או נכשל",
        type: "quiz",
        icon: "💍",
      },
      {
        slug: "the-choice",
        title: "הבחירה",
        description: "סרטון על קבלת החלטה מתוך בהירות, הדדיות ובטיחות",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
      {
        slug: "future-meditation",
        title: "שיחה עם העתיד",
        description: "תרגיל דמיון מודרך של 10 דקות להתבוננות בבחירות שמתאימות לך",
        type: "audio",
        icon: "🎧",
        comingSoon: true,
      },
    ],
  },
  {
    slug: "closing",
    number: null,
    title: "אז מה הלאה? לבחור מה לקחת מהספר",
    subtitle: "מה לקחת ומה להשאיר",
    description:
      "סיכום הכלים שתרצו לשמור לדרך, מכתב פרטי לעצמכם, והכרה בכך שיש כמה מסלולי חיים תקפים.",
    part: 5,
    partTitle: "קרבה והחלטה",
    tools: [
      {
        slug: "gps-poster",
        title: "עקרונות לדרך ההמשך",
        description: "דף סיכום להורדה של העקרונות שבחרת לשמור איתך",
        type: "pdf",
        icon: "🧭",
        comingSoon: true,
      },
      {
        slug: "future-letter",
        title: "מכתב פרטי לעצמי",
        description: "כתיבת מכתב אישי לעצמך — נשאר פרטי לחלוטין",
        type: "interactive",
        icon: "✉️",
      },
      {
        slug: "readiness-retest",
        title: "שאלות פתיחה לרפלקציה — מבט חוזר",
        description:
          "חזרה אל שאלות הפתיחה כדי לשים לב מה השתנה אצלך — בלי ציון או שיפוט",
        type: "quiz",
        icon: "📊",
      },
      {
        slug: "first-step",
        title: "הצעד הבא",
        description: "סרטון סיכום על בחירת כלי אחד מעשי להמשך",
        type: "video",
        icon: "🎬",
        comingSoon: true,
      },
    ],
  },
];

export const parts = [
  { number: 1, title: "מחשבות, חוויות וגבולות", subtitle: "פרקים 1–4" },
  { number: 2, title: "העדפות ותקשורת", subtitle: "פרקים 5–6" },
  { number: 3, title: "אפשרויות היכרות", subtitle: "פרקים 7–9" },
  { number: 4, title: "אומנות הדייט", subtitle: "פרקים 10–12" },
  { number: 5, title: "קרבה והחלטה", subtitle: "פרק 13" },
];

export function getChapterBySlug(slug: string): ChapterData | undefined {
  return chapters.find((c) => c.slug === slug);
}

export function getAdjacentChapters(slug: string) {
  const index = chapters.findIndex((c) => c.slug === slug);
  return {
    prev: index > 0 ? chapters[index - 1] : null,
    next: index < chapters.length - 1 ? chapters[index + 1] : null,
  };
}

export function getChapterDisplayNumber(chapter: ChapterData): string {
  if (chapter.slug === "intro") return "פתח דבר";
  if (chapter.slug === "closing") return "סיום";
  return `פרק ${chapter.number}`;
}
