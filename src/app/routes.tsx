import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { ArticlePage } from "./pages/ArticlePage";
import { ArchivePage } from "./pages/ArchivePage";
import { EditionPage } from "./pages/EditionPage";
import { ReaderPage } from "./pages/ReaderPage";
import { SearchPage } from "./pages/SearchPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { RootLayout } from "./layouts/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "artigo/:slug", Component: ArticlePage },
      { path: "arquivo", Component: ArchivePage },
      { path: "edicao/:id", Component: EditionPage },
      { path: "leitor/:id", Component: ReaderPage },
      { path: "pesquisa", Component: SearchPage },
      { path: "admin", Component: AdminDashboard },
    ],
  },
]);
