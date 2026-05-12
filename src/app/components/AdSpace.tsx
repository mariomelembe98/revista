import React from "react";
import { cn } from "./ui/utils";

interface AdSpaceProps {
  type: "leaderboard" | "rectangle" | "mobile-banner" | "in-feed";
  className?: string;
}

export function AdSpace({ type, className }: AdSpaceProps) {
  const styles = {
    leaderboard: "w-full max-w-[970px] h-[90px] md:h-[250px]",
    rectangle: "w-full max-w-[300px] h-[250px]",
    "mobile-banner": "w-full max-w-[320px] h-[100px]",
    "in-feed": "w-full h-[200px]",
  };

  return (
    <div
      className={cn(
        "mx-auto flex flex-col items-center justify-center bg-muted/30 border border-dashed border-border overflow-hidden rounded-md transition-all hover:bg-muted/50",
        styles[type],
        className
      )}
    >
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 mb-1">
        Publicidade
      </span>
      <div className="flex items-center justify-center text-xs text-muted-foreground/30 font-medium">
        {type.toUpperCase()} SPACE
      </div>
    </div>
  );
}
