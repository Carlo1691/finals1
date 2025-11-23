import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';

import { useAuthContext } from '../hooks/useAuthContext.js';
import { db } from '../firebase/config.js';
import { DEPARTMENTS, ROLE_OPTIONS, DEFAULT_LOGO } from '../utils/constants.js';

const requestsCollection = collection(db, 'accountRequests');

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, requestPasswordReset } = useAuthContext();
  const [showRegister, setShowRegister] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    department: '',
    role: 'staff',
    justification: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(credentials.email, credentials.password);
      toast.success('Welcome back!');
      const redirectPath = location.state?.from || '/';
      navigate(redirectPath, { replace: true });
    } catch (error) {
      toast.error(error.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await addDoc(requestsCollection, {
        fullName: registerForm.fullName,
        email: registerForm.email,
        department: registerForm.department,
        role: registerForm.role,
        justification: registerForm.justification,
        status: 'pending',
        requestedAt: serverTimestamp(),
      });
      toast.success('Request submitted. Please wait for IT approval.');
      setRegisterForm({
        fullName: '',
        email: '',
        department: '',
        role: 'staff',
        justification: '',
      });
      setShowRegister(false);
    } catch (error) {
      toast.error(error.message || 'Failed to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async () => {
    if (!credentials.email) {
      toast.error('Enter your email to reset password.');
      return;
    }
    try {
      await requestPasswordReset(credentials.email);
      toast.success('Password reset email sent.');
    } catch (error) {
      toast.error(error.message || 'Failed to send reset email.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#006400] overflow-hidden">
      {/* Main Container with Animation */}
      <div className="w-full flex transition-transform duration-700 ease-in-out" style={{ transform: showRegister ? 'translateX(-100%)' : 'translateX(0)' }}>
        {/* Login State: Logo LEFT, Login Form RIGHT */}
        <div className="min-w-full flex flex-col md:flex-row">
          {/* Left Side - Logo and Branding */}
          <div className="hidden md:flex md:w-1/2 items-center justify-center p-8 transition-all duration-700">
            <div className="text-center">
              <img
                src={DEFAULT_LOGO}
                alt="Colegio de Montalban"
                className="w-64 h-64 mx-auto mb-6"
              />
              <h1 className="text-white text-4xl font-bold mb-2">Colegio de Montalban</h1>
              <p className="text-white text-xl">Property Inventory Management System</p>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Login</h2>
              <p className="text-red-600 text-sm text-center mb-6">Admin Access Only</p>

              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <i className="bi bi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-[#006400] text-lg"></i>
                    <input
                      type="email"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all"
                      placeholder="Enter your email"
                      value={credentials.email}
                      onChange={(event) =>
                        setCredentials((prev) => ({ ...prev, email: event.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <i className="bi bi-lock absolute left-3 top-1/2 -translate-y-1/2 text-[#006400] text-lg"></i>
                    <input
                      type="password"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all"
                      placeholder="Enter your password"
                      value={credentials.password}
                      onChange={(event) =>
                        setCredentials((prev) => ({ ...prev, password: event.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#006400] text-white py-3 rounded-lg font-semibold hover:bg-[#005000] transition-all duration-300 hover:shadow-lg hover:shadow-[#006400]/50 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <span className="animate-spin">⏳</span> Signing in...
                      </>
                    ) : (
                      <>
                        Login <i className="bi bi-arrow-right"></i>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowRegister(true)}
                    className="w-full border-2 border-[#006400] text-[#006400] py-3 rounded-lg font-semibold hover:bg-[#006400] hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-[#006400]/50 hover:scale-105 active:scale-95"
                  >
                    No account? Request access
                  </button>
                </div>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResetPassword}
                    className="text-sm text-gray-500 hover:text-[#006400] transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Request Access State: Register Form LEFT, Logo RIGHT */}
        <div className="min-w-full flex flex-col md:flex-row">
          {/* Left Side - Register Form */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8 order-2 md:order-1">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold text-gray-800">Request Access</h2>
                <button
                  type="button"
                  onClick={() => setShowRegister(false)}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <i className="bi bi-x-lg text-xl"></i>
                </button>
              </div>
              <p className="text-red-600 text-sm text-center mb-6">Admin Access Only</p>

              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <i className="bi bi-person absolute left-3 top-1/2 -translate-y-1/2 text-[#006400] text-lg"></i>
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all"
                      placeholder="Enter your full name"
                      value={registerForm.fullName}
                      onChange={(event) =>
                        setRegisterForm((prev) => ({ ...prev, fullName: event.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <i className="bi bi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-[#006400] text-lg"></i>
                    <input
                      type="email"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all"
                      placeholder="Enter your email"
                      value={registerForm.email}
                      onChange={(event) =>
                        setRegisterForm((prev) => ({ ...prev, email: event.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department
                  </label>
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all"
                    value={registerForm.department}
                    onChange={(event) =>
                      setRegisterForm((prev) => ({ ...prev, department: event.target.value }))
                    }
                    required
                  >
                    <option value="">Select Department</option>
                    {DEPARTMENTS.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Requested Role
                  </label>
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all"
                    value={registerForm.role}
                    onChange={(event) =>
                      setRegisterForm((prev) => ({ ...prev, role: event.target.value }))
                    }
                  >
                    {ROLE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Justification
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all resize-none"
                    rows="3"
                    placeholder="Why do you need access?"
                    value={registerForm.justification}
                    onChange={(event) =>
                      setRegisterForm((prev) => ({ ...prev, justification: event.target.value }))
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#006400] text-white py-3 rounded-lg font-semibold hover:bg-[#005000] transition-all duration-300 hover:shadow-lg hover:shadow-[#006400]/50 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <span className="animate-spin">⏳</span> Submitting...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-person-plus"></i> Submit Request
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShowRegister(false)}
                    className="text-sm text-gray-600 hover:text-[#006400] transition-colors inline-flex items-center gap-1"
                  >
                    <i className="bi bi-person"></i> Already have an account?{' '}
                    <span className="font-semibold">Login</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Side - Logo and Branding */}
          <div className="hidden md:flex md:w-1/2 items-center justify-center p-8 transition-all duration-700 order-1 md:order-2">
            <div className="text-center">
              <img
                src={DEFAULT_LOGO}
                alt="Colegio de Montalban"
                className="w-64 h-64 mx-auto mb-6"
              />
              <h1 className="text-white text-4xl font-bold mb-2">Colegio de Montalban</h1>
              <p className="text-white text-xl">Property Inventory Management System</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Logo - Show on small screens */}
      <div className="md:hidden flex items-center justify-center p-4 absolute top-0 left-0 right-0">
        <div className="text-center">
          <img
            src={DEFAULT_LOGO}
            alt="Colegio de Montalban"
            className="w-32 h-32 mx-auto mb-4"
          />
          <h1 className="text-white text-2xl font-bold mb-1">Colegio de Montalban</h1>
          <p className="text-white text-sm">Property Inventory Management System</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
