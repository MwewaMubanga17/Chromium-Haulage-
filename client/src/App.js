import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Homescreen from "./Screens/Homescreen";
import PartnerRegistrationForm from "./Components/PartnerRegistrationForm";
import UserRegistrationForm from "./Components/UserRegistrationForm";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="App min-vh-100" style={{ backgroundColor: "#0b0f17" }}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Homescreen />} />
          <Route path="/register/customer" element={<UserRegistrationForm />} />
          <Route
            path="/register/partner"
            element={<PartnerRegistrationForm />}
          />
          <Route
            path="/services"
            element={
              <div className="container py-5 text-center text-light">
                <h2 className="fw-semibold">Services</h2>
                <p>From fleet management to equipment hire, Chromium Haulage has you covered.</p>
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;