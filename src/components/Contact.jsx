import React, { useRef } from "react";
import { FaPhone, FaEnvelope, FaGithub } from "react-icons/fa";
import emailjs from "emailjs-com";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_6phptnz",     // ✅ Your Service ID
        "template_th7d1fu",    // ✅ Your Template ID (updated)
        form.current,
        "wVoMDnx2cAMsAZYaq"    // ✅ Your Public Key
      )
      .then(
        (result) => {
          console.log("✅ Email sent:", result.text);
          alert("Email sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error("❌ Email failed:", error);
          alert("Email failed. Check console for details.");
        }
      );
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-20 bg-gradient-to-r from-pink-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">Contact Me</h2>
        <p className="mb-10 text-gray-700 text-lg md:text-xl">
          I'd love to hear from you! Reach me through any of the following or send a message directly.
        </p>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div className="flex items-center gap-4 p-6 border rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 bg-white">
            <FaPhone className="text-pink-500 text-2xl" />
            <div>
              <p className="text-gray-700 font-semibold">Phone</p>
              <p className="text-gray-600">+252 61 977 2173</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-6 border rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 bg-white">
            <FaEnvelope className="text-pink-500 text-2xl" />
            <div>
              <p className="text-gray-700 font-semibold">Email</p>
              <p className="text-gray-600">falisqueen884@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-6 border rounded-xl shadow hover:shadow-lg transition transform hover:-translate-y-1 bg-white">
            <FaGithub className="text-pink-500 text-2xl" />
            <div>
              <p className="text-gray-700 font-semibold">GitHub</p>
              <a
                href="https://github.com/falisqueen"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-pink-500 transition"
              >
                github.com/falisqueen
              </a>
            </div>
          </div>
        </div>

        {/* Email Form */}
        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4 max-w-xl mx-auto">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            className="px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-pink-300 resize-none"
          />
          <button
            type="submit"
            className="bg-pink-500 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-pink-600 transition transform hover:-translate-y-1"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
