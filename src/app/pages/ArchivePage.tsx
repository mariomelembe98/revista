import { Search, Filter } from "lucide-react";
import { EditionCard } from "../components/EditionCard";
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
      {/* Page Header */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl">Arquivo Histórico</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Explore mais de 50 anos de história moçambicana através das páginas da Revista Tempo.
            Um arquivo digital que preserva a memória do nosso jornalismo independente desde 1970.
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="border-b border-border bg-muted py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Pesquisar por título, tema, ano ou número de edição..."
                  className="w-full bg-card px-12 py-3 outline-none focus:ring-2 focus:ring-primary"
                />
                <Filter className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedDecade("todas")}
              className={`px-4 py-2 text-sm transition-colors ${
                selectedDecade === "todas"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card hover:bg-secondary"
              }`}
            >
              Todas as Décadas
            </button>
            {decades.map((decade) => (
              <button
                key={decade}
                onClick={() => setSelectedDecade(decade)}
                className={`px-4 py-2 text-sm transition-colors ${
                  selectedDecade === decade
                    ? "bg-primary text-primary-foreground"
                    : "bg-card hover:bg-secondary"
                }`}
              >
                {decade}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="border-b border-border bg-accent/10 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-1 w-12 bg-accent" />
            <h2 className="text-2xl">Colecção em Destaque: Independência de Moçambique</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            Edições históricas que documentam os primeiros anos da independência nacional (1975-1980)
          </p>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
            {editions.slice(0, 5).map((edition) => (
              <EditionCard key={edition.id} {...edition} />
            ))}
          </div>
        </div>
      </section>

      {/* All Editions Grid */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl">Todas as Edições</h2>
            <p className="text-sm text-muted-foreground">{editions.length} edições encontradas</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {editions.map((edition) => (
              <EditionCard key={edition.id} {...edition} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex items-center justify-center gap-2">
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors">
              Anterior
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground">1</button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors">2</button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors">3</button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors">...</button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors">12</button>
            <button className="px-4 py-2 bg-card hover:bg-secondary transition-colors">
              Próxima
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
