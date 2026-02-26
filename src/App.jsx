import './App.css';
import { useState } from 'react';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [protectedData, setProtectedData] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('https://simpletokengenerator.onrender.com/api/Users/Login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uName: username, pass: password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        setToken(data.token);
      } else {
        setError(data.message || 'Hibás bejelentkezés');
      }
    } catch (err) {
      setError('Hálózati hiba');
    }
  };

  const handleProtectedFetch = async () => {
    setError('');
    try {
      const res = await fetch('https://simpletokengenerator.onrender.com/api/Users', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) {
        setProtectedData(JSON.stringify(data));
      } else {
        setError(data.message || 'Hiba a védett végpontnál');
      }
    } catch (err) {
      setError('Hálózati hiba');
    }
  };

  return (
    <div className="App">
      <h1>Egyszerű JWT Demo</h1>
      {!token ? (
        <form onSubmit={handleLogin} style={{ maxWidth: 300, margin: 'auto' }}>
          <div>
            <label>Felhasználónév:</label>
            <input value={username} onChange={e => setUsername(e.target.value)} required />
          </div>
          <div>
            <label>Jelszó:</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit">Bejelentkezés</button>
          {error && <div style={{ color: 'red' }}>{error}</div>}
        </form>
      ) : (
        <div>
          <div>Token: <code style={{ wordBreak: 'break-all' }}>{token}</code></div>
          <button onClick={handleProtectedFetch}>Védett végpont lekérdezése</button>
          {protectedData && (
            <div>
              <h3>Védett adat:</h3>
              <pre>{protectedData}</pre>
            </div>
          )}
          {error && <div style={{ color: 'red' }}>{error}</div>}
        </div>
      )}
    </div>
  );
}

export default App;
