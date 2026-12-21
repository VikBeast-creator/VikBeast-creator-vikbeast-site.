import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { PopupTransition } from "@/components/PopupTransition";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { faqData, getFAQByCategory } from "@/lib/faq-data";

const categories = [
  { id: "programs" as const, title: "The plans" },
  { id: "nutrition" as const, title: "Food" },
  { id: "support" as const, title: "Check-ins and support" },
  { id: "payment" as const, title: "Price and guarantee" },
];

// FAQ structured data so Google can show the answers.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FAQ() {
  return (
    <PageTransition>
      <Helmet>
        <title>FAQ | Price, Check-ins and Guarantee | VIKBEAST</title>
        <meta name="description" content="Simple answers about VIKBEAST coaching: which plan to pick, shift work, food plans, weekly check-ins, price and the 4-week do-the-work guarantee." />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <Navbar />
      <main className="pt-24 sm:pt-32 pb-16 sm:pb-24">
        <PopupTransition>
        <div className="vix-container max-w-3xl">
          <div className="text-center mb-12">
            <h1 className="vix-heading-lg mb-4">Questions and Answers</h1>
            <p className="vix-text-body">
              Simple answers about the plans, food, check-ins and price.
            </p>
          </div>

          <div className="space-y-8">
            {categories.map((category) => {
              const faqs = getFAQByCategory(category.id);
              return (
                <div key={category.id}>
                  <h2 className="text-xl font-semibold mb-4 text-primary">{category.title}</h2>
                  <Accordion type="single" collapsible className="space-y-3">
                    {faqs.map((faq) => (
                      <AccordionItem
                        key={faq.id}
                        value={faq.id}
                        className="bg-card border-0 rounded-lg px-4 text-card-foreground"
                      >
                        <AccordionTrigger className="text-left hover:no-underline py-4 text-card-foreground">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-card-foreground/70 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center vix-card">
            <h3 className="text-xl font-semibold text-card-foreground mb-2">
              Still have a question?
            </h3>
            <p className="text-card-foreground/70 mb-6">
              Ask Vikram on a free 15-minute call, or send a WhatsApp message.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="bg-[#7A1F2B] hover:bg-[#6a1a25] text-white" asChild>
                <Link to="/book-consult">Book your free 15-min consult</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://wa.me/61455986165?text=Hi%20Vikram%2C%20I%20have%20a%20question" target="_blank" rel="noopener noreferrer">WhatsApp Vikram</a>
              </Button>
            </div>
          </div>
        </div>
        </PopupTransition>
      </main>
      <Footer />
    </PageTransition>
  );
}
