import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gymBackground from '../assets/gym-background.jpg';

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { username, password });
    // Here you would typically validate the credentials
    if (username && password) {
      navigate('/home');
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`${provider} login clicked`);
    alert(`${provider} login clicked`);
  };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        height: '100vh',
        background: 'linear-gradient(135deg, #141e30 0%, #243b55 100%)',

        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          width: '900px',
          height: '600px',
          borderRadius: '20px',
          boxShadow: '0 8px 24px rgba(149, 157, 165, 0.2)',
          overflow: 'hidden',
          backgroundColor: 'white',
        }}
      >
        {/* Left side purple background with illustration */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          
          {/* Background image */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${gymBackground})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              borderRadius: '1rem',
            }}
          />
          {/* You can replace the above div with an actual image */}
          {/* <img src="/path-to-your-character-image.png" alt="Character" style={{maxWidth: '100%', maxHeight: '100%'}} /> */}
        </div>

        {/* Right side login form */}
        <div
          style={{
            flex: 1,
            padding: '4rem 3rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* Top right register link */}
          <div
            style={{
              position: 'absolute',
              top: '1.5rem',
              right: '2rem',
              fontSize: '0.9rem',
              color: '#6b7280',
            }}
          >
            Not a member?{' '}
            <a
              href="#"
              style={{
                color: '#6366f1',
                textDecoration: 'none',
                fontWeight: '500',
              }}
            >
              Register now
            </a>
          </div>

          {/* Welcome text */}
          <h2
            style={{
              fontWeight: '700',
              fontSize: '2.2rem',
              marginBottom: '0.5rem',
              color: '#1f2937',
            }}
          >
            Hello Again!
          </h2>
          <p
            style={{
              color: '#6b7280',
              marginBottom: '2.5rem',
              fontSize: '1rem',
            }}
          >
            Welcome back you've been missed!
          </p>

          {/* Login form */}
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {/* Username input */}
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                marginBottom: '1.5rem',
                padding: '1rem 1.2rem',
                borderRadius: '0.75rem',
                border: 'none',
                backgroundColor: '#f3f4f6',
                fontSize: '1rem',
                outline: 'none',
                color: '#374151',
              }}
            />

            {/* Password input with toggle */}
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '1rem 1.2rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  backgroundColor: '#f3f4f6',
                  fontSize: '1rem',
                  outline: 'none',
                  color: '#374151',
                  boxSizing: 'border-box',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  color: '#9ca3af',
                }}
                aria-label="Toggle Password Visibility"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>

            {/* Recovery password link */}
            <a
              href="#"
              style={{
                alignSelf: 'flex-end',
                fontSize: '0.9rem',
                color: '#6b7280',
                marginBottom: '2rem',
                textDecoration: 'none',
              }}
            >
              Recovery Password
            </a>

            {/* Sign in button */}
            <button
              type="submit"
              style={{
                padding: '1rem',
                borderRadius: '0.75rem',
                border: 'none',
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
                color: 'white',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 10px 25px rgba(238, 90, 82, 0.3)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 15px 35px rgba(238, 90, 82, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 10px 25px rgba(238, 90, 82, 0.3)';
              }}
            >
              Sign In
            </button>
          </form>

          {/* Social login section */}
          <p
            style={{
              textAlign: 'center',
              marginTop: '2rem',
              marginBottom: '1.5rem',
              color: '#9ca3af',
              fontSize: '0.9rem',
            }}
          >
            Or continue with
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
            }}
          >
            {/* Google button */}
            <button
              onClick={() => handleSocialLogin('Google')}
              style={{
                borderRadius: '0.75rem',
                border: 'none',
                padding: '0.75rem',
                backgroundColor: 'white',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
              }}
              aria-label="Continue with Google"
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            </button>

            {/* Apple button */}
            <button
              onClick={() => handleSocialLogin('Apple')}
              style={{
                borderRadius: '0.75rem',
                border: 'none',
                padding: '0.75rem',
                backgroundColor: 'white',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
              }}
              aria-label="Continue with Apple"
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path
                  fill="#000"
                  d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
                />
              </svg>
            </button>

            {/* Facebook button */}
            <button
              onClick={() => handleSocialLogin('Facebook')}
              style={{
                borderRadius: '0.75rem',
                border: 'none',
                padding: '0.75rem',
                backgroundColor: 'white',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
              }}
              aria-label="Continue with Facebook"
            >
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path
                  fill="#1877F2"
                  d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
