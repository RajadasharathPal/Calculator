import React from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import { Route, Routes } from 'react-router-dom'
import Contactus from './Pages/Contactus'
import Contact from './Pages/Contact'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Home1 from './Pages/Home1'
import ITHiring from './Pages/ITHiring'
import Counter from './Pages/Counter'
import Calcultor from './Pages/Calcultor'
import Login1 from './Pages/Login1'


function App() {
  return (
    <>
    <Header/>
    <Counter/>
    <Calcultor/>
    <Login1/>
<About/>

    <Routes>
     
         <Route path='/' element={<Home1/>}/>
         <Route path='/c' element={<ITHiring/>}/>
           <Route path='/bpo' element={<ITHiring/>}/>

    </Routes>
   
   <Footer/>

    </>
  )
}

export default App