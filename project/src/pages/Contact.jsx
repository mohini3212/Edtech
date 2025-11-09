import { useState } from "react";
import { Banner } from "./Banner";
import { MdOutlineEmail } from "react-icons/md";
import { FiPhone } from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa6";

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
    };

    // 
    const socials = [
        { icon: <MdOutlineEmail />, text: "mohini3212@gmail.com" },
        { icon: <FiPhone />, text: "7217611059" },
        { icon: <FaLinkedinIn />, text: "mohini" },
    ];
    return (
        <>
            <Banner
                title="Contact Us"
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "Contact Us" }
                ]}
            />

            {/*  */}
            <section className="container">
                <div className="margin-top">
                    <div className="heading">
                        <h2>Contact Us</h2>
                        <p>Have any questions? We’d love to hear from you!</p>
                    </div>
                    <div className="row d-flex">
                        <div className="col-md-6 mb-4">
                            <div className="form-section">
                                <form onSubmit={handleSubmit} action="https://formspree.io/f/xpzeabcd" method="POST"

                                >
                                    <h3>Get In Touch</h3>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Name"

                                    />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Email"

                                    />
                                    <textarea
                                        name="message"
                                        placeholder="Message"
                                        value={formData.message}
                                        rows="10"
                                        required

                                        onChange={handleChange}

                                    />
                                    <button
                                        className="btn3"

                                    >
                                        Submit
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="col-md-6">


                            {/* Socials */}
                            <div className="map mt-4">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.168509443803!2d85.31981921506146!3d27.70895498279198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQyJzMyLjIiTiA4NcKwMTknMTEuMyJF!5e0!3m2!1sen!2sin!4v1686755339640!5m2!1sen!2sin"
                                    width="100%"
                                    height={390}
                                    style={{ borderRadius:"1rem" }}
                                    allowFullScreen=""
                                    loading="lazy"
                                ></iframe>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

                    


        </>
    )
}