import { useState } from "react";
import rightColumn from "../assets/right-column.png";
import { Link } from "react-router-dom";
import SignIn from "./Sign in";

 function Signup() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg:string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!name) return showToast("Please enter your name.");
    if (!dob) return showToast("Please select your date of birth.");
    if (!email || !/^\S+@\S+\.\S+$/.test(email))
      return showToast("Enter a valid email.");

    if (!otpSent) {
      setOtpSent(true);
      showToast(`OTP sent to ${email}`);
    } else {
      if (!otp) return showToast("Please enter the OTP.");
      showToast("OTP Verified! Sign up successful.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl grid grid-cols-1 md:grid-cols-2 w-[90%] max-w-4xl overflow-hidden">
        {/* Left Section */}
        <div className="p-8 flex flex-col gap-6">
        <div className="flex items-center gap-2 lg:justify-start justify-center text-sky-500 font-bold">
            <span className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 shadow-md"></span>
            <span>HD</span>
          </div>

          <div >
            <h1 className="text-3xl font-bold">Sign up</h1>
            <p className="text-gray-500">Sign up to enjoy the feature of HD</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm text-gray-500">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jonas Khanwald"
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="text-sm text-gray-500">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jonas_khanwald@gmail.com"
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {otpSent && (
              <div>
                <label className="text-sm text-gray-500">Enter OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-400"
                />
              </div>
            )}

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold p-3 rounded-xl"
            >
              {otpSent ? "Submit OTP" : "Get OTP"}
            </button>
          </form>

          <p className="text-sm text-gray-500">
            Already have an account? <Link to="/" className="text-blue-500">Sign In</Link>
          </p>
        </div>

        {/* Right Section */}
        <div className="hidden md:flex items-center justify-center">
           <img src={rightColumn} alt="" />
            </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed top-40 left-60 bg-gray-900 text-white px-4 py-2 rounded-xl shadow-lg animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  );
}


export default Signup;