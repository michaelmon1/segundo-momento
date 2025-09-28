import React from 'react'
import './Descripcion.css'

function Descripcion() {
    return (
        <div className="descripcion-container">
            {/* Texto lado izquierdo */}
            <div className="descripcion-texto">
                <div className="descripcion-header">
                    <h1 className="descripcion-titulo">La Mejor Tecnología al Mejor Precio</h1>
                    <p className="descripcion-parrafo">
                        Descubre nuestra amplia selección de productos tecnológicos de última generación.
                        Desde smartphones hasta laptops, tenemos todo lo que necesitas para estar conectado.
                    </p>
                </div>

                <div className="descripcion-botones">
                    <button className="btn-primary">Ver Productos</button>
                    <button className="btn-secondary">Ofertas Especiales</button>
                </div>

                <div className="descripcion-beneficios">
                    <div className="beneficio">
                        <div className="beneficio-icono">
                            <svg xmlns="http://www.w3.org/2000/svg" 
                                width="24" height="24" viewBox="0 0 24 24" fill="none" 
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" 
                                strokeLinejoin="round" className="lucide lucide-truck">
                                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                                <path d="M15 18H9" />
                                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                                <circle cx="17" cy="18" r="2" />
                                <circle cx="7" cy="18" r="2" />
                            </svg>
                        </div>
                        <div className="beneficio-texto">
                            <p className="beneficio-titulo">Envío Gratis</p>
                            <p className="beneficio-sub">En compras +$50</p>
                        </div>
                    </div>

                    <div className="beneficio">
                        <div className="beneficio-icono">
                            <svg xmlns="http://www.w3.org/2000/svg" 
                                width="24" height="24" viewBox="0 0 24 24" fill="none" 
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" 
                                strokeLinejoin="round" className="lucide lucide-shield">
                                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                            </svg>
                        </div>
                        <div className="beneficio-texto">
                            <p className="beneficio-titulo">Garantía</p>
                            <p className="beneficio-sub">1 año incluido</p>
                        </div>
                    </div>

                    <div className="beneficio">
                        <div className="beneficio-icono">
                            <svg xmlns="http://www.w3.org/2000/svg" 
                                width="24" height="24" viewBox="0 0 24 24" fill="none" 
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" 
                                strokeLinejoin="round" className="lucide lucide-rotate-ccw">
                                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                <path d="M3 3v5h5" />
                            </svg>
                        </div>
                        <div className="beneficio-texto">
                            <p className="beneficio-titulo">Devoluciones</p>
                            <p className="beneficio-sub">30 días</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Imagen lado derecho */}
            <div className="descripcion-imagen">
                <img 
                    src="https://images.unsplash.com/photo-1758467700789-d6f49099c884?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
                    alt="Productos tecnológicos en nuestra tienda" 
                    className="imagen-productos"
                />
            </div>
        </div>
    )
}

export default Descripcion
