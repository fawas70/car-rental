import React, { useState } from 'react';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import { googleLoginApi, loginApi, registerApi } from '../services/allApi';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';


export const Auth = ({ register }) => {
  const [userDetails, setUserDetails] = useState({
    username: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  // ---------------- REGISTER ----------------
  const handleRegister = async () => {
    const { username, email, password } = userDetails;

    if (username && email && password) {
      const result = await registerApi({ username, email, password });
      console.log(result);

      if (result.status === 200) {
        toast.success('Registration Successful');
        setUserDetails({ username: '', email: '', password: '' });
        navigate('/login');
      } else if (result.status === 400) {
        toast.warning(result.response.data);
      } else {
        toast.error('Something Went Wrong!');
      }
    } else {
      toast.info('Please fill all fields');
    }
  };

  // ---------------- LOGIN ----------------
  const handleLogin = async () => {
    const { email, password } = userDetails;

    if (email && password) {
      const result = await loginApi({ email, password });
      console.log(result);

      if (result.status === 200) {
        toast.success('Login Successful!');
        sessionStorage.setItem(
          'existingUser',
          JSON.stringify(result.data.existingUser)
        );
        sessionStorage.setItem('token', result.data.token);

        setTimeout(() => {
          if (result.data.existingUser.email === 'admin@gmail.com') {
            navigate('/admin-dashboard');
          } else {
            navigate('/');
          }
        }, 2000);
      } else if (result.status === 401 || result.status === 404) {
        toast.warning(result.response.data);
      } else {
        toast.error('Something Went Wrong!');
      }
    } else {
      toast.info('Please fill in all fields');
    }
  };

  // ---------------- GOOGLE LOGIN ----------------
  const handleGoogleLogin = async (credentialResponse) => {
    const details = jwtDecode(credentialResponse.credential);
    console.log(details);

    const result = await googleLoginApi({
      username: details.name,
      email: details.email,
      password: 'googlepswd',
      photo: details.picture,
    });

    if (result.status === 200) {
      toast.success('Login Successful!');
      sessionStorage.setItem(
        'existingUser',
        JSON.stringify(result.data.existingUser)
      );
      sessionStorage.setItem('token', result.data.token);

      setTimeout(() => {
        if (result.data.existingUser.email === 'admin@gmail.com') {
          navigate('/admin-home');
        } else {
          navigate('/');
        }
      }, 2000);
    } else {
      toast.error('Something Went Wrong!');
    }
  };

  return (
    <div className="w-full h-screen md:grid grid-cols-2">
      {/* Left Column (Image) */}
      <div className="hidden md:block bg-gray-800">
        <img
          src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          alt="Luxury car"
          className="w-full object-cover"
          style={{ height: '730px' }}
        />
      </div>

      {/* Right Column (Auth Form) */}
      <div className="flex justify-center items-center flex-col h-screen bg-gray-900">
        <h1 className="text-3xl mb-5 font-bold text-white">CarGo</h1>

        <form className="w-full max-w-md bg-gray-900 p-10 flex justify-center items-center flex-col rounded-lg shadow-lg">
          {/* User Icon */}
          <div
            style={{ width: '70px', height: '70px', borderRadius: '50%' }}
            className="border border-white flex justify-center items-center mb-6"
          >
            <FontAwesomeIcon icon={faUser} className="text-white fa-2x" />
          </div>

          {/* Username (only in register) */}
          {register && (
            <div className="mb-5 w-full">
              <input
                onChange={(e) =>
                  setUserDetails({ ...userDetails, username: e.target.value })
                }
                value={userDetails.username}
                type="text"
                placeholder="Username"
                className="p-2 rounded placeholder-gray-600 bg-white w-full"
              />
            </div>
          )}

          {/* Email */}
          <div className="mb-5 w-full">
            <input
              onChange={(e) =>
                setUserDetails({ ...userDetails, email: e.target.value })
              }
              value={userDetails.email}
              type="email"
              placeholder="Email"
              className="p-2 rounded placeholder-gray-600 bg-white w-full"
            />
          </div>

          {/* Password */}
          <div className="mb-5 w-full">
            <input
              onChange={(e) =>
                setUserDetails({ ...userDetails, password: e.target.value })
              }
              value={userDetails.password}
              type="password"
              placeholder="Password"
              className="p-2 rounded placeholder-gray-600 bg-white w-full"
            />
          </div>

          {/* Info + Forgot Password */}
          <div className="mb-5 w-full flex justify-between">
            <p className="text-amber-400 text-sm">
              Never share your password
            </p>
            {!register && (
              <p className="text-white underline text-sm cursor-pointer">
                Forgot password?
              </p>
            )}
          </div>

          {/* Main Button */}
          <div className="mb-4 w-full">
            <button
              type="button"
              onClick={register ? handleRegister : handleLogin}
              className="bg-green-800 text-white w-full p-3 rounded hover:bg-green-700 transition"
            >
              {register ? 'Register' : 'Login'}
            </button>
          </div>

          {/* Google Login */}
          {!register && (
            <>
              <p className="text-white my-2 text-center">or</p>
              <div className="mb-5 mt-3 w-full flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleLogin}
                  onError={() => toast.error('Google Login Failed!')}
                />
              </div>
            </>
          )}

          {/* Switch Between Login/Register */}
          {register ? (
            <p className="text-white">
              Already a user?
              <Link to="/login" className="text-blue-600 underline ms-2">
                Login
              </Link>
            </p>
          ) : (
            <p className="text-white">
              New user?
              <Link to="/register" className="text-blue-600 underline ms-2">
                Register
              </Link>
            </p>
          )}
        </form>
      </div>

      <ToastContainer theme="colored" position="top-center" autoClose={2000} />
    </div>
  );
};

export default Auth;
