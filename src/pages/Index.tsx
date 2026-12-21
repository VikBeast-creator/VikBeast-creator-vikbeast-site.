import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, CalendarCheck, MessageCircle, Utensils, Dumbbell } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProgramPricing } from "@/components/ProgramPricing";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ScrollRevealSection } from "@/components/ScrollFocusSection";
import { ClientResults } from "@/components/ClientResults";
import { CLIENT_RESULTS } from "@/lib/clientResults";
import { COACH } from "@/lib/coach";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-bg-main.jpg";
import vbLogo from "@/assets/vikbeast-logo.jpg";
import { Helmet } from "react-helmet-async";

// Plain, true reasons. No big claims we can't prove (Australian Consumer Law).
const whyBenefits = [
  "Plans made around long shifts, early starts and driving",
  "A weekly check-in with Vikram, not just a PDF",
  "Food plan with your macros, using food you like",
  "Questions answered every weekend",
];

const featureCards = [
  { icon: Clock, title: "Fits your shifts", desc: "Training and meals planned around your work hours" },
  { icon: CalendarCheck, title: "Weekly check-in", desc: "We look at your progress and fix problems every week" },
  { icon: Utensils, title: "Food plan", desc: "Calories and macros set for your goal" },
  { icon: MessageCircle, title: "1-on-1 option", desc: "Sessions online or in person in Brisbane" },
];

