import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUpIcon, ExternalLinkIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Tool } from "../backend.d";
import { useUpvoteTool } from "../hooks/useQueries";

interface ToolCardProps {
  tool: Tool;
  onClick: (tool: Tool) => void;
  featured?: boolean;
  index?: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Writing: "text-sky-400 bg-sky-400/15 border-sky-400/25",
  Code: "text-emerald-400 bg-emerald-400/15 border-emerald-400/25",
  ImageGeneration: "text-violet-400 bg-violet-400/15 border-violet-400/25",
  Productivity: "text-amber-400 bg-amber-400/15 border-amber-400/25",
  Research: "text-rose-400 bg-rose-400/15 border-rose-400/25",
  Audio: "text-orange-400 bg-orange-400/15 border-orange-400/25",
  Video: "text-pink-400 bg-pink-400/15 border-pink-400/25",
  Other: "text-slate-400 bg-slate-400/15 border-slate-400/25",
};

const CATEGORY_LABELS: Record<string, string> = {
  ImageGeneration: "Image Gen",
};

function LogoAvatar({
  logoUrl,
  name,
  category,
  size = "md",
}: {
  logoUrl: string;
  name: string;
  category: string;
  size?: "sm" | "md" | "lg";
}) {
  const [imgError, setImgError] = useState(false);
  const colorClass = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.Other;
  const sizeClass =
    size === "lg"
      ? "w-14 h-14 text-lg"
      : size === "sm"
        ? "w-8 h-8 text-xs"
        : "w-10 h-10 text-xs";

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt={`${name} logo`}
        onError={() => setImgError(true)}
        className={cn(
          sizeClass,
          "rounded-md object-contain shrink-0 border border-border/50",
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        sizeClass,
        "rounded-md flex items-center justify-center shrink-0 font-display font-bold border",
        colorClass,
      )}
    >
      {name.slice(0, 2).toUpperCase()}
    </div>
  );
}

export { LogoAvatar };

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

  const categoryLabel = CATEGORY_LABELS[tool.category] ?? tool.category;
  const colorClass = CATEGORY_COLORS[tool.category] ?? CATEGORY_COLORS.Other;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.4),
        ease: "easeOut",
      }}
      className={cn(
        "group relative w-full text-left cursor-pointer rounded-lg border bg-card p-5 flex flex-col gap-3",
        featured ? "featured-card" : "tool-card border-border",
      )}
      onClick={() => onClick(tool)}
      aria-label={`View details for ${tool.name}`}
      data-ocid={`tools.item.${index + 1}`}
    >
      <button
        type="button"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onClick={() => onClick(tool)}
        aria-hidden="true"
        data-ocid="tool.open_modal_button"
        tabIndex={-1}
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <LogoAvatar
            logoUrl={tool.logoUrl}
            name={tool.name}
            category={tool.category}
          />
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground text-sm leading-tight truncate group-hover:text-primary transition-colors">
              {tool.name}
            </h3>
            <span
              className={cn(
                "mono text-[10px] rounded px-1.5 py-0.5 border inline-block mt-0.5",
                colorClass,
              )}
            >
              {categoryLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 flex-1">
        {tool.description}
      </p>

      {/* Footer row */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-border/50">
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2.5 gap-1.5 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          onClick={handleUpvote}
          disabled={upvoteMutation.isPending}
          aria-label={`Upvote ${tool.name}`}
          data-ocid="tool.upvote_button"
        >
          <ArrowUpIcon className="w-3.5 h-3.5" />
          <span className="mono text-xs font-semibold">
            {tool.upvotes.toString()}
          </span>
        </Button>

        <button
          type="button"
          className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            window.open(tool.url, "_blank", "noopener,noreferrer");
          }}
          aria-label={`Visit ${tool.name}`}
        >
          <ExternalLinkIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.button>
  );
}
