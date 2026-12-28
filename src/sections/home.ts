export function homeSection(): string {
  return `<section class="hero section-shell" id="home">
    <div class="hero-copy">
      <p class="eyebrow"><span class="status-dot"></span> Software Engineering Student</p>
      <h1>Hello, I'm<br><span>Dani Tessema.</span></h1>
      <p class="hero-tagline">Build. Code. Innovate.</p>
      <p class="hero-description">A passionate software engineering student, focused on creating innovative solutions through code and technology.</p>
      <div class="hero-actions">
        <a class="button button-primary" href="#projects">Explore My Work <span aria-hidden="true">↓</span></a>
        <a class="button button-secondary" href="#contact">Let's Connect</a>
      </div>
    </div>
    <div class="hero-portrait">
      <div class="portrait-frame"><img src="/images/image.png" alt="Dani Tessema" fetchpriority="high"></div>
    </div>
    <a class="scroll-cue" href="#about">Scroll to explore <span>↓</span></a>
  </section>`;
}
