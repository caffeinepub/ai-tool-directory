import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface ToolCardSkeletonProps {
  featured?: boolean;
}

export function ToolCardSkeleton({ featured = false }: ToolCardSkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-card p-5 flex flex-col gap-3",
        featured ? "border-primary/20" : "border-border",
      )}
    >
      <div className="flex items-center gap-3">
        <Skeleton
          className={cn(
            "w-10 h-10 rounded-md shrink-0",
            featured ? "bg-primary/15" : "bg-accent/50",
          )}
        />
        <div className="flex-1 space-y-1.5">
          <Skeleton
            className={cn(
              "h-4 w-28",
              featured ? "bg-primary/15" : "bg-accent/50",
            )}
          />
          <Skeleton
            className={cn(
              "h-3 w-16 rounded",
              featured ? "bg-primary/10" : "bg-accent/30",
            )}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Skeleton
          className={cn(
            "h-3.5 w-full",
            featured ? "bg-primary/10" : "bg-accent/40",
          )}
        />
        <Skeleton
          className={cn(
            "h-3.5 w-4/5",
            featured ? "bg-primary/8" : "bg-accent/30",
          )}
        />
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border/50 mt-auto">
        <Skeleton
          className={cn(
            "h-7 w-14 rounded",
            featured ? "bg-primary/10" : "bg-accent/30",
          )}
        />
        <Skeleton
          className={cn(
            "h-7 w-7 rounded",
            featured ? "bg-primary/8" : "bg-accent/25",
          )}
        />
      </div>
    </div>
  );
}
