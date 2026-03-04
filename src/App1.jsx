import './reset.css'
import { useState } from 'react'
import './App_css2.css'
import './App1.css'
import Home from './contents/Home'
import FaqPage from './contents/FaqPage'
import Product from './contents/Product'
import ModalImg from './contents/ModalImg'



function App1() {
  const [page, setPage] = useState("Home")

    const handlePageMove = (pageName) => {
    setPage(pageName)
  }

  return (
    <>
      {page === "Home" && <Home onMove={handlePageMove} />}
      {page === "Faq" && <FaqPage onBack={() => handlePageMove("Home")} />}
      {page === "Product" && <Product onBack={() => handlePageMove("Home")} />}
      {page === "ModalImg" && <ModalImg onBack={() => handlePageMove("Home")} />}
    </>
  )
}

export default App1
