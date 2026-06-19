import "./Contact.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { useState } from "react";

import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaInstagram,
    FaFacebookF,
    FaWhatsapp,
} from "react-icons/fa";

function Contact() {

    const [formData, setFormData] =
        useState({
            name: "",
            email: "",
            subject: "",
            message: "",
        });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (
            !formData.name ||
            !formData.email ||
            !formData.subject ||
            !formData.message
        ) {
            alert(
                "Please fill all fields."
            );
            return;
        }

        const messages =
            JSON.parse(
                localStorage.getItem(
                    "contactMessages"
                )
            ) || [];

        messages.push({
            ...formData,
            createdAt:
                new Date().toLocaleString(),
        });

        localStorage.setItem(
            "contactMessages",
            JSON.stringify(messages)
        );

        alert(
            "Message sent successfully!"
        );

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });
    };

    return (
        <>
            <Navbar />

            <section className="contact-page">

                <div className="contact-header">

                    <span>
                        📞 Contact Us
                    </span>

                    <h1>
                        We'd Love To Hear
                        From You
                    </h1>

                    <p>
                        Have a question,
                        custom cake request,
                        or feedback? Reach
                        out to our team.
                    </p>

                </div>

                <div className="contact-container">

                    {/* LEFT */}

                    <div className="contact-info">

                        <div className="info-card">

                            <FaPhoneAlt />

                            <div>
                                <h3>
                                    Phone
                                </h3>

                                <p>
                                    +91 9876543210
                                </p>
                            </div>

                        </div>

                        <div className="info-card">

                            <FaEnvelope />

                            <div>
                                <h3>
                                    Email
                                </h3>

                                <p>
                                    sweetdelights@gmail.com
                                </p>
                            </div>

                        </div>

                        <div className="info-card">

                            <FaMapMarkerAlt />

                            <div>
                                <h3>
                                    Address
                                </h3>

                                <p>
                                    123 Bakery Street,
                                    Chennai,
                                    Tamil Nadu
                                </p>
                            </div>

                        </div>

                        <div className="info-card">

                            <FaClock />

                            <div>
                                <h3>
                                    Business Hours
                                </h3>

                                <p>
                                    Mon - Fri :
                                    9 AM - 9 PM
                                </p>

                                <p>
                                    Sat - Sun :
                                    8 AM - 10 PM
                                </p>
                            </div>

                        </div>

                        <div className="social-links">

                            <a href="#">
                                <FaInstagram />
                            </a>

                            <a href="#">
                                <FaFacebookF />
                            </a>

                            <a href="#">
                                <FaWhatsapp />
                            </a>

                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="contact-form-wrapper">

                        <form
                            onSubmit={
                                handleSubmit
                            }
                            className="contact-form"
                        >

                            <h2>
                                Send Message
                            </h2>

                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={
                                    formData.name
                                }
                                onChange={
                                    handleChange
                                }
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                value={
                                    formData.email
                                }
                                onChange={
                                    handleChange
                                }
                            />

                            <input
                                type="text"
                                name="subject"
                                placeholder="Subject"
                                value={
                                    formData.subject
                                }
                                onChange={
                                    handleChange
                                }
                            />

                            <textarea
                                name="message"
                                placeholder="Write your message..."
                                rows="6"
                                value={
                                    formData.message
                                }
                                onChange={
                                    handleChange
                                }
                            />

                            <button
                                type="submit"
                            >
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>

            </section>

            <Footer />
        </>
    );
}

export default Contact;