// Preserved outside the App Router until server-verified book access exists.
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CommitmentReadinessClient } from "@/components/book/quizzes/CommitmentReadinessClient";

export const metadata: Metadata = {
  title: "שאלות לרפלקציה לפני מחויבות | פרק 13 - אומנות הקשר",
  description:
    "12 שאלות לבירור עובדות, רצון, הדדיות ובטיחות לקראת החלטה על מחויבות — בלי ציון עובר או נכשל.",
  alternates: { canonical: "/book/13/readiness-quiz" },
  openGraph: {
    title: "שאלות לרפלקציה לפני מחויבות | פרק 13 - אומנות הקשר",
    description:
      "12 שאלות רפלקציה לקראת החלטה על מחויבות כהסכם מתמשך — מותר לומר כן, לא או עוד לא.",
    url: "/book/13/readiness-quiz",
    locale: "he_IL",
    type: "website",
  },
};

export default function CommitmentReadinessPage() {
  return (
    <>
      {/* Breadcrumbs */}
      <div className="bg-muted/50 border-b border-border/30">
        <Breadcrumbs
          items={[
            { label: "הספר", href: "/book" },
            { label: "פרק 13", href: "/book/13" },
            { label: "רפלקציה לפני מחויבות" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="py-16 border-b border-border/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center">
            <Badge
              variant="outline"
              className="mb-4 text-primary border-primary/30"
            >
              פרק 13 • רפלקציה לפני החלטה
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              שאלות לרפלקציה לפני מחויבות
            </h1>
            <p className="text-lg text-muted-foreground mb-4">
              בירור עובדות, רצון, הדדיות ובטיחות לקראת החלטה
            </p>
            <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              מחויבות היא הסכם מתמשך שתקף כל עוד יש רצון חופשי, כבוד ובטיחות.
              12 שאלות להתבוננות אישית — בלי ציון, עם חופש לומר כן, לא או עוד לא.
            </p>
          </div>
        </div>
      </section>

      {/* Quiz */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <CommitmentReadinessClient />
        </div>
      </section>

      {/* Context note */}
      <section className="py-10 border-t border-border/30">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">חשוב לדעת:</span> מחויבות היא לא
            רגש שמגיע יום אחד — היא החלטה. לא מחליטים בוודאות מוחלטת, אלא
            מתוך ידיעה שהנכונות קיימת. אם קראת עד לכאן, כבר עשית עבודה
            שרוב האנשים לא עושים.
          </p>
        </div>
      </section>
    </>
  );
}
