"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";

// Banner image from public folder
const Taj = "/Images/Home/Footer/5.png";

const Page = () => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState({ text: "", type: "" });

  // Form submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ text: "", type: "" });

    const result = await sendEmailService(form.current);
    setStatus(result);

    if (result.type === "success" && form.current) {
      form.current.reset();
    }
  };

  return (
    <>
      {/* Banner Section */}
      <div
        className="relative flex items-center justify-center h-[280px] sm:h-[380px] md:h-[480px] lg:h-[580px] bg-cover bg-center"
        style={{ backgroundImage: `url(${Taj})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        {/* <div className="absolute inset-0 flex flex-col justify-end px-4 sm:px-8 md:px-10 pb-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
            <span className="hidden sm:block w-16 h-[2px] bg-white"></span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl text-white font-semibold cinzel-text">
              📬 Contact Us
              <br className="hidden sm:block" />
              <span className="text-gray-200">
                Reach out with queries, bookings, or partnership ideas.
              </span>
            </h1>
            <div className="sm:mt-0 sm:ml-auto w-fit px-4 py-2 rounded shadow text-base light-brown-bg text-gray-800">
              <Link href="/" className="text-gray-700 hover:text-white">
                Home
              </Link>{" "}
              &nbsp;/&nbsp;
              <span className="brown-text">Contact</span>
            </div>
          </div>
        </div> */}
      </div>

      {/* Contact Form Section */}
      <section className="light-brown-bg py-[100px] w-full px-[5%] md:px-[100px]">
        <div className="w-full px-[5%] bg-white rounded-[20px] border border-gray-200 shadow-xl py-16">
          <h2 className="text-3xl sm:text-4xl font-bold brown-text text-center mb-10">
            Get in Touch
          </h2>

          <form ref={form} onSubmit={handleSubmit} className="space-y-6">
            {/* First and Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center border rounded-lg px-4 py-3 light-brown-bg">
                <UserIcon className="w-5 h-5 brown-text mr-3" />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Your First Name"
                  className="w-full bg-transparent outline-none"
                  required
                />
              </div>
              <div className="flex items-center border rounded-lg px-4 py-3 light-brown-bg">
                <UserIcon className="w-5 h-5 brown-text mr-3" />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Enter Your Last Name"
                  className="w-full bg-transparent outline-none"
                  required
                />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center border rounded-lg px-4 py-3 light-brown-bg">
                <EnvelopeIcon className="w-5 h-5 brown-text mr-3" />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  className="w-full bg-transparent outline-none"
                  required
                />
              </div>
              <div className="flex items-center border rounded-lg px-4 py-3 light-brown-bg">
                <PhoneIcon className="w-5 h-5 brown-text mr-3" />
                <input
                  type="tel"
                  name="contact"
                  placeholder="Enter Your Phone Number"
                  className="w-full bg-transparent outline-none"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="flex items-start border rounded-lg px-4 py-3 light-brown-bg">
              <PencilSquareIcon className="w-5 h-5 brown-text mr-3 mt-1" />
              <textarea
                name="message"
                rows={5}
                placeholder="Your Message..."
                className="w-full bg-transparent outline-none resize-none"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
              aria-label="send"
                type="submit"
                className="brown-bg hover:bg-[#e6b326] text-white px-10 py-3 rounded-full font-semibold tracking-widest transition-transform hover:scale-105 duration-300"
              >
                SEND
              </button>
            </div>

            {/* Status Message */}
            {status.text && (
              <p
                className={`mt-6 text-center font-semibold ${status.type === "success" ? "text-green-600" : "text-red-600"
                  }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
};

export default Page;

// ✅ Send Email Service Function
async function sendEmailService(
  form: HTMLFormElement | null
): Promise<{ text: string; type: string }> {
  if (!form) return { text: "Form not found!", type: "error" };

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  try {
    const res = await fetch("/api/sendContactEmail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Server error:", errText);
      return { text: "Server error, please try again later.", type: "error" };
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Network error:", error);
    return { text: "Failed to send message.", type: "error" };
  }
}
