import { cn, withBase, BASE_PATH } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground shadow-card hover:opacity-90 active:opacity-80",
  secondary:
    "border border-border bg-card text-foreground hover:border-accent hover:text-accent active:translate-y-0",
  ghost:
    "text-muted-foreground hover:text-foreground hover:bg-muted active:translate-y-0",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-7 text-base gap-2.5",
};

/** Anchor hrefs like /fa/contact/ must carry the hosting base path. */
const EXTERNAL = /^(https?:|mailto:|tel:|#)/;

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
};

/** Anchor-styled button (all CTAs on this site navigate or open mail/tel). */
export function Button({
  variant = "primary",
  size = "md",
  className,
  href: rawHref,
  ...props
}: ButtonProps) {
  const href =
    EXTERNAL.test(rawHref ?? "") || rawHref!.startsWith(BASE_PATH)
      ? rawHref!
      : withBase(rawHref!);
  return (
    <a
      href={href}
      className={cn(
        "inline-flex select-none items-center justify-center rounded-lg font-semibold",
        "transition-[background-color,border-color,color,opacity,transform] duration-200",
        "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
        "disabled:pointer-events-none disabled:opacity-40",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
