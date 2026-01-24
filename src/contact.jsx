import { FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa';
import './App.css'
export default function Contact() {
    return (
        <>
        <section
            id="contact"
            style={{
                // margin: "10px",         
                marginTop: "20px",       
                marginBottom: "20px",    
                textAlign: "center",
                padding: "50px 20px",     
                minHeight: "50vh",
                fontSize: "25px",
                maxWidth: "1200px",
            }}>
            <div style={{
                fontFamily:"Sitka Text Semibold",
                fontSize:"24px", 

            }}>
                <h2 style={{
                color:"gold",
                fontFamily:"Sitka Text Semibold",
                fontSize:"30px",

                }}>CONTACT US</h2>
                <p>Adoka College of Health Science and Technology,Ogodumu II,is here to make your life easier</p>
                <p>Contact us for any questions or inquiries</p>
                <p>We would love to hear from you. You can reach us on our socials</p>
            </div>
            
            <div>
                <a href=""
                    target="_blank"
                    rel="noopener nonreferrer"
                    title="Whatsapp"
                    style={{
                        color: "green",
                        fontSize: "50px",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 20px",

                    }}
                ><FaWhatsapp /></a>

                <a
                    href=""
                    target="_blank"
                    rel="noopener nonreferrer"
                    title="Facebook"
                    style={{
                        color: "blue",
                        fontSize: "50px",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 20px",

                    }}>
                    <FaFacebook />
                </a>

                <a

                    href="https://instagram.com/yourprofile"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        background:
                            "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                        color: "#fff",
                        fontSize: "50px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                        textDecoration: "none",
                        margin: "0 20px",
                    }}>
                    <FaInstagram />
                </a>
                <p style={{margin:"30px 0"}}>You can also reach us on our phone number: 07039901934</p>


            </div>
        </section>
        </>
    )
}