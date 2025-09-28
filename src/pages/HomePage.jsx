import React from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import Descripcion from "../components/Descripcion"
import Destacados from "../components/Destacados"
function HomePage() {
  return (
    <div className="HomePage">
          <Header/>
          <Descripcion/>
          <Destacados/>
          <Footer/>

    </div>
  )
}

export default HomePage
