'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Memory = { id: string; url: string; caption: string | null; created_at: string; };

export default function Memories(){
  const [files, setFiles] = useState<FileList | null>(null);
  const [caption, setCaption] = useState('');
  const [list, setList] = useState<Memory[]>([]);
  const bucket = 'memories';

  async function load(){
    const { data, error } = await supabase.storage.from(bucket).list('', { sortBy: { column: 'created_at', order: 'desc' } });
    if(error) { console.error(error); return; }
    const items = await Promise.all((data||[]).map(async (it:any)=>{
      const { data:pub } = supabase.storage.from(bucket).getPublicUrl(it.name);
      // Try to fetch caption from a companion table
      const { data: meta } = await supabase.from('memory_meta').select('*').eq('path', it.name).maybeSingle();
      return { id: it.id || it.name, url: pub.publicUrl, caption: meta?.caption || null, created_at: it.created_at || '' };
    }));
    setList(items as Memory[]);
  }

  useEffect(()=>{ load(); }, []);

  async function upload(){
    if(!files || files.length===0) return;
    const file = files[0];
    const filename = `${Date.now()}_${file.name}`;
    const { error } = await supabase.storage.from(bucket).upload(filename, file);
    if(error){ console.error(error); alert('Upload failed'); return; }
    if(caption){
      await supabase.from('memory_meta').insert({ path: filename, caption });
      setCaption('');
    }
    await load();
  }

  return (
    <main className="card">
      <h2 className="text-2xl font-romantic mb-3">Memories</h2>
      <div className="mb-4">
        <input type="file" accept="image/*" onChange={e=>setFiles(e.target.files)} />
        <input className="input mt-2" placeholder="Caption (optional)" value={caption} onChange={e=>setCaption(e.target.value)} />
        <button className="btn mt-2" onClick={upload}>Upload</button>
      </div>
      <div className="grid-gallery">
        {list.map(m => (
          <figure key={m.id} className="bg-white/70 rounded-lg overflow-hidden">
            <img src={m.url} alt={m.caption || 'memory'} className="w-full h-44 object-cover" />
            {m.caption && <figcaption className="p-2 text-xs text-slate-700">{m.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </main>
  )
}
