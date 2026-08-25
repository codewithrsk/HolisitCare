import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaUser,
  FaUserMd,
  FaClinicMedical,
  FaUserPlus,
  FaShieldAlt,
  FaHeartbeat,
  FaCheck,
} from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState("patient");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* =====================================================
     INPUT CHANGE
  ===================================================== */

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  };

  /* =====================================================
     ACCOUNT TYPE
  ===================================================== */

  const selectAccountType = (type) => {
    setAccountType(type);
    setError("");
  };

  /* =====================================================
     REGISTER
  ===================================================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.firstName.trim()) {
      setError("Please enter your first name.");
      return;
    }

    if (!formData.lastName.trim()) {
      setError("Please enter your last name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!formData.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (!formData.password) {
      setError("Please enter a password.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!formData.agree) {
      setError(
        "Please agree to the Terms of Service and Privacy Policy."
      );
      return;
    }

    try {
      setLoading(true);

      /*
        ====================================================
        CONNECT YOUR REGISTER API HERE
        ====================================================

        Example:

        const response = await fetch("/user/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            accountType,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Registration failed"
          );
        }

        navigate("/login");
      */

      // Temporary delay until your API is connected.
      await new Promise((resolve) =>
        setTimeout(resolve, 800)
      );

      console.log("Registration data:", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        accountType,
      });

    } catch (err) {
      setError(
        err.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="
        min-h-screen
        bg-base-100
        text-base-content
        relative
        overflow-hidden
        flex
        items-center
        justify-center
        px-4
        py-10
      "
    >

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div
        className="
          absolute
          -top-40
          -left-40
          w-96
          h-96
          rounded-full
          bg-primary/10
          blur-[120px]
          pointer-events-none
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -right-40
          w-96
          h-96
          rounded-full
          bg-success/10
          blur-[120px]
          pointer-events-none
        "
      />

      {/* =====================================================
          BACK TO HOME
      ===================================================== */}

      <motion.button
        type="button"
        onClick={() => navigate("/")}
        initial={{
          opacity: 0,
          x: -20,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        className="
          absolute
          top-5
          left-5
          sm:top-8
          sm:left-8
          btn
          btn-ghost
          gap-2
          z-20
        "
      >
        <FaArrowLeft />

        <span className="hidden sm:inline">
          Back to Home
        </span>
      </motion.button>

      {/* =====================================================
          REGISTER CARD
      ===================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        className="
          relative
          z-10
          w-full
          max-w-6xl
          grid
          lg:grid-cols-2
          rounded-3xl
          border
          border-base-300
          bg-base-100
          shadow-2xl
          overflow-hidden
        "
      >

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div
          className="
            hidden
            lg:flex
            relative
            overflow-hidden
            bg-primary
            text-primary-content
            p-12
            flex-col
            justify-between
          "
        >

          {/* Decorative circles */}

          <div
            className="
              absolute
              -top-28
              -right-28
              w-80
              h-80
              rounded-full
              bg-white/10
            "
          />

          <div
            className="
              absolute
              -bottom-36
              -left-32
              w-96
              h-96
              rounded-full
              bg-white/10
            "
          />

          <div className="relative">

            {/* Logo */}

            <div className="flex items-center gap-3">

              <div
                className="
                  w-14
                  h-14
                  rounded-2xl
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
                  alt="Holisticare"
                  className="
                    w-full
                    h-full
                    object-contain
                    p-1
                  "
                />
              </div>

              <div>

                <h1 className="text-2xl font-bold">
                  Holisticare
                </h1>

                <p className="text-xs text-primary-content/70">
                  HOMEOPATHIC WELLNESS
                </p>

              </div>

            </div>

            {/* Heading */}

            <div className="mt-16">

              <p
                className="
                  text-sm
                  uppercase
                  tracking-widest
                  font-semibold
                  text-primary-content/70
                "
              >
                Join Holisticare
              </p>

              <h2
                className="
                  mt-3
                  text-4xl
                  xl:text-5xl
                  font-bold
                  leading-tight
                "
              >
                Better care
                <br />
                starts here.
              </h2>

              <p
                className="
                  mt-6
                  max-w-md
                  text-primary-content/75
                  leading-relaxed
                "
              >
                Create your Holisticare account and connect with
                homeopathic healthcare that works for you.
              </p>

            </div>

          </div>

          {/* Features */}

          <div className="relative space-y-4">

            <div className="flex items-center gap-4">

              <div
                className="
                  w-10
                  h-10
                  rounded-xl
                  bg-white/10
                  flex
                  items-center
                  justify-center
                "
              >
                <FaShieldAlt />
              </div>

              <div>

                <p className="font-semibold">
                  Secure account
                </p>

                <p className="text-sm text-primary-content/60">
                  Your information stays protected.
                </p>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div
                className="
                  w-10
                  h-10
                  rounded-xl
                  bg-white/10
                  flex
                  items-center
                  justify-center
                "
              >
                <FaHeartbeat />
              </div>

              <div>

                <p className="font-semibold">
                  Connected healthcare
                </p>

                <p className="text-sm text-primary-content/60">
                  Patients, doctors and clinics together.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div
          className="
            p-6
            sm:p-10
            lg:p-12
          "
        >

          {/* Mobile logo */}

          <div className="lg:hidden flex justify-center mb-7">

            <div className="text-center">

              <div
                className="
                  mx-auto
                  w-14
                  h-14
                  rounded-2xl
                  bg-white
                  border
                  border-base-300
                  shadow-sm
                  flex
                  items-center
                  justify-center
                  overflow-hidden
                "
              >
                <img
                  src="/holisticare-logo.png"
                  alt="Holisticare"
                  className="
                    w-full
                    h-full
                    object-contain
                    p-1
                  "
                />
              </div>

              <h1 className="mt-2 text-xl font-bold">
                Holisticare
              </h1>

            </div>

          </div>

          {/* Heading */}

          <div className="text-center lg:text-left">

            <h2
              className="
                text-3xl
                sm:text-4xl
                font-bold
              "
            >
              Create your account
            </h2>

            <p
              className="
                mt-2
                text-base-content/50
              "
            >
              Join Holisticare today
            </p>

          </div>

          {/* =================================================
              ACCOUNT TYPE
          ================================================= */}

          <div className="mt-7">

            <p
              className="
                text-sm
                font-semibold
                mb-3
              "
            >
              I want to register as
            </p>

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-3
                gap-3
              "
            >

              {/* Patient */}

              <button
                type="button"
                onClick={() =>
                  selectAccountType("patient")
                }
                className={`
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  border
                  text-left
                  transition
                  ${
                    accountType === "patient"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-base-300 hover:border-primary/40"
                  }
                `}
              >

                <div
                  className={`
                    w-9
                    h-9
                    rounded-lg
                    flex
                    items-center
                    justify-center
                    shrink-0
                    ${
                      accountType === "patient"
                        ? "bg-primary text-primary-content"
                        : "bg-base-200"
                    }
                  `}
                >
                  <FaUser />
                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Patient
                  </p>

                  <p className="text-xs opacity-50">
                    Find care
                  </p>

                </div>

              </button>

              {/* Doctor */}

              <button
                type="button"
                onClick={() =>
                  selectAccountType("doctor")
                }
                className={`
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  border
                  text-left
                  transition
                  ${
                    accountType === "doctor"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-base-300 hover:border-primary/40"
                  }
                `}
              >

                <div
                  className={`
                    w-9
                    h-9
                    rounded-lg
                    flex
                    items-center
                    justify-center
                    shrink-0
                    ${
                      accountType === "doctor"
                        ? "bg-primary text-primary-content"
                        : "bg-base-200"
                    }
                  `}
                >
                  <FaUserMd />
                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Doctor
                  </p>

                  <p className="text-xs opacity-50">
                    Manage patients
                  </p>

                </div>

              </button>

              {/* Clinic */}

              <button
                type="button"
                onClick={() =>
                  selectAccountType("clinic")
                }
                className={`
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  border
                  text-left
                  transition
                  ${
                    accountType === "clinic"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-base-300 hover:border-primary/40"
                  }
                `}
              >

                <div
                  className={`
                    w-9
                    h-9
                    rounded-lg
                    flex
                    items-center
                    justify-center
                    shrink-0
                    ${
                      accountType === "clinic"
                        ? "bg-primary text-primary-content"
                        : "bg-base-200"
                    }
                  `}
                >
                  <FaClinicMedical />
                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Clinic
                  </p>

                  <p className="text-xs opacity-50">
                    Manage clinic
                  </p>

                </div>

              </button>

            </div>

          </div>

          {/* =================================================
              ERROR
          ================================================= */}

          {error && (
            <motion.div
              initial={{
                opacity: 0,
                y: -10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                alert
                alert-error
                mt-5
                text-sm
              "
            >
              {error}
            </motion.div>
          )}

          {/* =================================================
              FORM
          ================================================= */}

          <form
            onSubmit={handleSubmit}
            className="mt-5"
          >

            {/* Name */}

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-3
              "
            >

              <fieldset className="fieldset">

                <label
                  htmlFor="firstName"
                  className="fieldset-legend"
                >
                  First Name
                </label>

                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="
                    input
                    input-bordered
                    w-full
                    h-11
                  "
                />

              </fieldset>

              <fieldset className="fieldset">

                <label
                  htmlFor="lastName"
                  className="fieldset-legend"
                >
                  Last Name
                </label>

                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="
                    input
                    input-bordered
                    w-full
                    h-11
                  "
                />

              </fieldset>

            </div>

            {/* Email */}

            <fieldset className="fieldset mt-2">

              <label
                htmlFor="email"
                className="fieldset-legend"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="
                  input
                  input-bordered
                  w-full
                  h-11
                "
              />

            </fieldset>

            {/* Phone */}

            <fieldset className="fieldset mt-2">

              <label
                htmlFor="phone"
                className="fieldset-legend"
              >
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                className="
                  input
                  input-bordered
                  w-full
                  h-11
                "
              />

            </fieldset>

            {/* Password */}

            <fieldset className="fieldset mt-2">

              <label
                htmlFor="password"
                className="fieldset-legend"
              >
                Password
              </label>

              <div className="relative">

                <input
                  id="password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className="
                    input
                    input-bordered
                    w-full
                    h-11
                    pr-12
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (current) => !current
                    )
                  }
                  className="
                    absolute
                    right-2
                    top-1/2
                    -translate-y-1/2
                    btn
                    btn-ghost
                    btn-sm
                    btn-square
                  "
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              <p className="text-xs text-base-content/40 mt-1">
                Use at least 8 characters.
              </p>

            </fieldset>

            {/* Confirm Password */}

            <fieldset className="fieldset mt-2">

              <label
                htmlFor="confirmPassword"
                className="fieldset-legend"
              >
                Confirm Password
              </label>

              <div className="relative">

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="
                    input
                    input-bordered
                    w-full
                    h-11
                    pr-12
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (current) => !current
                    )
                  }
                  className="
                    absolute
                    right-2
                    top-1/2
                    -translate-y-1/2
                    btn
                    btn-ghost
                    btn-sm
                    btn-square
                  "
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </fieldset>

            {/* =================================================
                TERMS
            ================================================= */}

            <label
              className="
                flex
                items-start
                gap-3
                mt-5
                cursor-pointer
              "
            >

              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="
                  checkbox
                  checkbox-primary
                  checkbox-sm
                  mt-0.5
                "
              />

              <span
                className="
                  text-xs
                  leading-5
                  text-base-content/50
                "
              >
                I agree to the{" "}

                <button
                  type="button"
                  className="
                    text-primary
                    hover:underline
                  "
                >
                  Terms of Service
                </button>

                {" "}and{" "}

                <button
                  type="button"
                  className="
                    text-primary
                    hover:underline
                  "
                >
                  Privacy Policy
                </button>

                .
              </span>

            </label>

            {/* =================================================
                REGISTER BUTTON
            ================================================= */}

            <button
              type="submit"
              disabled={loading}
              className="
                btn
                btn-primary
                w-full
                h-12
                mt-6
                rounded-xl
                font-semibold
                shadow-lg
                shadow-primary/20
              "
            >

              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm" />

                  Creating account...
                </>
              ) : (
                <>
                  <FaUserPlus />

                  Create Account
                </>
              )}

            </button>

          </form>

          {/* =================================================
              LOGIN
          ================================================= */}

          <div className="divider my-6 opacity-30">
            OR
          </div>

          <div className="text-center text-sm">

            <span className="text-base-content/50">
              Already have an account?
            </span>

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="
                ml-2
                font-semibold
                text-primary
                hover:underline
              "
            >
              Sign In
            </button>

          </div>

          {/* =================================================
              ACCOUNT TYPE MESSAGE
          ================================================= */}

          <motion.div
            key={accountType}
            initial={{
              opacity: 0,
              y: 8,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="
              mt-6
              p-4
              rounded-xl
              bg-base-200
              border
              border-base-300
            "
          >

            <div className="flex gap-3">

              <div
                className="
                  w-8
                  h-8
                  rounded-lg
                  bg-primary/10
                  text-primary
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
              >
                <FaCheck size={13} />
              </div>

              <p className="text-xs text-base-content/50 leading-5">

                {accountType === "patient" &&
                  "Create a patient account to discover nearby homeopathic doctors and clinics and manage your appointments."}

                {accountType === "doctor" &&
                  "Create a doctor account to manage patients, appointments, medicines and billing."}

                {accountType === "clinic" &&
                  "Create a clinic account to manage your clinic, doctors, patients, appointments and billing."}

              </p>

            </div>

          </motion.div>

        </div>

      </motion.div>

    </main>
  );
};

export default Register;