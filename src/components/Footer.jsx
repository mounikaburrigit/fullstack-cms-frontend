import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import API from "../services/api.js"

const Footer = () => {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await API.get("/settings");
      setSettings(res.data.settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              {settings.siteName || "CMS Website"}
            </h2>

            <p className="text-gray-400 leading-7">
              {settings.footerText ||
                "A modern Content Management System built with React, Express and MongoDB."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-blue-400">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-blue-400">
                  About
                </Link>
              </li>

              <li>
                <Link to="/pages" className="hover:text-blue-400">
                  Pages
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-blue-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact
            </h3>

            <div className="space-y-3">
              <p>📧 {settings.email || "admin@cms.com"}</p>
              <p>📞 {settings.phone || "+91 98765 43210"}</p>
              <p>📍 {settings.address || "Hyderabad, Telangana"}</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4 mt-5">
              <a
                href="#"
                className="bg-blue-600 hover:bg-blue-700 p-3 rounded-full"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-pink-600 hover:bg-pink-700 p-3 rounded-full"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="bg-blue-500 hover:bg-blue-600 p-3 rounded-full"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="bg-gray-700 hover:bg-gray-800 p-3 rounded-full"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-10" />

        <div className="text-center text-gray-400">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">
            {settings.siteName || "CMS Website"}
          </span>
          . All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;