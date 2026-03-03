import React, { useState, useEffect, useRef } from "react";

import Cards from "./cards";
import "./cards.css"
import './App.css'

// import { useNavigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // for smooth scrolling
    });
};
 const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2.0; // increase video speed
    }
  }, []);

  const cards = [
    {
      title: "Students Matriculation",
      image: "/images/matric.jpeg",
      description: "Adoka College of Health Science"
    },

    {
      title: "Students Matriculation",
      image: "/images/matric1.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric2.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric3.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric4.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric5.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric6.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric7.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric8.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric9.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric10.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric11.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric12.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric13.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric14.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric15.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric16.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric17.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric18.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric19.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric20.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric21.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric22.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric23.jpeg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Students Matriculation",
      image: "/images/matric24.jpeg",
      description: "Adoka College of Health Science"
    },

    {
      title: "Graduate",
      image: "/images/graduate2.jpg",
      description: "A recent graduate"
    },
    {
      title: "Graduate",
      image: "/images/graduate3.jpg",
      description: "Adoka College of Health Science"
    }, 
    {
      title: "Community Health Students",
      image: "/images/cohstudents1.jpg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Community Health Students",
      image: "/images/cohstudents2.jpg",
      description: "Adoka College of Health Science"
    },
    {
      title: "Community Health Students",
      image: "/images/cohstudents3.jpg",
      description: "Adoka College of Health Science"
    },
    {
      title: "School environment",
      image: "/images/school2.jpg",
      description: "Adoka College of Health Science"
    },
    {
      title: "School environment",
      image: "/images/school1.jpg",
      description: "Adoka College of Health Science"
    },

    {
      title: "School Logo",
      image: "/images/CH10.jpg",
      description: "Adoka College of Health Science Logo"
    },

    {
      title: "Enterance",
      image: "/images/gate2.jpg",
      description: "Enterance"
    },
    {
      title: "Graduate",
      image: "/images/graduate1.jpg",
      description: "A recent graduate"
    },
    {
      title: "Administrative Block",
      image: "/images/school3.jpg",
      description: "Adoka College of Health Science"
    },
        {
      title: "Administrative Block",
      image: "/images/school4.jpg",
      description: "Adoka College of Health Science"
    },

     // Add more if needed
  ];   
  // image Slider Logic
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === cards.length - 1 ? 0 : prev + 1
      );
    }, 1500);
    return () => clearInterval(interval);
  }, [cards.length]);

  const [visibleCards, setVisibleCards] = useState(6); // show 6 images at first

  const loadMore = () => {
  setVisibleCards(prev => prev + 6); // load 6 more images each click
};

     
return (
<>

{/* main video */}
{/* Background Video */}
  <video ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      // zIndex: -1,
      // overflow:"hidden",
      // margin:"0",padding:"0",
      filter: "brightness(50%) contrast(110%) saturate(105%)",
      background:
      "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.7))",
    }}
  >
    {/* <source src="/classroom.mp4" type="video/mp4" /> */}
    <source src="/ww.mp4" type="video/mp4" />
  </video>
  

