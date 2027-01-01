import { useEffect, useState } from 'react';

const lines = ['Websites banate hain.', 'Projects bana kar dete hain.', 'Ideas ko code banate hain.'];

function Typing() {
  const [s, setS] = useState({ line: 0, n: 0, erase: false });
  const text = lines[s.line];
  useEffect(() => {
    const t = setTimeout(() => {
      if (!s.erase && s.n === text.length) setS({ ...s, erase: true });
      else if (s.erase && s.n === 0) setS({ line: (s.line + 1) % lines.length, n: 0, erase: false });
      else setS({ ...s, n: s.n + (s.erase ? -1 : 1) });
    }, !s.erase && s.n === text.length ? 1600 : s.erase ? 35 : 80);
    return () => clearTimeout(t);
  }, [s, text]);
  return <p>{text.slice(0, s.n)}<span className="cursor">|</span></p>;
}

export default function Slider({ name }) {
  const [i, setI] = useState(0);
  const [x, setX] = useState(0);
  const go = n => setI((n + 3) % 3);

  useEffect(() => {
    const t = setTimeout(() => go(i + 1), 5000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="slider" aria-label="Featured"
      onTouchStart={e => setX(e.touches[0].clientX)}
      onTouchEnd={e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); }}>
      <div id="slides" style={{ transform: `translateX(-${i * 100}%)` }}>
        <div className="slide s1" inert={i !== 0}>
          <div className="holo" aria-hidden="true"><div className="orb" /><i /><i /><i /><em>&lt;/&gt;</em></div>
          <span className="hud">◉ PAKCODDER // 2050</span>
          <h1>{name ? `Salam, ${name}!` : 'PakCodder mein khush aamdeed'}</h1>
          <Typing />
          <a href="#services" className="btn light">Hamari services</a>
        </div>
        <div className="slide s2" inert={i !== 1}><h2>Aap ka project, hum banayenge</h2><p>Website se le kar poore web app tak.</p><a href="#content" className="btn light">Projects dekhein</a></div>
        <div className="slide s3" inert={i !== 2}><h2>Apna idea batayein</h2><p>Zaroorat likh kar bhejein.</p><a href="#contact" className="btn light">Project order karein</a></div>
      </div>
      <button className="arrow prev" onClick={() => go(i - 1)} aria-label="Pichla">‹</button>
      <button className="arrow next" onClick={() => go(i + 1)} aria-label="Agla">›</button>
      <div id="dots">{[0, 1, 2].map(n => <button key={n} className={n === i ? 'active' : ''} onClick={() => go(n)} aria-label={'Slide ' + (n + 1)} />)}</div>
    </section>
  );
}
