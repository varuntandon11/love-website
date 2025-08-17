'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Note = { id: number; author: string; content: string; created_at: string };

export default function Notes(){
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);

  async function load(){
    const { data, error } = await supabase.from('notes').select('*').order('created_at', { ascending: false }).limit(100);
    if(error) { console.error(error); return; }
    setNotes(data || []);
  }

  useEffect(()=>{ load(); }, []);

  useEffect(()=>{
    const channel = supabase.channel('public:notes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notes' }, (payload)=>{
        load();
      }).subscribe();
    return ()=>{ supabase.removeChannel(channel); };
  }, []);

  async function addNote(){
    if(!author || !content) return;
    const { error } = await supabase.from('notes').insert({ author, content });
    if(error) { console.error(error); alert('Could not add note'); return; }
    setContent('');
  }

  return (
    <main className="card">
      <h2 className="text-2xl font-romantic mb-3">Daily Notes</h2>
      <div className="mb-4 grid md:grid-cols-3 gap-3">
        <input className="input" placeholder="Your name" value={author} onChange={e=>setAuthor(e.target.value)} />
        <input className="input md:col-span-2" placeholder="Write a sweet note..." value={content} onChange={e=>setContent(e.target.value)} />
        <button className="btn" onClick={addNote}>Post</button>
      </div>
      <ul className="space-y-3">
        {notes.map(n => (
          <li key={n.id} className="bg-white/70 rounded-lg p-3">
            <div className="text-sm"><span className="font-semibold">{n.author}</span> <span className="text-xs text-slate-500">— {new Date(n.created_at).toLocaleString()}</span></div>
            <div className="text-sm mt-1">{n.content}</div>
          </li>
        ))}
      </ul>
    </main>
  )
}
