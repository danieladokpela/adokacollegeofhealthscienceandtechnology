import "./admissionformACOHST.css";

export default function AdmissionForm() {
  return (
    <div className="container">
      {/* Header with Logo */}
      <div className="header">
        <img src="CH10.jpg" alt="ACOHST Logo" />
        <h2>Adoka College of Health Science & Technology</h2>
        <p>
          Ogodumu II Adoka (Abuja Expressway), P.O. BOX 280, Otukpo, Benue
          State, Nigeria
        </p>
        <p className="approved">(GOVERNMENT APPROVED)</p>
        <p>Reg No: MOH/CHT/C22/180 &nbsp; | &nbsp; Tel: 08036008673</p>
        <div className="admission-box">ADMISSION FORM</div>
        <h3>Session: 2025/2026</h3>
      </div>

      {/* Admission Fee */}
      <div className="fee">Admission Form Fee: ₦5,000 only</div>

      {/* Passport Upload */}
      <div className="passport">
        <span className="passport-label">Upload<br />Passport</span>
        <input type="file" name="passport" accept="image/*" />
      </div>

      {/* FORM */}
      <form>
        <div className="section-title">Personal Information</div>
        {/* ... rest of your form ... */}
      </form>
    </div>
  );
}
