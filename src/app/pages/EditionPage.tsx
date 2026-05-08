import { Link } from "react-router";
import { BookOpen, Download, Calendar, Hash, Tag } from "lucide-react";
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
      {/* Edition Header */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Cover Image */}
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <div className="aspect-[3/4] overflow-hidden bg-muted shadow-2xl">
                  <ImageWithFallback
                    src={edition.coverUrl}
                    alt={`Revista Tempo - Edição ${edition.issueNumber}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Edition Details */}
            <div className="flex flex-col justify-center">
              <div className="mb-6">
                <span className="inline-block bg-primary px-3 py-1 text-xs uppercase tracking-wider text-primary-foreground">
                  Edição Histórica
                </span>
              </div>

              <h1 className="text-4xl leading-tight">{edition.title}</h1>

              <div className="mt-6 flex flex-col gap-3 text-sm">
                <div className="flex items-center gap-3">
                  <Hash className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">Edição Nº</span>
                  <span>{edition.issueNumber}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">Publicação</span>
                  <span>{edition.fullDate}</span>
                </div>
              </div>

              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {edition.description}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <Link
                  to="/leitor/1992-11"
                  className="flex items-center gap-2 bg-primary px-6 py-3 text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <BookOpen className="h-5 w-5" />
                  Ler Online
                </Link>
                <button className="flex items-center gap-2 border border-border px-6 py-3 hover:bg-secondary transition-colors">
                  <Download className="h-5 w-5" />
                  Descarregar PDF
                </button>
              </div>

              {/* Topics */}
              <div className="mt-8">
                <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <Tag className="h-4 w-4" />
                  <span>Temas Principais</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="bg-secondary px-3 py-1 text-xs text-secondary-foreground"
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

      {/* Table of Contents */}
      <section className="border-b border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl">Índice</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {tableOfContents.map((item, index) => (
              <div
                key={index}
                className="flex items-baseline justify-between border-b border-border pb-3 hover:border-primary transition-colors cursor-pointer"
              >
                <span className="flex-1">{item.title}</span>
                <span className="ml-4 text-sm text-muted-foreground">pág. {item.page}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metadata */}
      <section className="border-b border-border bg-muted py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl">Informação Técnica</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                Edição
              </h3>
              <p>Nº {edition.issueNumber}</p>
            </div>
            <div>
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                Data de Publicação
              </h3>
              <p>{edition.fullDate}</p>
            </div>
            <div>
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                Páginas
              </h3>
              <p>64 páginas</p>
            </div>
            <div>
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                Formato Digital
              </h3>
              <p>PDF (12.5 MB)</p>
            </div>
            <div>
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                Digitalização
              </h3>
              <p>Março 2024</p>
            </div>
            <div>
              <h3 className="mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                Qualidade
              </h3>
              <p>Alta resolução (300 DPI)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Editions */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl">Edições Relacionadas</h2>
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
