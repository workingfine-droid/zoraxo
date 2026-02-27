import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaDribbble,
} from 'react-icons/fa';
import { footerContent } from '../config';

export default function Footer() {
  return (
    <footer className="bg-white pt-12 pb-4">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Subscribe */}
          <div>
            <div className="flex items-center mb-4">
              <span className="flex items-end gap-2">
                <span className="text-2xl lg:text-3xl font-bold text-primary-navy tracking-tight uppercase">
                  {footerContent.brand.name}
                </span>
                <span className="text-[10px] text-primary-navy tracking-tight pb-1">
                  {footerContent.brand.tagline}
                </span>
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              {footerContent.brand.description}
            </p>

            <div className="flex space-x-4 mt-6">
              <a
                href={footerContent.social.facebook}
                className="text-gray-500 hover:text-blue-500 text-xl"
              >
                <FaFacebookF />
              </a>
              <a
                href={footerContent.social.twitter}
                className="text-gray-500 hover:text-blue-500 text-xl"
              >
                <FaTwitter />
              </a>
              <a
                href={footerContent.social.dribbble}
                className="text-gray-500 hover:text-blue-500 text-xl"
              >
                <FaDribbble />
              </a>
              <a
                href={footerContent.social.instagram}
                className="text-gray-500 hover:text-blue-500 text-xl"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <span className="font-semibold text-primary-navy text-lg mb-4 block">
              {footerContent.sections.services.title}
            </span>
            <ul className="space-y-3">
              {footerContent.sections.services.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-blue-500 hover:underline hover-circle"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Technologies */}
          <div>
            <span className="font-semibold text-primary-navy text-lg mb-4 block">
              Technologies
            </span>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  SAP S/4 HANA
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Salesforce
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  AWS
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  UiPath
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Pyramid Analytics
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Microsoft
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Cybersecurity
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Celonis
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  DataBricks
                </a>
              </li>
            </ul>
          </div>
          {/* Industries */}
          <div>
            <span className="font-semibold text-primary-navy text-lg mb-4 block">
              Industries
            </span>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Utilities
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Retail
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Life Sciences
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Manufacturing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  BFSI
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  High-tech
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Government
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Oil & Gas
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Professional Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-blue-500 hover:underline hover-circle"
                >
                  Others
                </a>
              </li>
            </ul>
          </div>
          {/* Contact Us */}
          {/* <div>
            <span className="font-semibold text-primary-navy text-lg mb-4 block">
              Contact Us
            </span>
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-500 text-xl">
                <FaEnvelope />
              </div>
              <div>
                <span className="font-semibold text-primary-navy">
                  Mail Us:
                </span>
                <div className="text-gray-700">Zoraxo@gmail.com</div>
              </div>
            </div>
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-500 text-xl">
                <FaMapMarkerAlt />
              </div>
              <div>
                <span className="font-semibold text-primary-navy">
                  Address:
                </span>
                <div className="text-gray-700">
                  3770 hidden meadow drive
                  <br />
                  venturia, nd 58489
                </div>
              </div>
            </div>
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-500 text-xl">
                <FaPhone />
              </div>
              <div>
                <span className="font-semibold text-primary-navy">Phone:</span>
                <div className="text-gray-700">(704) 555–0127</div>
              </div>
            </div>
          </div> */}
        </div>
        {/* Copyright & Up Arrow */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-blue-100 pt-6 mt-6">
          <div className="text-gray-500 text-sm">
            &copy; {footerContent.copyright.year}{' '}
            {footerContent.copyright.companyName}.{' '}
            {footerContent.copyright.text}
          </div>
          <button className="w-10 h-10 rounded-full border-2 border-blue-500 flex items-center justify-center text-blue-500 hover:bg-blue-50 transition mt-4 md:mt-0">
            <svg
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
