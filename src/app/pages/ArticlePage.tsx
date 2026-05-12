import {Share2, Facebook, Twitter, Linkedin, Clock, Bookmark} from "lucide-react";
import { CategoryLabel } from "../components/CategoryLabel";
import { ArticleCard } from "../components/ArticleCard";
import { NewsletterBlock } from "../components/NewsletterBlock";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { AdSpace } from "../components/AdSpace";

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
    <div className="bg-background lg:flex lg:justify-center">
      <div className="flex-1 max-w-7xl lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-8 border-r border-border/10">
          {/* Article Header - Editorial Premium */}
          <article className="px-4 sm:px-6 lg:px-8 py-16">
        {/* Pre-title */}
        <div className="mb-6 flex items-center gap-2">
          <CategoryLabel category="Economia" variant="primary" />
          <span className="text-xs text-muted-foreground">•</span>
          <span className="text-xs text-muted-foreground">5 de Maio de 2026</span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl leading-tight tracking-tight font-serif mb-6">
          Moçambique Regista Crescimento Económico Acima das Expectativas
        </h1>

        {/* Subtitle/Lead Paragraph */}
        <p className="text-xl text-muted-foreground leading-relaxed mb-8 font-light max-w-2xl">
          Economia moçambicana surpreende analistas com crescimento de 5.2% no primeiro trimestre,
          impulsionada por exportações e investimento estrangeiro direto em sectores estratégicos.
        </p>

        {/* Article Meta - Enhanced */}
        <div className="flex flex-col gap-6 sm:gap-8 py-8 border-t border-b border-border/30">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-muted" />
              <div>
                <p className="font-medium text-foreground">Marta Nhachungue</p>
                <p className="text-xs text-muted-foreground">Jornalista Sénior</p>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Leitura: 8 min</span>
              </div>
            </div>
          </div>

          {/* Share & Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Partilhar:</span>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-secondary rounded transition-colors duration-300" title="Partilhar">
                  <Share2 className="h-4 w-4" />
                </button>
                <button className="p-2 hover:bg-secondary rounded transition-colors duration-300" title="Facebook">
                  <Facebook className="h-4 w-4" />
                </button>
                <button className="p-2 hover:bg-secondary rounded transition-colors duration-300" title="Twitter">
                  <Twitter className="h-4 w-4" />
                </button>
                <button className="p-2 hover:bg-secondary rounded transition-colors duration-300" title="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </button>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-secondary rounded transition-colors duration-300">
              <Bookmark className="h-4 w-4" />
              <span className="text-sm">Guardar</span>
            </button>
          </div>
        </div>

        {/* Lead Image */}
        <div className="my-12">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1653558537727-e6d38b2ceecb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
            alt="Crescimento económico em Moçambique"
            className="w-full mb-4"
          />
          <p className="text-sm text-muted-foreground italic">
            Mercado de Maputo: economia moçambicana mostra sinais de recuperação robusta
          </p>
        </div>

        {/* Ad Space After Intro */}
        <div className="my-12 border-y border-border/30 py-8">
          <AdSpace type="leaderboard" />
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

          <blockquote className="my-8 border-l-4 border-primary bg-muted pl-6 pr-4 py-4 italic text-xl not-prose">
            <p className="m-0">
              "Estes números demonstram que as reformas estruturais implementadas nos últimos anos
              estão a dar frutos. Moçambique está no caminho certo para se tornar uma economia
              regional de referência."
            </p>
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

        {/* Ad Space Mid-article */}
        <div className="my-12">
          <AdSpace type="in-feed" />
        </div>
      </article>

      {/* Related Articles Section */}
      <section className="border-t border-border/50 bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl mb-2">Artigos Relacionados</h2>
            <p className="text-muted-foreground">Conteúdo relacionado nesta temática</p>
          </div>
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
  </div>
</div>
  );
}
