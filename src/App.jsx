import React, { useState } from 'react';
import './styles.css';

export default function App() {
  const [showKeyModal, setShowKeyModal] = useState(false);

  return (
    <div className="vintage-wrapper">
      {/* Rejilla Principal Bento Grid */}
      <main className="bento-grid">
        
        {/* Pantalla de Presentación / Hero */}
        <section id="presentacion" className="bento-card hero-section">
          <div className="card-header-bar">
            <span>• PRESENTACIÓN PROFESIONAL •</span>
          </div>
          <div className="hero-content">
            <div className="photo-frame">
              <img 
                src="https://scontent.fmex11-2.fna.fbcdn.net/v/t39.30808-6/451391291_2016554335407453_7186977701869364913_n.jpg?stp=dst-jpg_tt6&cstp=mx200x200&ctp=s200x200&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEzCtMuN9nXTg9t-6rPmFtkTD2v0kM-5clMPa_SQz7lyeH909ddc8AKZuAXPUnKPn-UZCZaizTb0kSSi3APut75&_nc_ohc=apfMk5Wrk0wQ7kNvwGZrFNv&_nc_oc=AdqtLdS1Zs_HEGdoPkE-U6roZ91iGUl3z9wur8OjO4xU0TnCDOGNOuSFw2rmWmTrbmyJ7wDAlJbB5n2W9Un85hvI&_nc_zt=23&_nc_ht=scontent.fmex11-2.fna&_nc_gid=cZ-nZWb7FdiSJ9f-NQNBoQ&_nc_ss=7b2a8&oh=00_AQOnXaDNiUDyTXwS4h034vYIdZEJSGinsQIyWJKOgmaN9A&oe=6AD4CF7B" 
                alt="Josué Francisco Stupignam Bartolón" 
                className="vintage-photo"
              />
              <div className="photo-caption">Soy ese</div>
            </div>

            <div className="hero-details">
              <h1 className="vintage-title">Josué Francisco Stupignam Bartolón</h1>
              <p className="vintage-subtitle">Estudiante de Ingeniería en Sistemas Computacionales</p>

              <div className="info-box">
                <h4>FORMACIÓN ACADÉMICA</h4>
                <ul>
                  <li><strong>Ingeniería en Sistemas Computacionales</strong> — Escuela Superior de Cómputo (ESCOM - IPN)</li>
                </ul>
              </div>

              <div className="info-box">
                <h4>CONTACTO</h4>
                <p>Email: <a href="mailto:josuestupignam@gmail.com">josuestupignam@gmail.com</a></p>
              </div>

              <div className="social-pills">
                <a href="https://github.com/josue-stupignam" target="_blank" rel="noopener noreferrer" className="social-pill">
                  GitHub
                </a>
                <a href="https://www.instagram.com/josuestu/" target="_blank" rel="noopener noreferrer" className="social-pill">
                  Instagram
                </a>
              </div>

              <div className="action-row">
                <a 
                  href="/CV_Josue_Stupignam.pdf" 
                  download="CV_Josue_Stupignam.pdf" 
                  className="vintage-action-btn primary"
                >
                  Descargar CV (PDF)
                </a>
                <button onClick={() => setShowKeyModal(true)} className="vintage-action-btn secondary">
                  Mi llave Pública
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de Hobbies */}
        <section id="hobbies" className="bento-card full-width">
          <div className="card-header-bar">
            <span>• HOBBIES E INTERESES •</span>
          </div>
          <div className="hobbies-container">
            
            <div className="hobby-bento-item">
              <div className="hobby-img-wrapper">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTSx8dwMJIpQiFOFR3b-MIeJodbcR3bulbELPshRhX-KM9lfVoNOECXu7e&s=10" 
                  alt="Lectura" 
                />
              </div>
              <div className="hobby-text">
                <h3>Lectura</h3>
                <p>
                  Disfruto de la lectura clásica y de drama, con profundidad en los personajes, para entenderlo y lograr empatizar con ellos.
                </p>
              </div>
            </div>

            <div className="hobby-bento-item">
              <div className="hobby-img-wrapper">
                <img 
                  src="https://images.stockcake.com/public/c/8/4/c849558a-2685-4c33-828a-01c95b5ae42a/vintage-film-projector-stockcake.jpg" 
                  alt="Análisis de Películas" 
                />
              </div>
              <div className="hobby-text">
                <h3>Análisis de Películas</h3>
                <p>
                  Me interesa el análisis de películas, explorando la narrativa, cinematografía y dirección para comprender el cine como un arte.
                </p>
              </div>
            </div>

            <div className="hobby-bento-item">
              <div className="hobby-img-wrapper">
                <img 
                  src="https://www.cloudmasters.es/wp-content/uploads/2021/09/analisis-1024x571.png" 
                  alt="Estudio de Datos" 
                />
              </div>
              <div className="hobby-text">
                <h3>Estudio de Datos</h3>
                <p>
                  Me interesa el estudio de datos, explorando patrones y tendencias para obtener información valiosa y tomar decisiones informadas.
                </p>
              </div>
            </div>

          </div>
        </section>

 {/* Sección Criptografía: Historia de HASH a ancho completo */}
<section id="criptografia" className="bento-card full-width">
  <div className="card-header-bar">
    <span>• ACERCA DE CRIPTOGRAFÍA •</span>
  </div>
  
  <div className="crypto-full-container">
    <h2 className="crypto-section-title">Historia de las Funciones HASH</h2>
    <p className="crypto-desc">
      Una función HASH o resumen mapea datos de longitud variable a un tamaño fijo e irreversible. Surgió originalmente para optimizar tablas de búsqueda en ciencias de la computación antes de consolidarse en la seguridad informática.
    </p>
    
    <div className="timeline-grid-full">
      <div className="timeline-item">
        <strong>1953 — Hans Peter Luhn:</strong> Inventa el concepto inicial de <em>hashing</em> en IBM para almacenamiento y búsqueda rápida de documentos.
      </div>
      <div className="timeline-item">
        <strong>1979 — Ralph Merkle:</strong> Aplica el HASH a la criptografía proponiendo los <em>Árboles de Merkle</em> y las firmas digitales.
      </div>
      <div className="timeline-item">
        <strong>1989-1992 — Ron Rivest:</strong> Desarrolla la familia de funciones de resumen MD2, MD4 y el célebre <strong>MD5</strong>.
      </div>
      <div className="timeline-item">
        <strong>1993-Presente — Estándar SHA:</strong> La NSA y el NIST estandarizan SHA-1, SHA-2 y SHA-3, pilar fundamental de SSL/HTTPS y blockchain.
      </div>
    </div>
  </div>
</section>

      </main>

      {/* Modal para la Llave Pública */}
      {showKeyModal && (
        <div className="modal-overlay" onClick={() => setShowKeyModal(false)}>
          <div className="vintage-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>🔑 MI LLAVE PÚBLICA (RSA)</h3>
              <button className="close-x" onClick={() => setShowKeyModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p><strong>Estado:</strong> Enlace preparado para la práctica de RSA.</p>
              <pre className="key-box">
{`-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAzRSA...
[Se generará en la práctica de RSA de Criptografía]
-----END PUBLIC KEY-----`}
              </pre>
            </div>
            <div className="modal-footer">
              <button className="retro-pill-btn" onClick={() => setShowKeyModal(false)}>CERRAR</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}