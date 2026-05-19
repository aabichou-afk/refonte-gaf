import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
  eyebrow,
  title,
  subtitle,
  align = "center",
  variant = "light",
  container = "wide",
}: {
  id?: string;
  className?: string;
  children?: React.ReactNode;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  align?: "center" | "left";
  variant?: "light" | "dark" | "tint";
  container?: "wide" | "narrow";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 md:py-28",
        variant === "dark" && "bg-ink-900 text-white",
        variant === "tint" && "bg-navy-50/60",
        className
      )}
    >
      <div className={container === "narrow" ? "container-narrow" : "container-wide"}>
        {(eyebrow || title || subtitle) && (
          <header
            className={cn(
              "mb-12 md:mb-16",
              align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"
            )}
          >
            {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
            {title && (
              <h2
                className={cn(
                  "text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-balance",
                  variant === "dark" ? "text-white" : "text-navy-800"
                )}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={cn(
                  "mt-5 text-base md:text-lg leading-relaxed text-balance",
                  variant === "dark" ? "text-white/70" : "text-steel"
                )}
              >
                {subtitle}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
