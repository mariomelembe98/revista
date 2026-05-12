import { Link } from "react-router";
import { useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Search,
  Menu,
  Download, Grid3X3, Maximize2,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ReaderPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [showThumbnails, setShowThumbnails] = useState(true);
  const [zoom, setZoom] = useState(100);

  const totalPages = 64;

  const thumbnails = Array.from({ length: 12 }, (_, i) => ({
    page: i + 1,
    url: `https://images.unsplash.com/photo-${
      [
        "1706927780053-5a4d8e429264",
        "1706927780202-626675d746ed",
        "1706927780109-38438d9b3954",
        "1755071305334-0b46a3c40700",
        "1584448141569-69f342da535c",
        "1707542989144-3fad4049c9d9",
        "1707542989147-9778850ca4a2",
        "1569254105483-3927aec30cb8",
        "1765074495234-2154f56d0191",
        "1755798322124-b00e2721cab7",
        "1764901530623-c24ef5f9efe4",
        "1706927780053-5a4d8e429264",
      ][i]
    }?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200`,
  }));

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleZoomIn = () => {
    if (zoom < 200) setZoom(zoom + 25);
  };

  const handleZoomOut = () => {
    if (zoom > 50) setZoom(zoom - 25);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Reader Toolbar - Modern Minimal */}
      <div className="flex h-16 items-center justify-between border-b border-border/20 bg-card px-6">
        {/* Left Section - Close & Info */}
        <div className="flex items-center gap-4">
          <Link
            to="/edicao/1992-11"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 p-2 hover:bg-muted rounded"
            title="Fechar leitor"
          >
            <X className="h-5 w-5" />
            <span className="text-sm">Fechar</span>
          </Link>

          <div className="h-6 w-px bg-border/20" />

          <div className="text-sm">
            <h1 className="font-medium text-foreground">Revista Tempo - Edição Nº 891</h1>
            <p className="text-xs text-muted-foreground">Novembro 1992 • Caminhos da Paz</p>
          </div>
        </div>

        {/* Right Section - Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowThumbnails(!showThumbnails)}
            className="flex h-10 items-center gap-2 px-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 rounded"
            title="Alternar miniaturas"
          >
            <Grid3X3 className="h-4 w-4" />
            <span className="hidden sm:inline">Miniaturas</span>
          </button>

          <button className="flex h-10 items-center gap-2 px-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 rounded" title="Pesquisar">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Pesquisar</span>
          </button>

          <button className="flex h-10 items-center gap-2 px-3 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 rounded" title="Descarregar">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Descarregar</span>
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Thumbnail Sidebar */}
        {showThumbnails && (
          <div className="w-56 overflow-y-auto border-r border-border/20 bg-muted/50 p-4">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-4">Páginas</h3>
            <div className="space-y-3">
              {thumbnails.map((thumb) => (
                <button
                  key={thumb.page}
                  onClick={() => setCurrentPage(thumb.page)}
                  className={`group w-full transition-all duration-300 ${
                    currentPage === thumb.page 
                      ? "ring-2 ring-primary rounded" 
                      : "hover:ring-1 hover:ring-border rounded"
                  }`}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-card rounded">
                    <ImageWithFallback
                      src={thumb.url}
                      alt={`Página ${thumb.page}`}
                      className="h-full w-full object-cover transition-opacity group-hover:opacity-80"
                    />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground text-center font-medium">{thumb.page}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Viewer */}
        <div className="flex flex-1 flex-col">
          {/* Page Navigation Bar */}
          <div className="flex h-14 items-center justify-between border-b border-border/20 bg-card px-6 gap-4">
            {/* Left: Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 rounded"
                title="Página anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 text-sm">
                <input
                  type="number"
                  value={currentPage}
                  onChange={(e) => {
                    const page = parseInt(e.target.value);
                    if (page >= 1 && page <= totalPages) setCurrentPage(page);
                  }}
                  className="w-12 bg-muted px-2 py-1 text-center text-sm rounded outline-none focus:ring-2 focus:ring-primary transition-all"
                  min="1"
                  max={totalPages}
                  title="Ir para página"
                />
                <span className="text-muted-foreground">de {totalPages}</span>
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 rounded"
                title="Próxima página"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Right: Zoom Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 50}
                className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 rounded"
                title="Reduzir zoom"
              >
                <ZoomOut className="h-4 w-4" />
              </button>

              <span className="w-12 text-center text-sm text-muted-foreground font-medium">{zoom}%</span>

              <button
                onClick={handleZoomIn}
                disabled={zoom >= 200}
                className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 rounded"
                title="Aumentar zoom"
              >
                <ZoomIn className="h-4 w-4" />
              </button>

              <div className="h-6 w-px bg-border/20" />

              <button className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300 rounded" title="Tela inteira">
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Page Viewer */}
          <div className="flex-1 overflow-auto bg-background p-8">
            <div className="mx-auto flex justify-center">
              <div
                className="bg-white shadow-lg rounded transition-all duration-300"
                style={{
                  width: `${(595 * zoom) / 100}px`,
                  maxWidth: "100%",
                }}
              >
                <ImageWithFallback
                  src={thumbnails[(currentPage - 1) % thumbnails.length].url}
                  alt={`Página ${currentPage}`}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
