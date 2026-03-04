import { Skeleton } from "@/components/ui/skeleton";

export function ToolCardSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-card p-5 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-md bg-accent/50" />
        <div className="flex-1 space-y-1.5">
          <Skeleton className="h-4 w-28 bg-accent/50" />
          <Skeleton className="h-3 w-20 bg-accent/30" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Skeleton className="h-3.5 w-full bg-accent/40" />
        <Skeleton className="h-3.5 w-4/5 bg-accent/30" />
      </div>
      <div className="flex gap-1.5">
        <Skeleton className="h-5 w-12 rounded bg-accent/30" />
        <Skeleton className="h-5 w-14 rounded bg-accent/25" />
        <Skeleton className="h-5 w-10 rounded bg-accent/20" />
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <Skeleton className="h-5 w-16 rounded-full bg-accent/30" />
        <Skeleton className="h-7 w-14 rounded bg-accent/30" />
      </div>
    </div>
  );
}

export function FeaturedCardSkeleton() {
  return (
    <div className="rounded-lg border border-primary/20 bg-card p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-md bg-primary/15" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-28 bg-primary/15" />
            <Skeleton className="h-3 w-20 bg-primary/10" />
          </div>
        </div>
        <Skeleton className="h-5 w-20 rounded-full bg-primary/15" />
      </div>
      <div className="space-y-1.5">
        <Skeleton className="h-3.5 w-full bg-primary/10" />
        <Skeleton className="h-3.5 w-3/4 bg-primary/8" />
      </div>
      <div className="flex gap-1.5">
        <Skeleton className="h-5 w-12 rounded bg-primary/10" />
        <Skeleton className="h-5 w-14 rounded bg-primary/8" />
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border/50">
        <Skeleton className="h-5 w-16 rounded-full bg-primary/10" />
        <Skeleton className="h-7 w-14 rounded bg-primary/10" />
      </div>
    </div>
  );
}
