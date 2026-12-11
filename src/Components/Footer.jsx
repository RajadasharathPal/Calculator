 import React from 'react'

function Footer () {
  return (
    <>
    <section>
        <ul style = {{backgroundColor:"black", color:"white",display: 'flex', gap:"20px", border : "2px solid green" ,padding : "20px"}}>

    <ul>
     <li>Company Name</li>
        <li>description</li>
    </ul>
    <ul>
        <li>Servicess</li>
        <li>Technoglobe</li>
        <li>Traning</li>
        <li>Mern</li>
    </ul>
    <ul>
        <li>Contact us</li>
        <li>8543012136</li>
        <li>rajapaljnp2002@gmail.com</li>
 </ul>
    <ul>
        <li>Page</li>
        <li>About</li>
        <li>Contact</li>
        <li>Servicess</li>
        <li>Home</li>
</ul>
    </ul>
    <hr Style={{width:'100%',height:'30px', color:'white'}}>
</hr>
</section>
</>
)
};

export default Footer;