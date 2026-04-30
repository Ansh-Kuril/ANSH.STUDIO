export function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative min-h-[100dvh] flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
    >
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-float relative z-10 max-w-3xl text-center flex flex-col items-center gap-6">
        <h1 className="hero-headline text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-foreground">
          Where strategy meets execution.
        </h1>
        <p className="hero-subtext text-base sm:text-lg md:text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
          I help brands and creators grow through high-performing content, video editing, and social media strategy.
        </p>
      </div>
    </section>
  );
}
