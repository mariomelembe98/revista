import {Search, Filter, Archive} from "lucide-react";
import { EditionCard } from "../components/EditionCard";
import { AdSpace } from "../components/AdSpace";
import { useState } from "react";

export function ArchivePage() {
  const [selectedDecade, setSelectedDecade] = useState<string>("todas");

  const decades = ["1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

  const editions = [
    {
      id: "1975-01",
      coverUrl: "https://images.unsplash.com/photo-1706927780053-5a4d8e429264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 1,
      date: "Janeiro 1975",
      title: "Independência e Esperança",
      description: "A primeira edição da Revista Tempo documenta os primeiros dias da independência nacional.",
    },
    {
      id: "1976-12",
      coverUrl: "https://images.unsplash.com/photo-1706927780202-626675d746ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 52,
      date: "Dezembro 1976",
      title: "Um Ano de Reconstrução",
      description: "Balanço do primeiro ano completo de independência e desafios da construção nacional.",
    },
    {
      id: "1980-15",
      coverUrl: "https://images.unsplash.com/photo-1706927780109-38438d9b3954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 245,
      date: "Março 1980",
      title: "Desenvolvimento Rural",
      description: "Reportagem especial sobre cooperativas agrícolas e transformação do campo.",
    },
    {
      id: "1985-08",
      coverUrl: "https://images.unsplash.com/photo-1755071305334-0b46a3c40700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 512,
      date: "Agosto 1985",
      title: "Educação e Futuro",
      description: "Década da educação: progressos e desafios no sistema educativo moçambicano.",
    },
    {
      id: "1992-11",
      coverUrl: "https://images.unsplash.com/photo-1584448141569-69f342da535c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 891,
      date: "Novembro 1992",
      title: "Caminhos da Paz",
      description: "Edição histórica sobre os acordos de paz e o fim da guerra civil.",
    },
    {
      id: "1995-06",
      coverUrl: "https://images.unsplash.com/photo-1707542989144-3fad4049c9d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 1024,
      date: "Junho 1995",
      title: "Primeiras Eleições Democráticas",
      description: "Cobertura especial das primeiras eleições multipartidárias do país.",
    },
    {
      id: "2000-01",
      coverUrl: "https://images.unsplash.com/photo-1707542989147-9778850ca4a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 1340,
      date: "Janeiro 2000",
      title: "Novo Milénio, Novos Desafios",
      description: "Reflexões sobre o século XXI e perspectivas para o desenvolvimento de Moçambique.",
    },
    {
      id: "2005-09",
      coverUrl: "https://images.unsplash.com/photo-1569254105483-3927aec30cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 1678,
      date: "Setembro 2005",
      title: "30 Anos de Independência",
      description: "Edição comemorativa dos 30 anos da independência nacional.",
    },
    {
      id: "2010-03",
      coverUrl: "https://images.unsplash.com/photo-1765074495234-2154f56d0191?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 1923,
      date: "Março 2010",
      title: "Descobertas de Gás Natural",
      description: "As descobertas de gás em Cabo Delgado e suas implicações para o futuro do país.",
    },
    {
      id: "2015-11",
      coverUrl: "https://images.unsplash.com/photo-1755798322124-b00e2721cab7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 2156,
      date: "Novembro 2015",
      title: "Economia Digital em Expansão",
      description: "Como a tecnologia móvel está transformando o comércio e os serviços em Moçambique.",
    },
    {
      id: "2020-05",
      coverUrl: "https://images.unsplash.com/photo-1764901530623-c24ef5f9efe4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 2389,
      date: "Maio 2020",
      title: "Pandemia e Resiliência",
      description: "Moçambique enfrenta a pandemia global de COVID-19.",
    },
    {
      id: "2025-12",
      coverUrl: "https://images.unsplash.com/photo-1706927780053-5a4d8e429264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 2567,
      date: "Dezembro 2025",
      title: "50 Anos de Jornalismo",
      description: "Edição especial celebrando cinco décadas de jornalismo independente moçambicano.",
    },
  ];

  return (
    <div className="bg-background">
      {/* Page Header - Premium Archive */}
      <section className="border-b border-border/50 bg-gradient-to-b from-muted/50 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2">
              <Archive className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Preservação Digital</span>
            </div>
          </div>

          <h1 className="text-5xl tracking-tight mb-6">Arquivo Histórico</h1>

          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Explore mais de 50 anos de história moçambicana através das páginas da Revista Tempo.
            Um arquivo digital que preserva a memória jornalística desde a independência até aos dias de hoje.
          </p>
        </div>
      </section>

      {/* Search and Filters - Modern */}
      <section className="border-b border-border/50 bg-card py-8 sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Pesquisar por título, tema, ano ou número de edição..."
                  className="w-full bg-background px-12 py-3 outline-none focus:ring-2 focus:ring-primary rounded transition-all duration-300"
                />
                <Filter className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
              </div>
            </div>

            {/* Decade Filter - Enhanced */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedDecade("todas")}
                className={`px-4 py-2 text-sm font-medium rounded transition-all duration-300 flex items-center gap-2 ${
                  selectedDecade === "todas"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-background border border-border/30 hover:border-border hover:bg-muted"
                }`}
              >
                <span>Todas as Décadas</span>
              </button>
              {decades.map((decade) => (
                <button
                  key={decade}
                  onClick={() => setSelectedDecade(decade)}
                  className={`px-4 py-2 text-sm font-medium rounded transition-all duration-300 ${
                    selectedDecade === decade
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-background border border-border/30 hover:border-border hover:bg-muted"
                  }`}
                >
                  {decade}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection - Prestige Design */}
      <section className="border-b border-border/50 bg-gradient-to-b from-background via-muted/10 to-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-1 w-12 bg-accent/60" />
            <h2 className="text-2xl tracking-tight">Colecção Histórica em Destaque</h2>
          </div>

          <p className="text-muted-foreground mb-8 max-w-2xl">
            Independência de Moçambique — Edições históricas que documentam os primeiros anos da independência nacional (1975-1980)
          </p>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
            {editions.slice(0, 5).map((edition) => (
              <EditionCard key={edition.id} {...edition} />
            ))}
          </div>
        </div>
      </section>

      {/* Ad Space between archive sections */}
      <section className="bg-background py-8 border-b border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdSpace type="leaderboard" />
        </div>
      </section>

      {/* All Editions Grid - Organized */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-2xl tracking-tight mb-2">Todas as Edições</h2>
              <p className="text-sm text-muted-foreground">Navegue pelo arquivo completo</p>
            </div>
            <p className="text-sm text-muted-foreground bg-muted px-4 py-2 rounded">
              {editions.length} edições disponíveis
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {editions.map((edition) => (
              <EditionCard key={edition.id} {...edition} />
            ))}
          </div>

          {/* Ad Space after several results */}
          <div className="mt-16 py-8 border-y border-border/30">
            <AdSpace type="leaderboard" />
          </div>

          {/* Pagination - Modern Style */}
          <div className="mt-16 flex items-center justify-center gap-2">
            <button className="px-4 py-2 bg-background border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm">
              Anterior
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded font-medium">1</button>
            <button className="px-4 py-2 bg-background border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm">
              2
            </button>
            <button className="px-4 py-2 bg-background border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm">
              3
            </button>
            <span className="px-2 text-muted-foreground">…</span>
            <button className="px-4 py-2 bg-background border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm">
              12
            </button>
            <button className="px-4 py-2 bg-background border border-border/30 hover:bg-muted rounded transition-all duration-300 text-sm">
              Próxima
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
