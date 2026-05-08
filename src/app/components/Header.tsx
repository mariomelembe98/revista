import { Link } from "react-router";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";

export function Header() {
  const [showStickyHeader, setShowStickyHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setShowStickyHeader(true);
      } else {
        setShowStickyHeader(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Main Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center bg-primary">
                <span className="text-xl font-bold text-primary-foreground">RT</span>
              </div>
              <div>
                <h1 className="text-xl tracking-tight text-foreground">Revista Tempo</h1>
                <p className="text-xs text-muted-foreground">Jornalismo e Memória</p>
              </div>
            </Link>

            <nav className="hidden items-center gap-8 md:flex">
              <Link to="/" className="text-sm hover:text-primary transition-colors">
                Início
              </Link>
              <Link to="/artigo/actualidade" className="text-sm hover:text-primary transition-colors">
                Actualidade
              </Link>
              <Link to="/edicao/atual" className="text-sm hover:text-primary transition-colors">
                Revista Actual
              </Link>
              <Link to="/arquivo" className="text-sm hover:text-primary transition-colors">
                Arquivo Histórico
              </Link>
              <Link to="/artigo/opiniao" className="text-sm hover:text-primary transition-colors">
                Opinião
              </Link>
              <Link to="/artigo/cultura" className="text-sm hover:text-primary transition-colors">
                Cultura
              </Link>
              <Link to="/pesquisa" className="text-sm hover:text-primary transition-colors">
                Pesquisa
              </Link>
            </nav>

            <Link
              to="/pesquisa"
              className="flex h-10 w-10 items-center justify-center rounded hover:bg-secondary transition-colors"
            >
              <Search className="h-5 w-5 text-foreground" />
            </Link>
          </div>
        </div>
      </header>

      {/* Sticky Header */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-border bg-card shadow-md transition-transform duration-300 ${
          showStickyHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center bg-primary">
                <span className="text-lg font-bold text-primary-foreground">RT</span>
              </div>
              <div>
                <h1 className="text-lg tracking-tight text-foreground">Revista Tempo</h1>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 md:flex">
              <Link to="/" className="text-sm hover:text-primary transition-colors">
                Início
              </Link>
              <Link to="/artigo/actualidade" className="text-sm hover:text-primary transition-colors">
                Actualidade
              </Link>
              <Link to="/edicao/atual" className="text-sm hover:text-primary transition-colors">
                Revista Actual
              </Link>
              <Link to="/arquivo" className="text-sm hover:text-primary transition-colors">
                Arquivo Histórico
              </Link>
              <Link to="/artigo/opiniao" className="text-sm hover:text-primary transition-colors">
                Opinião
              </Link>
              <Link to="/artigo/cultura" className="text-sm hover:text-primary transition-colors">
                Cultura
              </Link>
              <Link to="/pesquisa" className="text-sm hover:text-primary transition-colors">
                Pesquisa
              </Link>
            </nav>

            <Link
              to="/pesquisa"
              className="flex h-10 w-10 items-center justify-center rounded hover:bg-secondary transition-colors"
            >
              <Search className="h-5 w-5 text-foreground" />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
