import {
  FaHeartbeat,
  FaPhoneAlt,
  FaClock,
  FaHospital,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-neutral text-neutral-content">

      <div className="container mx-auto px-4 lg:px-8 py-14">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <FaHeartbeat />
              </div>

              <span className="text-xl font-bold">
                MediCare
              </span>

            </div>

            <p className="mt-5 text-sm opacity-70 leading-relaxed max-w-xs">
              Making quality healthcare more accessible,
              convenient and patient-focused.
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-6">

              <button className="btn btn-sm btn-circle btn-ghost">
                <FaFacebookF />
              </button>

              <button className="btn btn-sm btn-circle btn-ghost">
                <FaInstagram />
              </button>

              <button className="btn btn-sm btn-circle btn-ghost">
                <FaLinkedinIn />
              </button>

              <button className="btn btn-sm btn-circle btn-ghost">
                <FaTwitter />
              </button>

            </div>

          </div>

          {/* Company */}
          <div>

            <h4 className="font-bold mb-4">
              Company
            </h4>

            <ul className="space-y-3 text-sm opacity-70">

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  About Us
                </a>
              </li>

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  Our Doctors
                </a>
              </li>

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  Careers
                </a>
              </li>

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Services */}
          <div>

            <h4 className="font-bold mb-4">
              Services
            </h4>

            <ul className="space-y-3 text-sm opacity-70">

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  General Medicine
                </a>
              </li>

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  Cardiology
                </a>
              </li>

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  Diagnostics
                </a>
              </li>

              <li>
                <a className="hover:text-primary transition cursor-pointer">
                  Online Consultation
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h4 className="font-bold mb-4">
              Contact
            </h4>

            <div className="space-y-4 text-sm opacity-70">

              <p className="flex gap-3 items-start">
                <FaPhoneAlt className="mt-1 shrink-0" />
                <span>
                  +91 98765 43210
                </span>
              </p>

              <p className="flex gap-3 items-start">
                <FaClock className="mt-1 shrink-0" />
                <span>
                  Available 24/7
                </span>
              </p>

              <p className="flex gap-3 items-start">
                <FaHospital className="mt-1 shrink-0" />
                <span>
                  Bhopal, Madhya Pradesh
                </span>
              </p>

            </div>

          </div>

        </div>

        <div className="divider opacity-20" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 text-sm opacity-60">

          <p>
            © 2026 MediCare. All rights reserved.
          </p>

          <div className="flex gap-5">

            <a className="hover:text-primary cursor-pointer">
              Privacy Policy
            </a>

            <a className="hover:text-primary cursor-pointer">
              Terms of Service
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;