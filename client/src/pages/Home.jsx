import { motion, useInView } from "motion/react";
import { useRef } from "react";

import {
  FaArrowRight,
  FaCalendarCheck,
  FaCheckCircle,
  FaClock,
  FaHeartbeat,
  FaHospital,
  FaShieldAlt,
  FaStethoscope,
  FaUserMd,
  FaUsers,
  FaAmbulance,
  FaStar,
  FaQuoteLeft,
  FaChevronRight,
  FaPhoneAlt,
} from "react-icons/fa";

/* =========================================================
   REVEAL COMPONENT
========================================================= */

const Reveal = ({
  children,
  direction = "up",
  delay = 0,
  className = "",
}) => {
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: false,
    amount: 0.15,
  });

  const getHidden = () => {
    if (direction === "left") {
      return {
        opacity: 0,
        x: -80,
      };
    }

    if (direction === "right") {
      return {
        opacity: 0,
        x: 80,
      };
    }

    if (direction === "scale") {
      return {
        opacity: 0,
        scale: 0.9,
      };
    }

    return {
      opacity: 0,
      y: 70,
    };
  };

  const getVisible = () => {
    if (direction === "scale") {
      return {
        opacity: 1,
        scale: 1,
      };
    }

    return {
      opacity: 1,
      x: 0,
      y: 0,
    };
  };

  return (
    <motion.div
      ref={ref}
      initial={getHidden()}
      animate={isInView ? getVisible() : getHidden()}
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

/* =========================================================
   DATA
========================================================= */

const services = [
  {
    icon: <FaHeartbeat />,
    title: "Cardiology",
    description:
      "Advanced heart care with experienced cardiologists and modern facilities.",
  },
  {
    icon: <FaStethoscope />,
    title: "General Medicine",
    description:
      "Complete medical care for common illnesses and preventive healthcare.",
  },
  {
    icon: <FaUserMd />,
    title: "Expert Doctors",
    description:
      "Connect with qualified and verified doctors who put your health first.",
  },
  {
    icon: <FaHospital />,
    title: "Diagnostics",
    description:
      "Reliable diagnostic services with accurate reports and modern equipment.",
  },
];

const doctors = [
  {
    name: "Dr. Sarah Wilson",
    specialty: "Cardiologist",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Michael Brown",
    specialty: "General Physician",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Dr. Emily Davis",
    specialty: "Dermatologist",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
];

const testimonials = [
  {
    name: "Aarav Sharma",
    text: "The doctors were extremely professional and the entire appointment process was smooth.",
  },
  {
    name: "Priya Mehta",
    text: "A very clean and patient-friendly experience. I was able to consult a doctor quickly.",
  },
  {
    name: "Rahul Verma",
    text: "The online appointment system made getting medical advice much easier for me.",
  },
];

/* =========================================================
   HOME
========================================================= */

const Home = () => {
  return (
    <main className="overflow-hidden">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative bg-gradient-to-br from-primary/10 via-base-100 to-primary/5">

        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24 relative">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* HERO LEFT */}

            <motion.div
              initial={{
                opacity: 0,
                x: -70,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.8,
              }}
            >

              <div className="badge badge-primary badge-outline px-4 py-4 mb-6">

                <FaHeartbeat />

                Your Health, Our Priority

              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1]">

                Healthcare that

                <span className="block text-primary mt-2">
                  puts you first.
                </span>

              </h1>

              <p className="text-lg text-base-content/65 max-w-xl mt-6 leading-relaxed">

                Connect with trusted doctors, book appointments and
                manage your healthcare journey from one simple platform.

              </p>

              <div className="flex flex-wrap gap-4 mt-8">

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn btn-primary btn-lg rounded-xl"
                >
                  Find a Doctor
                  <FaArrowRight />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn btn-outline btn-lg rounded-xl"
                >
                  Explore Services
                </motion.button>

              </div>

              <div className="flex flex-wrap gap-7 mt-9">

                <div className="flex items-center gap-2">
                  <FaCheckCircle className="text-success" />
                  <span className="text-sm font-medium">
                    Verified Doctors
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <FaShieldAlt className="text-success" />
                  <span className="text-sm font-medium">
                    Secure & Private
                  </span>
                </div>

              </div>

            </motion.div>

            {/* HERO RIGHT */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.9,
                delay: 0.15,
              }}
              className="relative"
            >

              <div className="rounded-[2rem] overflow-hidden shadow-2xl">

                <img
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
                  alt="Medical professionals"
                  className="w-full h-[420px] lg:h-[500px] object-cover"
                />

              </div>

              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 left-4 sm:-left-8 bg-base-100 shadow-xl rounded-2xl p-4 sm:p-5"
              >

                <div className="flex items-center gap-3">

                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <FaCalendarCheck />
                  </div>

                  <div>
                    <p className="font-bold">
                      Easy Appointment
                    </p>

                    <p className="text-sm text-base-content/60">
                      Book in seconds
                    </p>
                  </div>

                </div>

              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-5 right-2 sm:-right-5 bg-base-100 shadow-xl rounded-2xl p-4"
              >

                <div className="flex items-center gap-3">

                  <div className="avatar">

                    <div className="w-12 rounded-full">

                      <img
                        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=100&q=80"
                        alt="Doctor"
                      />

                    </div>

                  </div>

                  <div>

                    <p className="font-bold text-sm">
                      Expert Doctors
                    </p>

                    <div className="flex items-center gap-1">

                      <FaStar className="text-warning" />

                      <span className="text-sm">
                        4.9/5
                      </span>

                    </div>

                  </div>

                </div>

              </motion.div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* =====================================================
          STATS
      ===================================================== */}

      <section className="border-y border-base-200">

        <div className="container mx-auto px-4 lg:px-8">

          <div className="grid grid-cols-2 lg:grid-cols-4">

            {[
              ["10K+", "Happy Patients", <FaUsers />],
              ["150+", "Expert Doctors", <FaUserMd />],
              ["25+", "Medical Services", <FaHospital />],
              ["24/7", "Patient Support", <FaClock />],
            ].map(([number, label, icon], index) => (

              <Reveal
                key={label}
                delay={index * 0.1}
                className="p-7 lg:p-9 text-center border-r border-base-200 last:border-r-0"
              >

                <div className="text-primary flex justify-center text-xl mb-3">
                  {icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {number}
                </h3>

                <p className="text-sm text-base-content/60 mt-1">
                  {label}
                </p>

              </Reveal>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section className="py-20 lg:py-28">

        <div className="container mx-auto px-4 lg:px-8">

          <Reveal className="text-center max-w-2xl mx-auto mb-12">

            <span className="text-primary font-semibold">
              OUR SERVICES
            </span>

            <h2 className="text-3xl lg:text-4xl font-bold mt-3">
              Healthcare made simple
            </h2>

            <p className="text-base-content/60 mt-4">
              Everything you need to take better care of your health,
              all in one place.
            </p>

          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {services.map((service, index) => (

              <Reveal
                key={service.title}
                delay={index * 0.12}
              >

                <motion.div
                  whileHover={{ y: -8 }}
                  className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-xl transition-shadow h-full"
                >

                  <div className="card-body">

                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl">
                      {service.icon}
                    </div>

                    <h3 className="card-title mt-3">
                      {service.title}
                    </h3>

                    <p className="text-base-content/60 leading-relaxed">
                      {service.description}
                    </p>

                    <button className="btn btn-ghost justify-start px-0 text-primary mt-2">
                      Learn More
                      <FaChevronRight size={12} />
                    </button>

                  </div>

                </motion.div>

              </Reveal>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}

      <section className="py-20 bg-primary/5">

        <div className="container mx-auto px-4 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            <Reveal direction="left">

              <span className="text-primary font-semibold">
                WHY CHOOSE US
              </span>

              <h2 className="text-3xl lg:text-4xl font-bold mt-3">
                Healthcare built around you
              </h2>

              <p className="text-base-content/60 mt-5 leading-relaxed">

                We combine experienced healthcare professionals,
                modern technology and patient-focused services to
                provide a better healthcare experience.

              </p>

              <div className="mt-8 space-y-6">

                {[
                  [
                    "Qualified Medical Professionals",
                    "Consult experienced and verified healthcare professionals.",
                  ],
                  [
                    "Easy Online Booking",
                    "Find your doctor and schedule an appointment in seconds.",
                  ],
                  [
                    "Secure Medical Information",
                    "Your personal information is handled with privacy and security.",
                  ],
                  [
                    "24/7 Support",
                    "Our support team is available whenever you need assistance.",
                  ],
                ].map(([title, description], index) => (

                  <motion.div
                    key={title}
                    initial={{
                      opacity: 0,
                      x: -30,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="flex gap-4"
                  >

                    <div className="w-10 h-10 shrink-0 rounded-xl bg-primary text-primary-content flex items-center justify-center">
                      <FaCheckCircle />
                    </div>

                    <div>

                      <h4 className="font-bold">
                        {title}
                      </h4>

                      <p className="text-sm text-base-content/60 mt-1">
                        {description}
                      </p>

                    </div>

                  </motion.div>

                ))}

              </div>

            </Reveal>

            <Reveal direction="right">

              <div className="relative">

                <img
                  src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80"
                  alt="Doctor consulting patient"
                  className="rounded-3xl shadow-xl w-full h-[500px] object-cover"
                />

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.4,
                  }}
                  className="absolute bottom-6 left-6 right-6 bg-base-100/95 backdrop-blur-md rounded-2xl p-5 shadow-lg"
                >

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 bg-success/10 text-success rounded-xl flex items-center justify-center">
                      <FaShieldAlt />
                    </div>

                    <div>

                      <p className="font-bold">
                        Trusted Healthcare
                      </p>

                      <p className="text-sm text-base-content/60">
                        Your wellbeing is our priority
                      </p>

                    </div>

                  </div>

                </motion.div>

              </div>

            </Reveal>

          </div>

        </div>

      </section>

      {/* =====================================================
          DOCTORS
      ===================================================== */}

      <section className="py-20 lg:py-28">

        <div className="container mx-auto px-4 lg:px-8">

          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12">

            <div>

              <span className="text-primary font-semibold">
                OUR DOCTORS
              </span>

              <h2 className="text-3xl lg:text-4xl font-bold mt-3">
                Meet our specialists
              </h2>

              <p className="text-base-content/60 mt-3">
                Experienced professionals dedicated to your health.
              </p>

            </div>

            <button className="btn btn-outline rounded-xl">
              View All Doctors
              <FaArrowRight />
            </button>

          </Reveal>

          <div className="grid md:grid-cols-3 gap-7">

            {doctors.map((doctor, index) => (

              <Reveal
                key={doctor.name}
                delay={index * 0.15}
              >

                <motion.div
                  whileHover={{ y: -6 }}
                  className="card bg-base-100 border border-base-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
                >

                  <figure>

                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-72 object-cover"
                    />

                  </figure>

                  <div className="card-body">

                    <h3 className="card-title">
                      {doctor.name}
                    </h3>

                    <p className="text-primary font-medium">
                      {doctor.specialty}
                    </p>

                    <div className="flex items-center gap-1 mt-2">

                      {[1, 2, 3, 4, 5].map((star) => (

                        <FaStar
                          key={star}
                          className="text-warning"
                          size={14}
                        />

                      ))}

                      <span className="text-sm text-base-content/50 ml-2">
                        4.9
                      </span>

                    </div>

                    <button className="btn btn-primary btn-sm rounded-lg mt-3">
                      Book Appointment
                    </button>

                  </div>

                </motion.div>

              </Reveal>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          TESTIMONIALS
      ===================================================== */}

      <section className="py-20 bg-base-200/50">

        <div className="container mx-auto px-4 lg:px-8">

          <Reveal className="text-center max-w-2xl mx-auto mb-12">

            <span className="text-primary font-semibold">
              PATIENT STORIES
            </span>

            <h2 className="text-3xl lg:text-4xl font-bold mt-3">
              What our patients say
            </h2>

            <p className="text-base-content/60 mt-4">
              Real experiences from people who trusted our healthcare team.
            </p>

          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">

            {testimonials.map((testimonial, index) => (

              <Reveal
                key={testimonial.name}
                delay={index * 0.15}
              >

                <div className="card bg-base-100 shadow-sm h-full">

                  <div className="card-body">

                    <FaQuoteLeft
                      className="text-primary/30"
                      size={30}
                    />

                    <p className="leading-relaxed text-base-content/70 mt-2">
                      "{testimonial.text}"
                    </p>

                    <div className="flex gap-1 mt-3">

                      {[1, 2, 3, 4, 5].map((star) => (

                        <FaStar
                          key={star}
                          className="text-warning"
                          size={14}
                        />

                      ))}

                    </div>

                    <div className="divider my-1" />

                    <p className="font-bold">
                      {testimonial.name}
                    </p>

                    <p className="text-sm text-base-content/50">
                      Verified Patient
                    </p>

                  </div>

                </div>

              </Reveal>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="py-20">

        <div className="container mx-auto px-4 lg:px-8">

          <Reveal direction="scale">

            <div className="rounded-3xl bg-primary text-primary-content p-8 lg:p-14 relative overflow-hidden">

              <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-white/10" />

              <div className="absolute -left-20 -bottom-20 w-60 h-60 rounded-full bg-white/5" />

              <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">

                <div className="max-w-2xl">

                  <h2 className="text-3xl lg:text-4xl font-bold">
                    Ready to take care of your health?
                  </h2>

                  <p className="mt-4 text-primary-content/80">
                    Book an appointment with one of our trusted
                    healthcare professionals today.
                  </p>

                </div>

                <div className="flex flex-wrap gap-3">

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn bg-white text-primary hover:bg-white/90 border-none rounded-xl"
                  >

                    <FaCalendarCheck />

                    Book Appointment

                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn btn-outline border-white text-white hover:bg-white hover:text-primary rounded-xl"
                  >

                    <FaPhoneAlt />

                    Contact Us

                  </motion.button>

                </div>

              </div>

            </div>

          </Reveal>

        </div>

      </section>

      {/* =====================================================
          FIXED EMERGENCY BUTTON
      ===================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.7,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
          delay: 1,
        }}
        className="fixed bottom-5 right-5 z-[9999]"
      >

        <motion.a
          href="tel:112"
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(239,68,68,0.45)",
              "0 0 0 12px rgba(239,68,68,0)",
              "0 0 0 0 rgba(239,68,68,0)",
            ],
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: Infinity,
            },
          }}
          className="btn btn-error rounded-full shadow-xl h-14 px-5 text-white border-none"
        >

          <FaAmbulance size={20} />

          <span className="hidden sm:inline font-semibold">
            Emergency
          </span>

        </motion.a>

      </motion.div>

    </main>
  );
};

export default Home;