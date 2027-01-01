import { useState } from 'react';
import Modal from './Modal.jsx';
import PasswordInput from './PasswordInput.jsx';
import { api } from './store.js';

export default function Profile({ user, setUser, onClose, toast }) {
  const [msg, setMsg] = useState('');

  // Password ki jaanch server karta hai
  async function handle(e, path, done) {
    e.preventDefault();
    setMsg('');
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    try {
      const d = await api('profile/' + path, data);
      form.reset();
      done(d);
    } catch (err) {
      setMsg(err.message);
    }
  }

  const changeEmail = e => handle(e, 'email', d => { setUser(d.user); setMsg('✅ Email badal gayi'); });

  const changePass = e => {
    const f = e.target.elements;
    if (f.next.value !== f.confirm.value) { e.preventDefault(); return setMsg('Naye password match nahi karte'); }
    handle(e, 'password', () => setMsg('✅ Password badal gaya'));
  };

  const remove = e => {
    if (!window.confirm('Kya aap waqai account delete karna chahte hain?')) return e.preventDefault();
    handle(e, 'delete', () => { setUser(null); onClose(); toast('Account delete ho gaya'); });
  };

  return (
    <Modal id="profile" onClose={onClose}>
      <h2>Meri Profile</h2>
      <p className="info"><b>Naam:</b> {user.name}<br /><b>Email:</b> <span id="pEmail">{user.email}</span></p>
      <details>
        <summary>Email badlein</summary>
        <form id="emailForm" onSubmit={changeEmail}>
          <input type="email" name="email" placeholder="Nayi email" required />
          <PasswordInput name="current" placeholder="Maujooda password" required />
          <button className="btn primary">Email save karein</button>
        </form>
      </details>
      <details>
        <summary>Password badlein</summary>
        <form id="passForm" onSubmit={changePass}>
          <PasswordInput name="current" placeholder="Maujooda password" required />
          <PasswordInput name="next" placeholder="Naya password (kam az kam 8)" required minLength={8} />
          <PasswordInput name="confirm" placeholder="Naya password dobara" required />
          <button className="btn primary">Password save karein</button>
        </form>
      </details>
      <details>
        <summary className="red">Account delete karein</summary>
        <form id="deleteForm" onSubmit={remove}>
          <p>Delete karne ke baad account wapas nahi aayega.</p>
          <PasswordInput name="current" placeholder="Maujooda password" required />
          <button className="btn danger">Account delete karein</button>
        </form>
      </details>
      <p id="pError" role="alert">{msg}</p>
    </Modal>
  );
}
