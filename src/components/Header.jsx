import { Link } from 'react-router-dom'
import './Header.css'


function Header() {
  return (
  

    <header className="header">
      <div className="logo">
        <h1>TechStore</h1>
      </div>

      <nav className="menu">
        <ul>
              <li><Link to="/">inicio</Link></li>
              <li><Link to="/Producto">Productos</Link></li>
              <li><Link to="/Ofertas">Ofertas</Link></li>
              <li><Link to="/Marcas">Marcas</Link></li>
              <li><Link to="/Soporte">Soporte</Link></li>


        </ul>

      

      </nav>


      <div className="menu-iconos">
       
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
    stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
    className="lucide lucide-search h-5 w-5">
  <circle cx="11" cy="11" r="8"></circle>
  <path d="m21 21-4.3-4.3"></path>
</svg>

<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
    stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
    className="lucide lucide-user h-5 w-5">
  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
  <circle cx="12" cy="7" r="4"></circle>
</svg>

<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
    stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
    className="lucide lucide-shopping-cart h-5 w-5">
  <circle cx="8" cy="21" r="1"></circle>
  <circle cx="19" cy="21" r="1"></circle>
  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
</svg>





      

      </div>



    </header>


  

  )
}

export default Header
