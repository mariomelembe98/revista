import { Link } from "react-router";
import {BookOpen, Download, Calendar, Hash, Tag, ArrowRight, Share2} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { EditionCard } from "../components/EditionCard";

export function EditionPage() {
  const edition = {
    coverUrl: "https://images.unsplash.com/photo-1755071305334-0b46a3c40700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    issueNumber: 891,
    date: "Novembro 1992",
    fullDate: "25 de Novembro de 1992",
    title: "Caminhos da Paz",
    description:
      "Esta edição histórica marca um momento decisivo na história de Moçambique. Documentamos os acordos de paz assinados em Roma que puseram fim a dezesseis anos de guerra civil. Esta revista preserva testemunhos, análises e esperanças de um país que se prepara para reconstruir e reconciliar.",
  };

  const tableOfContents = [
    { title: "Editorial: Uma Nova Era", page: 3 },
    { title: "Os Acordos de Roma: Cronologia Completa", page: 8 },
    { title: "Vozes da Paz: Testemunhos de Moçambicanos", page: 16 },
    { title: "Análise: Os Desafios da Reconciliação", page: 24 },
    { title: "Fotorreportagem: Rostos da Esperança", page: 32 },
    { title: "Economia: Perspectivas para a Reconstrução", page: 42 },
    { title: "Internacional: Reacções ao Acordo de Paz", page: 48 },
    { title: "Cultura: Arte em Tempos de Mudança", page: 54 },
  ];

  const topics = [
    "Acordo de Paz",
    "Reconciliação Nacional",
    "Guerra Civil",
    "Política",
    "História",
    "Reconstrução",
  ];

  const relatedEditions = [
    {
      id: "1992-10",
      coverUrl: "https://images.unsplash.com/photo-1584448141569-69f342da535c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 889,
      date: "Outubro 1992",
      title: "Esperança no Horizonte",
      description: "As negociações finais em Roma e expectativas de paz.",
    },
    {
      id: "1992-12",
      coverUrl: "https://images.unsplash.com/photo-1706927780109-38438d9b3954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 893,
      date: "Dezembro 1992",
      title: "Primeiros Passos da Paz",
      description: "Implementação inicial dos acordos e reações populares.",
    },
    {
      id: "1993-06",
      coverUrl: "https://images.unsplash.com/photo-1707542989144-3fad4049c9d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
      issueNumber: 907,
      date: "Junho 1993",
      title: "Seis Meses de Paz",
      description: "Balanço do primeiro semestre pós-guerra e desafios da desmobilização.",
    },
  ];

  return (
    <div className="bg-background">
      {/* Edition Header - Collectible Design */}
      <section className="border-b border-border/50 bg-gradient-to-b from-muted/50 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Cover Image - Featured */}
            <div className="lg:col-span-1">
              <div className="flex justify-center lg:justify-start">
                <div className="w-full max-w-xs">
                  <div className="aspect-[3/4] overflow-hidden bg-muted shadow-2xl rounded-sm hover:shadow-3xl transition-shadow duration-500">
                    <ImageWithFallback
                      src={edition.coverUrl}
                      alt={`Revista Tempo - Edição ${edition.issueNumber}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground text-center uppercase tracking-widest">
                    Edição Histórica • {edition.date}
                  </p>
                </div>
              </div>
            </div>

            {/* Edition Details - Premium Info */}
            <div className="lg:col-span-2 flex flex-col justify-center">
              <div className="mb-6 inline-flex w-fit">
                <span className="inline-block bg-primary/10 border border-primary/30 px-4 py-2 text-xs uppercase tracking-wider text-primary font-medium rounded-full">
                  Arquivo Digitalizado
                </span>
              </div>

              <h1 className="text-5xl leading-tight tracking-tight mb-4">{edition.title}</h1>

              {/* Metadata with Icons */}
              <div className="mb-8 space-y-4">
                <div className="flex items-center gap-4">
                  <Hash className="h-5 w-5 text-primary/60" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Número da Edição</p>
                    <p className="text-lg font-medium">{edition.issueNumber}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Calendar className="h-5 w-5 text-primary/60" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Data de Publicação</p>
                    <p className="text-lg font-medium">{edition.fullDate}</p>
                  </div>
                </div>
              </div>

              <p className="text-lg leading-relaxed text-muted-foreground mb-8">
                {edition.description}
              </p>

              {/* Action Buttons - Enhanced */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/leitor/1992-11"
                  className="flex items-center justify-center gap-3 bg-primary px-8 py-3 text-primary-foreground hover:bg-primary/90 transition-all duration-300 rounded font-medium group"
                >
                  <BookOpen className="h-5 w-5" />
                  Ler Online
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="flex items-center justify-center gap-3 border-2 border-border px-8 py-3 hover:bg-muted transition-all duration-300 rounded font-medium group">
                  <Download className="h-5 w-5" />
                  Descarregar PDF
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">(12.5 MB)</span>
                </button>
                <button className="flex items-center justify-center gap-2 border border-border/30 px-4 py-3 hover:bg-muted transition-colors duration-300 rounded">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>

              {/* Topics/Tags */}
              <div>
                <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Tag className="h-4 w-4" />
                  <span>Temas Principais</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="bg-secondary text-secondary-foreground px-3 py-1 text-xs rounded hover:bg-secondary/80 transition-colors duration-300 cursor-pointer"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents - Editorial Style */}
      <section className="border-b border-border/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-2 text-2xl tracking-tight">Índice</h2>
          <p className="text-muted-foreground mb-8">Conteúdo desta edição</p>

          <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
            {tableOfContents.map((item, index) => (
              <div
                key={index}
                className="flex items-baseline justify-between gap-4 py-3 px-4 hover:bg-muted/50 rounded transition-colors duration-300 cursor-pointer group"
              >
                <span className="flex-1 group-hover:text-primary transition-colors duration-300">{item.title}</span>
                <span className="text-sm text-muted-foreground shrink-0">pág. {item.page}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Metadata */}
      <section className="border-b border-border/50 bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl tracking-tight">Informação Técnica</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-background px-6 py-4 rounded border border-border/30">
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground font-medium">
                Número da Edição
              </h3>
              <p className="text-lg font-medium">Nº {edition.issueNumber}</p>
            </div>
            <div className="bg-background px-6 py-4 rounded border border-border/30">
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground font-medium">
                Data de Publicação
              </h3>
              <p className="text-lg font-medium">{edition.fullDate}</p>
            </div>
            <div className="bg-background px-6 py-4 rounded border border-border/30">
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground font-medium">
                Páginas
              </h3>
              <p className="text-lg font-medium">64 páginas</p>
            </div>
            <div className="bg-background px-6 py-4 rounded border border-border/30">
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground font-medium">
                Formato Digital
              </h3>
              <p className="text-lg font-medium">PDF (12.5 MB)</p>
            </div>
            <div className="bg-background px-6 py-4 rounded border border-border/30">
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground font-medium">
                Digitalização
              </h3>
              <p className="text-lg font-medium">Março 2024</p>
            </div>
            <div className="bg-background px-6 py-4 rounded border border-border/30">
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground font-medium">
                Qualidade
              </h3>
              <p className="text-lg font-medium">Alta resolução (300 DPI)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Editions */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl tracking-tight mb-2">Edições Relacionadas</h2>
            <p className="text-muted-foreground">Outras edições do mesmo período histórico</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4">
            {relatedEditions.map((relatedEdition) => (
              <EditionCard key={relatedEdition.id} {...relatedEdition} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
