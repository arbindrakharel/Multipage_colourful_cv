import { useState } from "react";
import { cvData } from "../data/cvData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required.";

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!emailOk) next.email = "Enter a valid email.";

    if (form.message.trim().length < 10) next.message = "Write at least 10 characters.";
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setDone("");

    const next = validate();
    setErrors(next);

    if (Object.keys(next).length === 0) {
      setDone("Thanks! Your message was submitted (demo only).");
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="page">
      {/* IMPORTANT: This wrapper makes it side-by-side */}
      <div className="contactGrid">
        {/* LEFT PANEL */}
        <div className="card">
          <h2>Contact</h2>
          <p className="muted">
            Open to internship opportunities, research collaborations, and entry-level roles
            in data science and machine learning.
          </p>

          <div className="contactList">
            <a href={`mailto:${cvData.contact.email}`} className="contactItem">
              <span className="contactLabel">Email</span>
              <strong className="contactValue">{cvData.contact.email}</strong>
            </a>

            <a
              href={cvData.contact.github}
              target="_blank"
              rel="noreferrer"
              className="contactItem"
            >
              <span className="contactLabel">GitHub</span>
              <strong className="contactValue">View Profile</strong>
            </a>

            <a
              href={cvData.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contactItem"
            >
              <span className="contactLabel">LinkedIn</span>
              <strong className="contactValue">View Profile</strong>
            </a>

            <div className="contactItem">
              <span className="contactLabel">Location</span>
              <strong className="contactValue">{cvData.location}</strong>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="card">
          <h2>Send a Message</h2>

          <form className="form" onSubmit={onSubmit}>
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your name"
              />
              {errors.name && <small className="error">{errors.name}</small>}
            </label>

            <label>
              Email
              <input
                name="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@example.com"
              />
              {errors.email && <small className="error">{errors.email}</small>}
            </label>

            <label>
              Message
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                rows="6"
                placeholder="Write a short message..."
              />
              {errors.message && <small className="error">{errors.message}</small>}
            </label>

            <button className="btn" type="submit">
              Submit
            </button>

            {done && <p className="success">{done}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
