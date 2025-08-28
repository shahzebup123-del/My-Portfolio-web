import React from "react";

const Contact = () => {
  return (
    <div
      id="contact"
      className="w-full min-h-screen bg-black flex flex-col items-center justify-center px-4 py-12"
    >
      <h1 className="text-sky-500 font-semibold text-3xl md:text-4xl mb-10 text-center">
        Get in Touch
      </h1>

      <form className="w-full max-w-lg bg-gray-900 p-6 rounded-xl shadow-lg space-y-6">
        {/* Name */}
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-3 rounded-lg border border-gray-700 bg-black text-white focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-lg border border-gray-700 bg-black text-white focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Message
          </label>
          <textarea
            rows="4"
            placeholder="Write your message"
            className="w-full p-3 rounded-lg border border-gray-700 bg-black text-white focus:outline-none focus:border-sky-500"
          ></textarea>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-black text-sky-500 border border-sky-500 py-3 rounded-lg font-semibold hover:bg-sky-600 hover:text-white transition duration-300"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
