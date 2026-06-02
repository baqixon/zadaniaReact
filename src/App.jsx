import { StrictMode, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import HeaderKomponent from './components/zadanie4_1'
import ProductGrid from './components/zadanie4_2'
import Footer from './components/zadanie4_3'

function App() {
  
/*
  return (
    <>
      
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1  )}
        >
          Count is {count}
        </button>
      
    </>
  )

*/
return(
  <>
  <HeaderKomponent/>
  <ProductGrid/>
  <Footer />
</>
)}
export default App
