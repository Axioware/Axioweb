import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarX2, MessageCircle, PhoneMissed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const problems = [
  {
    icon: PhoneMissed,
    title: "Missed and after-hours calls",
    description: "Potential customers may go elsewhere when nobody answers.",
  },
  {
    icon: CalendarX2,
    title: "No-shows and cancellations",
    description: "Unfilled appointment slots mean lost revenue.",
  },
  {
    icon: MessageCircle,
    title: "Missed follow-ups",
    description: "Enquiries and returning customers can slip through the cracks.",
  },
];

const calculatorInputs = [
  { key: "averageRevenue", label: "Average revenue per appointment", min: 25, max: 500, unit: "AUD" },
  { key: "missedCalls", label: "Missed calls per month", min: 0, max: 200 },
  { key: "conversionRate", label: "Estimated booking conversion rate", min: 0, max: 100, unit: "%" },
  { key: "unfilledAppointments", label: "Unfilled appointments due to no-shows", min: 0, max: 100 },
] as const;

const aud = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

interface CalculatorInputProps {
  label: string;
  min: number;
  max: number;
  unit?: "AUD" | "%";
  value: number;
  onChange: (value: number) => void;
}

function CalculatorInput({ label, min, max, unit, value, onChange }: CalculatorInputProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const spokenUnit = unit === "AUD" ? "Australian dollars" : "percent";

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label id={`${id}-label`} htmlFor={id} className="text-sm font-semibold leading-snug text-primary-dark">
          {label}
        </label>
        <div className="relative shrink-0">
          <Input
            id={id}
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            step={1}
            value={draft ?? value}
            aria-describedby={unit ? `${id}-unit` : undefined}
            onChange={(event) => {
              setDraft(event.currentTarget.value);
              const next = event.currentTarget.valueAsNumber;
              if (Number.isFinite(next)) {
                onChange(Math.min(max, Math.max(min, Math.round(next))));
              }
            }}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
            className={cn(
              "h-10 w-[5.75rem] bg-white px-2.5 text-right font-semibold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
              unit === "AUD" && "pr-10",
              unit === "%" && "pr-7",
            )}
          />
          {unit && (
            <span id={`${id}-unit`} className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-xs font-semibold text-muted-foreground">
              <span aria-hidden="true">{unit}</span>
              <span className="sr-only">{spokenUnit}</span>
            </span>
          )}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        aria-labelledby={`${id}-label`}
        aria-valuetext={unit ? `${value} ${spokenUnit}` : undefined}
        onChange={(event) => {
          setDraft(null);
          onChange(event.currentTarget.valueAsNumber);
        }}
        className="block h-11 w-full cursor-pointer rounded-md accent-primary-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
      />
    </div>
  );
}

export default function RevenueLossSection({ bookingHref }: { bookingHref: string }) {
  const [values, setValues] = useState({
    averageRevenue: 100,
    missedCalls: 40,
    conversionRate: 40,
    unfilledAppointments: 10,
  });
  const { averageRevenue, missedCalls, conversionRate, unfilledAppointments } = values;

  const missedCallRevenue = (missedCalls * conversionRate * averageRevenue) / 100;
  const noShowRevenue = unfilledAppointments * averageRevenue;
  const monthlyLoss = missedCallRevenue + noShowRevenue;
  const annualLoss = monthlyLoss * 12;

  return (
    <section aria-labelledby="revenue-loss-heading" className="section-padding bg-secondary/60">
      <div className="container-custom grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-24">
        <div>
          <h2 id="revenue-loss-heading" className="max-w-xl text-balance font-display text-3xl font-bold tracking-tight text-primary-dark sm:text-4xl lg:text-5xl">
            Capture more opportunities, even when your front desk is closed.
          </h2>

          <ul className="mt-7 max-w-lg divide-y divide-border lg:mt-9">
            {problems.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-primary-dark">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Card className="rounded-3xl bg-white shadow-card">
          <CardHeader className="p-5 pb-4 sm:p-8 sm:pb-5">
            <CardTitle className="text-balance font-display text-2xl font-bold leading-tight text-primary-dark sm:text-3xl">
              How much revenue are you missing out on?
            </CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5 sm:px-8 sm:pb-8">
            {calculatorInputs.map(({ key, ...input }) => (
              <CalculatorInput
                key={key}
                {...input}
                value={values[key]}
                onChange={(value) => setValues((current) => ({ ...current, [key]: value }))}
              />
            ))}

            <div role="status" aria-atomic="true" className="mb-4 mt-2 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:px-5">
              <p className="text-sm font-semibold text-amber-900">Potential monthly revenue loss</p>
              <p className="mt-1 break-words font-display text-[clamp(1.75rem,7vw,2.75rem)] font-extrabold leading-tight tracking-tight text-amber-950 tabular-nums">
                {aud.format(monthlyLoss)} <span className="text-sm font-bold tracking-normal text-amber-900">AUD</span>
              </p>
              <p className="mt-1 text-sm text-amber-900">
                <span className="font-bold tabular-nums">{aud.format(annualLoss)}</span> potential loss per year
              </p>
            </div>

            <Button asChild className="h-auto min-h-12 w-full whitespace-normal rounded-xl bg-[#FFB703] px-3 text-center font-semibold text-[#102A43] hover:bg-[#E6A500]">
              <Link to={bookingHref}>
                Calculate results for your business <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
              This estimate is based on your inputs. Actual revenue loss may vary.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
