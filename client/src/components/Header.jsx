import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

import {
  FaHeartbeat,
  FaCalendarCheck,
  FaBars,
  FaSun,
  FaMoon,
  FaTimes,
  FaUserMd,
} from "react-icons/fa";

const Header = () => {
  /* =====================================================
     THEME
  ===================================================== */

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "black";
  });

  /* =====================================================
     MOBILE MENU
  ===================================================== */

  const [mobileMenu, setMobileMenu] = useState(false);

  /* =====================================================
     APPLY THEME
  ===================================================== */

  useEffect(() => {
    const theme = darkMode ? "black" : "light";

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("theme", theme);
  }, [darkMode]);

  /* =====================================================
     CLOSE MOBILE MENU
  ===================================================== */

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  /* =====================================================
     NAVIGATION
  ===================================================== */

  const navigation = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "Doctors",
      href: "#doctors",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <>
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="sticky top-0 z-[1000] w-full border-b border-base-200 bg-base-100/90 backdrop-blur-xl">

        <div className="navbar min-h-16 lg:min-h-[72px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* =================================================
              LOGO
          ================================================= */}

          <div className="flex-1">

            <motion.a
              href="#home"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 sm:gap-3"
            >

              {/* Logo Icon */}

              <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary text-primary-content shadow-sm">

                <FaHeartbeat
                  size={18}
                  className="sm:w-5 sm:h-5"
                />

              </div>

              {/* Logo Text */}

              <div className="leading-none">

                <span className="text-lg sm:text-xl font-bold">
                  Medi
                </span>

                <span className="text-lg sm:text-xl font-bold text-primary">
                  Care
                </span>

              </div>

            </motion.a>

          </div>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}

          <nav className="hidden lg:flex">

            <ul className="menu menu-horizontal items-center gap-1">

              {navigation.map((item) => (

                <li key={item.name}>

                  <a
                    href={item.href}
                    className="font-medium rounded-lg hover:text-primary transition-colors"
                  >
                    {item.name}
                  </a>

                </li>

              ))}

            </ul>

          </nav>

          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div className="flex items-center justify-end gap-1 sm:gap-2 flex-1">

            {/* ===============================================
                THEME TOGGLE
            =============================================== */}

            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.9,
              }}
              onClick={() => setDarkMode((prev) => !prev)}
              className="btn btn-ghost btn-circle btn-sm sm:btn-md"
              aria-label="Toggle theme"
              title={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >

              <AnimatePresence mode="wait" initial={false}>

                {darkMode ? (

                  <motion.span
                    key="sun"
                    initial={{
                      opacity: 0,
                      rotate: -90,
                      scale: 0.5,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: 90,
                      scale: 0.5,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >

                    <FaSun
                      className="text-warning"
                      size={17}
                    />

                  </motion.span>

                ) : (

                  <motion.span
                    key="moon"
                    initial={{
                      opacity: 0,
                      rotate: 90,
                      scale: 0.5,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: -90,
                      scale: 0.5,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                  >

                    <FaMoon size={17} />

                  </motion.span>

                )}

              </AnimatePresence>

            </motion.button>

            {/* ===============================================
                DESKTOP LOGIN
            =============================================== */}

            <button className="btn btn-ghost hidden md:flex">

              Login

            </button>

            {/* ===============================================
                DESKTOP APPOINTMENT
            =============================================== */}

            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="btn btn-primary rounded-xl hidden md:flex"
            >

              <FaCalendarCheck />

              <span className="hidden lg:inline">
                Book Appointment
              </span>

              <span className="lg:hidden">
                Book
              </span>

            </motion.button>

            {/* ===============================================
                MOBILE MENU BUTTON
            =============================================== */}

            <motion.button
              whileTap={{
                scale: 0.9,
              }}
              onClick={() => setMobileMenu((prev) => !prev)}
              className="btn btn-ghost btn-circle lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenu}
            >

              <AnimatePresence mode="wait" initial={false}>

                {mobileMenu ? (

                  <motion.span
                    key="close"
                    initial={{
                      opacity: 0,
                      rotate: -90,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: 90,
                    }}
                  >

                    <FaTimes size={20} />

                  </motion.span>

                ) : (

                  <motion.span
                    key="menu"
                    initial={{
                      opacity: 0,
                      rotate: 90,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: -90,
                    }}
                  >

                    <FaBars size={20} />

                  </motion.span>

                )}

              </AnimatePresence>

            </motion.button>

          </div>

        </div>

      </header>

      {/* =====================================================
          MOBILE NAVIGATION
      ===================================================== */}

      <AnimatePresence>

        {mobileMenu && (

          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="fixed top-16 sm:top-[72px] left-0 right-0 z-[999] lg:hidden"
          >

            <div className="mx-3 sm:mx-5 mt-2 rounded-2xl border border-base-200 bg-base-100 shadow-2xl overflow-hidden">

              {/* ===========================================
                  MOBILE LINKS
              =========================================== */}

              <nav className="p-3">

                <ul className="menu gap-1 p-0">

                  {navigation.map((item, index) => (

                    <motion.li
                      key={item.name}
                      initial={{
                        opacity: 0,
                        x: -15,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: index * 0.05,
                      }}
                    >

                      <a
                        href={item.href}
                        onClick={closeMobileMenu}
                        className="py-3 text-base font-medium rounded-xl hover:text-primary"
                      >

                        {item.name}

                      </a>

                    </motion.li>

                  ))}

                </ul>

              </nav>

              <div className="divider my-0 px-4" />

              {/* ===========================================
                  MOBILE ACTIONS
              =========================================== */}

              <div className="p-4 space-y-3">

                {/* Login */}

                <button
                  onClick={closeMobileMenu}
                  className="btn btn-outline w-full rounded-xl"
                >

                  <FaUserMd />

                  Login

                </button>

                {/* Appointment */}

                <motion.button
                  whileTap={{
                    scale: 0.97,
                  }}
                  onClick={closeMobileMenu}
                  className="btn btn-primary w-full rounded-xl"
                >

                  <FaCalendarCheck />

                  Book Appointment

                </motion.button>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

      {/* =====================================================
          MOBILE BACKDROP
      ===================================================== */}

      <AnimatePresence>

        {mobileMenu && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={closeMobileMenu}
            className="fixed inset-0 z-[998] bg-black/20 lg:hidden"
          />

        )}

      </AnimatePresence>

    </>
  );
};

export default Header;