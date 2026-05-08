interface CategoryLabelProps {
  category: string;
  variant?: "default" | "primary" | "accent";
}

export function CategoryLabel({ category, variant = "default" }: CategoryLabelProps) {
  const variants = {
    default: "bg-secondary text-secondary-foreground",
    primary: "bg-primary text-primary-foreground",
    accent: "bg-accent text-accent-foreground",
  };

  return (
    <span className={`inline-block px-3 py-1 text-xs uppercase tracking-wider ${variants[variant]}`}>
      {category}
    </span>
  );
}
