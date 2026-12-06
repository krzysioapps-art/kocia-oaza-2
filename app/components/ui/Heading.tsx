// app/components/ui/Heading.tsx

type HeadingProps = {
  children: React.ReactNode;
  level?: "xl" | "lg" | "md";
  as?: "h1" | "h2" | "h3";
};

export default function Heading({
  children,
  level = "lg",
  as: Tag = "h2",
}: HeadingProps) {
  return <Tag className={`heading heading--${level}`}>{children}</Tag>;
}