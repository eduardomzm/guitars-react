import Footer from "./components/Footer" 
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { db } from "./data/guitarras"
import { useEffect, useState } from "react"

function App() {

  const cartInStorage = localStorage.getItem('cart')
  const initialCart = cartInStorage? JSON.parse(cartInStorage): []

  const [guitars, setGuitars] = useState(db)
  const [cart, setCart] = useState(initialCart)

  const addGuitar = guitar => {
    console.log('Recibe Guitar', guitar.nombre)
    const idExist = cart.findIndex(g => g.id === guitar.id)
    if (idExist === -1) {
      const newCart = [...cart, {
        ...guitar,
        cantidad: 1
      }]
      setCart(newCart)
    } else {
      const newCart = [...cart]
      newCart[idExist].cantidad++
      setCart(newCart)
    }
  }

  const removeGuitar = (id) => {
    const newCart = cart.filter(g => g.id !== id)
    setCart(newCart)
  }

  const addOne = id => {
    const idxGuitar = cart.findIndex(g => g.id === id)
    const newCart = [...cart]
    if (newCart[idxGuitar].cantidad < 10) {
      newCart[idxGuitar].cantidad++
      setCart(newCart)
    } else {

    }
    
  }

  const subsOne = id => {
    const idxGuitar = cart.findIndex(g => g.id === id)
    const newCart = [...cart]
    if (newCart[idxGuitar].cantidad > 1) {
      newCart[idxGuitar].cantidad--
      setCart(newCart)
    } else {
      removeGuitar(id)
    }
  }

  const clearCart = () => {
    setCart([])
  }

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])
  return (
    
    <>
      <Header
        guitar={guitars[3]}
        cart={cart}
        addOne={addOne}
        addGuitar={addGuitar}
        subsOne={subsOne}
        removeGuitar={removeGuitar}
        clearCart={clearCart}
      />
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        <div className="row mt-5">
          {
            guitars.map(guitar => <Guitar
              key={ guitar.id }
              addGuitar={ addGuitar }
              guitar={ guitar } />)
          }
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App