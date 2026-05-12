import { Link } from "react-router";
import { Search, Menu, X, ChevronDown, Trophy } from "lucide-react";
import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const mainNavItems = [
  { label: "Início", href: "/" },
  { label: "Actualidade", href: "/artigo/actualidade" },
  { label: "Revista Actual", href: "/edicao/atual" },
  { label: "Desporto", href: "#", isMega: true },
  { label: "Arquivo Histórico", href: "/arquivo" },
  { label: "Opinião", href: "/artigo/opiniao" },
  { label: "Cultura", href: "/artigo/cultura" },
];

const sportSubcategories = [
  "Todos",
  "Basquetebol",
  "Futebol",
  "Padel",
  "Torneio de Abertura 2026",
  "Torneio Reentrè do Play",
  "Padel Coop",
];

const megaMenuArticles = [
  {
    id: 1,
    title: "LMB vai às “urnas” em Junho",
    date: "Maio 11, 2026",
    category: "Desporto",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    title: "PSG ELIMINA BAYERN E VOLTA A CARIMBAR PRESENÇA NA FINAL DA LIGA DOS CAMPEÕES",
    date: "Maio 7, 2026",
    category: "Desporto",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 3,
    title: "MBAPPÉ SOB PRESSÃO: PETIÇÕES E O DESAFIO DE JOGAR NO MAIOR CLUBE DO MUNDO",
    date: "Maio 6, 2026",
    category: "Desporto",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 4,
    title: "Duplas nacionais conquistam circuito regional",
    date: "Maio 6, 2026",
    category: "Desporto",
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80&w=400",
  },
];

