type Variant = "primary" | "secondary" | "tertiary";
type Mode = "solid" | "outline" | "text";

type ButtonProps = {
  children: React.ReactNode;
  variant?: Variant;
  mode?: Mode;
  size?: "default" | "large";

  type?: "button" | "submit" | "reset";

  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  ariaLabel?: string;
};

export default function Button({
  children,
  variant = "primary",
  mode = "solid",
  size = "default",

  type = "button",

  disabled = false,
  onClick,
  href,
  target,
  rel,
  className,
  ariaLabel,
}: ButtonProps) {
  const classes = [
    "button",
    mode === "solid" ? `button--${variant}` : `button--${mode}-${variant}`,
    size === "large" && "button--large",
    disabled && "button--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // 🔗 LINK
  if (href) {
    return (
      <a
        href={disabled ? undefined : href} // 🔥 blokada
        target={target}
        rel={rel}
        className={classes}
        aria-disabled={disabled}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  // 🔘 BUTTON
  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
