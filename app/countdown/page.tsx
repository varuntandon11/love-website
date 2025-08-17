'use client';
import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Milestone = { id: string, title: string | null, date: string, is_over: boolean };

export default function CountdownPage(){
  const [ms, setMs] = useState<Milestone | null>(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  async function load(){
    setLoading(true);
    const { data, error } = await supabase
      .from('milestones')
      .select('*')
      .order('date', { ascending: true });
    if(error) console.error(error);
    const current = (data||[]).find(d => new Date(d.date).getTime() >= Date.now() && !d.is_over) || (data||[]).slice(-1)[0] || null;
    setMs(current);
    setLoading(false);
  }

  useEffect(()=>{ load(); },[]);

  const remaining = useMemo(()=>{
    if(!ms) return null;
    const diff = new Date(ms.date).getTime() - Date.now();
    if(diff <= 0) return { d:0,h:0,m:0,s:0, over:true };
    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const m = Math.floor((diff / (1000*60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    return { d,h,m,s, over:false };
  }, [ms]);

  useEffect(()=>{
    const t = setInterval(()=>{ if(ms) { setMs({...ms}); } }, 1000);
    return ()=>clearInterval(t);
  }, [ms?.id]);

  async function createOrUpdate(){
    if(!date) return alert('Pick a date');
    const now = Date.now();
    const canChange = !ms || new Date(ms.date).getTime() <= now || ms.is_over;
    if(!canChange) return alert('You can only adjust after the current milestone is over.');
    const { data, error } = await supabase.from('milestones').insert({ title, date }).select().single();
    if(error) { console.error(error); alert('Error saving. Check console.'); return; }
    setTitle(''); setDate('');
    setMs(data);
  }

  async function markOver(){
    if(!ms) return;
    const { error } = await supabase.from('milestones').update({ is_over: true }).eq('id', ms.id);
    if(error) { console.error(error); alert('Error.'); return; }
    await load();
  }

  return (
    <main className="card">
      <h2 className="text-2xl font-romantic mb-1">Countdown</h2>
      <p className="text-sm mb-4 text-slate-600">You can set a new milestone only after the current one is over.</p>

      {loading ? <p>Loading...</p> : (
        <>
          {ms ? (
            <div className="mb-6">
              <p className="text-sm mb-2">Current milestone:</p>
              <h3 className="text-xl mb-1">{ms.title || 'Untitled'}</h3>
              <p className="text-sm mb-3">{new Date(ms.date).toLocaleString()}</p>
              {remaining && (
                <div className="text-2xl font-mono flex gap-4">
                  <span>{remaining.d}d</span>
                  <span>{remaining.h}h</span>
                  <span>{remaining.m}m</span>
                  <span>{remaining.s}s</span>
                </div>
              )}
              <div className="mt-4">
                {remaining?.over ? <button className="btn" onClick={markOver}>Mark as Over</button> : <span className="text-xs text-slate-500">Waiting for milestone...</span>}
              </div>
            </div>
          ) : <p className="mb-6">No milestone yet. Create one below.</p>}

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-2">Set next milestone</h4>
            <label className="label">Title</label>
            <input className="input mb-3" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g., 1st Anniversary" />
            <label className="label">Date & time</label>
            <input className="input mb-3" type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} />
            <button className="btn" onClick={createOrUpdate}>Save</button>
          </div>
        </>
      )}
    </main>
  )
}
