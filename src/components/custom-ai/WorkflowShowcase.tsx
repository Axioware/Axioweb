import { ArrowDown, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { workflowExamples } from "@/data/customAiSolutions";
import "./WorkflowShowcase.css";

export default function WorkflowShowcase() {
  return (
    <section aria-labelledby="workflow-showcase-heading" className="bg-primary-dark py-14 text-white md:py-20">
      <div className="container-custom">
        <h2 id="workflow-showcase-heading" className="max-w-3xl text-balance font-display text-3xl font-bold tracking-tight md:text-5xl">
          See what an automated business process looks like.
        </h2>
        <p className="mt-3 text-sm font-semibold text-teal-200">Illustrative workflow examples</p>

        <Tabs defaultValue={workflowExamples[0].id} className="mt-7" activationMode="manual">
          <TabsList aria-label="Workflow examples" className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-white/10 p-1.5 md:grid-cols-4">
            {workflowExamples.map(({ id, title, icon: Icon }) => (
              <TabsTrigger key={id} value={id} className="justify-start gap-2 whitespace-normal rounded-lg px-3 py-3 text-left leading-snug text-white/85 hover:bg-white/10 data-[state=active]:bg-teal-100 data-[state=active]:text-primary-dark motion-reduce:transition-none">
                <Icon className="hidden size-4 shrink-0 sm:block" aria-hidden="true" />
                {title}
              </TabsTrigger>
            ))}
          </TabsList>
          {workflowExamples.map(({ id, title, steps, benefit }) => (
            <TabsContent key={id} value={id} className="mt-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:p-6 lg:p-8">
              <p className="max-w-3xl text-sm leading-relaxed text-white/85 sm:text-base">{benefit}</p>
              <ol aria-label={`${title} steps`} className="mt-6 flex flex-col lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-7 xl:gap-9">
                {steps.map((step, index) => (
                  <li key={step} className="relative flex min-w-0 flex-col">
                    <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-white/15 bg-primary-dark px-3 py-3.5 lg:min-h-28 lg:flex-col lg:items-start lg:justify-center lg:gap-2">
                      <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md bg-teal-200/15 text-xs font-semibold text-teal-100">{index + 1}</span>
                      <span className="text-sm font-semibold leading-snug">{step}</span>
                    </div>
                    {index < steps.length - 1 && (
                      <span aria-hidden="true" className="workflow-connector relative ml-7 flex h-6 items-center text-teal-200/60 lg:absolute lg:left-full lg:top-1/2 lg:ml-0 lg:h-8 lg:w-7 lg:-translate-y-1/2 lg:justify-center xl:w-9" style={{ animationDelay: `${index * 260}ms` }}>
                        <ArrowDown className="size-4 lg:hidden" />
                        <ArrowRight className="hidden size-4 lg:block" />
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
