import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUpIcon, ExternalLinkIcon, StarIcon } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { Tool } from "../backend.d";
import { useUpvoteTool } from "../hooks/useQueries";

interface ToolCardProps {
  tool: Tool;
  onClick: (tool: Tool) => void;
  featured?: boolean;
  index?: number;
}

export function getPricingClass(pricing: string) {
  const p = pricing.toLowerCase();
  if (p === "free") return "badge-free";
  if (p === "freemium") return "badge-freemium";
  if (p === "paid") return "badge-paid";
  return "badge-free";
}

export function ToolCard({
  tool,
  onClick,
  featured = false,
  index = 0,
}: ToolCardProps) {
  const upvoteMutation = useUpvoteTool();

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    upvoteMutation.mutate(tool.id, {
      onSuccess: () => {
        toast.success("Upvoted!", {
          description: `You upvoted ${tool.name}`,
          duration: 2000,
        });
      },
      onError: () => {
        toast.error("Failed to upvote. Try again.");
      },
    });
  };

  const categoryInitial = tool.category.slice(0, 2).toUpperCase();

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
      className={cn(
        "group relative w-full text-left cursor-pointer rounded-lg border bg-card p-5 flex flex-col gap-3",
        featured ? "featured-card" : "tool-card border-border",
      )}
      onClick={() => onClick(tool)}
      aria-label={`View details for ${tool.name}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Category avatar */}
          <div
            className={cn(
              "w-10 h-10 rounded-md flex items-center justify-center shrink-0 font-display font-bold text-xs",
              featured
                ? "bg-primary/20 text-primary border border-primary/30"
                : "bg-accent text-muted-foreground border border-border",
            )}
          >
            {categoryInitial}
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground text-sm leading-tight truncate group-hover:text-primary transition-colors">
              {tool.name}
            </h3>
            <span className="mono text-muted-foreground truncate block mt-0.5">
              {tool.category}
            </span>
          </div>
        </div>

        {featured && (
          <div className="flex items-center gap-1 badge-featured rounded-full px-2 py-0.5 shrink-0">
            <StarIcon className="w-3 h-3" />
            <span className="mono text-[10px] font-semibold">FEATURED</span>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 flex-1">
        {tool.description}
      </p>

      {/* Tags */}
      {tool.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tool.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="mono bg-accent/50 text-muted-foreground rounded px-2 py-0.5 text-[10px] border border-border/50"
            >
              {tag}
            </span>
          ))}
          {tool.tags.length > 3 && (
            <span className="mono text-muted-foreground text-[10px] px-1">
              +{tool.tags.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Footer row */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
        <span
          className={cn(
            "mono text-xs rounded-full px-2.5 py-0.5 font-medium",
            getPricingClass(tool.pricingModel),
          )}
        >
          {tool.pricingModel}
        </span>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 gap-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            onClick={handleUpvote}
            disabled={upvoteMutation.isPending}
            aria-label={`Upvote ${tool.name}`}
          >
            <ArrowUpIcon className="w-3.5 h-3.5" />
            <span className="mono text-xs font-semibold">
              {tool.upvotes.toString()}
            </span>
          </Button>

          <button
            type="button"
            className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              window.open(tool.websiteUrl, "_blank", "noopener,noreferrer");
            }}
            aria-label={`Open ${tool.name} website`}
          >
            <ExternalLinkIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.button>
  );
}
