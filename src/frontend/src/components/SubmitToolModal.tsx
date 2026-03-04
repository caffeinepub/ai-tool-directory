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
import { Loader2, PlusIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddTool, useAllCategories } from "../hooks/useQueries";

interface SubmitToolModalProps {
  open: boolean;
  onClose: () => void;
}

const PRICING_OPTIONS = ["Free", "Freemium", "Paid"];

const DEFAULT_CATEGORIES = [
  "Writing",
  "Image Generation",
  "Code",
  "Audio",
  "Video",
  "Research",
  "Productivity",
  "Data Analysis",
  "Customer Support",
  "Marketing",
  "Education",
  "Other",
];

export function SubmitToolModal({ open, onClose }: SubmitToolModalProps) {
  const { data: categories } = useAllCategories();
  const addTool = useAddTool();

  const [form, setForm] = useState({
    name: "",
    description: "",
    longDescription: "",
    category: "",
    customCategory: "",
    tags: "",
    websiteUrl: "",
    pricingModel: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const allCategories = categories?.length ? categories : DEFAULT_CATEGORIES;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Tool name is required";
    if (!form.description.trim())
      newErrors.description = "Short description is required";
    if (form.description.length > 200)
      newErrors.description = "Description must be under 200 characters";
    if (!form.longDescription.trim())
      newErrors.longDescription = "Full description is required";
    if (!form.category && !form.customCategory)
      newErrors.category = "Please select or enter a category";
    if (!form.websiteUrl.trim())
      newErrors.websiteUrl = "Website URL is required";
    if (form.websiteUrl && !form.websiteUrl.startsWith("http"))
      newErrors.websiteUrl = "URL must start with http:// or https://";
    if (!form.pricingModel)
      newErrors.pricingModel = "Pricing model is required";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const category =
      form.category === "__custom__" ? form.customCategory : form.category;
    const tags = form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    addTool.mutate(
      {
        name: form.name.trim(),
        description: form.description.trim(),
        longDescription: form.longDescription.trim(),
        category,
        tags,
        websiteUrl: form.websiteUrl.trim(),
        pricingModel: form.pricingModel,
        featured: false,
      },
      {
        onSuccess: () => {
          toast.success("Tool submitted!", {
            description: `${form.name} has been added to the directory.`,
          });
          setForm({
            name: "",
            description: "",
            longDescription: "",
            category: "",
            customCategory: "",
            tags: "",
            websiteUrl: "",
            pricingModel: "",
          });
          setErrors({});
          onClose();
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

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
    >
      <DialogContent className="max-w-xl bg-card border-border p-0 overflow-hidden max-h-[90vh] overflow-y-auto gap-0">
        {/* Gradient header bar */}
        <div className="h-1 w-full bg-gradient-to-r from-primary/60 via-primary to-purple-500/60 shrink-0" />

        <div className="p-6 space-y-5">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-bold">
              Submit a Tool
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-sm">
              Share an AI tool with the community. All submissions are added
              instantly.
            </DialogDescription>
          </DialogHeader>

          <Separator className="bg-border/50" />

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Name */}
            <div className="space-y-1.5">
              <Label
                htmlFor="tool-name"
                className="text-sm font-medium text-foreground"
              >
                Tool Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tool-name"
                placeholder="e.g. ChatGPT, Midjourney, Cursor..."
                value={form.name}
                onChange={handleChange("name")}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                aria-describedby={errors.name ? "name-error" : undefined}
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

            {/* Short description */}
            <div className="space-y-1.5">
              <Label
                htmlFor="tool-desc"
                className="text-sm font-medium text-foreground"
              >
                Short Description <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tool-desc"
                placeholder="One sentence about what it does..."
                value={form.description}
                onChange={handleChange("description")}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                aria-describedby={errors.description ? "desc-error" : undefined}
              />
              <div className="flex justify-between">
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
                  {form.description.length}/200
                </span>
              </div>
            </div>

            {/* Long description */}
            <div className="space-y-1.5">
              <Label
                htmlFor="tool-long-desc"
                className="text-sm font-medium text-foreground"
              >
                Full Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="tool-long-desc"
                placeholder="Detailed description of features, use cases, and capabilities..."
                value={form.longDescription}
                onChange={handleChange("longDescription")}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground min-h-[100px] resize-none"
                aria-describedby={
                  errors.longDescription ? "long-desc-error" : undefined
                }
              />
              {errors.longDescription && (
                <p
                  id="long-desc-error"
                  className="text-destructive text-xs"
                  role="alert"
                >
                  {errors.longDescription}
                </p>
              )}
            </div>

            {/* Category + Pricing row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-foreground">
                  Category <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.category}
                  onValueChange={(val) => {
                    setForm((prev) => ({ ...prev, category: val }));
                    if (errors.category)
                      setErrors((prev) => ({ ...prev, category: "" }));
                  }}
                >
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {allCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                    <SelectItem value="__custom__">+ Custom...</SelectItem>
                  </SelectContent>
                </Select>
                {form.category === "__custom__" && (
                  <Input
                    placeholder="Enter category..."
                    value={form.customCategory}
                    onChange={handleChange("customCategory")}
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground mt-1.5"
                  />
                )}
                {errors.category && (
                  <p className="text-destructive text-xs" role="alert">
                    {errors.category}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-foreground">
                  Pricing <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.pricingModel}
                  onValueChange={(val) => {
                    setForm((prev) => ({ ...prev, pricingModel: val }));
                    if (errors.pricingModel)
                      setErrors((prev) => ({ ...prev, pricingModel: "" }));
                  }}
                >
                  <SelectTrigger className="bg-input border-border text-foreground">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {PRICING_OPTIONS.map((opt) => (
                      <SelectItem key={opt} value={opt}>
                        {opt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.pricingModel && (
                  <p className="text-destructive text-xs" role="alert">
                    {errors.pricingModel}
                  </p>
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <Label
                htmlFor="tool-tags"
                className="text-sm font-medium text-foreground"
              >
                Tags{" "}
                <span className="text-muted-foreground font-normal">
                  (optional, comma-separated)
                </span>
              </Label>
              <Input
                id="tool-tags"
                placeholder="e.g. chatbot, writing, productivity..."
                value={form.tags}
                onChange={handleChange("tags")}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* Website URL */}
            <div className="space-y-1.5">
              <Label
                htmlFor="tool-url"
                className="text-sm font-medium text-foreground"
              >
                Website URL <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tool-url"
                type="url"
                placeholder="https://..."
                value={form.websiteUrl}
                onChange={handleChange("websiteUrl")}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                aria-describedby={errors.websiteUrl ? "url-error" : undefined}
              />
              {errors.websiteUrl && (
                <p
                  id="url-error"
                  className="text-destructive text-xs"
                  role="alert"
                >
                  {errors.websiteUrl}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-border hover:bg-accent"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold gap-2 glow-cyan-sm"
                disabled={addTool.isPending}
              >
                {addTool.isPending ? (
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
        </div>
      </DialogContent>
    </Dialog>
  );
}
