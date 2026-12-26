import { useState } from 'react';
import Login from './os/Login';
import Boot from './os/Boot';
import Desktop from './os/Desktop';

export default function App() {
  const [phase, setPhase] = useState('login');

  if (phase === 'login') return <Login onLogin={() => setPhase('boot')} />;
  if (phase === 'boot') return <Boot onDone={() => setPhase('desktop')} />;
  return <Desktop />;
}
