import { useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';

import { db } from '../firebase/config.js';
import { DEPARTMENTS, ROLE_OPTIONS, DEFAULT_LOGO } from '../utils/constants.js';

const requestsCollection = collection(db, 'accountRequests');

const RegisterPage = () => {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    role: 'staff',
    justification: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formState.password !== formState.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formState.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(requestsCollection, {
        fullName: formState.fullName,
        email: formState.email,
        department: formState.department,
        role: formState.role,
        justification: formState.justification,
        status: 'pending',
        requestedAt: serverTimestamp(),
      });
      toast.success('Request submitted. Please wait for IT approval.');
      setFormState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        department: '',
        role: 'staff',
        justification: '',
      });
    } catch (error) {
      toast.error(error.message || 'Failed to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#006400]">
      {/* Left Side - Logo and Branding */}
      <div className="hidden md:flex md:w-1/2 items-center justify-center p-8">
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

      {/* Right Side - Sign Up Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Sign Up</h2>
          <p className="text-red-600 text-sm text-center mb-6">Admin Access Only</p>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                  value={formState.fullName}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, fullName: event.target.value }))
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
                  value={formState.email}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, email: event.target.value }))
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
                  value={formState.password}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, password: event.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm password
              </label>
              <div className="relative">
                <i className="bi bi-lock absolute left-3 top-1/2 -translate-y-1/2 text-[#006400] text-lg"></i>
                <input
                  type="password"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#006400] focus:border-[#006400] outline-none transition-all"
                  placeholder="Confirm your password"
                  value={formState.confirmPassword}
                  onChange={(event) =>
                    setFormState((prev) => ({ ...prev, confirmPassword: event.target.value }))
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
                value={formState.department}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, department: event.target.value }))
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
                value={formState.role}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, role: event.target.value }))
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
                value={formState.justification}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, justification: event.target.value }))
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
                  <i className="bi bi-person-plus"></i> Sign Up
                </>
              )}
            </button>

            <div className="text-center pt-4">
              <Link
                to="/login"
                className="text-sm text-gray-600 hover:text-[#006400] transition-colors inline-flex items-center gap-1"
              >
                <i className="bi bi-person"></i> Already have an account?{' '}
                <span className="font-semibold">Login</span>
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile Logo - Show on small screens */}
      <div className="md:hidden flex items-center justify-center p-4 order-first">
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

export default RegisterPage;
