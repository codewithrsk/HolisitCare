import React, { useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaMapMarkerAlt,
  FaUserMd,
  FaClinicMedical,
  FaCalendarCheck,
  FaNotesMedical,
  FaPills,
  FaFileInvoiceDollar,
  FaShieldAlt,
  FaHeart,
  FaArrowRight,
  FaAmbulance,
  FaStar,
  FaUsers,
} from "react-icons/fa";

/* =====================================================
   REVEAL COMPONENT
   Runs every time the element enters the viewport.
===================================================== */

const Reveal = ({
  children,
  direction = "up",
  delay = 0,
  className = "",
}) => {
  const ref = React.useRef(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.15,
  });

  const hidden = {
    opacity: 0,
    ...(direction === "up" && { y: 70 }),
    ...(direction === "left" && { x: -70 }),
    ...(direction === "right" && { x: 70 }),
    ...(direction === "scale" && { scale: 0.9 }),
  };

  const visible = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  return (
    <motion.div
      ref={ref}
      initial={hidden}
      animate={isInView ? visible : hidden}
      transition={{
        duration: 0.7,
        delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* =====================================================
   EMERGENCY BUTTON
   Automatically moves above footer.
===================================================== */

const EmergencyButton = () => {
  const [bottomOffset, setBottomOffset] = useState(20);

  useEffect(() => {
    let ticking = false;

    const updatePosition = () => {
      const footer = document.querySelector("footer");

      if (!footer) {
        setBottomOffset(20);
        ticking = false;
        return;
      }

      const footerRect = footer.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      let newBottom = 20;

      if (footerRect.top < viewportHeight) {
        newBottom =
          viewportHeight -
          footerRect.top +
          20;
      }

      setBottomOffset(Math.max(20, newBottom));

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updatePosition);
        ticking = true;
      }
    };

    updatePosition();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );
    };
  }, []);

  return (
    <motion.button
      type="button"
      initial={{
        opacity: 0,
        scale: 0.7,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        bottom: bottomOffset,
      }}
      transition={{
        opacity: {
          duration: 0.4,
        },
        scale: {
          duration: 0.4,
        },
        bottom: {
          duration: 0.2,
        },
      }}
      onClick={() => {
        window.location.href = "tel:112";
      }}
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="
        fixed
        right-5
        z-[9999]
        btn
        btn-error
        rounded-full
        px-5
        text-white
        border-none
        shadow-xl
      "
      aria-label="Emergency"
    >
      <FaAmbulance />

      <span className="hidden sm:inline">
        Emergency
      </span>
    </motion.button>
  );
};

/* =====================================================
   HOME
===================================================== */

