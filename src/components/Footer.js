import { FaInstagram, FaTiktok, FaFacebook, FaSnapchat, FaCcVisa, FaCcMastercard, FaCcDinersClub } from "react-icons/fa";
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-500 py-16 px-4 md:px-20 text-gray-800">
      {/* Contact Information */}
      <div className="mb-12 text-center md:text-left">
        <p className="text-xl font-semibold">1800-4125-567</p>
        <p className="text-lg">4 Rue Raffin</p>
        <p className="text-lg">93220 Gagny</p>
        <a href="mailto:support@kete.com" className="text-lg font-medium text-teal-600 hover:text-teal-700">
          support@kete.com
        </a>
        
        {/* Social Media Icons */}
        <div className="flex justify-center md:justify-start space-x-4 mt-4 text-teal-600">
          <FaInstagram size={24} />
          <FaTiktok size={24} />
          <FaFacebook size={24} />
          <FaSnapchat size={24} />
        </div>
      </div>

      {/* Footer Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {/* Company Section */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Company</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-teal-700">About Us</a></li>
            <li><a href="#" className="hover:text-teal-700">Affiliate Program</a></li>
            <li><a href="#" className="hover:text-teal-700">Press Links</a></li>
            <li><a href="#" className="hover:text-teal-700">Business Accounts</a></li>
          </ul>
        </div>

        {/* Help Section */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Help</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-teal-700">Email Us</a></li>
            <li><a href="#" className="hover:text-teal-700">Help & FAQ</a></li>
            <li><a href="#" className="hover:text-teal-700">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-teal-700">Gift Cards</a></li>
          </ul>
        </div>

        {/* Quick Links Section */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-teal-700">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-teal-700">Return Policy</a></li>
            <li><a href="#" className="hover:text-teal-700">We are hiring</a></li>
            <li><a href="#" className="hover:text-teal-700">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Brands Section */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Brands</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-teal-700">KETE</a></li>
          </ul>
          
          {/* Payment Icons */}
          <div className="flex space-x-4 mt-4 text-teal-600">
            <FaCcVisa size={32} />
            <FaCcMastercard size={32} />
            <FaCcDinersClub size={32} />
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="flex justify-center items-center space-x-4 mt-8 text-gray-200 text-sm md:text-base">
        <p>2024 © Copyright KETE</p>
        <span>|</span>
        <p><a href="#" className="hover:text-teal-700">Free delivery</a></p>
        <span>|</span>
        <p><a href="#" className="hover:text-teal-700">Expert Support</a></p>
        <span>|</span>
        <p><a href="#" className="hover:text-teal-700">Buyer Discount</a></p>
        <span>|</span>
        <p><a href="#" className="hover:text-teal-700">Secure payments</a></p>
      </div>
    </footer>
  );
};

export default Footer;
