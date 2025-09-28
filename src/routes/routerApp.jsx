import Producto from "../pages/Producto";
import HomePage from "../pages/HomePage";
import Ofertas from "../pages/Ofertas";
import Soporte from "../pages/Soporte";
import Marcas from "../pages/Marcas";




export let routerApp =  [
    {
        path: "/",
        element: <HomePage/>
    },
    {
        path: "/Producto",
        element: <Producto/>
    },
    {
        path: "/Ofertas",
        element: <Ofertas/>
    },
    {
        path: "/Marcas",
        element: <Marcas/>

    },
    {
        path: "/Soporte",
        element: <Soporte/>

    }

];