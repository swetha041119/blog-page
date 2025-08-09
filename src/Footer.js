import React from "react";
import "./Footer.css";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Logo */}
                <div className="footer-logo">
                    <img src="/logo.png" alt="Logo" />
                    <p>Connecting opportunities with people</p>
                </div>

                {/* Contact */}
                <div className="footer-section">
                    <h4>Contact</h4>
                    <a href="mailto:supportteam@tichi.app">supportteam@tichi.app</a>
                    <a href="mailto:grievance@tichi.app">grievance@tichi.app</a>
                </div>

                {/* Follow Us */}
                <div className="footer-section">
                    <h4>Follow Us</h4>
                    <div className="social-icons">
                        <a href="#"><FaYoutube /></a>
                        <a href="#"><FaFacebook /></a>
                        <a href="#"><FaInstagram /></a>
                    </div>
                </div>

                {/* Legal */}
                <div className="footer-section">
                    <h4>Legal</h4>
                    <a href="#">Terms and Conditions</a>
                    <a href="#">Privacy Policy</a>
                </div>
            </div>

            {/* Bottom Text */}
            <div className="footer-bottom">
                © 2025 Tichi. All rights reserved.
            </div>
        </footer>
    );
}
