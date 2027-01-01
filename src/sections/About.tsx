import Image from 'next/image';

export function About() {
  return (
    <section className="about section-shell section-block" id="about">
      <div className="about-photo">
        <Image
          src="/images/about.jpg"
          alt="Dani Tessema working on a project"
          fill
          sizes="(max-width: 780px) calc(100vw - 80px), 420px"
        />
      </div>
      <div className="about-copy">
        <p className="section-kicker">A little about me</p>
        <h2>About Me</h2>
        <p className="section-description">
          I&apos;m Dani Tessema, a Software Engineering student at Jimma
          University. I&apos;m passionate about programming, problem-solving
          and building useful digital products. I enjoy learning new
          technologies, especially in web development, cybersecurity, and
          software engineering.
        </p>
        <div className="about-facts">
          <div className="about-fact">
            <span className="fact-symbol">01</span>
            <div>
              <strong>3rd Year</strong>
              <small>Jimma University</small>
            </div>
          </div>
          <a className="about-fact" href="mailto:boyd22140@gmail.com">
            <span className="fact-symbol">02</span>
            <div>
              <strong>Email</strong>
              <small>boyd22140@gmail.com</small>
            </div>
          </a>
          <div className="about-fact">
            <span className="fact-symbol">03</span>
            <div>
              <strong>Always Learning</strong>
              <small>New tools and ideas</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
