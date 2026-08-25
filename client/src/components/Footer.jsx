import React from "react";
import {
  FaHeartbeat,
  FaUserMd,
  FaClinicMedical,
  FaCalendarCheck,
  FaPills,
  FaFileInvoiceDollar,
  FaUsers,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer
      className="
        bg-slate-950
        text-slate-100
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          px-5
          sm:px-8
        "
      >

        {/* =================================================
            MAIN FOOTER
        ================================================= */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-5
            gap-10
            py-14
          "
        >

          {/* =================================================
              BRAND
          ================================================= */}

          <div className="lg:col-span-2">

            <div className="flex items-center gap-3">

              <div
                className="
                  w-12
                  h-12
                  rounded-xl
                  bg-white
                  flex
                  items-center
                  justify-center
                  overflow-hidden
                  shadow-lg
                "
              >
                <img
                  src="/holisticare-logo.png"
                  alt="Holisticare Logo"
                  className="
                    w-full
                    h-full
                    object-contain
                    p-1
                  "
                />
              </div>

              <div>

                <h2 className="text-2xl font-bold text-white">
                  Holisti<span className="text-primary">care</span>
                </h2>

                <p
                  className="
                    text-[9px]
                    text-slate-400
                    mt-1
                    tracking-wide
                  "
                >
                  HOMEOPATHIC WELLNESS & CLINIC MANAGEMENT
                </p>

              </div>

            </div>

            <p
              className="
                mt-6
                max-w-md
                text-sm
                leading-6
                text-slate-400
              "
            >
              Holisticare connects patients with nearby homeopathic
              doctors and clinics while helping healthcare professionals
              manage patients, appointments, medicines and billing.
            </p>

            {/* Social */}

            <div className="flex gap-3 mt-6">

              <a
                href="#"
                aria-label="Facebook"
                className="
                  w-9
                  h-9
                  rounded-lg
                  bg-white/5
                  flex
                  items-center
                  justify-center
                  text-slate-400
                  hover:bg-primary
                  hover:text-white
                  transition
                "
              >
                <FaFacebookF size={14} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="
                  w-9
                  h-9
                  rounded-lg
                  bg-white/5
                  flex
                  items-center
                  justify-center
                  text-slate-400
                  hover:bg-primary
                  hover:text-white
                  transition
                "
              >
                <FaInstagram size={14} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="
                  w-9
                  h-9
                  rounded-lg
                  bg-white/5
                  flex
                  items-center
                  justify-center
                  text-slate-400
                  hover:bg-primary
                  hover:text-white
                  transition
                "
              >
                <FaTwitter size={14} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="
                  w-9
                  h-9
                  rounded-lg
                  bg-white/5
                  flex
                  items-center
                  justify-center
                  text-slate-400
                  hover:bg-primary
                  hover:text-white
                  transition
                "
              >
                <FaLinkedinIn size={14} />
              </a>

            </div>

          </div>

          {/* =================================================
              PATIENTS
          ================================================= */}

          <div>

            <h3 className="font-bold text-white mb-5">
              For Patients
            </h3>

            <ul className="space-y-3 text-sm">

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("doctors")}
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaUserMd size={12} />
                  Find a Doctor
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("doctors")}
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaClinicMedical size={12} />
                  Find a Clinic
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaCalendarCheck size={12} />
                  Book Appointment
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("services")}
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaMapMarkerAlt size={12} />
                  Nearby Care
                </button>
              </li>

            </ul>

          </div>

          {/* =================================================
              DOCTORS & CLINICS
          ================================================= */}

          <div>

            <h3 className="font-bold text-white mb-5">
              Doctors & Clinics
            </h3>

            <ul className="space-y-3 text-sm">

              <li>
                <button
                  type="button"
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaUsers size={12} />
                  Manage Patients
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaCalendarCheck size={12} />
                  Manage Appointments
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaPills size={12} />
                  Manage Medicines
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className="
                    flex
                    items-center
                    gap-2
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  <FaFileInvoiceDollar size={12} />
                  Manage Billing
                </button>
              </li>

            </ul>

          </div>

          {/* =================================================
              HOLISTICARE
          ================================================= */}

          <div>

            <h3 className="font-bold text-white mb-5">
              Holisticare
            </h3>

            <ul className="space-y-3 text-sm">

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("home")}
                  className="
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("services")}
                  className="
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  Services
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("about")}
                  className="
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  About Us
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="
                    text-slate-400
                    hover:text-primary
                    transition
                  "
                >
                  Contact
                </button>
              </li>

            </ul>

          </div>

        </div>

        {/* =================================================
            CONTACT STRIP
        ================================================= */}

        <div
          className="
            border-y
            border-white/10
            py-6
            flex
            flex-col
            md:flex-row
            md:items-center
            md:justify-between
            gap-5
          "
        >

          <div
            className="
              flex
              flex-wrap
              gap-6
            "
          >

            <a
              href="tel:+911234567890"
              className="
                flex
                items-center
                gap-2
                text-sm
                text-slate-400
                hover:text-primary
                transition
              "
            >
              <FaPhoneAlt />

              +91 12345 67890
            </a>

            <a
              href="mailto:support@holisticare.com"
              className="
                flex
                items-center
                gap-2
                text-sm
                text-slate-400
                hover:text-primary
                transition
              "
            >
              <FaEnvelope />

              support@holisticare.com
            </a>

          </div>

          <div
            className="
              flex
              items-center
              gap-2
              text-sm
              text-slate-500
            "
          >
            <FaMapMarkerAlt />

            Connecting you with nearby care
          </div>

        </div>

        {/* =================================================
            COPYRIGHT
        ================================================= */}

        <div
          className="
            py-6
            flex
            flex-col
            md:flex-row
            items-center
            justify-between
            gap-4
          "
        >

          <p
            className="
              text-sm
              text-slate-500
              text-center
            "
          >
            © {currentYear} Holisticare. All rights reserved.
          </p>

          <div
            className="
              flex
              gap-5
              text-sm
            "
          >

            <button
              type="button"
              className="
                text-slate-500
                hover:text-primary
                transition
              "
            >
              Privacy Policy
            </button>

            <button
              type="button"
              className="
                text-slate-500
                hover:text-primary
                transition
              "
            >
              Terms of Service
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;