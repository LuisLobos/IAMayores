export function Footer() {
  return (
    <footer className="bg-care-ink px-5 py-10 text-white lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-2xl font-black">CuidaIA</p>
          <p className="mt-2 text-white/80">Tecnología simple para cuidar mejor.</p>
          <p className="mt-1 text-sm text-white/65">Proyecto en etapa de validación.</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm font-bold text-white/80" aria-label="Footer">
          <a className="hover:text-white" href="#registro">Privacidad</a>
          <a className="hover:text-white" href="#registro">Contacto</a>
          <a className="hover:text-white" href="#registro">Piloto</a>
        </nav>
      </div>
    </footer>
  );
}
