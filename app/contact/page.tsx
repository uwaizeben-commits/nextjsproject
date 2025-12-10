"use client";

import { useState } from "react";
import styles from "./contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <main className={styles.main}>
      <section className={styles.contactSection}>
        <h1 className={styles.title}>Get In Touch</h1>
        <p className={styles.subtitle}>
          Have a question or want to work together? Feel free to reach out!
        </p>

        <div className={styles.contactContainer}>
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <div className={styles.iconBox}>📧</div>
              <h3>Email</h3>
              <p>your.email@example.com</p>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.iconBox}>📱</div>
              <h3>Phone</h3>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.iconBox}>📍</div>
              <h3>Location</h3>
              <p>San Francisco, CA</p>
            </div>
            <div className={styles.infoCard}>
              <div className={styles.iconBox}>🔗</div>
              <h3>Social</h3>
              <div className={styles.socialLinks}>
                <a href="#" className={styles.socialLink}>LinkedIn</a>
                <a href="#" className={styles.socialLink}>GitHub</a>
                <a href="#" className={styles.socialLink}>Twitter</a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="Your name"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={styles.input}
                placeholder="your.email@example.com"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className={styles.textarea}
                placeholder="Your message..."
              ></textarea>
            </div>

            <button type="submit" className={styles.submitButton}>
              Send Message
            </button>

            {submitted && (
              <div className={styles.successMessage}>
                Thank you! Your message has been sent successfully.
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
