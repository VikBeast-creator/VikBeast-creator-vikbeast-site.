import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";

const EMAIL = "malikvikramviki98@gmail.com";

const sections: { title: string; body: string }[] = [
  {
    title: "1. Who we are",
    body: "VIKBEAST is a fitness coaching business run by Vikram in Brisbane, Queensland, Australia. This policy explains how we handle your personal information under the Privacy Act 1988 (Cth) and the Australian Privacy Principles.",
  },
  {
    title: "2. What we collect",
    body: "Contact details: your name, email and mobile number (if you give it). Body and health details you give us in our forms or check-ins: age, height, weight, body goal, progress photos, injuries or health notes, food likes and dislikes, and your work hours. Account and app data: username, workout logs and progress. Purchase details: what you bought and when (card payments are handled by Stripe; we never see or keep your card number).",
  },
  {
    title: "3. Why we collect it",
    body: "To make and change your training and food plans, run your weekly check-ins and 1-on-1 sessions, contact you about the plan or call you asked for, run your account, and process payments. Your body and health details are sensitive information: we only collect them with your OK and only use them to coach you.",
  },
  {
    title: "4. Who sees it",
    body: "Only Vikram (and anyone helping him run VIKBEAST) sees your details. We use these services to run the website: Supabase (database and login), Stripe (payments), Vercel (website hosting), Google (optional sign-in) and Convocore (website chat). Some of these services may store data outside Australia, for example in the United States. We never sell your personal information.",
  },
  {
    title: "5. Marketing messages",
    body: "We only send you tips or offers by email or SMS if you said yes to them. Every message has a free and easy way to unsubscribe, and we stop within 5 working days.",
  },
  {
    title: "6. Cookies and tracking",
    body: "We use cookies that keep you logged in. If we add website statistics (for example to count visits), we will list the tool here. We do not put advertising trackers on pages where you enter body or health details.",
  },
  {
    title: "7. Keeping it safe",
    body: "Your data is stored with Supabase using encryption and access controls. Only people who need it to coach you can see it. If there is a data breach that could seriously harm you, we will tell you and the OAIC as the law requires.",
  },
  {
    title: "8. See, fix or delete your details",
    body: `You can ask to see your details, fix them, or delete your account and data at any time. Email ${EMAIL}. We will reply within 30 days.`,
  },
  {
    title: "9. Complaints",
    body: `If you are unhappy with how we handled your information, email ${EMAIL} first. If we don't fix it within 30 days, you can complain to the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au.`,
  },
];

export default function Privacy() {
  return (
    <PageTransition>
      <Helmet>
        <title>Privacy Policy | VIKBEAST</title>
        <meta name="description" content="How VIKBEAST collects, uses and protects your personal and health information." />
      </Helmet>
      <div className="bg-[#0f0f0f] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24 pb-16">
          <div className="max-w-3xl mx-auto px-6 py-16">
            <header>
              <h1 className="text-white font-black text-4xl">Privacy Policy</h1>
              <p className="text-zinc-500 text-sm mt-2">Last updated: December 2026</p>
              <div className="border-b border-white/10 my-8" />
            </header>

            {sections.map((s) => (
              <section key={s.title} className="mb-8">
                <h2 className="text-white font-bold text-xl mb-3">{s.title}</h2>
                <p className="text-zinc-400 leading-relaxed">{s.body}</p>
              </section>
            ))}

            <section className="mb-8">
              <h2 className="text-white font-bold text-xl mb-3">10. Contact us</h2>
              <p className="text-zinc-400 leading-relaxed">
                Questions about this policy:{" "}
                <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">
                  {EMAIL}
                </a>
              </p>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