{/* video and overlay div */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.2, ease: "easeOut" }}

  style={{
    position: "relative",
    width: "100%",
    height: "90vh",
    objectFit:"cover",
    // optional margin
    marginRight: "50%",
    right:"5%",
    left:"0%",
    marginLeft:"50%",
    margin:"0%",
    marginTop: "1%",
    
    overflow: "hidden",
    marginBottom: "0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  }}
>

  {/* Overlay Content */}
  <div style={{ textAlign: "center", maxWidth: "800px", padding: "0 20px" }}>
  <img src="/images/CH10.jpg" alt="School Logo" className="school-logo"
          style={{borderRadius:"50%",width:"40%",height:"30%",marginTop:"0px"}}
    />

    <h1 style={{ fontSize: "2.8rem", fontWeight: "700", marginBottom: "1rem",
      color:"gold",fontFamily:"Sitka Text Semibold",fontStyle:"italic" }}>
      Community Health Care is Our Concern
    </h1>
    <p style={{ fontSize: "1.1rem", lineHeight: "1.6",fontFamily:"Sitka Text Semibold", }}>
      <em>Our institution is approved and Accredited by the Community health practitioners Board of Nigeria for JCHEW AND CHEW NATIONAL EXAMINATION.</em>
    </p>
  </div>
</motion.div>

    <motion.div
     className="welcome-section"
  style={{
    fontFamily:"Sitka Text Semibold",
    borderRadius:"20px",
    display: "flex",
    background: "darkslategray",
    color: "gold",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    marginTop: "25px",
    marginBottom: "2px",
    paddingTop: "10px",
    paddingBottom: "10px",

  
      width: "100%",
      height: "100%",
      objectFit: "cover",
  }}
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
>

    <h2 style={{fontFamily:"serif",fontSize:"24px",fontWeight:"bolder"}}>WELCOME TO ADOKA COLLEGE OF HEALTH SCIENCE & TECHNOLOGY OGODUMU II</h2>

  </motion.div>
    <section style={{
      display:"flex",
      borderRadius:"2% 10% 10% 10%",
      background: "whitesmoke",
      marginBottom: "20px",
      width:"100%",
      height: "110vh",
      overflow: "hidden"
    }}>
    {/* section1 */}

    <motion.section
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 1.0, ease: "easeOut" }}
  style={{
      fontFamily:"Sitka Text Semibold",
      borderRadius:"0% 10% 10% 10%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop:"2%",
      textAlign: "center",
      padding: "20px",
      width:"50%",
      justifyContent: "center",
  }}
>
        
      <img src="/images/cropped-dad.jpg" style={{  
        height: "280px",     
        // width: "350px",
        // width: "80%",
        width: "40%",
objectFit: "cover",
      marginTop:"10px",
        borderRadius:"10%",
        // objectFit: "contain",
        filter:"contrast(100%)"}}></img>

      <div style={{
        color: "black",
        fontSize:"30px"
      }}><b>Provost</b>
      <p style={{
        color: "black",
        fontFamily:"DFKai-SB",
        fontSize:"20px",
        lineHeight:"20px"}}><i>
      Adoka College Of Health Science & Technology(ACOHT)
      </i></p></div> 
      {/* <br> */}
      <div style={{fontFamily:"Sitka Text Semibold",
        color: "black",
        textAlign: "center",
        zIndex: 2,
        marginTop: "20px"
        }}>
      <p style={{
        textAlign:"justify",
        fontSize:"16px"
        }}>Our institution is dedicated to providing quality education and training in health-related fields. We are committed to producing highly skilled and competent health professionals who will contribute positively to the healthcare sector in Nigeria.</p>
    <p style={{
      textAlign:"justify",
      fontSize:"16px"
      }}>We believe that Adoka College of Health Science Technology, is a special place where students can develop their skills, knowledge, and perfect their profession. We are confident that you will find our institution to be a rewarding and enriching experience.</p> 

      <p style={{
      textAlign:"center",
      fontSize:"18px",
      cursor:"pointer",
      lineHeight: "40px",}}><i>Click here to to see what we offer.</i></p>
      <motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 200 }} 
  style={{
    borderRadius: "20px",
    color: "whitesmoke",
    marginBottom: "50px",
    textAlign: "center",
    cursor: "pointer",
    width: "120px",
    height: "50px",
    border: "2px solid darkslategray",
    padding: "10px 20px",
    background: "linear-gradient(to bottom right, #000000, #333333, #000000)",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.6)",
  }}
  onClick={() => {
    window.open(
      "https://wa.me/2348036008673?text=Hello%20I%20want%20to%20learn%20more%20about%20Adoka%20College",
      "_blank"
    );
  }}
>
  Learn More
</motion.button>

      </div>

    {/* </section> */}
    </motion.section>

    {/* second section container */}
    
  <motion.section
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9, ease: "easeOut" }}
  style={{
    borderRadius:"2% 10% 10% 2%",
    width: "58%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(145deg, rgb(59, 99, 99), #436060",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.45)",
    borderTop: "1px solid #333",
    borderBottom: "1px solid #333",
  }}
