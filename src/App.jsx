import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './components/Home'
import { Navegacion } from './components/Navbar'
import { ProductContainer } from './components/ProductContainer'
import './styles/App.css'
import { ProductDetailsContainer } from './components/DetailsContainer'
import { CarritoProvider } from './context/CarritoContext'
import { CartContainer } from './components/CartContainer'

export function App() {


  return (
    <>
      <CarritoProvider>
        <BrowserRouter>
          <Navegacion />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/productos' element={<ProductContainer />} />
            <Route path='/category/:pid' element={<ProductDetailsContainer />} />
            <Route path='/carrito' element={<CartContainer />} />
          </Routes>
        </BrowserRouter>
      </CarritoProvider>
    </>
  )
}
