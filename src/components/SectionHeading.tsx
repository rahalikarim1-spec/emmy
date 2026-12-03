export function SectionHeading({ title, accent, sub, as: Tag = "h2", align = "center" }: { title: string; accent?: string; sub?: string; as?: "h1" | "h2" | "h3"; align?: "center" | "left" }) {
  return (
    <div className={`mb-8 ${align === "center" ? "text-center" : ""}`}>
      <Tag className="text-primary-dark">{title} {accent && <em className="font-display italic text-primary">{accent}</em>}</Tag>
      {sub && <p className={`mt-2 max-w-2xl text-muted ${align === "center" ? "mx-auto" : ""}`}>{sub}</p>}
    </div>
  );
}
