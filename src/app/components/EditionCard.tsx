import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {Calendar, Hash} from "lucide-react";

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
      <article className="flex flex-col h-full">
        {/* Cover with enhanced hover effect */}
        <div className="aspect-[3/4] overflow-hidden bg-card shadow-sm hover:shadow-lg transition-all duration-500 relative mb-4">
          <ImageWithFallback
            src={coverUrl}
            alt={`Edição ${issueNumber}`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Metadata with icons */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3 uppercase tracking-wide">
          <div className="flex items-center gap-1">
            <Hash className="h-3 w-3" />
            <span className="font-medium">{issueNumber}</span>
          </div>
          <span className="h-1 w-1 rounded-full bg-border/50" />
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <time>{date}</time>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm leading-tight group-hover:text-primary transition-colors duration-300 line-clamp-2 mb-2">
          {title}
        </h3>

        {/* Description if available */}
        {description && (
          <p className="text-xs text-muted-foreground line-clamp-2 flex-1">
            {description}
          </p>
        )}
      </article>
    </Link>
  );
}
