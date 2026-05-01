import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { register, reset } from '../features/auth/authSlice';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const { name, email, password, confirmPassword } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }

    if (isSuccess || user) {
      navigate('/');
    }

    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
    } else {
      const userData = {
        name,
        email,
        password
      };

      dispatch(register(userData));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-md w-full animate-fade-in">
        <div className="premium-card relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          
          <div className="text-center relative z-10">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-gradient-to-br from-secondary to-primary rounded-[2rem] text-white shadow-2xl shadow-secondary/40 -rotate-12 hover:rotate-0 transition-transform duration-500">
                <UserPlus size={40} />
              </div>
            </div>
            <h2 className="text-4xl font-black text-slate-800 dark:text-white tracking-tight mb-2">
              Join the Elite
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Start organizing your life with Task Master.
            </p>
          </div>

          <form className="mt-10 space-y-4 relative z-10" onSubmit={onSubmit}>
            <div className="form-control">
              <label className="label px-2">
                <span className="label-text font-bold uppercase tracking-widest text-xs text-slate-400">Full Name</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                className="premium-input h-14"
                value={name}
                onChange={onChange}
                required
                aria-label="Full Name"
              />
            </div>
            <div className="form-control">
              <label className="label px-2">
                <span className="label-text font-bold uppercase tracking-widest text-xs text-slate-400">Email Address</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
                className="premium-input h-14"
                value={email}
                onChange={onChange}
                required
                aria-label="Email Address"
              />
            </div>
            <div className="form-control">
              <label className="label px-2">
                <span className="label-text font-bold uppercase tracking-widest text-xs text-slate-400">Password</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className="premium-input h-14"
                value={password}
                onChange={onChange}
                required
                minLength={6}
                aria-label="Password"
              />
            </div>
            <div className="form-control">
              <label className="label px-2">
                <span className="label-text font-bold uppercase tracking-widest text-xs text-slate-400">Confirm Password</span>
              </label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                className="premium-input h-14"
                value={confirmPassword}
                onChange={onChange}
                required
                minLength={6}
                aria-label="Confirm Password"
              />
            </div>

            <div className="pt-6">
              <button
                type="submit"
                className="premium-btn btn-secondary w-full h-14 text-lg shadow-xl"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-md"></span>
                ) : (
                  'Create My Account'
                )}
              </button>
            </div>
          </form>

          <div className="text-center mt-8 pt-6 border-t border-white/10">
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Already a member?{' '}
              <Link to="/login" className="text-secondary font-black hover:text-primary transition-colors underline decoration-secondary/30 underline-offset-4">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
