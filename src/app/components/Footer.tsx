import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center mb-12 border-b border-border pb-12">
          <Link to="/">
            <img 
              src="https://revista.tempo.co.mz/wp-content/uploads/1_COR.png" 
              alt="Revista Tempo" 
              className="h-16 w-auto grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all"
            />
          </Link>
          <p className="mt-4 text-sm text-muted-foreground text-center max-w-md">
            Jornalismo independente e memória histórica de Moçambique. Fundada em 1970.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-sm uppercase tracking-wider text-foreground">Sobre</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sobre" className="text-sm text-muted-foreground hover:text-primary">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link to="/equipa" className="text-sm text-muted-foreground hover:text-primary">
                  Equipa Editorial
                </Link>
              </li>
              <li>
                <Link to="/historia" className="text-sm text-muted-foreground hover:text-primary">
                  Nossa História
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm uppercase tracking-wider text-foreground">Arquivo</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/arquivo" className="text-sm text-muted-foreground hover:text-primary">
                  Explorar Arquivo
                </Link>
              </li>
              <li>
                <Link to="/coleccoes" className="text-sm text-muted-foreground hover:text-primary">
                  Colecções Especiais
                </Link>
              </li>
              <li>
                <Link to="/contribuir" className="text-sm text-muted-foreground hover:text-primary">
                  Contribuir
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm uppercase tracking-wider text-foreground">Contacto</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:redacao@revistatempo.co.mz" className="text-sm text-muted-foreground hover:text-primary">
                  Redacção
                </a>
              </li>
              <li>
                <a href="mailto:arquivo@revistatempo.co.mz" className="text-sm text-muted-foreground hover:text-primary">
                  Arquivo
                </a>
              </li>
              <li>
                <Link to="/anuncie" className="text-sm text-muted-foreground hover:text-primary">
                  Anuncie Connosco
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm uppercase tracking-wider text-foreground">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacidade" className="text-sm text-muted-foreground hover:text-primary">
                  Privacidade
                </Link>
              </li>
              <li>
                <Link to="/termos" className="text-sm text-muted-foreground hover:text-primary">
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2026 Revista Tempo. Jornalismo independente desde 1970.
          </p>
        </div>
      </div>
    </footer>
  );
}