function MegaMenuContent() {
  return (
    <div className="flex w-[1100px] max-w-[95vw] gap-0 bg-white shadow-xl ring-1 ring-black/5">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-100 bg-gray-50/50 p-6">
        <nav className="flex flex-col gap-2">
          {sportSubcategories.map((sub) => (
            <Link
              key={sub}
              to={`/pesquisa?q=${sub}`}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                sub === "Todos" ? "text-sky-500" : "text-gray-600"
              } text-right`}
            >
              {sub}
            </Link>
          ))}
        </nav>
      </div>

      {/* Articles Grid */}
      <div className="flex-1 p-8">
        <div className="grid grid-cols-4 gap-6">
          {megaMenuArticles.map((article) => (
            <Link key={article.id} to={`/artigo/${article.id}`} className="group flex flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 bg-black/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {article.category}
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="text-[13px] font-bold leading-tight uppercase group-hover:text-primary transition-colors line-clamp-3">
                  {article.title}
                </h4>
                <span className="text-[11px] text-gray-400">
                  {article.date}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="mt-8 flex gap-2">
          <button className="flex h-9 w-9 items-center justify-center border border-gray-200 text-gray-400 hover:border-primary hover:text-primary transition-colors">
            <span className="sr-only">Anterior</span>
            <ChevronDown className="h-4 w-4 rotate-90" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center border border-gray-200 text-gray-400 hover:border-primary hover:text-primary transition-colors">
            <span className="sr-only">Próximo</span>
            <ChevronDown className="h-4 w-4 -rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [showStickyHeader, setShowStickyHeader] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setShowStickyHeader(true);
      } else {
        setShowStickyHeader(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Main Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <Link to="/" className="flex flex-shrink-0 items-center gap-4">
              <img 
                src="https://revista.tempo.co.mz/wp-content/uploads/1_COR.png" 
                alt="Revista Tempo" 
                className="h-12 w-auto object-contain"
              />
            </Link>

            <div className="flex flex-1 items-center justify-center">
              <nav className="hidden items-center gap-4 lg:flex">
                <NavigationMenu>
                  <NavigationMenuList className="gap-1">
                    {mainNavItems.map((item) => (
                      <NavigationMenuItem key={item.label}>
                        {item.isMega ? (
                          <>
                            <NavigationMenuTrigger className="bg-transparent hover:bg-transparent data-[state=open]:bg-transparent px-2 py-1.5 text-sm font-semibold">
                              {item.label}
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                              <MegaMenuContent />
                            </NavigationMenuContent>
                          </>
                        ) : (
                          <Link to={item.href} className="text-sm font-semibold hover:text-primary transition-colors px-2 py-1.5">
                            {item.label}
                          </Link>
                        )}
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </nav>
            </div>

            <div className="flex flex-shrink-0 items-center gap-2">
              <Link
                to="/pesquisa"
                className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-secondary transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4 text-foreground" />
              </Link>

              {/* Mobile Menu Toggle */}
              <div className="lg:hidden">
                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-secondary transition-colors cursor-pointer">
                      <Menu className="h-5 w-5" />
                    </button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-[300px] p-0">
                    <SheetHeader className="border-b p-6 text-left">
                      <SheetTitle>
                        <img 
                          src="https://revista.tempo.co.mz/wp-content/uploads/1_COR.png" 
                          alt="Revista Tempo" 
                          className="h-8 w-auto"
                        />
                      </SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-col py-4">
                      {mainNavItems.map((item) => (
                        item.isMega ? (
                          /* Mobile Accordion for Desporto */
                          <Accordion key={item.label} type="single" collapsible className="w-full">
                            <AccordionItem value="desporto" className="border-none">
                              <AccordionTrigger className="px-6 py-3 text-lg font-medium hover:bg-accent hover:text-primary transition-colors hover:no-underline">
                                {item.label}
                              </AccordionTrigger>
                              <AccordionContent className="bg-muted/50 px-6 py-2">
                                <div className="grid grid-cols-1 gap-1 py-2">
                                  {sportSubcategories.map((sub) => (
                                    <Link
                                      key={sub}
                                      to={`/pesquisa?q=${sub}`}
                                      className="py-2 text-sm text-muted-foreground hover:text-primary"
                                      onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                      {sub}
                                    </Link>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        ) : (
                          <Link
                            key={item.label}
                            to={item.href}
                            className="px-6 py-3 text-lg font-medium hover:bg-accent hover:text-primary transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        )
                      ))}
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Header */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-border bg-card shadow-md transition-transform duration-300 ${
          showStickyHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex flex-shrink-0 items-center gap-3">
              <img 
                src="https://revista.tempo.co.mz/wp-content/uploads/1_COR.png" 
                alt="Revista Tempo" 
                className="h-8 w-auto object-contain"
              />
            </Link>

            <div className="flex flex-1 items-center justify-center">
              <nav className="hidden items-center gap-2 lg:flex">
                <NavigationMenu>
                  <NavigationMenuList className="gap-1">
                    {mainNavItems.map((item) => (
                      <NavigationMenuItem key={item.label}>
                        {item.isMega ? (
                          <>
                            <NavigationMenuTrigger className="bg-transparent hover:bg-transparent data-[state=open]:bg-transparent px-2 py-1.5 text-sm font-semibold">
                              {item.label}
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                              <MegaMenuContent />
                            </NavigationMenuContent>
                          </>
                        ) : (
                          <Link to={item.href} className="text-sm font-semibold hover:text-primary transition-colors px-2 py-1.5">
                            {item.label}
                          </Link>
                        )}
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </nav>
            </div>

            <div className="flex flex-shrink-0 items-center gap-2">
              <Link
                to="/pesquisa"
                className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-secondary transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4 text-foreground" />
              </Link>

              {/* Mobile Menu Toggle for Sticky Header */}
              <div className="lg:hidden">
                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <button className="flex h-10 w-10 items-center justify-center rounded hover:bg-secondary transition-colors cursor-pointer">
                      <Menu className="h-6 w-6" />
                    </button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-[300px] p-0">
                    <SheetHeader className="border-b p-6 text-left">
                      <SheetTitle>
                        <img 
                          src="https://revista.tempo.co.mz/wp-content/uploads/1_COR.png" 
                          alt="Revista Tempo" 
                          className="h-8 w-auto"
                        />
                      </SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-col py-4">
                      {mainNavItems.map((item) => (
                        item.isMega ? (
                          /* Mobile Accordion for Desporto */
                          <Accordion key={item.label} type="single" collapsible className="w-full">
                            <AccordionItem value="desporto" className="border-none">
                              <AccordionTrigger className="px-6 py-3 text-lg font-medium hover:bg-accent hover:text-primary transition-colors hover:no-underline">
                                {item.label}
                              </AccordionTrigger>
                              <AccordionContent className="bg-muted/50 px-6 py-2">
                                <div className="grid grid-cols-1 gap-1 py-2">
                                  {sportSubcategories.map((sub) => (
                                    <Link
                                      key={sub}
                                      to={`/pesquisa?q=${sub}`}
                                      className="py-2 text-sm text-muted-foreground hover:text-primary"
                                      onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                      {sub}
                                    </Link>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        ) : (
                          <Link
                            key={item.label}
                            to={item.href}
                            className="px-6 py-3 text-lg font-medium hover:bg-accent hover:text-primary transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        )
                      ))}
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
