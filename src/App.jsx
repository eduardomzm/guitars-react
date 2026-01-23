import Guitar from "./components/Guitar"
import Header from "./components/Header"
import Footer from "./components/Footer"
import { use, useState } from "react"
import { db } from "./data/guitarras"

function App() {

 const [guitars, setGuitars] = useState(db) 

  return (
    <>
    <Header />

    <main className="container-xl mt-5">


        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            guitars.map( guitar => <Guitar 
            key={ guitar.id }
            nombre={ guitar.nombre }
            precio={ guitar.precio }
            guitar={ guitar }
            />)
          }
    
        </div>        
    </main>
    <Footer />
    </>
  )
}

export default App 