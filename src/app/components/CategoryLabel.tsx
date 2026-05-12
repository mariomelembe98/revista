interface CategoryLabelProps {
  category: string;
  variant?: "default" | "primary" | "accent";
  size?: "small" | "default";
}

export function CategoryLabel({ category, variant = "default", size = "default" }: CategoryLabelProps) {
  const variants = {
    default: "bg-secondary text-secondary-foreground",
    primary: "bg-primary text-primary-foreground",
    accent: "bg-accent text-accent-foreground",
  };

  const sizes = {
    small: "px-2 py-0.5 text-[0.65rem]",
    default: "px-3 py-1 text-xs",
  };

  return (
    <span className={`inline-block uppercase tracking-wider font-medium transition-all duration-300 ${variants[variant]} ${sizes[size]}`}>
      {category}
    </span>
  );
}
