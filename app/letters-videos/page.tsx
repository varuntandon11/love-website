'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Item = { name: string; url: string };

export default function LettersVideos(){
  const bucket = 'love_notes';
  const [meList, setMeList] = useState<Item[]>([]);
  const [herList, setHerList] = useState<Item[]>([]);
  const [fileMe, setFileMe] = useState<FileList | null>(null);
  const [fileHer, setFileHer] = useState<FileList | null>(null);

  async function loadFolder(prefix:string){
    const { data, error } = await supabase.storage.from(bucket).list(prefix);
    if(error) { console.error(error); return []; }
    return (data||[]).map(it=>{
      const { data:pub } = supabase.storage.from(bucket).getPublicUrl(`${prefix}/${it.name}`);
      return { name: it.name, url: pub.publicUrl };
    });
  }

  async function load(){
    setMeList(await loadFolder('me_to_her'));
    setHerList(await loadFolder('her_to_me'));
  }

  useEffect(()=>{ load(); }, []);

  async function up(which: 'me_to_her'|'her_to_me', list: FileList | null){
    if(!list || list.length===0) return;
    const f = list[0];
    const path = `${which}/${Date.now()}_${f.name}`;
    const { error } = await supabase.storage.from(bucket).upload(path, f);
    if(error){ console.error(error); alert('Upload failed'); return; }
    await load();
  }

  return (
    <main className="card">
      <h2 className="text-2xl font-romantic mb-4">Letters, Videos & Presentations</h2>

      <section className="mb-8">
        <h3 className="font-semibold mb-2">From Me → Her</h3>
        <input type="file" onChange={e=>setFileMe(e.target.files)} />
        <button className="btn ml-2" onClick={()=>up('me_to_her', fileMe)}>Upload</button>
        <ul className="mt-3 list-disc pl-6">
          {meList.map(i => <li key={i.name}><a href={i.url} target="_blank" rel="noreferrer">{i.name}</a></li>)}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold mb-2">From Her → Me</h3>
        <input type="file" onChange={e=>setFileHer(e.target.files)} />
        <button className="btn ml-2" onClick={()=>up('her_to_me', fileHer)}>Upload</button>
        <ul className="mt-3 list-disc pl-6">
          {herList.map(i => <li key={i.name}><a href={i.url} target="_blank" rel="noreferrer">{i.name}</a></li>)}
        </ul>
      </section>
    </main>
  )
}
