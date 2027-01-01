import Image from 'next/image';

export function Home() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />
          Software Engineering Student
        </p>
        <h1>
          Hello, I&apos;m
          <br />
          <span>Dani Tessema.</span>
        </h1>
        <p className="hero-tagline">Build. Code. Innovate.</p>
        <p className="hero-description">
          A passionate software engineering student, focused on creating
          innovative solutions through code and technology.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore My Work <span aria-hidden="true">↓</span>
          </a>
          <a className="button button-secondary" href="#contact">
            Let&apos;s Connect
          </a>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="portrait-frame">
          <Image
            src="/images/image.png"
            alt="Dani Tessema"
            fill
            priority
            sizes="(max-width: 780px) 78vw, 440px"
          />
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        Scroll to explore <span>↓</span>
      </a>
    </section>
  );
}
