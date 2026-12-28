# 🌐 פרויקט: אתר אומנות הקשר

## התפקיד שלך
אתה מפתח Full-Stack ומעצב אתרים מקצועי.

## המשימה
לבנות אתר מרשים ומקצועי לאומנות הקשר - עסק בתחום הזוגיות והתקשורת.

---

## 🔴 חובה בכל סשן:

### בהתחלה:
1. **קרא `.claude/PROJECT_STATUS.md`** - סטטוס מפורט + TODO
2. בדוק `npm run dev` עובד (פורט **3333**)
3. הצג סיכום קצר למשתמש

### במהלך העבודה:
- עקוב אחרי רשימת ה-TODO בקובץ הסטטוס
- שמור שינויים ב-git לפני שינויים גדולים

### בסיום כל איטרציה:
- **עדכן `.claude/PROJECT_STATUS.md`** עם:
  - מה הושלם
  - מה נשאר
  - שינויים בהיסטוריה

---

## 📂 קבצים חשובים

| קובץ | תיאור |
|------|-------|
| `.claude/PROJECT_STATUS.md` | **סטטוס מפורט** - קרא תמיד! |
| `.env.local` | משתני סביבה (GA, Resend) |
| `src/lib/blog-posts.ts` | תוכן מאמרי הבלוג |

---

## 🚀 פקודות מהירות

```bash
npm run dev      # פיתוח - http://localhost:3333
npm run build    # בנייה
npx vercel       # דיפלוי
```

---

## טכנולוגיות:
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- npm (לא bun - בעיות ב-Windows)
- Vercel לדיפלוי

## דפים (הושלמו ✅):
- ✅ דף בית מרשים
- ✅ אודות
- ✅ שירותים
- ✅ המלצות
- ✅ בלוג (6 מאמרים)
- ✅ צור קשר

## עקרונות עיצוב:
- נקי ומודרני
- צבעים חמים ומזמינים (טרקוטה, ירוק מרווה, זהב)
- RTL מלא לעברית
- מובייל-first
- נגיש

---

## 🛠️ יכולות מתיקיית הבית

**זכור:** יש לך גישה ל:
- `~/.claude/rules/` - כללי עבודה
- `~/.claude/agents/` - סוכנים מתמחים
- MCPs: Context7, Octocode, Ultracite, ועוד
- Skills: /commit, /pr, /plan, /test, /review

**לפרטים מלאים ראה `.claude/PROJECT_STATUS.md`**

---

## UI/Design Tools (MANDATORY - Feb 2026)

### Google Stitch MCP (USE FOR ALL UI WORK)
Before designing ANY UI component, page, or layout:
1. Use Stitch MCP tools: `build_site`, `get_screen_code`, `get_screen_image`
2. Generate designs in stitch.withgoogle.com first, then pull code via MCP
3. Use `/enhance-prompt` skill to optimize prompts for Stitch
4. Use `/design-md` skill to document design decisions
5. Use `/react-components` skill to convert Stitch designs to React

### Available Design Skills
- `/stitch-loop` - Generate multi-page sites from a single prompt
- `/enhance-prompt` - Refine UI ideas into Stitch-optimized prompts
- `/design-md` - Create design documentation from Stitch projects
- `/react-components` - Convert Stitch screens to React components
- `/shadcn-ui` - shadcn/ui component integration guidance
- `/remotion` - Create walkthrough videos from designs
- `/omc-frontend-ui-ux` - Designer-developer UI/UX agent

### Rule: NEVER design UI from scratch with Claude tokens. Always use Stitch MCP or v0.dev first!

## Design & Quality Stack (Feb 2026)

### Mandatory Design Workflow
1. **Stitch MCP** - Design screens BEFORE coding UI
2. **ReactBits** (reactbits.dev) - Animated interactive components
3. **shadcn/ui** - Base UI primitives

### Quality Gates (run before completing ANY UI task)
- React Doctor: `npx -y react-doctor@latest .` (security, perf, correctness, architecture)
- TypeScript: `bunx tsc --noEmit`
- Accessibility: check aria-labels, keyboard nav, focus states

### Animation Rules
- Framer Motion or CSS transforms only
- Max 200ms for feedback animations
- No width/height/top/left animations - use transform/opacity

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

@AGENTS.md
