// Preserved outside the App Router until server-verified book access exists.
import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FearMapClient } from "@/components/book/quizzes/FearMapClient";

export const metadata: Metadata = {
  title: "פחדים וחששות סביב קשר | פרק 2 - אומנות הקשר",
  description:
    "שאלות רפלקציה לזיהוי פחדים וחששות נפוצים סביב קשר — רשימת אפשרויות להתבוננות אישית, לא אבחון.",
  alternates: { canonical: "/book/2/fear-map" },
  openGraph: {
    title: "פחדים וחששות סביב קשר | פרק 2 - אומנות הקשר",
    description:
      "שאלות רפלקציה להתבוננות בפחדים וחששות סביב קשר — בלי אבחון ובלי רשימה ממצה.",
    url: "/book/2/fear-map",
    locale: "he_IL",
    type: "website",
  },
};

export default function FearMapPage() {
  return (
    <>
      {/* Breadcrumbs */}
      <div className="bg-muted/50 border-b border-border/30">
        <Breadcrumbs
          items={[
            { label: "הספר", href: "/book" },
            { label: "פרק 2", href: "/book/2" },
            { label: "פחדים וחששות סביב קשר" },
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
              פרק 2 • רפלקציה
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              פחדים וחששות סביב קשר
            </h1>
            <p className="text-lg text-muted-foreground mb-4">
              שאלות התבוננות על חששות נפוצים סביב היכרות וזוגיות
            </p>
            <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              רשימה של חששות נפוצים כהזמנה להתבוננות אישית. זו אינה רשימה
              ממצה ואינה אבחון — מותר לבדוק מה רלוונטי ולדלג על השאר.
            </p>
          </div>
        </div>
      </section>

      {/* Quiz */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <FearMapClient />
        </div>
      </section>

      {/* Context note */}
      <section className="py-10 border-t border-border/30">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">חשוב לדעת:</span> הפחדים שזיהית
            אינם חולשות — הם מנגנוני הגנה שנוצרו מסיבה. הצעד הראשון הוא
            לראות אותם בעיניים פקוחות, בלי שיפוטיות.
          </p>
        </div>
      </section>
    </>
  );
}
