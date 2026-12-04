const USERS_KEY = 'frasercare_users';
const SESSION_KEY = 'frasercare_session';

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function normalizeIdentity(value) {
  return String(value || '').trim().toLowerCase();
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSession(user, remember = true) {
  const session = {
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
  };

  if (remember) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    localStorage.removeItem(SESSION_KEY);
  }

  return session;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

export function getActiveSession() {
  try {
    const fromLocal = localStorage.getItem(SESSION_KEY);
    if (fromLocal) return JSON.parse(fromLocal);
    const fromSession = sessionStorage.getItem(SESSION_KEY);
    return fromSession ? JSON.parse(fromSession) : null;
  } catch {
    return null;
  }
}

export function registerUser({ name, email, username, password }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = normalizeIdentity(email);
  const cleanUsername = normalizeIdentity(username);
  const cleanPassword = String(password || '');

  if (!cleanName || !cleanEmail || !cleanUsername || !cleanPassword) {
    return { ok: false, error: 'Please fill in all fields.' };
  }

  if (cleanPassword.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }

  const users = readUsers();
  const exists = users.some(
    (user) =>
      normalizeIdentity(user.email) === cleanEmail ||
      normalizeIdentity(user.username) === cleanUsername,
  );

  if (exists) {
    return { ok: false, error: 'An account with this email or username already exists.' };
  }

  const user = {
    id: crypto.randomUUID(),
    name: cleanName,
    email: cleanEmail,
    username: cleanUsername,
    password: cleanPassword,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  writeUsers(users);

  return { ok: true, user };
}

export function loginUser({ identity, password, remember = true }) {
  const cleanIdentity = normalizeIdentity(identity);
  const cleanPassword = String(password || '');

  if (!cleanIdentity || !cleanPassword) {
    return { ok: false, error: 'Please enter email/username and password.' };
  }

  const users = readUsers();
  const user = users.find(
    (item) =>
      normalizeIdentity(item.email) === cleanIdentity ||
      normalizeIdentity(item.username) === cleanIdentity,
  );

  if (!user || user.password !== cleanPassword) {
    return { ok: false, error: 'Invalid email/username or password.' };
  }

  const session = setSession(user, remember);
  return { ok: true, user, session };
}
