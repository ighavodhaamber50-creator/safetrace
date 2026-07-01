import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaArrowRight,
  FaEnvelope,
  FaLock,
  FaUser,
} from "react-icons/fa";

function App() {
  const [screen, setScreen] = useState("splash");

  useEffect(() => {
    const timer = setTimeout(() => {
      setScreen("login");
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 overflow-hidden">

      <AnimatePresence mode="wait">

        {screen === "splash" && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="h-screen flex items-center justify-center bg-gradient-to-br from-green-600 to-emerald-400"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 1,
                type: "spring",
              }}
              className="text-center"
            >
              <img
                src="/src/assets/logo.png"
                alt="logo"
                className="w-40 mx-auto drop-shadow-xl"
              />

              <h1 className="text-5xl font-bold text-white mt-8">
                SafeTrace
              </h1>

              <p className="text-white/80 mt-3">
                Track. Protect. Peace of Mind.
              </p>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "linear",
                }}
                className="mt-10 mx-auto w-12 h-12 border-4 border-white border-t-transparent rounded-full"
              />
            </motion.div>
          </motion.div>
        )}

        {screen === "login" && (
          <motion.div
            key="login"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            transition={{ duration: 0.5 }}
            className="h-screen flex items-center justify-center px-6"
          >
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">

              <img
                src="/src/assets/logo.png"
                className="w-24 mx-auto"
              />

              <h2 className="text-3xl font-bold text-center mt-5">
                Welcome Back
              </h2>

              <p className="text-center text-gray-500 mt-2">
                Sign in to continue.
              </p>

              <div className="mt-8 space-y-5">

                <div className="flex items-center bg-slate-100 rounded-xl px-4">
                  <FaEnvelope className="text-gray-400"/>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-4 bg-transparent outline-none"
                  />
                </div>

                <div className="flex items-center bg-slate-100 rounded-xl px-4">
                  <FaLock className="text-gray-400"/>
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-4 bg-transparent outline-none"
                  />
                </div>

                <button
                  onClick={() => setScreen("register")}
                  className="w-full bg-green-600 hover:bg-green-700 transition text-white rounded-xl py-4 font-semibold flex justify-center items-center gap-3"
                >
                  Login
                  <FaArrowRight/>
                </button>

              </div>

            </div>
          </motion.div>
        )}

        {screen === "register" && (
          <motion.div
            key="register"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            transition={{ duration: .5 }}
            className="h-screen flex items-center justify-center px-6"
          >

            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">

              <h2 className="text-3xl font-bold text-center">
                Create Account
              </h2>

              <div className="space-y-5 mt-8">

                <div className="flex items-center bg-slate-100 rounded-xl px-4">
                  <FaUser/>
                  <input
                    placeholder="Full Name"
                    className="w-full p-4 bg-transparent outline-none"
                  />
                </div>

                <div className="flex items-center bg-slate-100 rounded-xl px-4">
                  <FaEnvelope/>
                  <input
                    placeholder="Email"
                    className="w-full p-4 bg-transparent outline-none"
                  />
                </div>

                <div className="flex items-center bg-slate-100 rounded-xl px-4">
                  <FaLock/>
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-4 bg-transparent outline-none"
                  />
                </div>

                <button
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold"
                >
                  Create Account
                </button>

              </div>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}

export default App;