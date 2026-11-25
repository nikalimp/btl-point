import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-20 border-t border-border py-16 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHead({ title, lead, id }: { title: string; lead?: string; id?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-[760px] text-center sm:mb-14">
      <h2 id={id} className="title text-[30px] sm:text-[44px]">{title}</h2>
      {lead ? <p className="mx-auto mt-4 max-w-[62ch] text-[17px] text-muted-foreground sm:text-lg">{lead}</p> : null}
    </div>
  );
}
