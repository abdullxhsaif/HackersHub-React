
import "./App.css";

function App() {
  return (
    <main className="site">

      <nav className="navbar">
        <a href="#" className="logo">Hackers<span>Hub.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#developers">Developers</a>
          <a href="#business">Business</a>
        </div>

        <a href="#community" className="nav-button">
          Join Us <span>↗</span>
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">
            THE FUTURE STARTS HERE
          </span>

          <h1>
            The future
            <br />
            of development
            <br />
            is <span className="human">◉ human</span> + <span className="ai">✳ AI</span>
          </h1>

          <p>
            Building a future where human creativity and
            artificial intelligence work together to shape
            the next generation of technology.
          </p>

          <a href="#community" className="primary-button">
            Join The Community <span>↗</span>
          </a>
        </div>

        <div className="hero-bottom">
          <span>BUILDING THE FUTURE TOGETHER</span>
          <span>HUMAN CREATIVITY × AI</span>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="intro-visual">
          <div className="visual-glow"></div>
          <div className="visual-card">
            <span className="visual-icon">✳</span>
            <h3>Human creativity.</h3>
            <h3>Artificial intelligence.</h3>
            <p>One future. Endless possibilities.</p>
            <div className="visual-lines">
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>
        </div>

        <div className="intro-text">
          <span className="section-label">INTRODUCTION</span>
          <h2>
            GenAI will execute
            <br />
            more mundane
            <br />
            development tasks
          </h2>
          <p>
            Technology is changing how we build.
            AI handles repetitive work while people
            focus on ideas, creativity and innovation.
          </p>
          <a href="#developers" className="text-link">
            Explore more ↗
          </a>
        </div>
      </section>

      <section className="adventure-section" id="developers">
        <div className="section-heading">
          <span className="section-label">FIND YOUR PLACE</span>
          <h2>Choose Your Adventure</h2>
          <p>
            Find your path and become part of the future
            of software development.
          </p>
        </div>

        <div className="adventure-grid">
          <article className="adventure-card developer-card">
            <span className="card-number">01 / DEVELOPERS</span>
            <div>
              <h3>For developers</h3>
              <p>
                Build, experiment and create the next
                generation of digital products.
              </p>
            </div>
            <a href="#community">Explore for developers ↗</a>
          </article>

          <article className="adventure-card business-card" id="business">
            <span className="card-number">02 / BUSINESS</span>
            <div>
              <h3>For business</h3>
              <p>
                Discover how AI and technology can
                transform your business.
              </p>
            </div>
            <a href="#community">Explore for business ↗</a>
          </article>
        </div>
      </section>

      <section className="software-section">
        <div className="software-content">
          <span className="section-label">THE NEXT GENERATION</span>
          <h2>
            AI Changing
            <br />
            <span>Software Development</span>
          </h2>

          <div className="software-grid">
            <div className="software-copy">
              <h3>GenAI advances daily</h3>
              <p>
                New AI tools are changing how developers
                write, test and build software.
              </p>

              <h3>Building a new future</h3>
              <p>
                Human ideas combined with AI capabilities
                create new opportunities.
              </p>

              <a href="#community" className="text-link">
                Learn more ↗
              </a>
            </div>

            <div className="software-art">
              <div className="art-window">
                <div className="art-top">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="art-circle">✳</div>
                <div className="art-bar"></div>
                <div className="art-bar short"></div>
                <div className="art-panels">
                  <div></div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="community">
        <div className="footer-content">
          <a href="#" className="logo">Hackers<span>Hub.</span></a>
          <p>Human creativity meets artificial intelligence.</p>
          <a href="#home" className="text-link">Back to top ↑</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 HackersHub</span>
          <span>BUILD THE FUTURE.</span>
        </div>
      </footer>

    </main>
  );
}

export default App;
