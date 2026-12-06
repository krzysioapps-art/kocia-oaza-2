import "@/app/style/ui/card.css";

type CardProps = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

export default function Card({ children, href, className = "", target, rel }: CardProps) {
  const classes = ["card", className].filter(Boolean).join(" ");

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return <div className={classes}>{children}</div>;
}
