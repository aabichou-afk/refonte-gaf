import { cn } from "@/lib/utils";

/**
 * Lightweight prose container used by legal pages.
 * Replaces @tailwindcss/typography for our small content needs.
 */
export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-none text-[15px] leading-relaxed text-steel",
        // headings
        "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy-800 [&_h2]:tracking-tight",
        "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-navy-800",
        // paragraphs & lists
        "[&_p]:my-4",
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul>li]:my-1.5",
        "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol>li]:my-1.5",
        // links
        "[&_a]:text-navy-800 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-accent/60 hover:[&_a]:text-accent",
        // strong & em
        "[&_strong]:text-navy-800 [&_strong]:font-semibold",
        className
      )}
    >
      {children}
    </div>
  );
}
