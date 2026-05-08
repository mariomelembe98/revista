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
  Download,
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
    <div className="flex h-screen flex-col bg-[#2B2D31]">
      {/* Reader Toolbar */}
      <div className="flex h-16 items-center justify-between border-b border-white/10 bg-[#1F2023] px-6">
        <div className="flex items-center gap-6">
          <Link
            to="/edicao/1992-11"
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
            <span className="text-sm">Fechar</span>
          </Link>
          <div className="h-6 w-px bg-white/20" />
          <div className="text-white">
            <h1 className="text-sm">Revista Tempo - Edição Nº 891</h1>
            <p className="text-xs text-white/60">Novembro 1992 - Caminhos da Paz</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowThumbnails(!showThumbnails)}
            className="flex h-9 items-center gap-2 px-3 text-sm text-white/80 hover:bg-white/10 transition-colors"
          >
            <Menu className="h-4 w-4" />
            Miniaturas
          </button>
          <button className="flex h-9 items-center gap-2 px-3 text-sm text-white/80 hover:bg-white/10 transition-colors">
            <Search className="h-4 w-4" />
            Pesquisar
          </button>
          <button className="flex h-9 items-center gap-2 px-3 text-sm text-white/80 hover:bg-white/10 transition-colors">
            <Download className="h-4 w-4" />
            Descarregar
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Thumbnail Sidebar */}
        {showThumbnails && (
          <div className="w-56 overflow-y-auto border-r border-white/10 bg-[#1F2023] p-4">
            <div className="space-y-3">
              {thumbnails.map((thumb) => (
                <button
                  key={thumb.page}
                  onClick={() => setCurrentPage(thumb.page)}
                  className={`group w-full ${
                    currentPage === thumb.page ? "ring-2 ring-[#B8976B]" : ""
                  }`}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-white/5">
                    <ImageWithFallback
                      src={thumb.url}
                      alt={`Página ${thumb.page}`}
                      className="h-full w-full object-cover transition-opacity group-hover:opacity-80"
                    />
                  </div>
                  <p className="mt-2 text-xs text-white/60">{thumb.page}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Viewer */}
        <div className="flex flex-1 flex-col">
          {/* Page Navigation Bar */}
          <div className="flex h-14 items-center justify-between border-b border-white/10 bg-[#1F2023] px-6">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="flex h-9 w-9 items-center justify-center text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2 text-sm text-white">
                <input
                  type="number"
                  value={currentPage}
                  onChange={(e) => {
                    const page = parseInt(e.target.value);
                    if (page >= 1 && page <= totalPages) setCurrentPage(page);
                  }}
                  className="w-16 bg-white/10 px-2 py-1 text-center outline-none focus:bg-white/20"
                  min="1"
                  max={totalPages}
                />
                <span className="text-white/60">de {totalPages}</span>
              </div>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="flex h-9 w-9 items-center justify-center text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleZoomOut}
                disabled={zoom <= 50}
                className="flex h-9 w-9 items-center justify-center text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ZoomOut className="h-5 w-5" />
              </button>
              <span className="w-16 text-center text-sm text-white">{zoom}%</span>
              <button
                onClick={handleZoomIn}
                disabled={zoom >= 200}
                className="flex h-9 w-9 items-center justify-center text-white/80 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ZoomIn className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Page Viewer */}
          <div className="flex-1 overflow-auto bg-[#2B2D31] p-8">
            <div className="mx-auto flex justify-center">
              <div
                className="bg-white shadow-2xl"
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
