import { Link } from "react-router";
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Users,
  FolderOpen,
  Image,
  Settings,
  Eye,
  Edit,
  MoreVertical,
  TrendingUp,
  Plus,
} from "lucide-react";

export function AdminDashboard() {
  const stats = [
    { label: "Artigos Publicados", value: "1,247", icon: FileText, color: "bg-blue-500" },
    { label: "Edições no Arquivo", value: "2,567", icon: BookOpen, color: "bg-green-500" },
    { label: "Rascunhos", value: "34", icon: Edit, color: "bg-yellow-500" },
    { label: "Visualizações (Mês)", value: "156,892", icon: Eye, color: "bg-purple-500" },
  ];

  const recentArticles = [
    {
      title: "Moçambique Registra Crescimento Económico Acima das Expectativas",
      author: "Marta Nhachungue",
      category: "Economia",
      status: "Publicado",
      date: "5 Mai 2026",
      views: 3847,
    },
    {
      title: "Festival de Cinema de Maputo Celebra 30 Anos de História",
      author: "João Cossa",
      category: "Cultura",
      status: "Publicado",
      date: "4 Mai 2026",
      views: 1523,
    },
    {
      title: "Escolas Rurais Recebem Primeira Biblioteca Digital",
      author: "Sandra Macie",
      category: "Sociedade",
      status: "Publicado",
      date: "3 Mai 2026",
      views: 2165,
    },
    {
      title: "SADC Reúne em Maputo para Discutir Cooperação Regional",
      author: "Alberto Mangue",
      category: "Política",
      status: "Rascunho",
      date: "2 Mai 2026",
      views: 0,
    },
  ];

  const recentEditions = [
    {
      title: "50 Anos de Jornalismo",
      issueNumber: 2567,
      date: "Dezembro 2025",
      status: "Publicado",
      downloads: 1250,
    },
    {
      title: "Pandemia e Resiliência",
      issueNumber: 2389,
      date: "Maio 2020",
      status: "Publicado",
      downloads: 3456,
    },
    {
      title: "Economia Digital em Expansão",
      issueNumber: 2156,
      date: "Novembro 2015",
      status: "Publicado",
      downloads: 892,
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-sidebar text-sidebar-foreground">
        <div className="flex h-16 items-center border-b border-sidebar-border px-6">
          <h1 className="text-lg">Revista Tempo</h1>
        </div>

        <nav className="p-4">
          <div className="space-y-1">
            <Link
              to="/admin"
              className="flex items-center gap-3 rounded px-3 py-2 bg-sidebar-primary text-sidebar-primary-foreground"
            >
              <LayoutDashboard className="h-5 w-5" />
              <span className="text-sm">Dashboard</span>
            </Link>
            <Link
              to="/admin/artigos"
              className="flex items-center gap-3 rounded px-3 py-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <FileText className="h-5 w-5" />
              <span className="text-sm">Artigos</span>
            </Link>
            <Link
              to="/admin/edicoes"
              className="flex items-center gap-3 rounded px-3 py-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <BookOpen className="h-5 w-5" />
              <span className="text-sm">Edições</span>
            </Link>
            <Link
              to="/admin/autores"
              className="flex items-center gap-3 rounded px-3 py-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <Users className="h-5 w-5" />
              <span className="text-sm">Autores</span>
            </Link>
            <Link
              to="/admin/categorias"
              className="flex items-center gap-3 rounded px-3 py-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <FolderOpen className="h-5 w-5" />
              <span className="text-sm">Categorias</span>
            </Link>
            <Link
              to="/admin/media"
              className="flex items-center gap-3 rounded px-3 py-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <Image className="h-5 w-5" />
              <span className="text-sm">Media</span>
            </Link>
          </div>

          <div className="mt-8 border-t border-sidebar-border pt-4">
            <Link
              to="/admin/definicoes"
              className="flex items-center gap-3 rounded px-3 py-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <Settings className="h-5 w-5" />
              <span className="text-sm">Definições</span>
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="flex h-16 items-center justify-between px-8">
            <h1 className="text-2xl">Dashboard</h1>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Ver Site
              </Link>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="text-sm">AD</span>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="mt-2 text-3xl">{stat.value}</p>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded ${stat.color}`}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp className="h-3 w-3" />
                  <span>+12% vs mês anterior</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-8 flex gap-4">
            <button className="flex items-center gap-2 bg-primary px-6 py-3 text-primary-foreground hover:bg-primary/90 transition-colors">
              <Plus className="h-5 w-5" />
              Novo Artigo
            </button>
            <button className="flex items-center gap-2 border border-border px-6 py-3 hover:bg-secondary transition-colors">
              <Plus className="h-5 w-5" />
              Carregar Edição
            </button>
          </div>

          {/* Recent Articles Table */}
          <div className="mt-8 border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="text-lg">Artigos Recentes</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Título
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Autor
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Categoria
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Data
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Visualizações
                    </th>
                    <th className="px-6 py-3 text-right text-xs uppercase tracking-wider text-muted-foreground">
                      Acções
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentArticles.map((article, index) => (
                    <tr key={index} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="max-w-md truncate">{article.title}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {article.author}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-secondary px-2 py-1 text-xs">
                          {article.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-2 py-1 text-xs ${
                            article.status === "Publicado"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {article.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{article.date}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {article.views.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="hover:bg-muted p-2 rounded transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Editions */}
          <div className="mt-8 border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="text-lg">Edições Carregadas Recentemente</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border bg-muted">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Título
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Nº Edição
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Data
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-muted-foreground">
                      Downloads
                    </th>
                    <th className="px-6 py-3 text-right text-xs uppercase tracking-wider text-muted-foreground">
                      Acções
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentEditions.map((edition, index) => (
                    <tr key={index} className="hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4">{edition.title}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {edition.issueNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{edition.date}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-green-100 px-2 py-1 text-xs text-green-800">
                          {edition.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {edition.downloads.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="hover:bg-muted p-2 rounded transition-colors">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
