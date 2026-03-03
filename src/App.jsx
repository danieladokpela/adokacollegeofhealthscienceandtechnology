import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Navbar from "./navbar.jsx"
import AdmissionForm from "./admissionformACOHST";
import About from "./about.jsx";
import Contact from "./contact.jsx";
import API from "./API.jsx";
import './App.css'
import './footer.css'
import Footer from "./footer.jsx"
import Home from "./home.jsx"
// import ACOHSTSignup from "./ACOHSTSignup";
// import ACOHSTLogin from "./ACOHSTLogin"
// import AIChatbot from "./chatbox.jsx";
// import Function from "./function.jsx";
export default function App() {
  return (
    <div>
    <Router>
    <Navbar/>
    <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admission" element={<AdmissionForm />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Api" element={<API />} />
          {/* <Route path="/ACOHSTSignup" element={<ACOHSTLogin />} /> */}
          {/* <Route path="/ACOHSTSignup" element={<ACOHSTSignup />} /> */}

    </Routes>
    <Footer/>
      {/* <AIChatbot /> */}
      {/* <Function/> */}
    </Router>
    </div> 
  )
}

