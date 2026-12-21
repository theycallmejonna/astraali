
import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { onAuthStateChanged, type User } from 'firebase/auth';

import Codename from './codename';
import LoginForm from './LoginForm';
import { auth, logout } from './authService';
import { generateCodename } from './generateCodename';

function Etusivu() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">TERVETULOA ASTRAALIIN</p>
          <h1>Universumilla on sinulle tarina.</h1>
          <p className="hero-text">
            Tutustu horoskooppeihin, astrologiaan ja tähtien
            symboliikkaan. Löydä uusia näkökulmia itseesi
            ja universumin kiehtovaan maailmaan.
          </p>
          <div className="hero-buttons">
            <Link to="/horoskoopit" className="button button-primary">
              Tutustu horoskooppeihin
            </Link>
            <Link to="/tahtinimesi" className="button button-secondary">
              Selvitä tähtinimesi
            </Link>
          </div>
        </div>

        <div className="moon">
          <div className="moon-shape"></div>
        </div>
      </section>
    </main>
  );
}

function Horoskoopit() {
  return (
    <main className="content-page">
      <section className="page-intro">
        <p className="eyebrow">TÄHTIEN KERTOMAA</p>
        <h1>Horoskoopit</h1>
        <p>Tutustu horoskooppimerkkeihin ja astrologian maailmaan.</p>
      </section>
    </main>
  );
}

function Raportti() {
  return (
    <main className="content-page">
      <section className="page-intro">
        <p className="eyebrow">ASTRAALIN TULKINNAT</p>
        <h1>Raportti</h1>
        <p>Astrologisia tulkintoja ja henkilökohtaisia näkökulmia.</p>
      </section>
    </main>
  );
}

type KirjauduProps = {
  user: User | null;
  codename: string | null;
};

function Kirjaudu({ user, codename }: KirjauduProps) {
  return (
    <main className="login-page">
      <section className="login-intro">
        <p className="eyebrow">TERVETULOA TAKAISIN</p>

        {user ? (
          <div className="login-card">
            <h1>Tervetuloa, {codename}</h1>
            <p>Olet kirjautunut ASTRAALIIN osoitteella {user.email}.</p>
            <button
              type="button"
              className="button button-primary"
              onClick={() => logout()}
            >
              Kirjaudu ulos
            </button>
          </div>
        ) : (
          <>
            <h1>Kirjaudu sisään</h1>
            <p className="login-description">
              Kirjaudu sisään jatkaaksesi ASTRAALIN maailmassa.
            </p>
            <div className="login-card">
              <LoginForm />
            </div>
          </>
        )}
      </section>
    </main>
  );
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [codename, setCodename] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        const anonymousKey = 'astraaliCodename';
        const userKey = `astraaliCodename_${firebaseUser.uid}`;

        let savedName =
          localStorage.getItem(userKey) ||
          localStorage.getItem(anonymousKey);

        if (!savedName) {
          savedName = generateCodename();
        }

        localStorage.setItem(userKey, savedName);
        localStorage.setItem(anonymousKey, savedName);

        setCodename(savedName);
      } else {
        setCodename(null);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <BrowserRouter basename="/astraali">
      <header>
        <nav className="navbar">
          <Link to="/" className="logo">✦ ASTRAALI</Link>

          <ul className="nav-links">
            <li><Link to="/">Etusivu</Link></li>
            <li><Link to="/horoskoopit">Horoskoopit</Link></li>
            <li><Link to="/tahtinimesi">Tähtinimesi</Link></li>
            <li><Link to="/raportti">Raportti</Link></li>
            <li><Link to="/kirjaudu">Kirjaudu</Link></li>
          </ul>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Etusivu />} />
        <Route path="/horoskoopit" element={<Horoskoopit />} />
        <Route
          path="/tahtinimesi"
          element={
            <Codename
              key={user?.uid ?? 'anonymous'}
              userId={user?.uid ?? null}
            />
          }
        />
        <Route path="/raportti" element={<Raportti />} />
        <Route
          path="/kirjaudu"
          element={<Kirjaudu user={user} codename={codename} />}
        />
      </Routes>

      <footer>
        <p>ASTRAALI | Astrologian maailma</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
