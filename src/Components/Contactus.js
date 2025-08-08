import React from 'react';


function Contactus() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">Contact Us</h1>
        <p className="text-center text-gray-600 mb-8">We’d love to hear from you! Fill out the form or reach us directly.</p>

        <div className="d-flex justify-content-center gap-5 align-items-center cols-2 gap-8">
          {/* Contact Form */}
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows="4"
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="Type your message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>

          {/* Contact Details */}
          <div className="space-y-6 text-gray-700">
            <div>
              <h2 className="text-lg font-semibold">Email</h2>
              <p>support@yourecommerce.com</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold">Phone</h2>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold">Address</h2>
              <p>
                Your E-commerce Company<br />
                123 Market Street,<br />
                Kannur, Kerala, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contactus;
