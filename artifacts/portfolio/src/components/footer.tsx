export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 bg-background border-t border-border text-center">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="font-semibold tracking-tight text-foreground text-sm">
          Ansh<span className="text-primary">.</span>
        </span>
        <span className="text-muted-foreground font-light text-xs">
          &copy; {currentYear} All rights reserved.
        </span>
      </div>
    </footer>
  );
}
