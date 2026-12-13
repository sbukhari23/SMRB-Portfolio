import clsx from "clsx";
import type { ChapterAction } from "@/content/chapters";
import { Button } from "@/components/ui/Button";

// Shared between ChapterText (desktop board) and ChapterStack (mobile /
// reduced motion), so the action-variant rendering rules stay in one place.
export function ChapterActions({
  chapterId,
  actions,
  onOpenVideo,
  onOpenMenu,
  onNavigateHash,
  className,
}: {
  chapterId: string;
  actions: ChapterAction[];
  onOpenVideo?: (chapterId: string) => void;
  onOpenMenu?: () => void;
  onNavigateHash?: (chapterId: string) => void;
  className?: string;
}) {
  if (actions.length === 0) return null;

  return (
    <div className={clsx("flex flex-wrap items-center gap-2.5", className)}>
      {actions.map((action) => {
        if (action.variant === "video") {
          return (
            <Button key={action.label} variant="outline" onClick={() => onOpenVideo?.(chapterId)}>
              {action.label}
            </Button>
          );
        }

        // A hash href jumps within the board, which needs onNavigateHash to
        // animate the desktop camera (or scroll the mobile stack) instead of
        // a plain anchor jump - true for any variant, not just "link", so an
        // "ink"/"outline" CTA can point within the page too (e.g. chapter
        // 1's "See the work").
        const isHash = (action.href ?? "").startsWith("#");
        if (isHash) {
          const hashId = action.href!.slice(1);
          if (action.variant === "link") {
            return (
              <button
                key={action.label}
                type="button"
                onClick={() => onNavigateHash?.(hashId)}
                className="inline-flex h-11 items-center gap-1 rounded-sm text-[15px] font-medium text-emerald transition-colors duration-150 hover:text-emerald-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
              >
                {action.label} →
              </button>
            );
          }
          return (
            <Button
              key={action.label}
              variant={action.variant}
              arrow={action.variant === "ink" ? "internal" : "none"}
              onClick={() => onNavigateHash?.(hashId)}
            >
              {action.label}
            </Button>
          );
        }

        if (action.variant === "link") {
          const external = (action.href ?? "").startsWith("http");
          return (
            <a
              key={action.label}
              href={action.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="inline-flex h-11 items-center gap-1 rounded-sm text-[15px] font-medium text-emerald transition-colors duration-150 hover:text-emerald-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
            >
              {action.label} {external ? "↗" : "→"}
            </a>
          );
        }
        if (action.variant === "outline" && !action.href) {
          return (
            <Button key={action.label} variant="outline" onClick={onOpenMenu}>
              {action.label}
            </Button>
          );
        }
        return (
          <Button
            key={action.label}
            href={action.href}
            variant={action.variant}
            arrow={action.variant === "ink" ? "internal" : "none"}
          >
            {action.label}
          </Button>
        );
      })}
    </div>
  );
}
