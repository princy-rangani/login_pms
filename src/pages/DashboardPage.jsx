import logo from '../assets/frasercare-logo.png';
import '../styles/LoginPage.css';

function DashboardPage({ user, onLogout }) {
  const displayName = user?.name || user?.username || 'User';

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <img
          src={logo}
          alt="frasercare.ca"
          className="dashboard-header__logo"
        />
        <button type="button" className="btn-logout" onClick={onLogout}>
          Log out
        </button>
      </header>

      <section className="dashboard-card">
        <h1>Welcome, {displayName}!</h1>
        <p>You are signed in to Frasercare Pharmacy Management.</p>
        <dl className="dashboard-meta">
          <div>
            <dt>Username</dt>
            <dd>{user?.username}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user?.email}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}

export default DashboardPage;
