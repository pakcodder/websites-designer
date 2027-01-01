import { useEffect, useRef } from 'react';
import { mountLab } from './lab.js';

export default function Lab() {
  const ref = useRef(null);
  useEffect(() => mountLab(ref.current), []);
  return <section id="lab" className="block" ref={ref} />;
}
