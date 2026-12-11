import React from 'react'
import Header from '../Components/Header'
import Abouthero from '../Components/Abouthero'
import Footer from '../Components/Footer'

function About() {
  return (
    <>
      <div style={{color:'black',display:'flex',gap:'20px',border : "6px solid green", padding:'20px'}}>
      
      <div style={{width:'50%'}}>
        <h1 style={{textAlign:'center'}}>About Uptech Automation</h1>
        
<p>Empowering learners worldwide through innovative education. We believe in transforming lives through accessible, high-quality learning experiences that shape the future.</p>
       <div style={{display:'flex', gap:'20px', padding : "30px" }}>
       <h3>
      <button style={{backgroundColor:'red'}}>Our Story</button></h3>  
    <h4><button style={{backgroundColor:'red'}}>Watch Video</button></h4>
    </div>
      </div>
   <div style={{display:'flex',gap:'20px', padding:'20px'}}>
   
<div style={{border: '2px solid green' , width:'320px',height:'180px'}}>
       <img src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800"
      style={{width:'320px',height:'240px'}}/>
       
       </div>
   </div>
   <form style={{width:'50%',height:'160px',textAlign:'center'}}>
       </form>
        </div>
        
    

    </>
  )
}

export default About