'use client';
import { useEffect, useState } from 'react';

export default function PairGate({ children }:{ children: React.ReactNode }){
  const [ok, setOk] = useState(false);
  const [val, setVal] = useState('');
  const key = typeof window !== 'undefined' ? localStorage.getItem('pair_gate_ok') : null;
  const PASS = process.env.NEXT_PUBLIC_PAIR_PASSCODE;

  useEffect(()=>{
    if(key==='yes' || !PASS){ setOk(true); }
  }, [key]);

  if(ok) return <>{children}</>;
  return (
    <div className="card max-w-md mx-auto mt-16">
      <h2 className="text-2xl font-romantic mb-3">Welcome, lovebirds 💖</h2>
      <p className="mb-4 text-sm">Enter the shared passcode to view our private space.</p>
      <input className="input mb-3" type="password" value={val} onChange={e=>setVal(e.target.value)} placeholder="Passcode" />
      <button
        className="btn"
        onClick={()=>{
          if(!PASS || PASS===val){ localStorage.setItem('pair_gate_ok','yes'); setOk(true); }
          else alert('Oops, wrong passcode!');
        }}
      >Enter</button>
    </div>
  );
}
