import { Link } from "react-router-dom"
import './Footer.css'


function Footer() {
  return (
      <footer className="footer">
        <div className="footer-container">

      
        <div className="seccion-uno">
          <h3 className="seccion-uno-titulo">TechStore</h3>
          <p className="seccion-uno-descripcion">Tu tienda de confianza para productos tecnológicos
            de última generación. Calidad garantizada y los mejores
            precios del mercado.</p>

          <div className="contenedor-seccion-uno">

            <div className="uno-contacto">
              <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-phone h-4 w-4 text-muted-foreground"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 
                19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 
                2 2 0 0 1-.45 2.1l-1.27 1.28a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 
                12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
              />
            </svg>


              <span>(555) 987-6543</span>

            </div>




            <div className="uno-contacto">
              <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-mail h-4 w-4 text-muted-foreground"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>


              <span>info@techstore.com</span>
            </div>

            <div className="uno-contacto">
              <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-map-pin h-4 w-4 text-muted-foreground"
            >
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
              <circle cx="12" cy="10" r="3" />
            </svg>


              <span>Centro Comercial Tech Plaza</span>
            </div>
          </div>
        </div>









        <div className="seccion-links">
          <h4 className="subtitulo-footer">Categorías</h4>
          <div>
            <ul>
            <li><Link to="/">telefonos inteligentes</Link></li>
            <li><Link to="/Producto">Computadoras portatiles</Link></li>
            <li><Link to="/Ofertas">Juego de azar</Link></li>
            <li><Link to="/Marcas">Audio</Link></li>
            <li><Link to="/Soporte">Accesorios</Link></li>
            </ul>
          </div>
        </div>

        <div className="seccion-links">
          <h4 className="subtitulo-footer">Soporte</h4>

          <div>
            <ul>
            <li><Link to="/">Centro de Ayuda</Link></li>
            <li><Link to="/Producto">Garantias</Link></li>
            <li><Link to="/Ofertas">Devoluciones</Link></li>
            <li><Link to="/Marcas">Información de Envíos</Link></li>
            <li><Link to="/Soporte">Contactar Soporte</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-social">
          <h4 className="subtitulo-footer">Síguenos</h4>
          <div className="iconos-social">

            <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
            aria-label="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-instagram h-6 w-6"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>



                      <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-facebook h-6 w-6"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>


                      <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
            aria-label="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-linkedin h-6 w-6"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>

          </div>


          <div className="servicios-footer">
            <div className="item-servicio">
              <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-credit-card h-5 w-5 text-muted-foreground"
            >
              <rect width="20" height="14" x="2" y="5" rx="2" />
              <line x1="2" x2="22" y1="10" y2="10" />
            </svg>


              <span>Pago Seguro</span>

            </div>

            <div className="item-servicio">
              <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-truck h-5 w-5 text-muted-foreground"
            >
              <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
              <path d="M15 18H9" />
              <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
              <circle cx="17" cy="18" r="2" />
              <circle cx="7" cy="18" r="2" />
            </svg>


              <span>Envío rápido</span>
            </div>


            <div className="item-servicio">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-headphones h-5 w-5 text-muted-foreground"
              >
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
              </svg>
              <span>Soporte 24/7</span>
            </div>
          </div>



        



        </div>
        <div className="footer-bottom"> 
          <p>© 2025 TechStore. Todos los derechos reservados.</p>

          <div className="links-legal">
            <ul className="footer-legal">
            <li><Link to="/Ofertas">Política de Privacidad</Link></li>
            <li><Link to="/Marcas">Términos y condiciones</Link></li>
            <li><Link to="/Soporte">Política de cookies</Link></li>
            </ul>
          </div>


      </div>
      </div>
        </footer>
  )
}

export default Footer
