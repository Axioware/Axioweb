interface FlowDiagramProps {
  nodes: string[];
}

export default function FlowDiagram({ nodes }: FlowDiagramProps) {
  const textAlternative = `Process flow: ${nodes.join(", then ")}`;

  return (
    <div
      role="img"
      aria-label={textAlternative}
      className="flex min-h-40 w-full items-center justify-center rounded-xl border border-border/50 bg-background p-4 md:p-6"
    >
      <ol className="w-full flex flex-col lg:flex-row lg:flex-wrap items-stretch lg:items-center justify-center gap-2 lg:gap-1">
        {nodes.map((node, index) => (
          <li key={`${node}-${index}`} className="flex flex-col lg:flex-row items-center gap-2 min-w-0 lg:flex-1">
            <span className="flex min-h-14 w-full items-center justify-center rounded-lg border border-primary/30 bg-card px-3 py-2 text-center text-sm font-medium leading-snug text-foreground">
              {node}
            </span>
            {index < nodes.length - 1 && (
              <span aria-hidden="true" className="text-primary text-lg leading-none rotate-90 lg:rotate-0">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