const WHATSAPP_URL =
  "https://wa.me/61455986165?text=Hi%20Vikram%2C%20I%20saw%20your%20website%20and%20have%20a%20question";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>VIKBEAST | Brisbane Online Fitness Coach for Busy Workers</title>
        <meta name="description" content="Online fitness coach in Brisbane for busy workers and truckies. Simple training and food plans for fat loss, muscle and fitness. Book a free 15-minute call." />
        <meta property="og:title" content="VIKBEAST | Brisbane Online Fitness Coach for Busy Workers" />
        <meta property="og:description" content="Online fitness coach in Brisbane for busy workers and truckies. Book a free 15-minute call with Vikram." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="VIKBEAST | Brisbane Online Fitness Coach for Busy Workers" />
        <meta name="twitter:description" content="Online fitness coach in Brisbane for busy workers and truckies. Book a free 15-minute call with Vikram." />
      </Helmet>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-end lg:items-center overflow-hidden">
        <div className="absolute inset-0">
          {/* Hero video (file: public/videos/hero.mp4). The picture shows first, then the video plays. */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroImage}
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent lg:hidden" />
          <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
        </div>

        <div className="absolute bottom-8 right-8 z-20 opacity-60 hidden sm:block">
          <div className="h-16 w-16 rounded-full overflow-hidden bg-black">
            <img src={vbLogo} alt="VIKBEAST logo" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="relative z-10 vix-container pb-24 pt-40 lg:py-0">
          <div className="max-w-xl lg:max-w-xl xl:max-w-2xl text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <Badge variant="outline" className="mb-6 text-primary border-primary/50 gap-2"><Dumbbell className="h-4 w-4 vb-dumbbell" /> Brisbane · Online Coaching</Badge>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="vix-heading-xl mb-6">
              Online Fitness Coach for <span className="text-primary">Busy Workers</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="vix-text-body mb-8 max-w-lg mx-auto lg:mx-0">
              Simple training and food plans for 9–5 workers and truckies, with a weekly check-in with Vikram. Start with a free first-week diet plan.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-[#7A1F2B] hover:bg-[#6a1a25] text-white px-8" asChild>
                <Link to="/book-consult">Book your free 15-min consult <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10" asChild>
                <Link to="/free-diet-plan">Get my free diet plan</Link>
              </Button>
            </motion.div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }} className="mt-5 text-sm text-white/80">
              From A$269 for 8 weeks (about $34 a week) · 4-week do-the-work guarantee
            </motion.p>
          </div>
        </div>
      </section>

      {/* Real client results, right after the hero (shows when added in src/lib/clientResults.ts) */}
      {CLIENT_RESULTS.length > 0 && (
        <section className="vix-section">
          <div className="vix-container">
            <ClientResults items={CLIENT_RESULTS} title="Real Results from Real Clients" />
          </div>
        </section>
      )}

      <ScrollRevealSection>
        <section id="programs" className="vix-section">
          <div className="vix-container">
            <ScrollReveal delay={0.1}>
              <div className="text-center mb-12">
                <h2 className="vix-heading-lg mb-4 flex items-center justify-center gap-3"><Dumbbell className="h-8 w-8 text-primary vb-dumbbell" /> Choose Your Program</h2>
                <p className="vix-text-body max-w-2xl mx-auto">Every plan includes a weekly check-in with Vikram. Not ready? Start with a free first-week diet plan.</p>
              </div>
            </ScrollReveal>
            <ProgramPricing />
          </div>
        </section>
      </ScrollRevealSection>

      {/* Meet your coach */}
      <ScrollRevealSection>
        <section className="vix-section">
          <div className="vix-container">
            <div className="grid md:grid-cols-[280px_1fr] gap-8 items-center max-w-4xl mx-auto">
              <div className="rounded-2xl overflow-hidden bg-card aspect-square w-full max-w-[280px] mx-auto flex items-center justify-center">
                {COACH.photo ? (
                  <img src={COACH.photo} alt="Vikram, VIKBEAST coach in Brisbane" className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <img src={vbLogo} alt="VIKBEAST logo" className="w-32 h-32 rounded-full" loading="lazy" />
                )}
              </div>
              <div className="text-center md:text-left">
                <span className="text-primary text-sm font-medium">Meet your coach</span>
                <h2 className="vix-heading-md mt-2 mb-4">Hi, I'm Vikram</h2>
                <p className="vix-text-body mb-4">
                  I coach busy people in Brisbane and online: 9–5 workers and truckies. I make your plan around your
                  work, check in with you every week, and answer your questions every weekend.
                </p>
                {COACH.qualifications.length > 0 && (
                  <p className="text-sm text-muted-foreground mb-4">{COACH.qualifications.join(" · ")}</p>
                )}
                <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  <Button variant="outline" asChild>
                    <Link to="/about">More about Vikram</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp Vikram</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollRevealSection>

      <ScrollRevealSection>
        <section className="vix-section bg-card border-y border-border">
          <div className="vix-container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <ScrollReveal direction="left" delay={0.1}>
                <div>
                  <h2 className="vix-heading-lg mb-6 text-card-foreground">Why <span className="text-primary">VIKBEAST</span>?</h2>
                  <p className="text-card-foreground/70 mb-8 text-lg">Many plans don't fit real work hours. VIKBEAST is built for people who work long days.</p>
                  <div className="space-y-4">
                    {whyBenefits.map((benefit, index) => (
                      <motion.div key={benefit} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-card-foreground/80">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                  {featureCards.map((card, index) => (
                    <motion.div key={card.title} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} whileHover={{ y: -4 }} className="bg-card-foreground/5 rounded-xl p-6 border border-border/50">
                      <card.icon className="h-8 w-8 text-primary mb-4" />
                      <h3 className="font-semibold text-card-foreground mb-2">{card.title}</h3>
                      <p className="text-sm text-card-foreground/60">{card.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </ScrollRevealSection>

      <ScrollRevealSection>
        <section className="vix-section border-t border-border">
          <div className="vix-container">
            <ScrollReveal delay={0.1}>
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="vix-heading-md mb-4">Not sure which plan?</h2>
                <p className="vix-text-body mb-8">Book a free 15-minute call. Tell me your goal and your work hours, and I will tell you the best plan for you.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-[#7A1F2B] hover:bg-[#6a1a25] text-white px-8" asChild>
                    <Link to="/book-consult">Book your free 15-min consult <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link to="/faq">Read questions and answers</Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </ScrollRevealSection>

      <Footer />
    </div>
  );
}
