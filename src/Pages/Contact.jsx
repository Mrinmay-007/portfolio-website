


import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { MdEmail } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa6";
import { FiSend } from "react-icons/fi";
import useJsonData from "../hooks/useJsonData";
import DataStatus from "../components/DataStatus";

export default function Contact() {
  const { data: contact, loading, error } = useJsonData("/data/contact.json");

  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus("success");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center px-4 sm:px-6 py-12 pt-24 md:pt-32">

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 md:gap-12">

        {/* Left Section */}
        <div className="text-white flex flex-col justify-center">

          {loading || error ? (
            <DataStatus loading={loading} error={error} label="contact info" />
          ) : (
            <>
              <h2 className="text-2xl md:text-3xl font-bold text-blue-400 mb-4">
                {contact.heading}
              </h2>

              <p className="text-gray-400 mb-8 text-sm md:text-base">
                {contact.subheading}
              </p>

              <div className="space-y-6">

                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-700/20 rounded-xl">
                    <MdEmail className="text-purple-400 text-xl md:text-2xl" />
                  </div>

                  <div>
                    <h4 className="text-base md:text-lg font-semibold">
                      Email
                    </h4>
                    <p className="text-gray-400 text-sm md:text-base">
                      {contact.email}
                    </p>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-700/20 rounded-xl">
                    <FaLinkedinIn className="text-[#5aa2ea] text-xl md:text-2xl" />
                  </div>

                  <div>
                    <h4 className="text-base md:text-lg font-semibold">
                      LinkedIn
                    </h4>

                    <a
                      href={contact.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:underline text-sm md:text-base"
                    >
                      {contact.linkedin.displayText}
                    </a>
                  </div>
                </div>

              </div>
            </>
          )}

        </div>

        {/* Right Section - Contact Form */}
        <div className="bg-[#1e293b] p-6 sm:p-8 rounded-2xl shadow-lg">

          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
            Send Me a Message
          </h3>

          <p className="text-gray-400 text-sm mb-6">
            Have a question or want to work together? Feel free to contact me.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Your Name
              </label>

              <input
                type="text"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                maxLength={100}
                className="w-full px-4 py-3 rounded-lg bg-[#0f172a] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Your Email
              </label>

              <input
                type="email"
                name="from_email"
                value={formData.from_email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                maxLength={254}
                className="w-full px-4 py-3 rounded-lg bg-[#0f172a] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                maxLength={150}
                className="w-full px-4 py-3 rounded-lg bg-[#0f172a] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Your Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows={5}
                required
                maxLength={5000}
                className="w-full px-4 py-3 rounded-lg bg-[#0f172a] border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition resize-none"
              />
            </div>

            {/* Status */}
            {status === "success" && (
              <p className="text-green-400 text-sm">
                Message sent successfully! I'll get back to you soon.
              </p>
            )}

            {status === "error" && (
              <p className="text-red-400 text-sm">
                Failed to send message. Please try again.
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              {sending ? "Sending..." : "Send Message"}
              {!sending && <FiSend />}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}
