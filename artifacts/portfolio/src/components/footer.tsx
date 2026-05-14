export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 bg-background border-t border-border">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col leading-none">
          <span className="font-semibold text-foreground text-sm tracking-[0.28em] uppercase">
            ANSH<span className="text-primary mx-[0.12em]">·</span>STUDIO
          </span>
          <span className="text-[9px] font-light text-muted-foreground/60 tracking-[0.14em] mt-1.5">
            Built into your growth.
          </span>
        </div>
        <span className="text-muted-foreground font-light text-xs">
          &copy; {currentYear} All rights reserved.
        </span>
      </div>
    </footer>
  );
}
