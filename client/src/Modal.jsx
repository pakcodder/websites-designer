import { useEffect, useRef } from 'react';

export default function Modal({ id, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog id={id} ref={ref} onClose={e => { if (!e.currentTarget.open) onClose(); }}>
      <button className="x" type="button" onClick={onClose} aria-label="Band karein">×</button>
      {children}
    </dialog>
  );
}
