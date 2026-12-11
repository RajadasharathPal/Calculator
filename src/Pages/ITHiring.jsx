import React from "react";
import SlickSlider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ITHiring() {
        const settings ={
                dots:false,
                infinite:true,
                aerows:true,
                speed: 1000,
                slidesToShow:3,
                slidesToScroll:1,
                autoplay:true,
                autoplaySpeed:10000,
        };
const Slider = SlickSlider.default?
SlickSlider.default:SlickSlider;
  return (
    <div>
        <style>
        {`
          .slick-prev,
          .slick-next {
            width: 40px;
            height: 40px;
            background: #007bff;
            border-radius: 50%;
            z-index: 10;
          }

          .slick-prev {
            left: 50%;
            margin-top: 10%;
          }

          .slick-next {
            right: 40%;
            margin-top: 10%;
          }

          .slick-prev:before,
          .slick-next:before {
            color: white;
            font-size: 25px;
           
             background: #0056b3;
          }

          .slick-prev:hover,
          .slick-next:hover {
            background: #0056b3;
          }

          .slick-dots {
            display: none !important;
          }
        `}
      </style>
         <section style={{minHeight:'370', backgroundImage:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2EvGoWV7ZTNG7C5EcrDdQfdbiGlKTCCzyvtEIENiP8g&s=10)',
        backgroundPosition:"center",
        backgroundSize:'cover',
        backgroundRepeat:'no-repeat',
        height:'500px',
        width:'100%',
        boxSizing:'border-box', }}>
            
        <h1 style={{fontSize:'50px', textAlign:'center', margin:'0 auto 25px auto',lineHeight:'1.5', maxWidth:'900px'}}> Build Smarter Teams with Expert IT & Non-IT Hiring
 </h1>

<p style={{fontSize:'25px',textAlign:'center',maxWidth:'1100px',margin:'0 auto 25px auto',lineHeight:'1.5',padding:'0 20px'}}> 
     <span> At Mekhlin Human Capital Consulting, we don't just fill roles — we build high-performance teams that power your business forward. </span>
     </p>
        <button style={{backgroundColor:'blue',color:'white',padding:'12px 25px', border:'none',display:'block',margin:'0 auto'}}> Get Started </button>
    </section>
    <section style={{textAlign:'center', boxSizing:'border-box',width:'100%'}}>
        <h1 style={{color:'red'}}>IT Staffing – Powering Your Digital Edge
</h1>
<p style={{textAlign:'center',fontSize:'20px',margin:'20px auto',boxSizing:'border-box',width:'100%',padding:'0 20px',maxWidth:'900px'}}>At Mekhlin Human Capital Consulting, we don’t just fill roles — we build high-performance teams that power your business forward. With specialized recruiters across tech and non-tech verticals, we connect you with qualified, culture-fit talent — faster, smarter, and with zero hassle.

</p>
    </section>

<section style={{gap:'200px',marginLeft:'100px'}}>

<div style={{display:'grid',gridTemplateColumns: 'repeat(2,1fr)',            
gap:'30px',marginTop:'40px auto', width:'90%',boxSizing:'border-box'
}}>

        {/* card 1 */}
   <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red',marginRight:'90px'}}>Expert Talent Across Technologies
</h1>
                <p style={{marginLeft:'20px'}}> From niche developers to cloud architects, we bring you top-tier tech talent to drive innovation and performance. Our IT hiring experts understand your stack, your business, and your urgency.</p>
            

            </div>
{/* Card 2 */}
<div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red',marginRight:'240px'}}>Software Developers

</h1>
                <p style={{marginLeft:'20px'}}>Java, Python, .NET, Node.js, PHP, React, Angular – we hire developers for every part of your stack.
</p>
            

            </div>
            {/* Card3 */}
            <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red', marginRight:'210px'}}>Mobile App Developers

</h1>
                 <p style={{marginLeft:'20px'}}> Android, iOS, Flutter, React Native experts to build cutting-edge mobile solutions.

</p>
            
            </div>
            {/* Card 4 */}
            <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red', marginRight:'100px'}}>DevOps & Cloud Engineers


</h1>
                 <p style={{marginLeft:'20px'}}> AWS, Azure, Docker, Kubernetes, Terraform – our candidates streamline your deployments.

</p>
            
            </div>
            {/* Card 5 */}
   <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red', marginRight:'160px'}}>Data & Analytics



</h1>
                 <p style={{marginLeft:'20px'}}>Data Engineers, BI Developers, SQL Experts to turn your data into insights and decisions.

</p>
            </div>
{/* Card 6 */}
 <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red',marginRight:'190px'}}>AI / ML / Data Science

</h1>
                 <p style={{marginLeft:'20px'}}> Machine Learning Engineers, Data Scientists, NLP Engineers, CV Specialists, AI Annotators – advance your AI capabilities.

</p>
            
            </div>
            {/* Card 7 */}
             <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red',marginRight:'200px'}}>Cybersecurity Analysts

</h1>
                 <p style={{marginLeft:'20px'}}> SOC, SIEM, IAM, and Network Security professionals to protect your digital infrastructure.

</p>
            
            </div>
            {/* Card 8 */}
               <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red',marginRight:'200px'}}>ERP & CRM Consultants

</h1>
                 <p style={{marginLeft:'20px'}}> Salesforce, SAP, Oracle, and other ERP specialists to optimize your enterprise operations.

</p>
            
            </div>
            {/* Card 9 */}
         <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red',marginRight:'200px'}}>QA & Testing Engineers


</h1>
                 <p style={{marginLeft:'20px'}}> Automation, Selenium, and Performance Testing professionals to ensure quality delivery.

</p>

            </div>      
                {/*Card 10  */}
                      <div style={{border:'2px solid black', width:'500px', height:'180px',alignItems:'center',
        justifyContent:'center',justifyItems:'center'}}>

                <h1 style={{fontSize:"25px", textAlign:'center', color:'red',marginRight:'150px'}}>IT Support & Infrastructure

</h1>
                 <p style={{marginLeft:'20px'}}> L1-L3 Support, Desktop Engineers, and NOC talent for seamless IT operations.

</p>
            </div>   

</div>
</section>
<section style={{marginLeft:'300px', marginTop:"150px"}}>
        <div style={{width:'650px', height:'150px',alignItems:'center',
        justifyContent:'center',justifyItems:'center', border:'2px solid black',backgroundColor:'pink'}}>
                <h2 style={{marginRight:'320px'}}>Flexible Hiring Models
</h2>
<p style={{marginLeft:'50px'}}>Permanent, Contract/Freelance, Remote/Offshore Tech Teams, and Executive Tech Search – choose what fits your needs.

</p>

        </div>
</section>

<section style={{marginTop:'100px'}}>
        <h1 style={{textAlign:'center'}}>Non-IT hiring Staffing
</h1>
<h3 style={{marginLeft:'35px'}}>Reliable Talent Across Every Function</h3>
<section  style={{display:'flex',alignItems:'center',  gap:'20px', width:'100%',  boxSizing:'border-box',padding:'20px',marginTop:'-50px'}}>
        <div style={{
      width:'50%',
      flex:'0 0 50%'
    }}>

<ul style={{display:'grid',gridTemplateColumns: 'repeat(2,1fr)',gap:'10px',paddingLeft:'30px',margin:0,marginLeft:'5px'}}>

      <li>  Sales & Marketing – B2B, Retail, Inside Sales, Digital Marketing</li>
      <li>Customer Service & BPO – Voice, Non-Voice, Email, Chat</li>
      <li>Human Resources – Recruiters, HR Generalists, Payroll Experts</li>
      <li>Finance & Accounting – Accountants, Auditors, MIS Experts</li>
      <li>Admin & Operations – Coordinators, Office Managers, Support Staff</li>
      <li>Procurement & Logistics – Buyers, Supply Chain Execs, Dispatch</li>
      <li>Legal & Compliance – Legal Assistants, Risk Analysts, Policy Experts</li>
      <li>Blue-Collar Staffing – Drivers, Technicians, Delivery Boys, Warehouse Workers</li>
</ul>
</div>
<div style={{width: '50%',
        flex:'0 0 50%'}}>
        <img src='https://www.ommekhlin.com/img/tryy.jpg' style={{width:'400px',height:'300px',objectFit:'cover',display:'block',marginLeft:'20px'}}>
        </img>
</div>
</section>
</section>

<div>
        <Slider {...settings}>
                 <div>
                        <img src="https://www.ommekhlin.com/img/tryy.jpg" style={{width:'200px',height:'240px'}}/>
                 </div>
        <div>
               <img src="https://www.ommekhlin.com/img/tryy.jpg" style={{width:'200px',height:'240px'}}/> 
        </div>
        <div>
            <img src="https://www.ommekhlin.com/img/tryy.jpg" style={{width:'200px',height:'240px'}}/>    
        </div>
        <div>
                <img src="https://www.ommekhlin.com/img/tryy.jpg" style={{width:'200px',height:'240px'}}/>
        </div>
        </Slider>
</div>

    </div>
  )
}

export default ITHiring