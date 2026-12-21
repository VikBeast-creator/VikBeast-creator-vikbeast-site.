import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ScrollRevealSection } from "@/components/ScrollFocusSection";
import { Button } from "@/components/ui/button";
import { CalendarCheck, Clock, MessageCircle, Utensils } from "lucide-react";
import vbLogo from "@/assets/vb-logo-icon.jpg";
import { COACH } from "@/lib/coach";

const howItWorks = [
  {
    icon: CalendarCheck,
    title: "1. Free 15-min call",
    description: "Tell Vikram your goal, your body and your work hours.",
  },
  {
    icon: Utensils,
    title: "2. Your plan",
    description: "You get a daily exercise plan and a food plan with your macros, made around your shifts.",
  },
  {
    icon: Clock,
    title: "3. Weekly check-in",
    description: "Every week you and Vikram look at your progress and fix problems before you give up.",
  },
  {
    icon: MessageCircle,
    title: "4. Weekend doubt clearing",
    description: "Send your questions during the week. Vikram answers every one on the weekend.",
  },
];

export default function About() {
  return (
    <PageTransition>
      <Helmet>
        <title>About Vikram | VIKBEAST Brisbane Fitness Coach</title>
        <meta name="description" content="Meet Vikram, the Brisbane coach behind VIKBEAST. Simple training and food plans for 9-5 workers and truckies, with a weekly check-in." />
      </Helmet>
      <Navbar />
      <main className="pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="vix-container">
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
            <ScrollReveal direction="left" delay={0.1}>
              <div className="rounded-2xl overflow-hidden bg-card aspect-[4/5] max-w-md mx-auto w-full flex items-center justify-center">
                {COACH.photo ? (
                  <img
                    src={COACH.photo}
                    alt="Vikram, VIKBEAST coach in Brisbane"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <img src={vbLogo} alt="VIKBEAST logo" className="w-40 h-40 rounded-full" />
                )}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.2}>
              <div>
                <span className="text-primary text-sm font-medium">Meet your coach</span>
                <h1 className="vix-heading-lg mt-3 mb-6">Hi, I'm Vikram</h1>
                <p className="vix-text-body mb-4">
                  I am a fitness coach in Brisbane. I started VIKBEAST for people like 9–5 workers and truckies:
                  people with long days, early starts and no time to work out what to eat or how to train.
                </p>
                <p className="vix-text-body mb-4">
                  I keep it simple. You get a plan for every day, a food plan that fits your shift, and a check-in
                  with me every week. If something is not working, we fix it together.
                </p>
                {COACH.qualifications.length > 0 && (
                  <ul className="mb-6 space-y-1">
                    {COACH.qualifications.map((q) => (
                      <li key={q} className="text-sm text-muted-foreground">✓ {q}</li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="bg-[#7A1F2B] hover:bg-[#6a1a25] text-white" asChild>
                    <Link to="/book-consult">Book your free 15-min consult</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/programs">See the plans</Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <ScrollRevealSection>
          <div className="vix-container mb-16 sm:mb-24">
            <h2 className="vix-heading-md mb-8 text-center">How coaching works</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {howItWorks.map((step, index) => (
                <ScrollReveal key={step.title} direction="up" delay={0.1 + index * 0.05}>
                  <div className="vix-card h-full">
                    <div className="bg-primary/20 rounded-full p-3 w-fit mb-4">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-card-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-card-foreground/70">{step.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollRevealSection>

        <ScrollRevealSection>
          <div className="bg-primary py-16 sm:py-20">
            <div className="vix-container text-center">
              <h2 className="vix-heading-md text-primary-foreground mb-4">Not sure where to start?</h2>
              <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Book a free 15-minute call. Tell me your goal and your work hours, and I will tell you the best plan for you.
              </p>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                <Link to="/book-consult">Book your free 15-min consult</Link>
              </Button>
            </div>
          </div>
        </ScrollRevealSection>
      </main>
      <Footer />
    </PageTransition>
  );
}
