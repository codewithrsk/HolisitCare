import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaSun,
  FaMoon,
  FaCalendarCheck,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Header = () => {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("holisticare-theme") || "light";
  });

  /* =====================================================
     THEME
  ===================================================== */

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("holisticare-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  /* =====================================================
     CLOSE MOBILE MENU
  ===================================================== */

  const closeMenu = () => {
    setMenuOpen(false);
  };

  /* =====================================================
     GO TO HOME
  ===================================================== */

  const goHome = () => {
    closeMenu();
    navigate("/");
  };

  /* =====================================================
     SECTION NAVIGATION
  ===================================================== */

  const handleNavigation = (sectionId) => {
    closeMenu();

    /*
      If already on home page,
      scroll to the section.
    */

    if (window.location.pathname === "/") {
      const element = document.getElementById(sectionId);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      return;
    }

    /*
      If on another page,
      go back to home.
    */

    navigate("/");
  };

  return (
    <>
      {/* =====================================================
          FIXED HEADER
      ===================================================== */}

      <header
        className="
          fixed
          top-0
          left-0
          right-0
          z-[1000]
          w-full
          bg-base-100
          text-base-content
          border-b
          border-base-content/10
          shadow-sm
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            sm:px-6
            lg:px-8
          "
        >

          {/* =================================================
              HEADER ROW
          ================================================= */}

          <div
            className="
              h-20
              flex
              items-center
              justify-between
            "
          >

            {/* =================================================
                LOGO
            ================================================= */}

            <button
              type="button"
              onClick={goHome}
              className="
                flex
                items-center
                gap-3
                shrink-0
                cursor-pointer
                text-left
              "
              aria-label="Go to Holisticare home"
            >

              {/* Logo */}

              <div
                className="
                  w-11
                  h-11
                  sm:w-12
                  sm:h-12
                  rounded-xl
                  bg-white
                  border
                  border-base-content/10
                  shadow-sm
                  flex
                  items-center
                  justify-center
                  overflow-hidden
                  shrink-0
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

              {/* Brand Name */}

              <div className="leading-none">

                <div
                  className="
                    text-xl
                    sm:text-2xl
                    font-bold
                    tracking-tight
                  "
                >
                  Holisti
                  <span className="text-primary">
                    care
                  </span>
                </div>

                <div
                  className="
                    hidden
                    sm:block
                    text-[9px]
                    mt-1
                    text-base-content/50
                    tracking-wide
                    whitespace-nowrap
                  "
                >
                  HOMEOPATHIC WELLNESS & CLINIC MANAGEMENT
                </div>

              </div>

            </button>

            {/* =================================================
                DESKTOP NAVIGATION
            ================================================= */}

            <nav
              className="
                hidden
                lg:flex
                items-center
                gap-1
              "
            >

              {/* Home */}

              <button
                type="button"
                onClick={() =>
                  handleNavigation("home")
                }
                className="
                  px-4
                  py-2
                  rounded-lg
                  font-medium
                  hover:bg-base-content/10
                  transition
                "
              >
                Home
              </button>

              {/* Services */}

              <button
                type="button"
                onClick={() =>
                  handleNavigation("services")
                }
                className="
                  px-4
                  py-2
                  rounded-lg
                  font-medium
                  hover:bg-base-content/10
                  transition
                "
              >
                Services
              </button>

              {/* Doctors */}

              <button
                type="button"
                onClick={() =>
                  handleNavigation("doctors")
                }
                className="
                  px-4
                  py-2
                  rounded-lg
                  font-medium
                  hover:bg-base-content/10
                  transition
                "
              >
                Doctors
              </button>

              {/* About */}

              <button
                type="button"
                onClick={() =>
                  handleNavigation("about")
                }
                className="
                  px-4
                  py-2
                  rounded-lg
                  font-medium
                  hover:bg-base-content/10
                  transition
                "
              >
                About
              </button>

              {/* Contact */}

              <button
                type="button"
                onClick={() =>
                  handleNavigation("contact")
                }
                className="
                  px-4
                  py-2
                  rounded-lg
                  font-medium
                  hover:bg-base-content/10
                  transition
                "
              >
                Contact
              </button>

            </nav>

            {/* =================================================
                DESKTOP ACTIONS
            ================================================= */}

            <div
              className="
                hidden
                md:flex
                items-center
                gap-2
              "
            >

              {/* Theme */}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="
                  btn
                  btn-circle
                  btn-ghost
                  border
                  border-base-content/10
                "
              >
                {theme === "light" ? (
                  <FaMoon />
                ) : (
                  <FaSun />
                )}
              </button>

              {/* Login */}

              <button
                type="button"
                onClick={() =>
                  navigate("/login")
                }
                className="
                  btn
                  btn-outline
                  px-5
                "
              >
                Login
              </button>

              {/* Register */}

              <button
                type="button"
                onClick={() =>
                  navigate("/register")
                }
                className="
                  btn
                  btn-outline
                  px-5
                "
              >
                Register
              </button>

              {/* Book Appointment */}

              <button
                type="button"
                onClick={() =>
                  navigate("/appointment")
                }
                className="
                  btn
                  btn-primary
                  px-5
                  rounded-xl
                  font-semibold
                "
              >
                <FaCalendarCheck />

                Book Appointment
              </button>

            </div>

            {/* =================================================
                MOBILE MENU BUTTON
            ================================================= */}

            <button
              type="button"
              onClick={() =>
                setMenuOpen(
                  (current) => !current
                )
              }
              className="
                btn
                btn-square
                btn-ghost
                md:hidden
              "
              aria-label="Toggle navigation"
            >
              {menuOpen ? (
                <FaTimes className="text-xl" />
              ) : (
                <FaBars className="text-xl" />
              )}
            </button>

          </div>

          {/* =====================================================
              MOBILE MENU
          ===================================================== */}

          {menuOpen && (
            <div
              className="
                md:hidden
                border-t
                border-base-content/10
                py-4
              "
            >

              {/* Navigation */}

              <div
                className="
                  flex
                  flex-col
                  gap-1
                "
              >

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation("home")
                  }
                  className="
                    text-left
                    px-4
                    py-3
                    rounded-lg
                    hover:bg-base-content/10
                  "
                >
                  Home
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation("services")
                  }
                  className="
                    text-left
                    px-4
                    py-3
                    rounded-lg
                    hover:bg-base-content/10
                  "
                >
                  Services
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation("doctors")
                  }
                  className="
                    text-left
                    px-4
                    py-3
                    rounded-lg
                    hover:bg-base-content/10
                  "
                >
                  Doctors
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation("about")
                  }
                  className="
                    text-left
                    px-4
                    py-3
                    rounded-lg
                    hover:bg-base-content/10
                  "
                >
                  About
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleNavigation("contact")
                  }
                  className="
                    text-left
                    px-4
                    py-3
                    rounded-lg
                    hover:bg-base-content/10
                  "
                >
                  Contact
                </button>

              </div>

              <div className="divider opacity-20" />

              {/* =================================================
                  MOBILE THEME
              ================================================= */}

              <button
                type="button"
                onClick={toggleTheme}
                className="
                  btn
                  btn-outline
                  w-full
                  mb-2
                "
              >

                {theme === "light" ? (
                  <>
                    <FaMoon />
                    Dark Mode
                  </>
                ) : (
                  <>
                    <FaSun />
                    Light Mode
                  </>
                )}

              </button>

              {/* =================================================
                  MOBILE LOGIN
              ================================================= */}

              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  navigate("/login");
                }}
                className="
                  btn
                  btn-outline
                  w-full
                  mb-2
                "
              >
                Login
              </button>

              {/* =================================================
                  MOBILE REGISTER
              ================================================= */}

              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  navigate("/register");
                }}
                className="
                  btn
                  btn-outline
                  w-full
                  mb-2
                "
              >
                Register
              </button>

              {/* =================================================
                  MOBILE APPOINTMENT
              ================================================= */}

              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  navigate("/appointment");
                }}
                className="
                  btn
                  btn-primary
                  w-full
                "
              >
                <FaCalendarCheck />

                Book Appointment
              </button>

            </div>
          )}

        </div>
      </header>

      {/* =====================================================
          HEADER SPACER

          Keeps all page content below the fixed header.
      ===================================================== */}

      <div
        className="
          h-20
          w-full
          shrink-0
        "
        aria-hidden="true"
      />

    </>
  );
};

export default Header;