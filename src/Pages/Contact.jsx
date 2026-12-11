import React from 'react'

function Contact() {
  return (
    <>
    
        <h1 style={{textAlign:'center'}} >GET IN TOUCH </h1>
        <p>We'll create high-quality linkable content and build at least 40 high-authority links to each asset, paving the way for you to grow your rankings, improve brand.</p>

    <div style={{display:'flex', gap:'20px',border : "6px solid green", padding : "30px" }}>
     <div style={{width:'50%',height:'200px',border : "6px solid green",backgroundColor:'#c08715',textAlign:'center'}}>
        <h3>CONTACT INFORMATION</h3>
        <h4>+91 7303050391</h4>
<h4>
+91 7303050391</h4>
        </div>   
    
    <form style={{width:'50%',height:'160px',border : "6px solid green", padding:'20px',textAlign:'center'}}>
        <div>
            <label>Name</label>
            <input type='text'placeholder='Niraj'/>
        </div>
        <div>
            <label>email</label>
            <input type='text'placeholder='Enter your email'/>
    </div>
    <div>
    <label>Message</label>
    <input type='text'placeholder='Enter your mail'/>
    </div>
    </form>
    </div>
    </>
  )
}

export default Contact