import { Link } from "react-router-dom";
import { Video, MapPin, Brain, MessageCircleQuestion, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SESSION_PRICE, SESSION_PACK } from "@/lib/programs";
import FreeDietPlan from "@/pages/FreeDietPlan";

// Shown on each plan page, under the plan details.
export function NotSurePanel({ programName }: { programName: string }) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border-2 border-primary bg-card p-6 sm:p-8 shadow-lg">
        <p className="text-sm font-semibold text-primary mb-2">Not sure yet?</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-card-foreground mb-3">
          Not sure {programName} or this price is right for you? Start with a 1-on-1 session.
        </h2>
        <ul className="space-y-3 mb-6 text-card-foreground/85">
          <li className="flex items-start gap-3"><Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" /> A 45-minute session with Vikram.</li>
          <li className="flex items-start gap-3"><Brain className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" /> We get to know each other's mindset, so it is easy to choose the right plan for you.</li>
          <li className="flex items-start gap-3"><MessageCircleQuestion className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" /> VIKBEAST clears most of your questions in the session, so you don't have problems later.</li>
        </ul>
        <div className="flex flex-wrap gap-4 mb-4 text-sm text-card-foreground/80">
          <span className="flex items-center gap-2"><Video className="h-4 w-4 text-primary" /> Online (video call)</span>
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> In person in Brisbane</span>
        </div>
        <p className="text-card-foreground mb-4">
          <span className="text-2xl font-bold">${SESSION_PRICE}</span> per session, or {SESSION_PACK.sessions} sessions for ${SESSION_PACK.price}
        </p>
        <Button asChild size="lg" className="w-full sm:w-auto bg-[#7A1F2B] hover:bg-[#6a1a25] text-white">
          <Link to="/book-session">Book a 1-on-1 session</Link>
        </Button>
      </div>

      <div className="rounded-2xl bg-card p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-card-foreground mb-2">
          It's OK if you don't want a 1-on-1 session.
        </h2>
        <p className="text-card-foreground/80 mb-4">Tell us about your goal and Vikram will get back to you.</p>
        <FreeDietPlan mode="goal" embedded program={programName} />
      </div>
    </div>
  );
}

// Free first-week diet plan box (sidebar, under the 1-on-1 box).
export function FreeDietBox() {
  return (
    <div className="vix-card text-left">
      <h3 className="text-xl font-bold text-card-foreground mb-2">Free first-week diet plan</h3>
      <p className="text-sm text-card-foreground/80 mb-4">Try it free for one week. If you are happy, join a plan.</p>
      <Button asChild className="w-full bg-[#7A1F2B] hover:bg-[#6a1a25] text-white">
        <Link to="/free-diet-plan">Get my free diet plan</Link>
      </Button>
    </div>
  );
}
