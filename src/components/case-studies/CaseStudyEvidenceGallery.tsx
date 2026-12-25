import { Play } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CaseStudy, CaseStudyEvidence } from "@/data/caseStudies";
import { cn } from "@/lib/utils";
import CaseStudyConversation from "./CaseStudyConversation";
import CaseStudyScreenshot from "./CaseStudyScreenshot";

function hasEvidence(item: CaseStudyEvidence) {
  if (item.kind === "image") return Boolean(item.screenshot.image);
  if (item.kind === "comparison") return Boolean(item.before.image && item.after.image);
  if (item.kind === "video") return Boolean(item.href);
  return item.conversation.messages.length > 0;
}

function EvidenceItem({ item, inViewer = false }: { item: CaseStudyEvidence; inViewer?: boolean }) {
  if (item.kind === "transcript") return <CaseStudyConversation conversation={item.conversation} />;

  if (item.kind === "video") {
    return (
      <figure>
        {item.thumbnail && <img {...item.thumbnail} loading="lazy" className="h-auto w-full rounded-xl" />}
        <figcaption className="mt-3">
          <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline">
            <Play className="size-4" aria-hidden="true" /> {item.title}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {item.caption && <p className="text-sm leading-relaxed text-muted-foreground">{item.caption}</p>}
        </figcaption>
      </figure>
    );
  }

  if (item.kind === "comparison") {
    return (
      <figure>
        <figcaption className="mb-4 font-display text-lg font-bold text-primary-dark">{item.title}</figcaption>
        <div className="grid gap-4 sm:grid-cols-2">
          {[{ label: "Before", shot: item.before }, { label: "After", shot: item.after }].map(({ label, shot }) => (
            <div key={label} className="min-w-0">
              <p className="mb-2 text-sm font-semibold">{label}</p>
              <CaseStudyScreenshot screenshot={shot} kind="dashboard" />
            </div>
          ))}
        </div>
        {item.caption && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.caption}</p>}
      </figure>
    );
  }

  return (
    <figure>
      <CaseStudyScreenshot
        screenshot={item.screenshot}
        kind="dashboard"
        previewClassName={inViewer ? "max-h-[min(58svh,36rem)] object-contain" : undefined}
      />
      {(!inViewer || item.caption) && (
        <figcaption className="mt-3">
          {!inViewer && <p className="font-display font-bold text-primary-dark">{item.screenshot.title}</p>}
          {item.caption && <p className="text-sm leading-relaxed text-muted-foreground">{item.caption}</p>}
        </figcaption>
      )}
    </figure>
  );
}

function EvidenceViews({ title, items }: { title: string; items: Extract<CaseStudyEvidence, { kind: "image" | "transcript" }>[] }) {
  const views = items.map((item) => (
    item.kind === "image"
      ? { id: item.screenshot.id, label: item.screenshot.title, item }
      : { id: item.conversation.title, label: item.conversation.title, item }
  ));
  const screenshots = items[0].kind === "image";

  return (
    <Tabs defaultValue={views[0].id} className={screenshots ? "rounded-2xl border border-border bg-card p-3 sm:p-5" : undefined}>
      <TabsList
        aria-label={title}
        className={cn(
          "h-auto w-full items-stretch justify-start gap-1 rounded-lg bg-secondary/70 p-1",
          screenshots ? "flex flex-wrap" : "grid grid-cols-2 sm:flex sm:flex-wrap",
        )}
      >
        {views.map(({ id, label }) => (
          <TabsTrigger
            key={id}
            value={id}
            className="min-h-11 min-w-0 flex-1 basis-24 whitespace-normal rounded-md px-2 py-2 text-center text-xs leading-snug sm:flex-none sm:basis-auto sm:px-4 sm:text-sm"
          >
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {views.map(({ id, item }) => (
        <TabsContent key={id} value={id} className={cn("mt-4", screenshots && "mx-auto max-w-5xl")}>
          <EvidenceItem item={item} inViewer />
        </TabsContent>
      ))}
    </Tabs>
  );
}

export default function CaseStudyEvidenceGallery({ groups }: { groups: CaseStudy["evidence"] }) {
  const visibleGroups = (groups ?? [])
    .map((group) => ({ ...group, items: group.items.filter(hasEvidence) }))
    .filter(({ items }) => items.length > 0);

  if (visibleGroups.length === 0) return null;

  return (
    <section aria-labelledby="case-evidence" className="bg-secondary/60 py-14 md:py-20">
      <div className="container-custom">
        <h2 id="case-evidence" className="font-display text-3xl font-bold tracking-tight text-primary-dark md:text-5xl">See the solution in action.</h2>
        <div className="mt-8 space-y-10 md:space-y-14">
          {visibleGroups.map(({ title, items }) => (
            <div key={title}>
              <h3 className="mb-4 font-display text-xl font-bold text-primary-dark md:text-2xl">{title}</h3>
              {items.length > 1 && items.every((item) => item.kind === "image" || item.kind === "transcript") ? (
                <EvidenceViews title={title} items={items} />
              ) : (
                <div className="grid gap-5 sm:gap-7">
                  {items.map((item, index) => <EvidenceItem key={index} item={item} />)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
