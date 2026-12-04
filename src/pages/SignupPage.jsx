import logo from '../assets/frasercare-logo.png';
import PillMascotShow from '../components/PillMascotShow.jsx';
import SignupForm from '../components/SignupForm.jsx';
import '../styles/LoginPage.css';

function SignupPage({ onSuccess, onGoLogin }) {
  return (
    <main className="login-page">
      <section className="login-hero" aria-label="Welcome">
        <PillMascotShow className="login-hero__mascot" compact />
        <h1 className="login-hero__title">Join Frasercare</h1>
        <p className="login-hero__subtitle">
          Create your pharmacy account and start managing smartly.
        </p>
      </section>

      <section className="login-panel" aria-label="Create account">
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

          <h2 className="login-card__title">Create your account</h2>

          <SignupForm onSuccess={onSuccess} />

          <p className="login-card__footer">
            Already have an account?{' '}
            <button type="button" className="text-link" onClick={onGoLogin}>
              Sign in
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

export default SignupPage;
