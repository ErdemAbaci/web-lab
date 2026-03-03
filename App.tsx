
import "../web-lab-hello/src/App.css";
function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Ana icerige atla</a>
      
      <header>
        <div className="site-title">Erdem Portföy</div>
        <nav aria-label="Ana navigasyon">
          <ul>
            <li><a href="#hakkimda">Hakkimda</a></li>
            <li><a href="#projeler">Projelerim</a></li>
            <li><a href="#iletisim">Iletisim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        <section id="hakkimda">
          <h2>Hakkimda</h2>
          {/* Flexbox ile yan yana dizmek için about-content div'i ekledik */}
          <div className="about-content"> 
            <figure>
              <img src="/profil.jpg" alt="Erdem'in vesikalik fotografi" />
            </figure>
            <div>
              <p>Merhaba, ben Erdem. Backend geliştirme ve Node.js teknolojileri üzerine çalışıyorum.</p>
              {/* Flexbox ile beceri etiketleri */}
              <ul className="skill-tags" role="list" aria-label="Beceri etiketleri">
                <li>Node.js</li>
                <li>Express.js</li>
                <li>TypeScript</li>
                <li>MongoDB</li>
                <li>SQL</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projeler">
          <h2>Projelerim</h2>
          {/* Grid düzeni için kapsayıcı div ekledik */}
          <div className="project-grid"> 
            
            <article className="project-card">
              <img src="/proje1.jpg" alt="Readify kitap takip uygulaması arayüzü" />
              <h3>Readify (Kitap Takip Uygulaması)</h3>
              <p>Kullanıcı kimlik doğrulaması ve Google Books API entegrasyonu içeren full-stack kitap takip uygulaması.</p>
              <ul className="skill-tags">
                <li>Node.js</li>
                <li>Express</li>
                <li>MongoDB</li>
              </ul>
            </article>

            <article className="project-card">
              <img src="/proje2.jpg" alt="Halı saha rezervasyon sistemi arayüzü" />
              <h3>Halı Saha Rezervasyon Sistemi</h3>
              <p>3 kişilik bir ekiple geliştirilen, kullanıcıların online futbol sahası kiralayabildiği web projesi.</p>
              <ul className="skill-tags">
                <li>React</li>
                <li>Node.js</li>
                <li>REST API</li>
              </ul>
            </article>

          </div>
        </section>

        <section id="iletisim">
          <h2>Iletisim</h2>
          <form action="#" method="POST" noValidate>
            <fieldset>
              <legend>Iletisim Formu</legend>

              <div className="form-group">
                <label htmlFor="name">Ad Soyad: </label>
                <input type="text" id="name" name="name" required minLength={2} aria-describedby="name-error" />
                <small id="name-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="email">E-posta: </label>
                <input type="email" id="email" name="email" required aria-describedby="email-error" />
                <small id="email-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Konu: </label>
                <select id="subject" name="subject" required aria-describedby="subject-error">
                  <option value="">-- Seciniz --</option>
                  <option value="is">Is Teklifi</option>
                  <option value="soru">Soru</option>
                  <option value="oneri">Oneri</option>
                </select>
                <small id="subject-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mesajiniz:</label>
                <textarea id="message" name="message" rows={5} required minLength={10} aria-describedby="message-error"></textarea>
                <small id="message-error" className="error-msg" role="alert"></small>
              </div>

              <button type="submit">Gonder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 Erdem. Tum haklari saklidir.</p>
      </footer>
    </>
  )
}

export default App