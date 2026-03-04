import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  ArrowUpIcon,
  CalendarIcon,
  ExternalLinkIcon,
  StarIcon,
  TagIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { Tool } from "../backend.d";
import { useUpvoteTool } from "../hooks/useQueries";
import { getPricingClass } from "./ToolCard";

interface ToolDetailModalProps {
  tool: Tool | null;
  open: boolean;
  onClose: () => void;
}

export function ToolDetailModal({ tool, open, onClose }: ToolDetailModalProps) {
  const upvoteMutation = useUpvoteTool();

  if (!tool) return null;

  const handleUpvote = () => {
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

  const formattedDate = new Date(
    Number(tool.dateAdded) / 1_000_000,
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const categoryInitial = tool.category.slice(0, 2).toUpperCase();

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl bg-card border-border p-0 overflow-hidden gap-0">
        {/* Gradient header bar */}
        <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary to-purple-500/60" />

        <div className="p-6 space-y-6">
          <DialogHeader>
            <div className="flex items-start gap-4">
              {/* Category badge */}
              <div className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0 font-display font-bold text-sm bg-primary/15 text-primary border border-primary/25">
                {categoryInitial}
              </div>

              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <DialogTitle className="font-display text-2xl font-bold text-foreground">
                    {tool.name}
                  </DialogTitle>
                  {tool.featured && (
                    <span className="badge-featured rounded-full px-2 py-0.5 flex items-center gap-1">
                      <StarIcon className="w-3 h-3" />
                      <span className="mono text-[10px] font-semibold">
                        FEATURED
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Badge
                    variant="outline"
                    className="border-border text-muted-foreground mono text-xs"
                  >
                    {tool.category}
                  </Badge>
                  <span
                    className={cn(
                      "mono text-xs rounded-full px-2.5 py-0.5 font-medium",
                      getPricingClass(tool.pricingModel),
                    )}
                  >
                    {tool.pricingModel}
                  </span>
                </div>
              </div>

              {/* Upvote button */}
              <div className="flex flex-col items-center gap-1 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleUpvote}
                  disabled={upvoteMutation.isPending}
                  className="flex flex-col h-auto py-2 px-4 gap-0.5 border-border hover:border-primary hover:bg-primary/10 hover:text-primary transition-all"
                  aria-label="Upvote this tool"
                >
                  <ArrowUpIcon className="w-4 h-4" />
                  <span className="mono text-sm font-bold">
                    {tool.upvotes.toString()}
                  </span>
                </Button>
              </div>
            </div>
          </DialogHeader>

          <Separator className="bg-border/50" />

          {/* Short description */}
          <p className="text-muted-foreground text-base leading-relaxed font-medium">
            {tool.description}
          </p>

          {/* Long description */}
          {tool.longDescription && (
            <div className="space-y-2">
              <h4 className="font-display font-semibold text-foreground text-sm">
                About
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
                {tool.longDescription}
              </p>
            </div>
          )}

          {/* Tags */}
          {tool.tags.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-display font-semibold text-foreground text-sm flex items-center gap-1.5">
                <TagIcon className="w-3.5 h-3.5 text-muted-foreground" />
                Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((tag) => (
                  <span
                    key={tag}
                    className="mono bg-accent/50 text-muted-foreground rounded-md px-2.5 py-1 text-xs border border-border/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Meta row */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground mono">
            <span className="flex items-center gap-1.5">
              <CalendarIcon className="w-3.5 h-3.5" />
              Added {formattedDate}
            </span>
          </div>

          {/* CTA */}
          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold gap-2 glow-cyan-sm"
            asChild
          >
            <a
              href={tool.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${tool.name} website`}
            >
              <ExternalLinkIcon className="w-4 h-4" />
              Visit {tool.name}
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
