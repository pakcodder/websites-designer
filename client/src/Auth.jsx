import { useState } from 'react';
import Modal from './Modal.jsx';
import PasswordInput from './PasswordInput.jsx';
import { api } from './store.js';

export default function Auth({ start, onSignIn, onClose }) {
  const [mode, setMode] = useState(start);
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const signup = mode === 'signup';
  const change = e => setF({ ...f, [e.target.name]: e.target.value });
  const score = [f.password.length >= 8, /[A-Z]/.test(f.password), /\d/.test(f.password), /[^A-Za-z0-9]/.test(f.password)].filter(Boolean).length;

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (signup && f.password !== f.confirm) return setError('Password match nahi karte');
    try {
      const d = await api(mode, f);
      onSignIn(d.user);
    } catch (err) {
      setError(err.message);
    }
  }

  function change_mode() {
    setMode(signup ? 'login' : 'signup');
    setF({ name: '', email: '', password: '', confirm: '' });
    setError('');
  }

  return (
    <Modal id="authBox" onClose={onClose}>
      <h2>{signup ? 'Sign Up' : 'Login'}</h2>
      <form id="authForm" onSubmit={submit} noValidate>
        {signup && <input name="name" placeholder="Naam" value={f.name} onChange={change} autoComplete="name" />}
        <input name="email" type="email" placeholder="Email" value={f.email} onChange={change} autoComplete="email" />
        <PasswordInput name="password" placeholder="Password" value={f.password} onChange={change} />
        {signup && (
          <>
            <div id="strength"><i style={{ width: score * 25 + '%', background: ['#e5484d', '#e5484d', '#f59f00', '#94d82d', '#2f9e44'][score] }} /></div>
            <PasswordInput name="confirm" placeholder="Confirm password" value={f.confirm} onChange={change} />
          </>
        )}
        <p id="authError" role="alert">{error}</p>
        <button className="btn primary">Submit</button>
      </form>
      <p className="switch"><button type="button" onClick={change_mode}>{signup ? 'Account hai? Login karein' : 'Account nahi? Sign Up karein'}</button></p>
    </Modal>
  );
}
