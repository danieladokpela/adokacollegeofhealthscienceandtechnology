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
                    <h3>Sunday A.</h3>
                    <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="John Doe" style={{width:"100px",borderRadius:"50%"}}/>
                    <p>Provost</p>
                    <p>Experience: 10 years</p>
                    <p>Skills: </p>
               </div>
               <div>
                    <h3>Dr. Ejembi</h3>
                    <img src="https://www.freehttps://imaghttps://www.pexels.com/photo/man-in-white-dress-shirt-with-black-framed-eyeglasses-reading-a-book-6334484/es.pexels.com/photos/6334484/pexels-photo-6334484.jpegpik.com/free-photo/portrait-male-wearing-cap_12446604.htm#fromView=keyword&page=1&position=2&uuid=90a11e87-6fa2-4a92-afc6-420f116bdb1c&query=20+year+old+man+blackhttps://www.google.com/search?q=porttrait+of+black+23+year+old+ghanaian+boy&sca_esv=4acce884baa46368&udm=2&biw=1480&bih=886&sxsrf=AE3TifNGDeB40t0O72Jvu7hg81BOLUuxkg%3A1761124022932&ei=tp74aOXVOLG0hbIPsbbZ4A0&ved=0ahUKEwjliKueureQAxUxWkEAHTFbFtwQ4dUDCBI&uact=5&oq=porttrait+of+black+23+year+old+ghanaian+boy&gs_lp=Egtnd3Mtd2l6LWltZyIrcG9ydHRyYWl0IG9mIGJsYWNrIDIzIHllYXIgb2xkIGdoYW5haWFuIGJveUj1OlDrBljxLnACeACQAQCYAdACoAG1HKoBCDAuMS4xMS4yuAEDyAEA-AEBmAIAoAIAmAMAiAYBkgcAoAf2BLIHALgHAMIHAMgHAA&sclient=gws-wiz-img#vhid=8T1Le6PMINE4WM&vssid=mosaichttps://www.pexels.com/photo/man-in-white-dress-shirt-with-black-framed-eyeglasses-reading-a-book-6334484/" alt="Jason Bruce" style={{width:"100px",borderRadius:"50%"}}/>
                    <p>Registrar</p>
                    <p>Experience: 5 years</p>
                    <p>Skills:Now Learning</p>
               </div>
               <div>
                    <h3>Adikwu Sunday</h3>
                    <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Martin Twumasi" style={{width:"100px",borderRadius:"50%"}}/>
                    <p>Acting Provost,Director Works & Planning</p>
                    <p>Experience: 12 years</p>
                    <p> Skills: Lecturing, Work Planning</p>
               </div>
            </div>
        </section>
    )

}
