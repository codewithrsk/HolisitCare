import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaSignInAlt,
  FaUserMd,
  FaUser,
  FaClinicMedical,
  FaShieldAlt,
  FaHeartbeat,
} from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  const [userType, setUserType] = useState("patient");
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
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
     LOGIN
  ===================================================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!formData.password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      /*
        ====================================================
        CONNECT YOUR LOGIN API HERE
        ====================================================

        Example:

        const response = await fetch("/user/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
            userType,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Login failed");
        }

        navigate("/dashboard");
      */

      // Temporary delay until API is connected
      await new Promise((resolve) => setTimeout(resolve, 800));

      console.log("Login data:", {
        email: formData.email,
        password: formData.password,
        userType,
        remember: formData.remember,
      });

      /*
        Remove this after connecting your API.
      */

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     USER TYPE
  ===================================================== */

  const selectUserType = (type) => {
    setUserType(type);
    setError("");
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
          BACKGROUND DECORATION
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
          LOGIN CONTAINER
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
          max-w-5xl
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
                Welcome back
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
                Your care,
                <br />
                your way.
              </h2>

              <p
                className="
                  mt-6
                  max-w-md
                  text-primary-content/75
                  leading-relaxed
                "
              >
                Sign in to manage your healthcare journey or
                access your Holisticare practice management tools.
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
                  Secure access
                </p>

                <p className="text-sm text-primary-content/60">
                  Your account stays protected.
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
              Welcome back
            </h2>

            <p
              className="
                mt-2
                text-base-content/50
              "
            >
              Sign in to continue to Holisticare
            </p>

          </div>

          {/* =================================================
              USER TYPE
          ================================================= */}

          <div className="mt-7">

            <p
              className="
                text-sm
                font-semibold
                mb-3
              "
            >
              I am a
            </p>

            <div
              className="
                grid
                grid-cols-2
                gap-3
              "
            >

              {/* Patient */}

              <button
                type="button"
                onClick={() => selectUserType("patient")}
                className={`
                  flex
                  items-center
                  gap-3
                  p-3
                  sm:p-4
                  rounded-xl
                  border
                  text-left
                  transition
                  ${
                    userType === "patient"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-base-300 hover:border-primary/40"
                  }
                `}
              >

                <div
                  className={`
                    w-10
                    h-10
                    rounded-lg
                    flex
                    items-center
                    justify-center
                    shrink-0
                    ${
                      userType === "patient"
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

                  <p
                    className="
                      hidden
                      sm:block
                      text-xs
                      opacity-50
                      mt-0.5
                    "
                  >
                    Find & book care
                  </p>

                </div>

              </button>

              {/* Doctor / Clinic */}

              <button
                type="button"
                onClick={() => selectUserType("professional")}
                className={`
                  flex
                  items-center
                  gap-3
                  p-3
                  sm:p-4
                  rounded-xl
                  border
                  text-left
                  transition
                  ${
                    userType === "professional"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-base-300 hover:border-primary/40"
                  }
                `}
              >

                <div
                  className={`
                    w-10
                    h-10
                    rounded-lg
                    flex
                    items-center
                    justify-center
                    shrink-0
                    ${
                      userType === "professional"
                        ? "bg-primary text-primary-content"
                        : "bg-base-200"
                    }
                  `}
                >
                  <FaUserMd />
                </div>

                <div>

                  <p className="font-semibold text-sm">
                    Doctor / Clinic
                  </p>

                  <p
                    className="
                      hidden
                      sm:block
                      text-xs
                      opacity-50
                      mt-0.5
                    "
                  >
                    Manage your practice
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
            className="mt-6"
          >

            {/* Email */}

            <fieldset className="fieldset">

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
                  h-12
                "
              />

            </fieldset>

            {/* Password */}

            <fieldset className="fieldset mt-3">

              <div className="flex items-center justify-between">

                <label
                  htmlFor="password"
                  className="fieldset-legend"
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="
                    text-xs
                    text-primary
                    hover:underline
                    mb-1
                  "
                >
                  Forgot password?
                </button>

              </div>

              <div className="relative">

                <input
                  id="password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className="
                    input
                    input-bordered
                    w-full
                    h-12
                    pr-12
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((current) => !current)
                  }
                  className="
                    absolute
                    right-3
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

            </fieldset>

            {/* Remember */}

            <label
              className="
                flex
                items-center
                gap-3
                mt-5
                cursor-pointer
                text-sm
              "
            >

              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="
                  checkbox
                  checkbox-primary
                  checkbox-sm
                "
              />

              <span className="text-base-content/60">
                Remember me
              </span>

            </label>

            {/* Login */}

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

                  Signing in...
                </>
              ) : (
                <>
                  <FaSignInAlt />

                  Sign In
                </>
              )}

            </button>

          </form>

          {/* =================================================
              REGISTER
          ================================================= */}

          <div className="divider my-7 opacity-30">
            OR
          </div>

          <div className="text-center text-sm">

            <span className="text-base-content/50">
              Don't have an account?
            </span>

            <button
              type="button"
              onClick={() => navigate("/register")}
              className="
                ml-2
                font-semibold
                text-primary
                hover:underline
              "
            >
              Create account
            </button>

          </div>

          {/* =================================================
              USER TYPE NOTE
          ================================================= */}

          <div
            className="
              mt-7
              p-4
              rounded-xl
              bg-base-200
              border
              border-base-300
              text-center
            "
          >

            {userType === "patient" ? (
              <p className="text-xs text-base-content/50">
                Sign in to discover doctors, clinics and manage
                your appointments.
              </p>
            ) : (
              <p className="text-xs text-base-content/50">
                Sign in to manage your patients, appointments,
                medicines and billing.
              </p>
            )}

          </div>

        </div>

      </motion.div>

    </main>
  );
};

export default Login;