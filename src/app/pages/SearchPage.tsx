import { useState } from "react";
import { Search, Filter, FileText, BookOpen, File } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

type TabType = "todos" | "artigos" | "edicoes" | "paginas";

export function SearchPage() {
  const [activeTab, setActiveTab] = useState<TabType>("todos");
  const [searchQuery, setSearchQuery] = useState("economia moçambique");

  const articleResults = [
    {
      type: "artigo",
      slug: "economia-mocambique-2026",
      title: "Moçambique Registra Crescimento Económico Acima das Expectativas",
      excerpt:
        "...impulsionada por exportações e investimento estrangeiro direto. A <mark>economia moçambicana</mark> surpreende analistas com crescimento de 5.2% no primeiro trimestre...",
      category: "Economia",
      date: "5 Mai 2026",
      author: "Marta Nhachungue",
      imageUrl: "https://images.unsplash.com/photo-1653558537727-e6d38b2ceecb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    },
    {
      type: "artigo",
      slug: "economia-regional",
      title: "Investimento Estrangeiro Direto Cresce 15% em Moçambique",
      excerpt:
        "Analistas apontam melhorias no ambiente de negócios como factor chave para o crescimento da <mark>economia</mark> nacional...",
      category: "Economia",
      date: "3 Mai 2026",
      author: "Pedro Sitoe",
      imageUrl: "https://images.unsplash.com/photo-1590084700235-5e5b781e05b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    },
    {
      type: "artigo",
      slug: "agricultura-exportacao",
      title: "Exportações Agrícolas Atingem Recorde Histórico",
      excerpt:
        "Cajú e tabaco lideram crescimento das exportações. Sector agrícola contribui significativamente para a <mark>economia moçambicana</mark>...",
      category: "Economia",
      date: "28 Abr 2026",
      author: "Manuel Chichava",
      imageUrl: "https://images.unsplash.com/photo-1554893814-598f52fca25e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
    },
  ];

  const editionResults = [
    {
      type: "edicao",
      id: "2000-01",
      issueNumber: 1340,
      title: "Novo Milénio, Novos Desafios",
      date: "Janeiro 2000",
      excerpt: "Perspectivas para o desenvolvimento da <mark>economia moçambicana</mark> no século XXI.",
      coverUrl: "https://images.unsplash.com/photo-1707542989147-9778850ca4a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150",
    },
    {
      type: "edicao",
      id: "2010-03",
      issueNumber: 1923,
      title: "Descobertas de Gás Natural",
      date: "Março 2010",
      excerpt: "Implicações económicas das descobertas de gás em Cabo Delgado para <mark>Moçambique</mark>.",
      coverUrl: "https://images.unsplash.com/photo-1765074495234-2154f56d0191?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150",
    },
  ];

  const pageResults = [
    {
      type: "pagina",
      editionId: "1985-08",
      issueNumber: 512,
      pageNumber: 24,
      title: "Edição 512 - Agosto 1985",
      excerpt:
        "...cooperativas agrícolas desempenham papel fundamental na <mark>economia</mark> rural de <mark>Moçambique</mark>. A produção colectiva...",
      coverUrl: "https://images.unsplash.com/photo-1706927780109-38438d9b3954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=150",
    },
  ];

  const allResults = [...articleResults, ...editionResults, ...pageResults];

  const getFilteredResults = () => {
    switch (activeTab) {
      case "artigos":
        return articleResults;
      case "edicoes":
        return editionResults;
      case "paginas":
        return pageResults;
      case "todos":
      default:
        return allResults;
    }
  };

  const filteredResults = getFilteredResults();

  return (
    <div className="bg-background min-h-screen">
      {/* Search Header */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar artigos, edições ou temas..."
              className="w-full bg-background px-14 py-4 text-lg outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary px-6 py-2 text-sm text-primary-foreground hover:bg-primary/90">
              Pesquisar
            </button>
          </div>
        </div>
      </section>

      {/* Tabs and Filters */}
      <section className="border-b border-border bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab("todos")}
                className={`px-6 py-4 text-sm transition-colors ${
                  activeTab === "todos"
                    ? "border-b-2 border-primary bg-background text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Todos ({allResults.length})
              </button>
              <button
                onClick={() => setActiveTab("artigos")}
                className={`px-6 py-4 text-sm transition-colors ${
                  activeTab === "artigos"
                    ? "border-b-2 border-primary bg-background text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Artigos ({articleResults.length})
              </button>
              <button
                onClick={() => setActiveTab("edicoes")}
                className={`px-6 py-4 text-sm transition-colors ${
                  activeTab === "edicoes"
                    ? "border-b-2 border-primary bg-background text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Edições ({editionResults.length})
              </button>
              <button
                onClick={() => setActiveTab("paginas")}
                className={`px-6 py-4 text-sm transition-colors ${
                  activeTab === "paginas"
                    ? "border-b-2 border-primary bg-background text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Páginas Digitalizadas ({pageResults.length})
              </button>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-secondary transition-colors">
              <Filter className="h-4 w-4" />
              Filtros
            </button>
          </div>
        </div>
      </section>

      {/* Filters Bar */}
      <section className="border-b border-border bg-card py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <select className="px-4 py-2 text-sm bg-background border border-border outline-none focus:ring-2 focus:ring-primary">
              <option>Todas as Categorias</option>
              <option>Política</option>
              <option>Economia</option>
              <option>Cultura</option>
              <option>Sociedade</option>
              <option>Desporto</option>
            </select>
            <select className="px-4 py-2 text-sm bg-background border border-border outline-none focus:ring-2 focus:ring-primary">
              <option>Todas as Datas</option>
              <option>Última Semana</option>
              <option>Último Mês</option>
              <option>Último Ano</option>
              <option>1970s</option>
              <option>1980s</option>
              <option>1990s</option>
              <option>2000s</option>
              <option>2010s</option>
              <option>2020s</option>
            </select>
            <select className="px-4 py-2 text-sm bg-background border border-border outline-none focus:ring-2 focus:ring-primary">
              <option>Todos os Autores</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-sm text-muted-foreground">
            {filteredResults.length} resultados para "{searchQuery}"
          </p>

          <div className="space-y-6">
            {filteredResults.map((result, index) => {
              if (result.type === "artigo") {
                return (
                  <Link
                    key={index}
                    to={`/artigo/${result.slug}`}
                    className="flex gap-6 border-b border-border pb-6 hover:bg-muted/50 transition-colors p-4 -m-4"
                  >
                    <div className="shrink-0">
                      <ImageWithFallback
                        src={result.imageUrl}
                        alt={result.title}
                        className="h-24 w-24 object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">
                          Artigo
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-primary">{result.category}</span>
                      </div>
                      <h3 className="text-lg hover:text-primary transition-colors">
                        {result.title}
                      </h3>
                      <p
                        className="mt-2 text-sm text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: result.excerpt }}
                      />
                      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{result.author}</span>
                        <span>•</span>
                        <time>{result.date}</time>
                      </div>
                    </div>
                  </Link>
                );
              }

              if (result.type === "edicao") {
                return (
                  <Link
                    key={index}
                    to={`/edicao/${result.id}`}
                    className="flex gap-6 border-b border-border pb-6 hover:bg-muted/50 transition-colors p-4 -m-4"
                  >
                    <div className="shrink-0">
                      <ImageWithFallback
                        src={result.coverUrl}
                        alt={result.title}
                        className="h-32 w-24 object-cover shadow-md"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">
                          Edição
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">Nº {result.issueNumber}</span>
                      </div>
                      <h3 className="text-lg hover:text-primary transition-colors">
                        {result.title}
                      </h3>
                      <p
                        className="mt-2 text-sm text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: result.excerpt }}
                      />
                      <div className="mt-3 text-xs text-muted-foreground">
                        <time>{result.date}</time>
                      </div>
                    </div>
                  </Link>
                );
              }

              if (result.type === "pagina") {
                return (
                  <Link
                    key={index}
                    to={`/leitor/${result.editionId}?page=${result.pageNumber}`}
                    className="flex gap-6 border-b border-border pb-6 hover:bg-muted/50 transition-colors p-4 -m-4"
                  >
                    <div className="shrink-0">
                      <ImageWithFallback
                        src={result.coverUrl}
                        alt={result.title}
                        className="h-32 w-24 object-cover shadow-md"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <File className="h-4 w-4 text-muted-foreground" />
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">
                          Página Digitalizada
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          Página {result.pageNumber}
                        </span>
                      </div>
                      <h3 className="text-lg hover:text-primary transition-colors">
                        {result.title}
                      </h3>
                      <p
                        className="mt-2 text-sm text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: result.excerpt }}
                      />
                    </div>
                  </Link>
                );
              }

              return null;
            })}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex items-center justify-center gap-2">
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors border border-border">
              Anterior
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground">1</button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors border border-border">
              2
            </button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors border border-border">
              3
            </button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors border border-border">
              Próxima
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
