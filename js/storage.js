/* Persistência local do protótipo acadêmico.
   Em produção, autenticação e dados devem ser tratados por um backend seguro. */
const Store = (() => {
  const KEYS = {
    users: "organizae_users",
    session: "organizae_session",
    activities: "organizae_activities",
    subjects: "organizae_subjects",
  };

  const read = (storage, key, fallback) => {
    try {
      const raw = storage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      console.warn(`Não foi possível ler ${key}.`, error);
      return fallback;
    }
  };

  const write = (storage, key, value) => {
    try {
      storage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Não foi possível salvar ${key}.`, error);
      return false;
    }
  };

  const persistentSession = () => read(localStorage, KEYS.session, null);
  const temporarySession = () => read(sessionStorage, KEYS.session, null);

  return {
    users: () => read(localStorage, KEYS.users, []),
    saveUsers: (value) => write(localStorage, KEYS.users, value),
    activities: () => read(localStorage, KEYS.activities, []),
    saveActivities: (value) => write(localStorage, KEYS.activities, value),
    subjects: () => read(localStorage, KEYS.subjects, []),
    saveSubjects: (value) => write(localStorage, KEYS.subjects, value),

    session: () => persistentSession() || temporarySession(),
    saveSession: (value) => {
      Store.clearSession();
      const target = value.remember ? localStorage : sessionStorage;
      return write(target, KEYS.session, { userId: value.userId });
    },
    clearSession: () => {
      localStorage.removeItem(KEYS.session);
      sessionStorage.removeItem(KEYS.session);
    },
    currentUser: () => {
      const session = Store.session();
      return session
        ? Store.users().find((user) => user.id === session.userId) || null
        : null;
    },
    uid: () =>
      window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
  };
})();
