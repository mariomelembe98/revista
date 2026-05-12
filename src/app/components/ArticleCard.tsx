import { Link } from "react-router";
import { CategoryLabel } from "./CategoryLabel";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {Calendar, User} from "lucide-react";

interface ArticleCardProps {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  imageUrl: string;
  featured?: boolean;
}

export function ArticleCard({
  slug,
  title,
  excerpt,
  category,
  author,
  date,
  imageUrl,
  featured = false,
}: ArticleCardProps) {
  if (featured) {
    return (
      <Link to={`/artigo/${slug}`} className="group block">
        <div className="relative overflow-hidden bg-card">
          <div className="aspect-[16/9]">
            <ImageWithFallback
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <CategoryLabel category={category} variant="primary" />
            <h2 className="mt-4 text-4xl text-white leading-tight">{title}</h2>
            <p className="mt-3 text-lg text-white/90 line-clamp-2">{excerpt}</p>
            <div className="mt-4 flex items-center gap-3 text-sm text-white/80">
              <span>{author}</span>
              <span>•</span>
              <time>{date}</time>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/artigo/${slug}`} className="group block">
      <article className="flex flex-col h-full">
        <div className="aspect-[4/3] overflow-hidden bg-card mb-4">
          <ImageWithFallback
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        <CategoryLabel category={category} />

        <h3 className="mt-3 text-lg leading-tight group-hover:text-primary transition-colors duration-300 line-clamp-3">
          {title}
        </h3>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">
          {excerpt}
        </p>

        <div className="mt-4 pt-3 border-t border-border/20 flex items-center gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span className="line-clamp-1">{author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <time>{date}</time>
          </div>
        </div>
      </article>
    </Link>
  );
}
