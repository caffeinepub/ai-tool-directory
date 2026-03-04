import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2Icon, Loader2, PlusIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Category } from "../backend.d";
import { useSubmitTool } from "../hooks/useQueries";

interface SubmitToolModalProps {
  open: boolean;
  onClose: () => void;
}

const CATEGORY_OPTIONS: { value: Category; label: string }[] = [
  { value: Category.Writing, label: "Writing" },
  { value: Category.Code, label: "Code" },
  { value: Category.ImageGeneration, label: "Image Generation" },
  { value: Category.Productivity, label: "Productivity" },
  { value: Category.Research, label: "Research" },
  { value: Category.Audio, label: "Audio" },
  { value: Category.Video, label: "Video" },
  { value: Category.Other, label: "Other" },
];

const EMPTY_FORM = {
  name: "",
  description: "",
  url: "",
  logoUrl: "",
  category: "" as Category | "",
};

export function SubmitToolModal({ open, onClose }: SubmitToolModalProps) {
  const submitTool = useSubmitTool();
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Tool name is required";
    if (!form.description.trim())
      newErrors.description = "Description is required";
    if (form.description.length > 300)
      newErrors.description = "Description must be under 300 characters";
    if (!form.url.trim()) newErrors.url = "Website URL is required";
    if (form.url && !form.url.startsWith("http"))
      newErrors.url = "URL must start with http:// or https://";
    if (!form.category) newErrors.category = "Please select a category";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    submitTool.mutate(
      {
        name: form.name.trim(),
        description: form.description.trim(),
        url: form.url.trim(),
        logoUrl: form.logoUrl.trim(),
        category: form.category as Category,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          toast.success("Tool submitted!", {
            description: `${form.name} has been added to the directory.`,
          });
        },
        onError: () => {
          toast.error("Failed to submit tool. Please try again.");
        },
      },
    );
  };

  const handleChange =
    (field: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setForm({ ...EMPTY_FORM });
      setErrors({});
      setSubmitted(false);
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        data-ocid="submit_tool.dialog"
        className="max-w-xl bg-card border-border p-0 overflow-hidden max-h-[90vh] overflow-y-auto gap-0"
      >
        {/* Gradient header bar */}
        <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary to-primary/40 shrink-0" />

        <div className="p-6 space-y-5">
          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            data-ocid="submit_tool.close_button"
            className="absolute top-5 right-5 w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Close"
          >
            <XIcon className="w-4 h-4" />
          </button>

          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold pr-8">
              Submit a Tool
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-sm">
              Share an AI tool with the community. All submissions are added
              instantly.
            </DialogDescription>
          </DialogHeader>

          <Separator className="bg-border/50" />

          {submitted ? (
            /* ── Success State ── */
            <div
              data-ocid="submit_tool.success_state"
              className="py-8 text-center space-y-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-success/15 border border-success/30 flex items-center justify-center mx-auto">
                <CheckCircle2Icon className="w-8 h-8 text-success" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-foreground text-lg">
                  Tool Submitted!
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                  <strong className="text-foreground">{form.name}</strong> has
                  been added to the AI Nexus directory.
                </p>
              </div>
              <Button
                onClick={handleClose}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold"
              >
                Done
              </Button>
            </div>
          ) : (
            /* ── Form ── */
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="submit-name"
                  className="text-sm font-medium text-foreground"
                >
                  Tool Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="submit-name"
                  placeholder="e.g. ChatGPT, Midjourney, Cursor..."
                  value={form.name}
                  onChange={handleChange("name")}
                  data-ocid="submit_tool.name_input"
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                  aria-describedby={errors.name ? "name-error" : undefined}
                  autoComplete="off"
                />
                {errors.name && (
                  <p
                    id="name-error"
                    className="text-destructive text-xs"
                    role="alert"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="submit-desc"
                  className="text-sm font-medium text-foreground"
                >
                  Description <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="submit-desc"
                  placeholder="What does this tool do? What makes it great?"
                  value={form.description}
                  onChange={handleChange("description")}
                  data-ocid="submit_tool.description_textarea"
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground min-h-[90px] resize-none"
                  aria-describedby={
                    errors.description ? "desc-error" : undefined
                  }
                />
                <div className="flex justify-between items-center">
                  {errors.description ? (
                    <p
                      id="desc-error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.description}
                    </p>
                  ) : (
                    <span />
                  )}
                  <span className="mono text-muted-foreground text-[10px]">
                    {form.description.length}/300
                  </span>
                </div>
              </div>

              {/* URL + Category row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="submit-url"
                    className="text-sm font-medium text-foreground"
                  >
                    Website URL <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="submit-url"
                    type="url"
                    placeholder="https://..."
                    value={form.url}
                    onChange={handleChange("url")}
                    data-ocid="submit_tool.url_input"
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                    aria-describedby={errors.url ? "url-error" : undefined}
                    autoComplete="off"
                  />
                  {errors.url && (
                    <p
                      id="url-error"
                      className="text-destructive text-xs"
                      role="alert"
                    >
                      {errors.url}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-sm font-medium text-foreground">
                    Category <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={form.category}
                    onValueChange={(val) => {
                      setForm((prev) => ({
                        ...prev,
                        category: val as Category,
                      }));
                      if (errors.category)
                        setErrors((prev) => ({ ...prev, category: "" }));
                    }}
                  >
                    <SelectTrigger
                      data-ocid="submit_tool.category_select"
                      className="bg-input border-border text-foreground"
                    >
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      {CATEGORY_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-destructive text-xs" role="alert">
                      {errors.category}
                    </p>
                  )}
                </div>
              </div>

              {/* Logo URL */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="submit-logo"
                  className="text-sm font-medium text-foreground"
                >
                  Logo URL{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="submit-logo"
                  type="url"
                  placeholder="https://example.com/logo.png"
                  value={form.logoUrl}
                  onChange={handleChange("logoUrl")}
                  data-ocid="submit_tool.logo_url_input"
                  className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                  autoComplete="off"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 border-border hover:bg-accent"
                  onClick={handleClose}
                  data-ocid="submit_tool.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  data-ocid="submit_tool.submit_button"
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold gap-2 glow-cyan-sm"
                  disabled={submitTool.isPending}
                >
                  {submitTool.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <PlusIcon className="w-4 h-4" />
                      Submit Tool
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
