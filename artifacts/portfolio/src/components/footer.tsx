export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-background border-t border-border/50 text-center md:text-left">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
          <span className="font-serif italic text-xl tracking-wide text-foreground">
            S<span className="text-primary">.</span>
          </span>
          <span className="text-muted-foreground font-light text-sm">
            Where strategy meets execution.
          </span>
        </div>
        
        <div className="text-muted-foreground font-light text-sm">
          &copy; {currentYear} Personal Brand. All rights reserved.
        </div>
      </div>
    </footer>
  );
}