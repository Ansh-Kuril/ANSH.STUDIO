export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 bg-background border-t border-border">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col leading-none">
          <span className="font-semibold text-foreground text-base tracking-[0.22em] uppercase">
            ANSH
          </span>
          <span className="text-[10px] font-light text-muted-foreground/70 tracking-[0.12em] mt-1">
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
