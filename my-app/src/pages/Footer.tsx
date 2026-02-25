import React from "react";
import { FaInstagram, FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 mt-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10">
          
          {/* Brand & Description */}
          <div className="md:w-1/3">
            <h2 className="text-2xl font-extrabold text-yellow-200 mb-4">ShoeStore</h2>
            <p className="text-gray-400 leading-relaxed">
              Your ultimate destination for premium, stylish, and comfortable footwear. Step into the future with confidence and style.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:w-1/3">
            <h3 className="text-xl font-semibold text-yellow-200 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="hover:text-green-500 transition-colors duration-200">Home</a>
              </li>
              <li>
                <a href="/shop" className="hover:text-green-500 transition-colors duration-200">Shop</a>
              </li>
              <li>
                <a href="/about" className="hover:text-green-500 transition-colors duration-200">About</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-green-500 transition-colors duration-200">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:w-1/3">
            <h3 className="text-xl font-semibold text-yellow-200 mb-4">Contact Us</h3>
            <p className="mb-2">Email: <a href="mailto:support@shoestore.com" className="hover:text-green-500 transition-colors duration-200">support@shoestore.com</a></p>
            <p className="mb-4">Phone: <a href="tel:+1234567890" className="hover:text-green-500 transition-colors duration-200">+1 (234) 567-890</a></p>

            <div className="flex space-x-6 mt-2">
              <a
                href="https://www.instagram.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="   text-amber-200  hover:text-blue-500 transition-colors duration-200"
              >
                <FaInstagram size={28} />
              </a>
              <a
                href="https://twitter.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="   text-amber-200   hover:text-blue-400 transition-colors duration-200"
              >
                <FaTwitter size={28} />
              </a>
              <a
                href="https://www.facebook.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="  text-amber-200    hover:text-blue-600 transition-colors duration-200"
              >
                <FaFacebookF size={28} />
              </a>
              <a
                href="https://www.linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className= "  text-amber-200  hover:text-blue-700  transition-colors duration-200"
              >
                <FaLinkedinIn size={28} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-white">
  &copy; <span className="text-yellow-400">{new Date().getFullYear()}</span> ShoeStore. All rights reserved.
</div>
      </div>
    </footer>
  );
};

export default Footer;