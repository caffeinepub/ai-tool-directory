import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import {
  BrainCircuitIcon,
  PlusIcon,
  SearchIcon,
  SparklesIcon,
  TrendingUpIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useDeferredValue, useState } from "react";
import type { Tool } from "./backend.d";
import { SubmitToolModal } from "./components/SubmitToolModal";
import { ToolCard } from "./components/ToolCard";
import {
  FeaturedCardSkeleton,
  ToolCardSkeleton,
} from "./components/ToolCardSkeleton";
import { ToolDetailModal } from "./components/ToolDetailModal";
import {
  useAllCategories,
  useFeaturedTools,
  useInitialize,
  useListAllTools,
  useTotalToolCount,
} from "./hooks/useQueries";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);

  const deferredSearch = useDeferredValue(searchQuery);

  // Initialize once on mount
  useInitialize();

  const { data: categories, isLoading: categoriesLoading } = useAllCategories();
  const { data: searchResult, isLoading: toolsLoading } = useListAllTools(
    deferredSearch || null,
    activeCategory,
  );
  const { data: featuredTools, isLoading: featuredLoading } =
    useFeaturedTools();
  const { data: totalCount } = useTotalToolCount();

  const tools = searchResult?.tools ?? [];
  const totalResults = searchResult?.totalResults ?? BigInt(0);

  const handleToolClick = useCallback((tool: Tool) => {
    setSelectedTool(tool);
    setDetailOpen(true);
  }, []);

  const handleCategorySelect = (cat: string | null) => {
    setActiveCategory(cat);
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  const isFiltering = !!deferredSearch || !!activeCategory;
  const showFeatured = !isFiltering && (featuredTools?.length ?? 0) > 0;

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ── */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
              <BrainCircuitIcon className="w-4 h-4 text-primary" />
            </div>
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              AI<span className="text-primary">Nexus</span>
            </span>
          </a>

          {/* Header actions */}
          <div className="flex items-center gap-2">
            {totalCount !== undefined && totalCount > BigInt(0) && (
              <span className="mono text-muted-foreground text-xs hidden sm:block">
                {totalCount.toString()} tools indexed
              </span>
            )}
            <Button
              onClick={() => setSubmitOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold gap-1.5 glow-cyan-sm text-sm h-9"
            >
              <PlusIcon className="w-4 h-4" />
              <span className="hidden sm:block">Submit a Tool</span>
              <span className="sm:hidden">Submit</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* ── Hero Section ── */}
        <section className="relative pt-16 pb-12 overflow-hidden">
          {/* Decorative glow orb */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, oklch(0.78 0.18 195 / 0.08) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          <div className="container max-w-4xl mx-auto px-4 text-center relative">
            {/* Tag line */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 mono text-xs text-primary border border-primary/30 bg-primary/10 rounded-full px-3 py-1.5 mb-6"
            >
              <SparklesIcon className="w-3 h-3" />
              Discover · Compare · Build with AI
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-balance mb-4"
            >
              Discover the Best
              <br />
              <span className="text-gradient-hero">AI Tools</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-muted-foreground text-lg max-w-xl mx-auto mb-8 text-balance"
            >
              Curated directory of the most powerful AI tools for every
              workflow. Find, compare, and integrate with ease.
            </motion.p>

            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="relative max-w-xl mx-auto"
            >
              <div className="search-input relative rounded-xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden transition-all">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="search"
                  placeholder="Search tools by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 h-12 border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus-visible:ring-0 text-base"
                  aria-label="Search AI tools"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                    aria-label="Clear search"
                  >
                    <XIcon className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Category Filters ── */}
        <section className="border-y border-border/50 bg-background/40 backdrop-blur-sm sticky top-16 z-30">
          <div className="container max-w-7xl mx-auto px-4 py-3">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-0.5">
              <button
                type="button"
                onClick={() => handleCategorySelect(null)}
                className={cn(
                  "mono text-xs rounded-full px-3.5 py-1.5 shrink-0 transition-all border",
                  activeCategory === null
                    ? "bg-primary text-primary-foreground border-primary/50 glow-cyan-sm"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground bg-transparent",
                )}
                aria-pressed={activeCategory === null}
              >
                All Tools
              </button>

              {categoriesLoading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={`skel-cat-${
                        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                        i
                      }`}
                      className="h-6 w-20 rounded-full bg-accent/40 animate-pulse shrink-0"
                    />
                  ))
                : categories?.map((cat) => (
                    <button
                      type="button"
                      key={cat}
                      onClick={() =>
                        handleCategorySelect(
                          activeCategory === cat ? null : cat,
                        )
                      }
                      className={cn(
                        "mono text-xs rounded-full px-3.5 py-1.5 shrink-0 transition-all border whitespace-nowrap",
                        activeCategory === cat
                          ? "bg-primary text-primary-foreground border-primary/50 glow-cyan-sm"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground bg-transparent",
                      )}
                      aria-pressed={activeCategory === cat}
                    >
                      {cat}
                    </button>
                  ))}
            </div>
          </div>
        </section>

        <div className="container max-w-7xl mx-auto px-4 py-8 space-y-12">
          {/* ── Featured Section ── */}
          <AnimatePresence>
            {showFeatured && (
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4 text-primary" />
                    <h2 className="font-display font-bold text-lg text-foreground">
                      Featured Tools
                    </h2>
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featuredLoading
                    ? Array.from({ length: 3 }).map((_, i) => (
                        <FeaturedCardSkeleton
                          key={`skel-feat-${
                            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                            i
                          }`}
                        />
                      ))
                    : featuredTools?.map((tool, i) => (
                        <ToolCard
                          key={tool.id.toString()}
                          tool={tool}
                          onClick={handleToolClick}
                          featured
                          index={i}
                        />
                      ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* ── All Tools Section ── */}
          <section>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2">
                <TrendingUpIcon className="w-4 h-4 text-muted-foreground" />
                <h2 className="font-display font-bold text-lg text-foreground">
                  {activeCategory ? activeCategory : "All Tools"}
                </h2>
                {!toolsLoading && (
                  <span className="mono text-xs text-muted-foreground bg-accent/60 border border-border rounded-full px-2 py-0.5">
                    {totalResults.toString()}
                  </span>
                )}
              </div>
              <div className="h-px flex-1 bg-border/60" />
            </div>

            {/* Search hint */}
            {deferredSearch && (
              <p className="text-muted-foreground text-sm mb-4 mono">
                Results for{" "}
                <span className="text-primary">"{deferredSearch}"</span>
                {activeCategory && (
                  <>
                    {" "}
                    in <span className="text-primary">{activeCategory}</span>
                  </>
                )}
              </p>
            )}

            {/* Grid */}
            {toolsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <ToolCardSkeleton
                    key={`skel-tool-${
                      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                      i
                    }`}
                  />
                ))}
              </div>
            ) : tools.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {tools.map((tool, i) => (
                  <ToolCard
                    key={tool.id.toString()}
                    tool={tool}
                    onClick={handleToolClick}
                    index={i}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-20 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/50 border border-border flex items-center justify-center mx-auto">
                  <SearchIcon className="w-7 h-7 text-muted-foreground" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-semibold text-foreground">
                    No tools found
                  </h3>
                  <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                    {deferredSearch
                      ? `No results for "${deferredSearch}". Try a different search term.`
                      : "No tools in this category yet. Be the first to submit one!"}
                  </p>
                </div>
                {deferredSearch && (
                  <Button
                    variant="outline"
                    className="border-border hover:border-primary/40"
                    onClick={clearSearch}
                  >
                    Clear search
                  </Button>
                )}
              </motion.div>
            )}
          </section>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border/50 mt-12 py-8">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center">
                <BrainCircuitIcon className="w-3 h-3 text-primary" />
              </div>
              <span className="font-display font-bold text-sm text-foreground">
                AI<span className="text-primary">Nexus</span>
              </span>
            </div>

            <p className="text-muted-foreground text-sm text-center mono">
              &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* ── Modals ── */}
      <ToolDetailModal
        tool={selectedTool}
        open={detailOpen}
        onClose={() => {
          setDetailOpen(false);
          setTimeout(() => setSelectedTool(null), 300);
        }}
      />

      <SubmitToolModal open={submitOpen} onClose={() => setSubmitOpen(false)} />

      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          classNames: {
            toast: "bg-card border-border text-foreground font-body",
            title: "font-display font-semibold",
            description: "text-muted-foreground",
          },
        }}
      />
    </div>
  );
}
