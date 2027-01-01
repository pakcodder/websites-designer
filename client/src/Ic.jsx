import { ic } from './icons.js';

export default function Ic({ n, cls = 'icw' }) {
  return <span className={cls} dangerouslySetInnerHTML={{ __html: ic(n) }} />;
}
