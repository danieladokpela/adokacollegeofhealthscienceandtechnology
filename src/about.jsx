export default function About() {
    return (
        <section id="about"
      style={{
                display: "flex",
                margin: "10%",        
                marginTop: "50px",       
                marginBottom: "50px",  
                fontFamily:"DFKai-SB",
                lineHeight:"28px",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100vh",
                textAlign: "center",
                backgroundColor: "darkslategray",
                padding: "0 20px",
                borderRadius: "10px",
                color:"black",
                backgroundImage: "linear-gradient(to bottom, #a39595d3, #f5f5f5ff)",
            }}>
            <div>
                <h1>About Us</h1>
                <p>
                    Welcome to our website! We are a passionate team dedicated to providing
                    high-quality services and creating meaningful experiences for our users.
                </p>
              
                <p>
                   Adoka College of Health Science and Technology is a registered and accredited institution in Nigeria, located at Ogodumu II, Adoka, on the Abuja Expressway in Otukpo, Benue State
                </p>
                <p>
                    ADOKA COLLEGE OF HEALTH SCIENCES & TECHNOLOGY LTD was established in 2021
                </p>
                <p>
                 ADOKA COLLEGE OF HEALTH SCIENCES & TECHNOLOGY LTD's headquarters is located at PLOT NO. 1 OGODUMU II ADOKA, OTUKPO LOCAL GOVERNMENT AREA, OTUKPO, BENUE STATE
                </p>
            </div>    
            
                <h2>Our Team</h2>
            <div style={{
                    // marginTop: "20px",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "60px",
                    maxWidth: "1000px",
                    textAlign: "center",
                    padding: "60px 0",
                }}
            >
            
               <div>
                    <h3>Prof. Sunday Adokpela</h3>
                    <img src="images/dad.jpg" alt="John Doe" style={{width:"100px",borderRadius:"50%"}}/>
                    <p>Provost</p>
                    <p>Experience: 4 years</p>
                    <p>Skills: </p>
               </div>
               <div>
                    <h3>Dr. Adikwu Sunday Adokpela</h3>
                    <img src="" alt="Martin Twumasi" style={{width:"100px",borderRadius:"50%"}}/>
                    <p>Rector</p>
                    <p>Experience: 12 years</p>
                    <p> Skills: Lecturing, Work Planning</p>
               </div>
               <div>
                    <h3>Dr. Ejembi</h3>
                    <img src="" alt="Jason Bruce" style={{width:"100px",borderRadius:"50%"}}/>
                    <p>Registrar</p>
                    <p>Experience: 10 years</p>
                    <p>Skills:Now Learning</p>
               </div>
            </div>
        </section>
    )

}
