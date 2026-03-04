import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ArrowUpIcon, ExternalLinkIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import type { Tool } from "../backend.d";
import { useUpvoteTool } from "../hooks/useQueries";
import { LogoAvatar } from "./ToolCard";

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
    Number(tool.submittedAt) / 1_000_000,
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        data-ocid="tool_detail.dialog"
        className="max-w-2xl bg-card border-border p-0 overflow-hidden gap-0"
      >
        {/* Gradient header bar */}
        <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary to-primary/40" />

        <div className="p-6 space-y-6">
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            data-ocid="tool_detail.close_button"
            className="absolute top-5 right-5 w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Close"
          >
            <XIcon className="w-4 h-4" />
          </button>

          <DialogHeader>
            <div className="flex items-start gap-4">
              <LogoAvatar
                logoUrl={tool.logoUrl}
                name={tool.name}
                category={tool.category}
                size="lg"
              />

              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-2 flex-wrap pr-10">
                  <DialogTitle className="font-display text-2xl font-bold text-foreground">
                    {tool.name}
                  </DialogTitle>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Badge
                    variant="outline"
                    className="border-border text-muted-foreground mono text-xs"
                  >
                    {tool.category === "ImageGeneration"
                      ? "Image Generation"
                      : tool.category}
                  </Badge>
                  <span className="mono text-muted-foreground text-xs">
                    Added {formattedDate}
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
                  data-ocid="tool_detail.upvote_button"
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

          {/* Description */}
          <p className="text-muted-foreground text-base leading-relaxed">
            {tool.description}
          </p>

          {/* CTA */}
          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold gap-2 glow-cyan-sm"
            asChild
          >
            <a
              href={tool.url}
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
