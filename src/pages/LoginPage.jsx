import logo from '../assets/frasercare-logo.png';
import PillMascotShow from '../components/PillMascotShow.jsx';
import LoginForm from '../components/LoginForm.jsx';
import '../styles/LoginPage.css';

function LoginPage({ onSuccess, onGoSignup }) {
  return (
    <main className="login-page">
      <section className="login-hero" aria-label="Welcome">
        <PillMascotShow className="login-hero__mascot" compact />
        <h1 className="login-hero__title">Welcome back!</h1>
        <p className="login-hero__subtitle">
          Manage your pharmacy smartly, safely and simply.
        </p>
      </section>

      <section className="login-panel" aria-label="Sign in">
        <div className="login-card">
          <div className="login-card__brand">
            <img
              src={logo}
              alt="frasercare.ca"
              className="login-card__logo"
              width={200}
              height={62}
            />
          </div>

          <h2 className="login-card__title">Sign in to your account</h2>

          <LoginForm onSuccess={onSuccess} />

          <p className="login-card__footer">
            Don&apos;t have an account?{' '}
            <button type="button" className="text-link" onClick={onGoSignup}>
              Create account
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
