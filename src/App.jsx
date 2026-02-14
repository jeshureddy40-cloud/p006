import { useState } from 'react';
import './App.css';

const App = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [signInPasswordType, setSignInPasswordType] = useState('password');
  const [signUpPasswordType, setSignUpPasswordType] = useState('password');

  const toggleSignInPassword = () => {
    setSignInPasswordType((value) => (value === 'password' ? 'text' : 'password'));
  };

  const toggleSignUpPassword = () => {
    setSignUpPasswordType((value) => (value === 'password' ? 'text' : 'password'));
  };

  const switchView = (value) => {
    setIsLoginView(value);
    setSignInPasswordType('password');
    setSignUpPasswordType('password');
  };

  return (
    <div className='app'>
      <main className={`auth-shell ${isLoginView ? 'login-view' : 'signup-view'}`}>
        {isLoginView === true && (
          <form className='login-container' onSubmit={(e) => e.preventDefault()} aria-label='Sign in form'>
            <h2>Sign in with email</h2>
            <div className='input-group'>
              <svg className='icon left-icon' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z' />
                <path d='m4 8 8 5 8-5' />
              </svg>
              <label className='sr-only' htmlFor='signin-email'>Email</label>
              <input id='signin-email' type='email' placeholder='Enter your email' autoComplete='email' />
            </div>
            <div className='input-group'>
              <svg className='icon left-icon' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M7 10V8a5 5 0 0 1 10 0v2' />
                <rect x='5' y='10' width='14' height='10' rx='2' />
              </svg>
              <label className='sr-only' htmlFor='signin-password'>Password</label>
              <input
                id='signin-password'
                type={signInPasswordType}
                placeholder='Enter your password'
                autoComplete='current-password'
              />
              <button
                type='button'
                className='icon-button right-icon'
                onClick={toggleSignInPassword}
                aria-label={signInPasswordType === 'password' ? 'Show password' : 'Hide password'}
                aria-pressed={signInPasswordType !== 'password'}
              >
                <svg className='icon eye-icon' viewBox='0 0 24 24' aria-hidden='true'>
                  <path d='M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z' />
                  <circle cx='12' cy='12' r='3' />
                </svg>
              </button>
            </div>
            <div className='forgot-password'>
              <button type='button' className='text-link'>Forgot password?</button>
            </div>
            <button type='submit' className='primary'>Get Started</button>
            <div className='mode-row'>
              <span>New here?</span>
              <button type='button' className='text-link' onClick={() => switchView(false)}>
                Create new
              </button>
            </div>
          </form>
        )}

        {isLoginView === false && (
          <form className='signup-container' onSubmit={(e) => e.preventDefault()} aria-label='Create account form'>
            <h2>Create account</h2>
            <div className='input-group no-right-icon'>
              <svg className='icon left-icon' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' />
                <circle cx='12' cy='7' r='4' />
              </svg>
              <label className='sr-only' htmlFor='signup-name'>Full name</label>
              <input id='signup-name' type='text' placeholder='Full name' autoComplete='name' />
            </div>
            <div className='input-group'>
              <svg className='icon left-icon' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z' />
                <path d='m4 8 8 5 8-5' />
              </svg>
              <label className='sr-only' htmlFor='signup-email'>Email</label>
              <input id='signup-email' type='email' placeholder='Enter your email' autoComplete='email' />
            </div>
            <div className='input-group no-right-icon'>
              <svg className='icon left-icon' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.31 1.7.57 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.14a2 2 0 0 1 2.11-.45c.8.26 1.64.45 2.5.57a2 2 0 0 1 1.72 2.03Z' />
              </svg>
              <label className='sr-only' htmlFor='signup-phone'>Phone</label>
              <input id='signup-phone' type='tel' placeholder='Phone number' autoComplete='tel' />
            </div>
            <div className='input-group'>
              <svg className='icon left-icon' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M7 10V8a5 5 0 0 1 10 0v2' />
                <rect x='5' y='10' width='14' height='10' rx='2' />
              </svg>
              <label className='sr-only' htmlFor='signup-password'>Password</label>
              <input
                id='signup-password'
                type={signUpPasswordType}
                placeholder='Create a password'
                autoComplete='new-password'
              />
              <button
                type='button'
                className='icon-button right-icon'
                onClick={toggleSignUpPassword}
                aria-label={signUpPasswordType === 'password' ? 'Show password' : 'Hide password'}
                aria-pressed={signUpPasswordType !== 'password'}
              >
                <svg className='icon eye-icon' viewBox='0 0 24 24' aria-hidden='true'>
                  <path d='M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z' />
                  <circle cx='12' cy='12' r='3' />
                </svg>
              </button>
            </div>
            <div className='input-group no-right-icon'>
              <svg className='icon left-icon' viewBox='0 0 24 24' aria-hidden='true'>
                <path d='M7 10V8a5 5 0 0 1 10 0v2' />
                <rect x='5' y='10' width='14' height='10' rx='2' />
              </svg>
              <label className='sr-only' htmlFor='signup-confirm'>Confirm password</label>
              <input id='signup-confirm' type='password' placeholder='Confirm password' autoComplete='new-password' />
            </div>
            <button type='submit' className='primary'>Create Account</button>
            <div className='mode-row'>
              <span>Already have an account?</span>
              <button type='button' className='text-link' onClick={() => switchView(true)}>
                Sign in
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default App;