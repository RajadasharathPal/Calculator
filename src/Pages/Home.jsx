import React from 'react'
import Header from '../Components/Header'
import Homehero from '../Components/Homehero'
import Footer from '../Components/Footer'

function Home() {
  return (
    <>
     <div style={{display:'grid', gap:'20px', gridTemplateColumns:'repeat(2, 1fr)'}}>
    

    <div style={{border: '2px solid black' , width:'200px', height:'180px'}}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/f/fc/LotusDelhi.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original"
         style={{width:'120px',height:'80px'}}/>
        <h5>Raj</h5>

      <button style={{backgroundColor:'red'}}>click now</button>

    </div>
  
    <div style={{border: '2px solid black' , width:'200px', height:'180px'}}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/f/fc/LotusDelhi.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original" style={{width:'120px',height:'80px'}}/>
        <h5>Raj</h5>
  
        <button style={{backgroundColor:'red'}}>click now</button>
        </div>
    </div>

  
    </>
  )
}

export default Home