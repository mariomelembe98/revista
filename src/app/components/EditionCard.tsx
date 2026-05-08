import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface EditionCardProps {
  id: string;
  coverUrl: string;
  issueNumber: number;
  date: string;
  title: string;
  description?: string;
}

export function EditionCard({ id, coverUrl, issueNumber, date, title, description }: EditionCardProps) {
  return (
    <Link to={`/edicao/${id}`} className="group block">
      <article className="flex flex-col">
        <div className="aspect-[3/4] overflow-hidden bg-card shadow-md">
          <ImageWithFallback
            src={coverUrl}
            alt={`Edição ${issueNumber}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Nº {issueNumber}</span>
            <span className="text-xs text-muted-foreground">•</span>
            <time className="text-xs text-muted-foreground">{date}</time>
          </div>
          <h3 className="mt-2 text-sm leading-tight group-hover:text-primary transition-colors">
            {title}
          </h3>
          {description && (
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{description}</p>
          )}
        </div>
      </article>
    </Link>
  );
}
