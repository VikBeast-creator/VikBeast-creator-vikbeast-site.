import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SampleVideo } from "@/components/ClientResults";
import { Program } from "@/lib/programs";
import { PLAN_VIDEOS } from "@/lib/planMedia";

export const PLAN_FEATURES = [
  "Weekly check-in with VIKBEAST",
  "VIKBEAST clears every doubt on the weekend",
  "Exercise plan for every day, made for your goal",
  "Food plan with your macros",
  "Videos that show how to fix your mistakes (yours after you buy)",
];

interface PlanPurchaseDialogProps {
  program: Program;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  checkoutQuery?: string;
}

// "Complete your purchase" window: price and plan video on the left, what you get on the right.
export function PlanPurchaseDialog({ program, open, onOpenChange, checkoutQuery = "" }: PlanPurchaseDialogProps) {
  const weeks = Number(program.weeks) || parseInt(program.duration, 10) || 0;
  const perWeek = weeks ? Math.round(program.price / weeks) : 0;
  const video = PLAN_VIDEOS[program.id];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Complete your purchase</DialogTitle>
          <DialogDescription>{program.name} · {program.duration}</DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-4xl font-bold">A${program.price}</p>
            <p className="text-sm text-muted-foreground mb-4">
              for {program.duration.toLowerCase()}{perWeek ? ` · about $${perWeek} a week` : ""} · pay once
            </p>
            {video ? (
              <SampleVideo src={video} />
            ) : null}
          </div>

          <div>
            <ul className="space-y-3 mb-6">
              {PLAN_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="w-full bg-[#7A1F2B] hover:bg-[#6a1a25] text-white">
              <Link to={`/checkout/${program.id}${checkoutQuery}`}>
                Complete purchase <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <p className="text-xs text-muted-foreground mt-3">
              Secure checkout. Do-the-work guarantee: follow the plan for 4 weeks, see no change, get your money back.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
