import { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";
import "./navbar.css";

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <nav>
      <ul>
        <li>
          <Link to="/" onClick={scrollToTop}>
            Home
          </Link>
        </li>
     
        {/* DROPDOWN MENU START */}
        <li
          className="dropdown"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <Link to="/about" onClick={scrollToTop} className="dropbtn">
            About ▼
          </Link>
          {showDropdown && (
            <ul className="dropdown-content">
              {/* <li>
                <Link to="/history" onClick={scrollToTop}>
                  History
                </Link>
              </li> */}
         <li>
          <Link
            to="/admissionformACOHST.html"
            onClick={(e) => {
              e.preventDefault(); // prevent React Router from navigating in the same tab
              scrollToTop();
              window.open("/admissionformACOHST.html", "_blank", "noopener,noreferrer");
            }}
          >
            Admission
          </Link>
        </li>   
              {/* <li>
                <Link to="/Payments" onClick={scrollToTop}>
                  Payments
                </Link>
              </li>
              <li>
                <Link to="/Hostel" onClick={scrollToTop}>
                  Hostel
                </Link>
              </li> */}
            </ul>
          )}
        </li>
        {/* DROPDOWN MENU END */}
           <li>
          <Link to="/contact" onClick={scrollToTop}>
            Contact
          </Link>
        </li>
           
            {/* <li>
          <Link to="/Api" onClick={scrollToTop}>
            Api
          </Link>
        </li> */}

        <li>
          {/* <button
            onClick={() =>
              window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: "smooth",
              })
            }
            style={{
              position: "fixed",
              bottom: "10px",
              right: "10px",
              backgroundColor: "whitesmoke",
              color: "black",
              border: "none",
              borderRadius: "10%",
              width: "30px",
              height: "40px",
              fontSize: "16px",
              cursor: "pointer",
              textAlign: "center",
              display: "inline-block",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
              borderWidth: "6px 4px 4px 6px",
              borderColor: "darkslategray",
            }}
          >
            |||
          </button> */}
        </li>
      </ul>
    </nav>
  );
}
