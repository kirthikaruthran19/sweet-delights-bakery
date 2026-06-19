import "./Footer.css";
import { PiCakeLight } from "react-icons/pi";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-logo">

          <PiCakeLight className="footer-icon" />

          <h3>Sweet Delights</h3>

        </div>

        <p className="footer-tagline">
          Freshly baked happiness delivered to your door.
        </p>

        <p className="footer-copyright">
          © 2025 Sweet Delights Bakery. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;