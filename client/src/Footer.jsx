const phone = '03007793398';
const whatsapp = 'https://wa.me/923007793398?text=' + encodeURIComponent('Assalam o Alaikum PakCodder, mujhe project banwana hai.');

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-cta">
        <div>
          <h2>Koi idea hai?</h2>
          <p>Abhi WhatsApp par baat karein.</p>
        </div>
        <a className="wa" href={whatsapp} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
            <path d="M9 9c0 3 3 6 6 6l1.2-1.4-2.2-1-1 .9c-1-.4-2.1-1.500-2.500-2.500l.9-1-1-2.200L9 9z" />
          </svg>
          <span><small>WhatsApp</small>{phone}</span>
        </a>
      </div>

      <div className="foot-grid">
        <div>
          <p className="foot-code"><span>const</span> company = <b>'PakCodder'</b>;</p>
          <p>Websites, web apps aur software projects, aap ki zaroorat ke mutabiq.</p>
        </div>
        <nav aria-label="Footer">
          <h4>// pages</h4>
          {['Home', 'Services', 'About', 'FAQ', 'Contact'].map(p => <a key={p} href={'#' + p.toLowerCase()}>{p}</a>)}
        </nav>
        <div>
          <h4>// services</h4>
          <span>Websites</span><span>React Apps</span><span>Online Store</span><span>Database</span>
        </div>
      </div>

      <div className="foot-name" aria-hidden="true">PAKCODDER</div>
      <p className="foot-copy">© {new Date().getFullYear()} PakCodder • Made with <i>♥</i> in Pakistan</p>
    </footer>
  );
}
