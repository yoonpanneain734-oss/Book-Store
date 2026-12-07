import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    alert("Thank you for contacting us!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">
      {/* Contact Section */}
      <section className="contact-container">
        {/* Contact Information */}
        <div className="contact-info">
          <p className="contact-subtitle">CONTACT INFORMATION</p>
          <h2>Let's Talk!</h2>
          <p className="contact-description">
            Have a question or need help? Send us a message and we will be happy
            to assist you.
          </p>

          <div className="contact-info-item">
            <Mail size={22} />
            <div>
              <h3>Email</h3>
              <p>bookstore@example.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <Phone size={22} />
            <div>
              <h3>Phone</h3>
              <p>+95 9 123 456 789</p>
            </div>
          </div>

          <div className="contact-info-item">
            <MapPin size={22} />
            <div>
              <h3>Location</h3>
              <p>Yangon, Myanmar</p>
            </div>
          </div>

          <div className="contact-info-item">
            <Clock size={22} />
            <div>
              <h3>Opening Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
