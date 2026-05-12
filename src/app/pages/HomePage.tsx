import { Link } from "react-router";
import { CategoryLabel } from "../components/CategoryLabel";
import { NewsletterBlock } from "../components/NewsletterBlock";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArticleCard } from "../components/ArticleCard";
import { EditionCard } from "../components/EditionCard";
import { AdSpace } from "../components/AdSpace";
import {ArrowRight} from "lucide-react";

export function HomePage() {
  const mainFeatured = {
    slug: "economia-mocambique-2026",
    title: "Moçambique Registra Crescimento Económico Acima das Expectativas",
    summary: "Economia moçambicana surpreende analistas com crescimento de 5.2% no primeiro trimestre, impulsionada por exportações e investimento estrangeiro direto em sectores estratégicos.",
    category: "Economia",
    author: "Marta Nhachungue",
    date: "5 Mai 2026",
    imageUrl: "https://images.unsplash.com/photo-1653558537727-e6d38b2ceecb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
  };

  const secondaryNews = [
    {
      slug: "cultura-maputo",
      title: "Festival de Cinema de Maputo Celebra 30 Anos de História",
      category: "Cultura",
      author: "João Cossa",
      date: "4 Mai 2026",
    },
    {
      slug: "educacao-digital",
      title: "Escolas Rurais Recebem Primeira Biblioteca Digital",
      category: "Sociedade",
      author: "Sandra Macie",
      date: "3 Mai 2026",
    },
    {
      slug: "política-regional",
      title: "SADC Reúne em Maputo para Discutir Cooperação Regional",
      category: "Política",
      author: "Alberto Mangue",
      date: "2 Mai 2026",
    },
    {
      slug: "tecnologia-inovacao",
      title: "Startups Moçambicanas Atraem Investimento Internacional",
      category: "Tecnologia",
      author: "Telma Uamusse",
      date: "1 Mai 2026",
    },
  ];

  const newEditions = [
    {
      id: "2026-05",
      coverUrl: "https://images.unsplash.com/photo-1706927780053-5a4d8e429264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
      issueNumber: 2580,
      date: "Maio 2026",
      title: "O Futuro da Energia",
    },
    {
      id: "2026-04",
      coverUrl: "https://images.unsplash.com/photo-1706927780202-626675d746ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
      issueNumber: 2579,
      date: "Abril 2026",
      title: "Agricultura Sustentável",
    },
    {
      id: "2026-03",
      coverUrl: "https://images.unsplash.com/photo-1706927780109-38438d9b3954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=500",
      issueNumber: 2578,
      date: "Março 2026",
      title: "Educação Digital",
    },
  ];

  const latestNews = [
    {
      slug: "desporto-nacional",
      title: "Seleção Nacional Vence Eliminatória com Goleada Histórica",
      excerpt: "Mambas conquistam vitória importante rumo ao campeonato africano.",
      category: "Desporto",
      author: "Carlos Tembe",
      date: "30 Abr 2026",
      imageUrl: "https://images.unsplash.com/photo-1697383904770-d46f8d63b667?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
    {
      slug: "ambiente-conservacao",
      title: "Parque Nacional Regista Aumento de População de Elefantes",
      excerpt: "Esforços de conservação mostram resultados positivos na protecção da vida selvagem.",
      category: "Ambiente",
      author: "Inês Chissano",
      date: "29 Abr 2026",
      imageUrl: "https://images.unsplash.com/photo-1526998758291-f87c4c1a8fff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
    {
      slug: "saude-publica",
      title: "Nova Campanha de Vacinação Alcança Zonas Rurais",
      excerpt: "Programa ampliado chega a comunidades remotas em todo o país.",
      category: "Saúde",
      author: "Beatriz Nkomo",
      date: "28 Abr 2026",
      imageUrl: "https://images.unsplash.com/photo-1590084700235-5e5b781e05b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
    {
      slug: "comercio-internacional",
      title: "Exportações Batem Novo Recorde Mensal",
      excerpt: "Sector de exportação regista crescimento de 18% face ao ano anterior.",
      category: "Economia",
      author: "Fernando Bila",
      date: "27 Abr 2026",
      imageUrl: "https://images.unsplash.com/photo-1609278495992-693a4889bfa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
  ];

  const archiveEditions = [
    {
      id: "1975-01",
      coverUrl: "https://images.unsplash.com/photo-1706927780053-5a4d8e429264?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 1,
      date: "Janeiro 1975",
      title: "Independência e Esperança",
      description: "A primeira edição da Revista Tempo documenta os primeiros dias da independência nacional.",
    },
    {
      id: "1980-15",
      coverUrl: "https://images.unsplash.com/photo-1706927780202-626675d746ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 245,
      date: "Março 1980",
      title: "Desenvolvimento Rural",
      description: "Reportagem especial sobre cooperativas agrícolas e transformação do campo.",
    },
    {
      id: "1985-08",
      coverUrl: "https://images.unsplash.com/photo-1706927780109-38438d9b3954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 512,
      date: "Agosto 1985",
      title: "Educação e Futuro",
      description: "Década da educação: progressos e desafios no sistema educativo moçambicano.",
    },
    {
      id: "1992-11",
      coverUrl: "https://images.unsplash.com/photo-1755071305334-0b46a3c40700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 891,
      date: "Novembro 1992",
      title: "Caminhos da Paz",
      description: "Edição histórica sobre os acordos de paz e o fim da guerra civil.",
    },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section - Últimas Notícias */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8 border-b border-border pb-3">
            <h2 className="text-sm uppercase tracking-widest text-muted-foreground">Últimas Notícias</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Main Featured Article */}
            <div className="lg:col-span-2">
              <Link to={`/artigo/${mainFeatured.slug}`} className="group block">
                <div className="mb-4 aspect-[16/10] overflow-hidden bg-card">
                  <ImageWithFallback
                    src={mainFeatured.imageUrl}
                    alt={mainFeatured.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CategoryLabel category={mainFeatured.category} variant="primary" />
                <h1 className="mt-4 text-4xl leading-tight group-hover:text-primary transition-colors">
                  {mainFeatured.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  {mainFeatured.summary}
                </p>
                <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="text-foreground">{mainFeatured.author}</span>
                  <span>•</span>
                  <time>{mainFeatured.date}</time>
                </div>
              </Link>
            </div>

            {/* Secondary News Items */}
            <div className="space-y-6 border-l-0 lg:border-l lg:border-border lg:pl-8">
              {secondaryNews.map((news) => (
                <Link
                  key={news.slug}
                  to={`/artigo/${news.slug}`}
                  className="group block border-b border-border pb-6 last:border-b-0"
                >
                  <CategoryLabel category={news.category} />
                  <h3 className="mt-3 text-lg leading-tight group-hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{news.author}</span>
                    <span>•</span>
                    <time>{news.date}</time>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ad Space Below Hero */}
      <section className="bg-background py-8 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdSpace type="leaderboard" />
        </div>
      </section>

      {/* Novas Edições Section */}
      <section className="border-b border-border bg-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-border pb-3">
            <h2 className="text-2xl">Novas Edições</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {newEditions.map((edition) => (
              <div key={edition.id} className="group">
                <Link to={`/edicao/${edition.id}`} className="block">
                  <div className="aspect-[3/4] overflow-hidden bg-card shadow-lg">
                    <ImageWithFallback
                      src={edition.coverUrl}
                      alt={`Edição ${edition.issueNumber}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6">
                    <div className="flex items-baseline gap-2 text-sm text-muted-foreground">
                      <span className="uppercase tracking-wider">Nº {edition.issueNumber}</span>
                      <span>•</span>
                      <time>{edition.date}</time>
                    </div>
                    <h3 className="mt-2 text-xl group-hover:text-primary transition-colors">
                      {edition.title}
                    </h3>
                    <div className="mt-4">
                      <span className="inline-block border border-border px-6 py-2 text-sm hover:bg-card transition-colors">
                        Ler edição
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Actualidade Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-border pb-3">
            <h2 className="text-2xl">Actualidade</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {latestNews.map((article) => (
              <ArticleCard key={article.slug} {...article} />
            ))}
          </div>
        </div>
      </section>

      {/* Historical Archive Highlight - Prestigious Design */}
      <section className="bg-gradient-to-b from-background to-muted/30 py-20 border-b border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <div className="inline-block mb-4">
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Preservação Digital</span>
            </div>
            <h2 className="text-4xl tracking-tight">Arquivo Histórico</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Mais de 50 anos de jornalismo moçambicano preservado digitalmente, desde a independência até aos dias de hoje.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {archiveEditions.map((edition) => (
              <EditionCard key={edition.id} {...edition} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/arquivo"
              className="inline-flex items-center gap-3 bg-primary px-8 py-3 text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:gap-4"
            >
              <span>Explorar Todo o Arquivo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ad Space Between News Sections */}
      <section className="bg-background py-12 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AdSpace type="leaderboard" />
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterBlock />
    </div>
  );
}
