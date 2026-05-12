import { useState } from "react";
import {Search, Filter, FileText, BookOpen, File, ArrowRight, Calendar, User} from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { AdSpace } from "../components/AdSpace";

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
      {/* Search Header - Modern */}
      <section className="border-b border-border/50 bg-gradient-to-b from-muted/50 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center gap-3 mb-6">
            <Search className="h-5 w-5 text-muted-foreground" />
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Pesquisa Avançada</span>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar artigos, edições ou temas..."
              className="w-full bg-card px-14 py-4 text-lg outline-none focus:ring-2 focus:ring-primary rounded transition-all duration-300"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-6 py-2 text-sm hover:bg-primary/90 rounded transition-all duration-300 flex items-center gap-2 group">
              <span>Pesquisar</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <p className="text-sm text-muted-foreground">
            {filteredResults.length} resultados para "<span className="font-medium text-foreground">{searchQuery}</span>"
          </p>
        </div>
      </section>

      {/* Tabs and Filters - Sticky */}
      <section className="border-b border-border/50 bg-card sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab("todos")}
                className={`px-6 py-4 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === "todos"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Todos <span className="ml-2 text-xs bg-muted px-2 py-1 rounded-full">{allResults.length}</span>
              </button>
              <button
                onClick={() => setActiveTab("artigos")}
                className={`px-6 py-4 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === "artigos"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Artigos <span className="ml-2 text-xs bg-muted px-2 py-1 rounded-full">{articleResults.length}</span>
              </button>
              <button
                onClick={() => setActiveTab("edicoes")}
                className={`px-6 py-4 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === "edicoes"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Edições <span className="ml-2 text-xs bg-muted px-2 py-1 rounded-full">{editionResults.length}</span>
              </button>
              <button
                onClick={() => setActiveTab("paginas")}
                className={`px-6 py-4 text-sm font-medium transition-all duration-300 border-b-2 ${
                  activeTab === "paginas"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Páginas <span className="ml-2 text-xs bg-muted px-2 py-1 rounded-full">{pageResults.length}</span>
              </button>
            </div>

            <button className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-muted rounded transition-colors duration-300">
              <Filter className="h-4 w-4" />
              Filtros Avançados
            </button>
          </div>
        </div>
      </section>

      {/* Filters Bar */}
      <section className="border-b border-border/30 bg-muted/30 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <select className="px-4 py-2 text-sm bg-card border border-border/30 rounded outline-none focus:ring-2 focus:ring-primary transition-all">
              <option>Todas as Categorias</option>
              <option>Política</option>
              <option>Economia</option>
              <option>Cultura</option>
              <option>Sociedade</option>
              <option>Desporto</option>
            </select>
            <select className="px-4 py-2 text-sm bg-card border border-border/30 rounded outline-none focus:ring-2 focus:ring-primary transition-all">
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
            <select className="px-4 py-2 text-sm bg-card border border-border/30 rounded outline-none focus:ring-2 focus:ring-primary transition-all">
              <option>Todos os Autores</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {filteredResults.length > 0 ? (
              filteredResults.map((result, index) => {
                const isThird = index === 2;
                return (
                  <div key={index}>
                    {result.type === "artigo" && (
                      <Link
                        to={`/artigo/${result.slug}`}
                        className="group flex gap-6 border-b border-border/20 pb-6 hover:bg-muted/40 transition-all duration-300 px-4 py-3 -mx-4 rounded"
                      >
                        <div className="shrink-0">
                          <ImageWithFallback
                            src={result.imageUrl}
                            alt={result.title}
                            className="h-28 w-28 object-cover rounded shadow-sm group-hover:shadow-md transition-shadow"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                              Artigo
                            </span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-primary font-medium">{result.category}</span>
                          </div>
                          <h3 className="text-lg font-medium leading-tight group-hover:text-primary transition-colors duration-300 mb-2">
                            {result.title}
                          </h3>
                          <p
                            className="text-sm text-muted-foreground line-clamp-2 mb-3"
                            dangerouslySetInnerHTML={{ __html: result.excerpt }}
                          />
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              <span>{result.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              <time>{result.date}</time>
                            </div>
                          </div>
                        </div>
                      </Link>
                    )}

                    {result.type === "edicao" && (
                      <Link
                        to={`/edicao/${result.id}`}
                        className="group flex gap-6 border-b border-border/20 pb-6 hover:bg-muted/40 transition-all duration-300 px-4 py-3 -mx-4 rounded"
                      >
                        <div className="shrink-0">
                          <ImageWithFallback
                            src={result.coverUrl}
                            alt={result.title}
                            className="h-36 w-28 object-cover rounded shadow-sm group-hover:shadow-md transition-shadow"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <BookOpen className="h-4 w-4 text-muted-foreground" />
                            <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                              Edição Histórica
                            </span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground font-medium">Nº {result.issueNumber}</span>
                          </div>
                          <h3 className="text-lg font-medium leading-tight group-hover:text-primary transition-colors duration-300 mb-2">
                            {result.title}
                          </h3>
                          <p
                            className="text-sm text-muted-foreground line-clamp-2 mb-3"
                            dangerouslySetInnerHTML={{ __html: result.excerpt }}
                          />
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <time>{result.date}</time>
                          </div>
                        </div>
                      </Link>
                    )}

                    {result.type === "pagina" && (
                      <Link
                        to={`/leitor/${result.editionId}?page=${result.pageNumber}`}
                        className="group flex gap-6 border-b border-border/20 pb-6 hover:bg-muted/40 transition-all duration-300 px-4 py-3 -mx-4 rounded"
                      >
                        <div className="shrink-0">
                          <ImageWithFallback
                            src={result.coverUrl}
                            alt={result.title}
                            className="h-36 w-28 object-cover rounded shadow-sm group-hover:shadow-md transition-shadow"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <File className="h-4 w-4 text-muted-foreground" />
                            <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                              Página Digitalizada
                            </span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground font-medium">
                              Página {result.pageNumber}
                            </span>
                          </div>
                          <h3 className="text-lg font-medium leading-tight group-hover:text-primary transition-colors duration-300 mb-2">
                            {result.title}
                          </h3>
                          <p
                            className="text-sm text-muted-foreground line-clamp-2"
                            dangerouslySetInnerHTML={{ __html: result.excerpt }}
                          />
                        </div>
                      </Link>
                    )}

                    {isThird && (
                      <div className="my-8 py-6 border-y border-border/10">
                        <AdSpace type="in-feed" />
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="py-12 text-center">
                <p className="text-lg text-muted-foreground">Nenhum resultado encontrado</p>
                <p className="text-sm text-muted-foreground mt-2">Tente com termos de pesquisa diferentes</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {filteredResults.length > 0 && (
            <div className="mt-16 flex items-center justify-center gap-2">
              <button className="px-4 py-2 bg-card border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm font-medium">
                Anterior
              </button>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded font-medium">1</button>
              <button className="px-4 py-2 bg-card border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm font-medium">
                2
              </button>
              <button className="px-4 py-2 bg-card border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm font-medium">
                3
              </button>
              <button className="px-4 py-2 bg-card border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm font-medium">
                Próxima
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
