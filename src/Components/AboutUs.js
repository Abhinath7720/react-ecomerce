import React from 'react';
import './AboutUs.css'; 

function AboutUs() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 mt-10 bg-white shadow-md rounded-lg">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">About Us</h1>

      <section className="space-y-6 text-gray-700 leading-relaxed">
        <p>
          Welcome to <span className="font-semibold text-blue-600">ShopEase</span> — your go-to destination for fashion, tech, and lifestyle essentials. We’re committed to delivering a top-tier online shopping experience built on quality, trust, and innovation.
        </p>

        <p>
          Founded in <strong>2025</strong>, ShopEase was born from a desire to make shopping easier, more enjoyable, and truly customer-first. From humble beginnings to a growing platform, our mission has always been rooted in passion and simplicity.
        </p>

        <p>
          Today, we proudly serve customers across <span className="font-medium text-green-600">India</span> and are excited to lead the way in eco-conscious and fair-trade eCommerce solutions.
        </p>

        <p>
          We hope you love our products just as much as we love curating them for you. Got a question or suggestion? We’d love to hear from you.
        </p>
      </section>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">🌟 Our Mission</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto">
          To simplify and elevate the shopping experience while championing sustainability, fair trade, and customer happiness.
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">👥 Our Team</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto">
          We are a dedicated crew of designers, developers, marketers, and support heroes — united by one goal: to serve you better every day.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
