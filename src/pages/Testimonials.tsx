import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ClientResults } from "@/components/ClientResults";
import { CLIENT_RESULTS } from "@/lib/clientResults";
import { Button } from "@/components/ui/button";

// Shows ONLY real client results from src/lib/clientResults.ts (with the client's OK).
// The old made-up stories and numbers were removed (Australian Consumer Law).
export default function Testimonials() {
  const hasResults = CLIENT_RESULTS.length > 0;

  return (
    <PageTransition>
      <Helmet>
        <title>Client Results | VIKBEAST Brisbane Fitness Coaching</title>
        <meta name="description" content="Real results from VIKBEAST clients, shared with their OK. Book a free 15-minute call with Vikram to start your own." />
      </Helmet>
      <Navbar />
      <main className="pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="vix-container">
          <ScrollReveal direction="up" delay={0.1}>
            <div className="text-center mb-12">
              <h1 className="vix-heading-lg mb-4">Client Results</h1>
              <p className="vix-text-body max-w-2xl mx-auto">
                Real clients, shared with their OK. Everyone's body is different, so results are different too.
              </p>
            </div>
          </ScrollReveal>

          {hasResults ? (
            <ClientResults items={CLIENT_RESULTS} title="" />
          ) : (
            <div className="vix-card max-w-2xl mx-auto text-center">
              <h2 className="text-xl font-semibold text-card-foreground mb-3">Client stories are coming soon</h2>
              <p className="text-card-foreground/70 mb-6">
                We only show real people with their OK. While we collect them, the best way to see if VIKBEAST
                is for you is a free 15-minute call, or the free first-week diet plan.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button className="bg-[#7A1F2B] hover:bg-[#6a1a25] text-white" asChild>
                  <Link to="/book-consult">Book your free 15-min consult</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/free-diet-plan">Get my free diet plan</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
