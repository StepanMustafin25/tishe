export function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header>
      <h1 className="font-display text-3xl md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-xl text-muted">{subtitle}</p>
    </header>
  );
}