const Home = () => {
  const navigate = useNavigate();

  return (
    <main
      className="
        min-h-screen
        overflow-hidden
        bg-base-100
        text-base-content
      "
    >

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        id="home"
        className="
          relative
          min-h-screen
          pt-28
          pb-20
          flex
          items-center
        "
      >

        {/* Background decoration */}

        <div
          className="
            pointer-events-none
            absolute
            top-20
            left-1/2
            -translate-x-1/2
            w-[500px]
            h-[500px]
            rounded-full
            bg-primary/10
            blur-[140px]
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            right-0
            w-[350px]
            h-[350px]
            rounded-full
            bg-success/10
            blur-[120px]
          "
        />

        <div
          className="
            relative
            max-w-7xl
            mx-auto
            px-5
            sm:px-8
            w-full
          "
        >

          <div
            className="
              grid
              lg:grid-cols-2
              gap-14
              lg:gap-20
              items-center
            "
          >

            {/* =================================================
                HERO LEFT
            ================================================= */}

            <Reveal direction="left">

              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-full
                  border
                  border-primary/20
                  bg-primary/10
                  text-primary
                  text-sm
                  font-medium
                  mb-6
                "
              >
                <span
                  className="
                    w-2
                    h-2
                    rounded-full
                    bg-primary
                    animate-pulse
                  "
                />

                Better care. Closer to you.
              </div>

              <h1
                className="
                  text-5xl
                  sm:text-6xl
                  lg:text-7xl
                  font-bold
                  leading-[1.05]
                  tracking-tight
                "
              >
                Find the right

                <br />

                <span className="text-primary">
                  homeopathic care.
                </span>
              </h1>

              <p
                className="
                  mt-7
                  max-w-xl
                  text-lg
                  sm:text-xl
                  leading-relaxed
                  text-base-content/60
                "
              >
                Holisticare connects patients with nearby homeopathic
                doctors and clinics, making it easier to discover,
                compare and book care that fits their needs.
              </p>

              {/* Hero buttons */}

              <div
                className="
                  mt-9
                  flex
                  flex-col
                  sm:flex-row
                  gap-4
                "
              >

                <button
                  type="button"
                  onClick={() => navigate("/doctors")}
                  className="
                    btn
                    btn-primary
                    rounded-xl
                    px-6
                    shadow-lg
                    shadow-primary/20
                  "
                >
                  <FaSearch />

                  Find a Doctor

                  <FaArrowRight />
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/clinics")}
                  className="
                    btn
                    btn-outline
                    rounded-xl
                    px-6
                  "
                >
                  <FaClinicMedical />

                  Find a Clinic
                </button>

              </div>

              {/* Trust */}

              <div
                className="
                  mt-9
                  flex
                  flex-wrap
                  gap-6
                  text-sm
                  text-base-content/50
                "
              >

                <div className="flex items-center gap-2">

                  <FaShieldAlt className="text-success" />

                  Trusted healthcare discovery

                </div>

                <div className="flex items-center gap-2">

                  <FaMapMarkerAlt className="text-primary" />

                  Nearby doctors & clinics

                </div>

              </div>

            </Reveal>

            {/* =================================================
                HERO RIGHT
            ================================================= */}

            <Reveal
              direction="right"
              delay={0.15}
            >

              <div className="relative max-w-[500px] lg:ml-auto">

                <div
                  className="
                    absolute
                    -inset-6
                    bg-primary/10
                    blur-3xl
                    rounded-full
                  "
                />

                <div
                  className="
                    relative
                    rounded-3xl
                    border
                    border-base-300
                    bg-base-200
                    shadow-2xl
                    overflow-hidden
                  "
                >

                  {/* Search header */}

                  <div
                    className="
                      p-5
                      border-b
                      border-base-300
                      bg-base-100/60
                    "
                  >

                    <div className="flex items-center gap-3">

                      <div
                        className="
                          w-10
                          h-10
                          rounded-xl
                          bg-primary
                          text-primary-content
                          flex
                          items-center
                          justify-center
                        "
                      >
                        <FaSearch />
                      </div>

                      <div>

                        <p className="font-semibold">
                          Find care near you
                        </p>

                        <p className="text-xs text-base-content/50">
                          Search doctors & clinics
                        </p>

                      </div>

                    </div>

                  </div>

                  <div className="p-5">

                    {/* Location */}

                    <div
                      className="
                        flex
                        items-center
                        gap-3
                        p-3
                        rounded-xl
                        bg-base-100
                        border
                        border-base-300
                      "
                    >

                      <FaMapMarkerAlt className="text-primary" />

                      <span className="text-sm text-base-content/60">
                        Your location
                      </span>

                    </div>

                    {/* Doctor */}

                    <div
                      className="
                        mt-4
                        p-4
                        rounded-2xl
                        bg-base-100
                        border
                        border-base-300
                        hover:border-primary/40
                        transition
                      "
                    >

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            w-12
                            h-12
                            rounded-full
                            bg-primary/10
                            text-primary
                            flex
                            items-center
                            justify-center
                            text-lg
                          "
                        >
                          <FaUserMd />
                        </div>

                        <div className="flex-1">

                          <h3 className="font-semibold">
                            Homeopathic Specialist
                          </h3>

                          <p className="text-xs text-base-content/50">
                            Homeopathy • Nearby Clinic
                          </p>

                        </div>

                        <div
                          className="
                            flex
                            items-center
                            gap-1
                            text-warning
                            text-sm
                          "
                        >
                          <FaStar />

                          4.8
                        </div>

                      </div>

                      <div
                        className="
                          mt-4
                          flex
                          items-center
                          justify-between
                          text-xs
                          text-base-content/50
                        "
                      >

                        <span className="flex items-center gap-1">

                          <FaMapMarkerAlt />

                          Nearby

                        </span>

                        <span className="text-success">
                          Available today
                        </span>

                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          navigate("/appointment")
                        }
                        className="
                          btn
                          btn-primary
                          btn-sm
                          w-full
                          mt-4
                          rounded-lg
                        "
                      >
                        <FaCalendarCheck />

                        Book Appointment
                      </button>

                    </div>

                    {/* Clinic */}

                    <div
                      className="
                        mt-3
                        p-4
                        rounded-2xl
                        bg-base-100
                        border
                        border-base-300
                      "
                    >

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            w-10
                            h-10
                            rounded-xl
                            bg-success/10
                            text-success
                            flex
                            items-center
                            justify-center
                          "
                        >
                          <FaClinicMedical />
                        </div>

                        <div>

                          <h3 className="font-semibold text-sm">
                            Nearby Homeopathic Clinics
                          </h3>

                          <p className="text-xs text-base-content/50">
                            Compare clinics before booking
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </Reveal>

          </div>

        </div>

      </section>

      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section
        id="services"
        className="
          py-24
          border-t
          border-base-300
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

          <Reveal>

            <div className="max-w-2xl mb-14">

              <p
                className="
                  text-sm
                  font-semibold
                  text-primary
                  uppercase
                  tracking-widest
                "
              >
                What Holisticare offers
              </p>

              <h2
                className="
                  mt-3
                  text-4xl
                  sm:text-5xl
                  font-bold
                "
              >
                One platform for better
                <span className="text-primary">
                  {" "}homeopathic care.
                </span>
              </h2>

              <p
                className="
                  mt-5
                  text-lg
                  text-base-content/60
                "
              >
                Holisticare brings patients, doctors and clinics
                together while simplifying everyday healthcare
                management.
              </p>

            </div>

          </Reveal>

          <div
            className="
              grid
              sm:grid-cols-2
              lg:grid-cols-4
              gap-5
            "
          >

            {/* Find doctors */}

            <Reveal delay={0.05}>

              <div
                className="
                  card
                  border
                  border-base-300
                  bg-base-200
                  h-full
                  hover:border-primary/40
                  hover:-translate-y-1
                  transition
                "
              >

                <div className="card-body">

                  <div
                    className="
                      w-12
                      h-12
                      rounded-xl
                      bg-primary/10
                      text-primary
                      flex
                      items-center
                      justify-center
                      text-xl
                    "
                  >
                    <FaSearch />
                  </div>

                  <h3 className="card-title text-lg">
                    Find Doctors
                  </h3>

                  <p className="text-sm text-base-content/50">
                    Discover homeopathic doctors based on location,
                    availability and your healthcare needs.
                  </p>

                </div>

              </div>

            </Reveal>

            {/* Clinics */}

            <Reveal delay={0.1}>

              <div
                className="
                  card
                  border
                  border-base-300
                  bg-base-200
                  h-full
                  hover:border-success/40
                  hover:-translate-y-1
                  transition
                "
              >

                <div className="card-body">

                  <div
                    className="
                      w-12
                      h-12
                      rounded-xl
                      bg-success/10
                      text-success
                      flex
                      items-center
                      justify-center
                      text-xl
                    "
                  >
                    <FaClinicMedical />
                  </div>

                  <h3 className="card-title text-lg">
                    Discover Clinics
                  </h3>

                  <p className="text-sm text-base-content/50">
                    Explore nearby homeopathic clinics and choose
                    the one that works best for you.
                  </p>

                </div>

              </div>

            </Reveal>

            {/* Appointments */}

            <Reveal delay={0.15}>

              <div
                className="
                  card
                  border
                  border-base-300
                  bg-base-200
                  h-full
                  hover:border-warning/40
                  hover:-translate-y-1
                  transition
                "
              >

                <div className="card-body">

                  <div
                    className="
                      w-12
                      h-12
                      rounded-xl
                      bg-warning/10
                      text-warning
                      flex
                      items-center
                      justify-center
                      text-xl
                    "
                  >
                    <FaCalendarCheck />
                  </div>

                  <h3 className="card-title text-lg">
                    Book Appointments
                  </h3>

                  <p className="text-sm text-base-content/50">
                    Choose a convenient doctor and appointment
                    time without unnecessary calls or waiting.
                  </p>

                </div>

              </div>

            </Reveal>

            {/* Management */}

            <Reveal delay={0.2}>

              <div
                className="
                  card
                  border
                  border-base-300
                  bg-base-200
                  h-full
                  hover:border-secondary/40
                  hover:-translate-y-1
                  transition
                "
              >

                <div className="card-body">

                  <div
                    className="
                      w-12
                      h-12
                      rounded-xl
                      bg-secondary/10
                      text-secondary
                      flex
                      items-center
                      justify-center
                      text-xl
                    "
                  >
                    <FaNotesMedical />
                  </div>

                  <h3 className="card-title text-lg">
                    Clinic Management
                  </h3>

                  <p className="text-sm text-base-content/50">
                    Doctors and clinics can manage patients,
                    appointments, medicines and billing in one place.
                  </p>

                </div>

              </div>

            </Reveal>

          </div>

        </div>

      </section>

      {/* =====================================================
          DOCTORS & CLINICS
      ===================================================== */}

      <section
        id="doctors"
        className="py-24"
      >

        <div
          className="
            max-w-7xl
            mx-auto
            px-5
            sm:px-8
          "
        >

          <div
            className="
              grid
              lg:grid-cols-2
              gap-12
              items-center
            "
          >

            {/* Left */}

            <Reveal direction="left">

              <div
                className="
                  rounded-3xl
                  bg-primary/10
                  border
                  border-primary/20
                  p-8
                  sm:p-10
                "
              >

                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-primary
                    text-primary-content
                    flex
                    items-center
                    justify-center
                    text-2xl
                  "
                >
                  <FaUserMd />
                </div>

                <h2
                  className="
                    mt-7
                    text-3xl
                    sm:text-4xl
                    font-bold
                  "
                >
                  For doctors and clinics
                </h2>

                <p
                  className="
                    mt-5
                    text-base-content/60
                    leading-relaxed
                  "
                >
                  Holisticare isn't only for patients. Doctors and
                  clinics can use the platform to organize their
                  practice and manage their everyday needs.
                </p>

                <div
                  className="
                    mt-7
                    grid
                    sm:grid-cols-2
                    gap-4
                  "
                >

                  <div className="flex items-center gap-3">
                    <FaUsers className="text-primary" />
                    <span className="text-sm">
                      Patient management
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaCalendarCheck className="text-primary" />
                    <span className="text-sm">
                      Appointment management
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaPills className="text-primary" />
                    <span className="text-sm">
                      Medicine management
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaFileInvoiceDollar className="text-primary" />
                    <span className="text-sm">
                      Billing management
                    </span>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/doctor/register")
                  }
                  className="
                    btn
                    btn-primary
                    mt-8
                    rounded-xl
                  "
                >
                  Join Holisticare

                  <FaArrowRight />
                </button>

              </div>

            </Reveal>

            {/* Right */}

            <Reveal
              direction="right"
              delay={0.15}
            >

              <div>

                <p
                  className="
                    text-sm
                    font-semibold
                    text-primary
                    uppercase
                    tracking-widest
                  "
                >
                  For healthcare professionals
                </p>

                <h2
                  className="
                    mt-3
                    text-4xl
                    sm:text-5xl
                    font-bold
                  "
                >
                  Manage your practice.

                  <br />

                  <span className="text-primary">
                    Focus on your patients.
                  </span>
                </h2>

                <p
                  className="
                    mt-6
                    text-lg
                    text-base-content/60
                    leading-relaxed
                  "
                >
                  From patient records to appointments, medicines
                  and bills, Holisticare helps homeopathic doctors
                  and clinics keep their daily operations organized.
                </p>

                <div className="mt-8 space-y-5">

                  <div className="flex gap-4">

                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        bg-primary/10
                        text-primary
                        flex
                        items-center
                        justify-center
                        shrink-0
                      "
                    >
                      <FaNotesMedical />
                    </div>

                    <div>

                      <h3 className="font-semibold">
                        Patient records
                      </h3>

                      <p className="text-sm text-base-content/50 mt-1">
                        Keep important patient information organized.
                      </p>

                    </div>

                  </div>

                  <div className="flex gap-4">

                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        bg-success/10
                        text-success
                        flex
                        items-center
                        justify-center
                        shrink-0
                      "
                    >
                      <FaPills />
                    </div>

                    <div>

                      <h3 className="font-semibold">
                        Medicine management
                      </h3>

                      <p className="text-sm text-base-content/50 mt-1">
                        Keep track of medicines and prescriptions.
                      </p>

                    </div>

                  </div>

                  <div className="flex gap-4">

                    <div
                      className="
                        w-10
                        h-10
                        rounded-xl
                        bg-warning/10
                        text-warning
                        flex
                        items-center
                        justify-center
                        shrink-0
                      "
                    >
                      <FaFileInvoiceDollar />
                    </div>

                    <div>

                      <h3 className="font-semibold">
                        Simple billing
                      </h3>

                      <p className="text-sm text-base-content/50 mt-1">
                        Manage clinic bills and payment records.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </Reveal>

          </div>

        </div>

      </section>

      {/* =====================================================
          ABOUT
      ===================================================== */}

      <section
        id="about"
        className="
          py-24
          border-t
          border-base-300
          bg-base-200/50
        "
      >

        <div
          className="
            max-w-5xl
            mx-auto
            px-5
            sm:px-8
            text-center
          "
        >

          <Reveal>

            <div
              className="
                mx-auto
                w-16
                h-16
                rounded-2xl
                bg-primary
                text-primary-content
                flex
                items-center
                justify-center
                text-2xl
                shadow-xl
              "
            >
              <FaHeart />
            </div>

            <p
              className="
                mt-7
                text-sm
                font-semibold
                text-primary
                uppercase
                tracking-widest
              "
            >
              About Holisticare
            </p>

            <h2
              className="
                mt-3
                text-4xl
                sm:text-5xl
                font-bold
              "
            >
              Making homeopathic care

              <br />

              <span className="text-primary">
                easier to discover and manage.
              </span>
            </h2>

            <p
              className="
                mt-6
                max-w-3xl
                mx-auto
                text-lg
                leading-relaxed
                text-base-content/60
              "
            >
              Holisticare is a platform designed to connect patients
              with homeopathic doctors and clinics while providing
              healthcare professionals with tools to manage their
              practice efficiently.
            </p>

          </Reveal>

        </div>

      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section
        id="contact"
        className="py-24"
      >

        <div
          className="
            max-w-5xl
            mx-auto
            px-5
            sm:px-8
          "
        >

          <Reveal direction="scale">

            <div
              className="
                relative
                overflow-hidden
                rounded-3xl
                bg-primary
                text-primary-content
                p-8
                sm:p-14
              "
            >

              <div
                className="
                  absolute
                  -top-20
                  -right-20
                  w-64
                  h-64
                  rounded-full
                  bg-white/10
                "
              />

              <div
                className="
                  absolute
                  -bottom-24
                  -left-20
                  w-72
                  h-72
                  rounded-full
                  bg-white/10
                "
              />

              <div className="relative">

                <div
                  className="
                    flex
                    flex-col
                    lg:flex-row
                    lg:items-center
                    justify-between
                    gap-8
                  "
                >

                  <div>

                    <h2
                      className="
                        text-3xl
                        sm:text-4xl
                        font-bold
                      "
                    >
                      Ready to find the right care?
                    </h2>

                    <p
                      className="
                        mt-3
                        text-primary-content/80
                        max-w-xl
                      "
                    >
                      Discover nearby homeopathic doctors and clinics
                      and book an appointment according to your needs.
                    </p>

                  </div>

                  <div
                    className="
                      flex
                      flex-col
                      sm:flex-row
                      gap-3
                    "
                  >

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/doctors")
                      }
                      className="
                        btn
                        bg-white
                        text-primary
                        border-none
                        hover:bg-white/90
                      "
                    >
                      <FaSearch />

                      Find a Doctor
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        navigate("/appointment")
                      }
                      className="
                        btn
                        btn-outline
                        border-white
                        text-white
                        hover:bg-white
                        hover:text-primary
                      "
                    >
                      <FaCalendarCheck />

                      Book Appointment
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </Reveal>

        </div>

      </section>

      {/* =====================================================
          EMERGENCY
      ===================================================== */}

      <EmergencyButton />

    </main>
  );
};

export default Home;