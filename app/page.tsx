import Image from 'next/image'

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <nav>
        <div className="logo">ARTS & MUSICS</div>
        <ul>
          <li><a href="#home">HOME</a></li>
          <li><a href="#about">ABOUT ME</a></li>
          <li><a href="#arts">VISUAL ARTS</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="overlay"></div>
        <div className="content">
          <h1>Arts & Musics</h1>
          <p>Crafting visual stories through art and weaving emotions through music</p>
          <a href="#about" className="btn">EXPLORE MY WORK</a>
          <div className="arrow">&#x2193;</div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-container">
          <div className="image">
            <Image src="/your-photo.jpg" alt="Aira Mangampo" width={280} height={373} />
          </div>
          <div className="text">
            <h2>ABOUT ME</h2>
            <p>
              Hello! I&apos;m <strong>Aira Mangampo</strong>, a visual and auditory artist driven by the need to create.
              My world is split between the studio and the booth, where I translate emotion into two distinct forms.
              With my hands, you&apos;ll find me drawing intricate ink illustrations or getting messy with vibrant paintings,
              using color and texture to tell stories. With my voice and instruments, I am a music artist, composing
              and performing pieces that explore melody and rhythm. Whether it&apos;s a canvas or a chorus, my goal is always
              the same – that art and music are two languages speaking the same universal truth.
            </p>

            <div className="icons">
              <div className="icon-card">
                <div className="icon">🎨</div>
                <h4>Visual Arts</h4>
                <p>9+ Pieces</p>
              </div>
              <div className="icon-card">
                <div className="icon">🎵</div>
                <h4>Covers</h4>
                <p>9+ Pieces</p>
              </div>
              <div className="icon-card">
                <div className="icon">❤️</div>
                <h4>Passion</h4>
                <p>Infinite</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Arts Section */}
      <section id="arts" className="visual-arts">
        <h2>VISUAL ARTS</h2>
        <p>A collection of my visual explorations, where colors dance and forms tell stories</p>

        <div className="art-gallery">
          <div className="art-item">
            <Image src="/art1.jpg" alt="Visual Art 1" width={260} height={340} />
          </div>
          <div className="art-item">
            <Image src="/art2.jpg" alt="Visual Art 2" width={260} height={340} />
          </div>
          <div className="art-item">
            <Image src="/art3.jpg" alt="Visual Art 3" width={260} height={340} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="contact-section">
        <h2>Let&apos;s Connect</h2>
        <p>Interested in collaborating or learning more about my work? I&apos;d love to hear from you.</p>

        <div className="contact-icons">
          <div className="icon">
            <a href="mailto:airamanagampo85@gmail.com">@</a>
          </div>
          <div className="icon">
            <a href="tel:09632073918">📞</a>
          </div>
        </div>
      </footer>
    </>
  )
}