export function NewsletterBlock() {
  return (
    <div className="bg-primary text-primary-foreground py-12 px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h3 className="text-2xl">Receba as Nossas Notícias</h3>
        <p className="mt-3 text-primary-foreground/90">
          Subscreva a nossa newsletter semanal e fique actualizado com o melhor jornalismo moçambicano.
        </p>
        <form className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="O seu email"
            className="flex-1 px-4 py-3 bg-white text-foreground outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
          >
            Subscrever
          </button>
        </form>
      </div>
    </div>
  );
}
