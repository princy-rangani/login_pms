import { useState } from 'react';
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaMicrosoft } from 'react-icons/fa';
import { loginUser } from '../utils/auth.js';

function LoginForm({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    const result = loginUser({
      identity: email,
      password,
      remember,
    });

    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    onSuccess?.(result.session);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      {error ? <p className="form-error" role="alert">{error}</p> : null}

      <div className="form-field">
        <label htmlFor="email">Email or username</label>
        <div className="input-wrap">
          <FiMail className="input-wrap__icon" aria-hidden="true" />
          <input
            id="email"
            name="email"
            type="text"
            autoComplete="username"
            placeholder="pharmacist"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="password">Password</label>
        <div className="input-wrap">
          <FiLock className="input-wrap__icon" aria-hidden="true" />
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button
            type="button"
            className="input-wrap__toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
      </div>

      <div className="form-row">
        <label className="remember">
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          Remember me
        </label>
        <a className="forgot-link" href="#forgot-password">
          Forgot password?
        </a>
      </div>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Signing in...' : 'Sign in'}
      </button>

      <div className="divider" role="separator">
        or
      </div>

      <div className="social-row">
        <button type="button" className="btn-social">
          <FcGoogle className="btn-social__icon" aria-hidden="true" />
          Continue with Google
        </button>
        <button type="button" className="btn-social">
          <FaMicrosoft className="btn-social__icon" style={{ color: '#00A4EF' }} aria-hidden="true" />
          Continue with Microsoft
        </button>
      </div>
    </form>
  );
}

export default LoginForm;
