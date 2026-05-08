import { Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { CategoryLabel } from "../components/CategoryLabel";
import { ArticleCard } from "../components/ArticleCard";
import { NewsletterBlock } from "../components/NewsletterBlock";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ArticlePage() {
  const relatedArticles = [
    {
      slug: "economia-regional",
      title: "Investimento Estrangeiro Direto Cresce 15% em Moçambique",
      excerpt: "Analistas apontam melhorias no ambiente de negócios como factor chave.",
      category: "Economia",
      author: "Pedro Sitoe",
      date: "3 Mai 2026",
      imageUrl: "https://images.unsplash.com/photo-1590084700235-5e5b781e05b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
    {
      slug: "comercio-bilateral",
      title: "Moçambique e Portugal Assinam Acordo Comercial",
      excerpt: "Novo acordo visa facilitar comércio e investimento entre os dois países.",
      category: "Economia",
      author: "Isabel Macamo",
      date: "1 Mai 2026",
      imageUrl: "https://images.unsplash.com/photo-1609278495992-693a4889bfa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
    {
      slug: "agricultura-exportacao",
      title: "Exportações Agrícolas Atingem Recorde Histórico",
      excerpt: "Cajú e tabaco lideram crescimento das exportações do sector primário.",
      category: "Economia",
      author: "Manuel Chichava",
      date: "28 Abr 2026",
      imageUrl: "https://images.unsplash.com/photo-1554893814-598f52fca25e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    },
  ];

  return (
    <div className="bg-background">
      {/* Article Header */}
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <CategoryLabel category="Economia" variant="primary" />
        </div>

        <h1 className="text-5xl leading-tight">
          Moçambique Registra Crescimento Económico Acima das Expectativas
        </h1>

        <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
          Economia moçambicana surpreende analistas com crescimento de 5.2% no primeiro trimestre,
          impulsionada por exportações e investimento estrangeiro direto em sectores estratégicos.
        </p>

        <div className="mt-8 flex items-center gap-6 border-b border-t border-border py-6">
          <div className="flex-1">
            <p className="text-sm">Por <span className="text-primary">Marta Nhachungue</span></p>
            <time className="mt-1 block text-sm text-muted-foreground">5 de Maio de 2026</time>
          </div>
          <div className="flex gap-2">
            <button className="flex h-10 w-10 items-center justify-center hover:bg-secondary transition-colors">
              <Share2 className="h-5 w-5" />
            </button>
            <button className="flex h-10 w-10 items-center justify-center hover:bg-secondary transition-colors">
              <Facebook className="h-5 w-5" />
            </button>
            <button className="flex h-10 w-10 items-center justify-center hover:bg-secondary transition-colors">
              <Twitter className="h-5 w-5" />
            </button>
            <button className="flex h-10 w-10 items-center justify-center hover:bg-secondary transition-colors">
              <Linkedin className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Lead Image */}
        <div className="my-12">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1653558537727-e6d38b2ceecb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
            alt="Crescimento económico em Moçambique"
            className="w-full"
          />
          <p className="mt-3 text-sm text-muted-foreground">
            Mercado de Maputo: economia moçambicana mostra sinais de recuperação robusta
          </p>
        </div>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <p>
            MAPUTO — Os dados divulgados esta semana pelo Banco de Moçambique revelam que a economia
            nacional cresceu 5.2% no primeiro trimestre de 2026, superando as projeções de analistas
            que estimavam um crescimento de 4.5%. O desempenho marca o melhor resultado trimestral
            desde 2019 e consolida sinais de recuperação económica sustentada.
          </p>

          <p>
            O sector das exportações foi o principal motor deste crescimento, com destaque para as
            commodities energéticas e minerais. As exportações de gás natural liquefeito (GNL) da
            província de Cabo Delgado atingiram níveis recorde, enquanto o carvão mineral de Tete
            manteve forte procura no mercado internacional.
          </p>

          <blockquote className="my-8 border-l-4 border-primary bg-muted pl-6 pr-4 py-4 italic text-xl">
            "Estes números demonstram que as reformas estruturais implementadas nos últimos anos
            estão a dar frutos. Moçambique está no caminho certo para se tornar uma economia
            regional de referência."
          </blockquote>

          <p>
            Segundo Ernesto Tonela, economista-chefe do Instituto de Estudos Sociais e Económicos
            (IESE), "estes números demonstram que as reformas estruturais implementadas nos últimos
            anos estão a dar frutos. Moçambique está no caminho certo para se tornar uma economia
            regional de referência."
          </p>

          <p>
            O investimento estrangeiro direto (IED) também registou crescimento significativo, com
            entrada líquida de capitais superior a 800 milhões de dólares no período. Os sectores
            de energia renovável, agricultura e turismo foram os que mais atraíram investidores
            internacionais.
          </p>

          <p>
            No entanto, analistas alertam que o crescimento precisa de ser inclusivo. "É fundamental
            que este desempenho económico se traduza em melhorias concretas na vida das populações,
            especialmente nas zonas rurais onde a pobreza ainda é elevada," afirma Sandra Macie,
            investigadora especializada em desenvolvimento económico.
          </p>

          <p>
            O Governo moçambicano mantém a projeção de crescimento anual de 4.8% para 2026, mas
            alguns economistas sugerem que esta meta pode ser revista em alta caso o desempenho
            positivo se mantenha nos próximos trimestres.
          </p>

          <p>
            A inflação mantém-se controlada em 5.1%, dentro da meta estabelecida pelo banco central,
            o que contribui para a estabilidade macroeconómica e confiança dos investidores. O metical
            também tem mostrado valorização moderada face ao dólar, reflectindo a melhoria dos
            fundamentos económicos do país.
          </p>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-border bg-muted py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl">Artigos Relacionados</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {relatedArticles.map((article) => (
              <ArticleCard key={article.slug} {...article} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterBlock />
    </div>
  );
}
