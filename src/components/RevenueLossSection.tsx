import { useId, useState } from "react";
import { Link } from "@/components/SiteLink";
import { ArrowRight, CalendarX2, Clock3, MessageCircle, PhoneMissed, Users, type LucideIcon } from "lucide-react";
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
  { key: "averageRevenue", label: "Average revenue per appointment", min: 25, max: 500, unit: "currency" },
  { key: "missedCalls", label: "Missed calls per month", min: 0, max: 200, unit: undefined },
  { key: "conversionRate", label: "Estimated booking conversion rate", min: 0, max: 100, unit: "%" },
  { key: "unfilledAppointments", label: "Unfilled appointments due to no-shows", min: 0, max: 100, unit: undefined },
] as const;

export interface RevenueCalculatorCopy {
  heading: string;
  calculatorHeading: string;
  problems: { icon: LucideIcon; title: string; description: string }[];
  labels: Partial<Record<(typeof calculatorInputs)[number]["key"], string>>;
  breakdownLabels: [missedEnquiries: string, unfilledSlots: string];
}

const clinicProblems = [
  { icon: PhoneMissed, title: "Missed calls during treatment", description: "The phone keeps ringing when practitioners are treating patients or reception is busy." },
  { icon: Clock3, title: "After-hours enquiries", description: "New patients may call when your practice is closed." },
  { icon: CalendarX2, title: "No-shows and cancellations", description: "Late changes can leave gaps in a practitioner’s schedule." },
  { icon: Users, title: "Interrupted care plans", description: "Patients who stop attending can fall out of touch." },
  { icon: MessageCircle, title: "Repetitive enquiries", description: "Routine questions take time away from patients at the front desk." },
];

const currencyNames = { AUD: "Australian dollars", GBP: "British pounds", USD: "US dollars" };
type Currency = keyof typeof currencyNames;
const currencies = Object.keys(currencyNames) as Currency[];
const formatters = {
  AUD: new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 2, minimumFractionDigits: 0 }),
  GBP: new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 2, minimumFractionDigits: 0 }),
  USD: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 }),
};

interface CalculatorInputProps {
  label: string;
  min: number;
  max: number;
  unit?: Currency | "%";
  value: number;
  onChange: (value: number) => void;
}

function CalculatorInput({ label, min, max, unit, value, onChange }: CalculatorInputProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const spokenUnit = unit === "%" ? "percent" : unit && currencyNames[unit];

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
              unit && unit !== "%" && "pr-10",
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

export default function RevenueLossSection({ bookingHref, chiropractic = false, copy, onInteraction }: {
  bookingHref: string;
  chiropractic?: boolean;
  copy?: RevenueCalculatorCopy;
  onInteraction?: () => void;
}) {
  const [currency, setCurrency] = useState<Currency>("AUD");
  const format = formatters[currency].format;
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
  const missedCallShare = monthlyLoss ? missedCallRevenue / monthlyLoss * 100 : 0;
  const noShowShare = monthlyLoss ? 100 - missedCallShare : 0;

  return (
    <section aria-labelledby="revenue-loss-heading" className="section-padding bg-secondary/60">
      <div className="container-custom grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-24">
        <div>
          <h2 id="revenue-loss-heading" className="max-w-xl text-balance font-display text-3xl font-bold tracking-tight text-primary-dark sm:text-4xl lg:text-5xl">
            {copy?.heading ?? (chiropractic ? "How many appointments is your practice missing out on?" : "Capture more opportunities, even when your front desk is closed.")}
          </h2>

          <ul className="mt-7 max-w-lg divide-y divide-border lg:mt-9">
            {(copy?.problems ?? (chiropractic ? clinicProblems : problems)).map(({ icon: Icon, title, description }) => (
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

          <div className="mt-7 max-w-lg rounded-2xl border border-primary/10 bg-white/70 p-4 shadow-soft sm:p-5">
            <h3 className="font-display font-bold text-primary-dark">Where the monthly estimate comes from</h3>
            <div aria-hidden="true" className="my-3 flex h-2 overflow-hidden rounded-full bg-secondary-dark/65">
              <span className="bg-primary motion-safe:transition-[width]" style={{ width: `${missedCallShare}%` }} />
              <span className="bg-accent motion-safe:transition-[width]" style={{ width: `${noShowShare}%` }} />
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="flex items-center gap-2 text-muted-foreground"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />{copy?.breakdownLabels[0] ?? "Missed calls"}</dt>
                <dd className="mt-1 font-bold tabular-nums text-primary-dark">{format(missedCallRevenue)}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-muted-foreground"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />{copy?.breakdownLabels[1] ?? "Unfilled appointments"}</dt>
                <dd className="mt-1 font-bold tabular-nums text-primary-dark">{format(noShowRevenue)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <Card className="rounded-3xl bg-white shadow-card">
          <CardHeader className="p-5 pb-4 sm:p-8 sm:pb-5">
            <CardTitle className="text-balance font-display text-2xl font-bold leading-tight text-primary-dark sm:text-3xl">
              {copy?.calculatorHeading ?? (chiropractic ? "Estimate missed appointment revenue" : "How much revenue are you missing out on?")}
            </CardTitle>
            {(chiropractic || copy) && (
              <label className="flex items-center justify-between gap-3 pt-2 text-sm font-semibold text-primary-dark">
                Currency
                <select
                  value={currency}
                  onChange={(event) => {
                    setCurrency(event.target.value as Currency);
                    onInteraction?.();
                  }}
                  className="min-h-10 rounded-md border border-input bg-white px-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {currencies.map((code) => <option key={code} value={code}>{code}</option>)}
                </select>
              </label>
            )}
          </CardHeader>
          <CardContent className="px-5 pb-5 sm:px-8 sm:pb-8">
            {calculatorInputs.map(({ key, ...input }) => (
              <CalculatorInput
                key={key}
                {...input}
                label={copy?.labels[key] ?? input.label}
                unit={input.unit === "currency" ? currency : input.unit}
                value={values[key]}
                onChange={(value) => {
                  setValues((current) => ({ ...current, [key]: value }));
                  onInteraction?.();
                }}
              />
            ))}

            <div role="status" aria-atomic="true" className="mb-4 mt-2 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 sm:px-5">
              <p className="text-sm font-semibold text-amber-900">Potential monthly revenue loss</p>
              <p className="mt-1 break-words font-display text-[clamp(1.75rem,7vw,2.75rem)] font-extrabold leading-tight tracking-tight text-amber-950 tabular-nums">
                {format(monthlyLoss)} <span className="text-sm font-bold tracking-normal text-amber-900">{currency}</span>
              </p>
              <p className="mt-1 text-sm text-amber-900">
                <span className="font-bold tabular-nums">{format(annualLoss)}</span> potential loss per year
              </p>
            </div>

            <Button asChild className="h-auto min-h-12 w-full whitespace-normal rounded-xl bg-[#FFB703] px-3 text-center font-semibold text-[#102A43] hover:bg-[#E6A500]">
              <Link to={bookingHref}>
                Find out how much you could recover <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            {(chiropractic || copy) && (
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                This estimate is based on your inputs. Actual revenue loss may vary.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
