import { useState } from 'react';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser } from 'react-icons/fi';
import { registerUser, setSession } from '../utils/auth.js';

function SignupForm({ onSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const result = registerUser({ name, email, username, password });
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    // Create account pachhi direct login
    const session = setSession(result.user, true);
    onSuccess?.(session);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      {error ? <p className="form-error" role="alert">{error}</p> : null}

      <div className="form-field">
        <label htmlFor="signup-name">Full name</label>
        <div className="input-wrap">
          <FiUser className="input-wrap__icon" aria-hidden="true" />
          <input
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="signup-email">Email</label>
        <div className="input-wrap">
          <FiMail className="input-wrap__icon" aria-hidden="true" />
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="signup-username">Username</label>
        <div className="input-wrap">
          <FiUser className="input-wrap__icon" aria-hidden="true" />
          <input
            id="signup-username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="pharmacist"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="signup-password">Password</label>
        <div className="input-wrap">
          <FiLock className="input-wrap__icon" aria-hidden="true" />
          <input
            id="signup-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="At least 6 characters"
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

      <div className="form-field">
        <label htmlFor="signup-confirm">Confirm password</label>
        <div className="input-wrap">
          <FiLock className="input-wrap__icon" aria-hidden="true" />
          <input
            id="signup-confirm"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Re-enter password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />
        </div>
      </div>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Creating...' : 'Create account'}
      </button>
    </form>
  );
}

export default SignupForm;
