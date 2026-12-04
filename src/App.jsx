import { useCallback, useState } from 'react';
import SplashScreen from './components/SplashScreen.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import { clearSession, getActiveSession } from './utils/auth.js';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashVisible, setSplashVisible] = useState(true);
  const [view, setView] = useState(() => (getActiveSession() ? 'dashboard' : 'login'));
  const [user, setUser] = useState(() => getActiveSession());

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleSplashHidden = useCallback(() => {
    setSplashVisible(false);
  }, []);

  const handleAuthSuccess = (session) => {
    setUser(session);
    setView('dashboard');
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setView('login');
  };

  let content = (
    <LoginPage
      onSuccess={handleAuthSuccess}
      onGoSignup={() => setView('signup')}
    />
  );

  if (view === 'dashboard' && user) {
    content = <DashboardPage user={user} onLogout={handleLogout} />;
  } else if (view === 'signup') {
    content = (
      <SignupPage
        onSuccess={handleAuthSuccess}
        onGoLogin={() => setView('login')}
      />
    );
  }

  return (
    <>
      <div
        className={`app-stage${showSplash ? '' : ' app-stage--ready'}`}
        aria-hidden={splashVisible ? true : undefined}
      >
        {content}
      </div>

      {splashVisible ? (
        <SplashScreen
          onFinish={handleSplashFinish}
          onHidden={handleSplashHidden}
        />
      ) : null}
    </>
  );
}

export default App;
