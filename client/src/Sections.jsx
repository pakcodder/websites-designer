import Ic from './Ic.jsx';
const services = [
  ['globe', 'Website Development', 'Tez aur responsive business websites.'],
  ['smartphone', 'Mobile Friendly Design', 'Har screen par saaf aur asaan.'],
  ['atom', 'React Web Apps', 'Jadeed aur interactive applications.'],
  ['database', 'Backend aur Database', 'Node.js, MongoDB aur APIs.'],
  ['palette', 'UI Design', 'Khoobsurat aur samajh aane wale layouts.'],
  ['wrench', 'Maintenance', 'Ghaltiyan theek karna aur updates.']
];
const faqs = [
  ['Project order kaise karein?', 'Contact form mein apni zaroorat likhein. Features, qeemat aur waqt baat kar ke tay hote hain.'],
  ['Project banne mein kitna waqt lagta hai?', 'Yeh project ke size par hai. Zaroorat jaan kar waqt bataya jata hai.'],
  ['Kya website mobile par chalegi?', 'Ji, har design responsive banaya jata hai.']
];

export function Services() {
  return (
    <section id="services" className="block">
      <h2>Hamari Services</h2>
      <div className="tiles">{services.map(([icon, t, d]) => <article key={t}><i><Ic n={icon} /></i><h3>{t}</h3><p>{d}</p></article>)}</div>
    </section>
  );
}

export function About() {
  return (
    <>
      <section id="about" className="block">
        <h2>PakCodder ke baare mein</h2>
        <p className="lead">PakCodder aap ki zaroorat ke mutabiq websites aur software projects bana kar deta hai. Hamara maqsad: saaf code aur kaam ka product.</p>
        <ol className="steps">
          <li><b>Baat cheet</b>Aap ki zaroorat samajhte hain.</li>
          <li><b>Design</b>Layout dikha kar manzoori lete hain.</li>
          <li><b>Coding</b>Website banate aur test karte hain.</li>
          <li><b>Launch</b>Website online karte hain.</li>
        </ol>
      </section>
      <section id="faq" className="block">
        <h2>Aksar pooche jane wale sawal</h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </>
  );
}