>

    {/* right image logo section */}
          <img style={{objectFit:"cover",filter: "brightness(100%)",borderRadius:"50%", 
          marginTop: "10px",maxHeight: "80%",maxWidth:"100%" 
          }}
        src="/images/CH10.jpg"
        alt="Adoka College of Health Science"/>
    <div style={{fontFamily:"Sitka Text Semibold",
        color: "gold",
        textAlign: "center"
        }}>
    <p><i>"Community Health Care is Our Concern"</i></p>
    </div>
    {/* Buttons Section */}
      <div style={{ marginTop: "10px",marginBottom:"10px" }}>
        {/* <motion.button whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 200 }} 
          style={{
            backgroundColor: "black",
            color: "whitesmoke",
            border: "none",
            padding: "10px 20px",
            width:"120px",
            borderRadius: "20px",
            marginRight: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          onMouseOver={(e) => {
          e.target.style.backgroundColor = "black";
          e.target.style.color = "gold";
        }}
        onMouseOut={(e) => {
  e.target.style.backgroundColor = "black";
  e.target.style.color = "whitesmoke";
}}

  onClick={() => {scrollToTop(); navigate("/ACOHSTLogin.jsx");}}
        >
          Login
        </motion.button>

        <motion.button whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 200 }} 
          style={{
            backgroundColor: "navy",
            color: "whitesmoke",
            border: "none",
            width:"120px",
            padding: "10px 20px",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          onMouseOver={(e) => {
          e.target.style.backgroundColor = "Navy";
          e.target.style.color = "gold";
        }}
        onMouseOut={(e) => {
          e.target.style.backgroundColor = "Navy";
          e.target.style.color = "whitesmoke";
        }}
          

  onClick={() => {
  scrollToTop();
  navigate("/ACOHSTSignup");
}}
        >
          Sign Up
        </motion.button> */}
      </div>
    {/* </section> */}
    </motion.section>
  </section>
  
  {/* home card images section */}
  {/* NEW IMAGE SLIDER SECTION WITH DISSOLVE TRANSITION */}
<section
  style={{
    width: "100%",
    height: "90vh",
    overflow: "hidden",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "black",
    marginTop: "10px",
    marginBottom:"3px",
    borderRadius: "20px",
  }}
>
  {cards.map((card, index) => (
    <img
      key={index}
      src={card.image}
      alt={card.title}
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        borderRadius: "20px",
        opacity: currentIndex === index ? 1 : 0, // active image fades in
        transition: "opacity 1.5s ease-in-out", // fade duration
        filter: "brightness(95%)",
      }}
    />
  ))}

  <div
    style={{
      position: "absolute",
      bottom: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      textAlign: "center",
      color: "gold",
      fontSize: "22px",
      background: "rgba(0, 0, 0, 0.6)",
      padding: "10px 20px",
      borderRadius: "12px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
    }}
  >
    {cards[currentIndex].title}
  </div>
</section>

    {/* card images section2 */}
    <section style={{fontFamily:"Sitka Text Semibold",fontSize:"24px",background:"darkslategray",color:"gold",width:"100%",borderRadius:"20px",display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "8px", marginBottom: "5px"}}>
    <h3><p>School Environment</p></h3>
    </section>
    <section style={{fontFamily:"Sitka Text Semibold",borderRadius:"20px",
    display: "flex",background: "whitesmoke",color:"black", 
      flexDirection: "column", alignItems: "center", textAlign: "center", 
      padding: "8px",}}>
    {/* <Cards cards={cards} style={{ justifyContent: "center" }} /> */}

{/* load more button */}
    <Cards cards={cards.slice(0, visibleCards)} style={{ justifyContent: "center" }}/>

    {visibleCards < cards.length && (
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: "spring", stiffness: 200 }}
    style={{
      marginTop: "20px",
      marginBottom:"10px",
      height: "40px",
      width: "130px",
      background: "linear-gradient(to bottom right, #000000, #333333, #000000)",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.6)",
      borderRadius: "20px",
      color: "gold",
      cursor: "pointer",
    }}
    onClick={loadMore}
  >
    Load More
  </motion.button>
)}
{/* end of load more button */}
    </section>
    </> 
  );
}
