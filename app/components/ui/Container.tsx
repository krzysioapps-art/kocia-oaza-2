// app/components/ui/Container.tsx

type ContainerProps = {
  children: React.ReactNode;
  width?: "default" | "narrow";
  className?: string;
};

export default function Container({
  children,
  width = "default",
  className,
}: ContainerProps) {
  const classes = ["container", width === "narrow" && "container--narrow", className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes}>{children}</div>;
}