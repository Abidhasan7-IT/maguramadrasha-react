import {useState} from 'react'
import {DU} from '../data.js'
import {say} from '../util.js'

function Dua({d,lg,t}){
  const [done,setDone]=useState(false)
  const copy=()=>{try{navigator.clipboard.writeText(d[3]+'\n'+d[4]+'\n'+d[5+lg])}catch(e){}setDone(true);setTimeout(()=>setDone(false),1400)}
  return <div className="dua"><h3>{d[1+lg]}</h3><div className="ar">{d[3]}</div><em>{d[4]}</em><p>{d[5+lg]}</p>
    <div className="row"><button onClick={()=>say(d[3])}>{t('listen')}</button><button onClick={copy}>{done?t('copied'):t('copy')}</button></div></div>
}

export default function Duas({lg,t}){
  const [q,setQ]=useState(''),[cat,setCat]=useState('all')
  const s=q.trim().toLowerCase()
  const list=DU.filter(d=>(cat==='all'||d[0]===cat)&&(!s||d.join(' ').toLowerCase().includes(s)))
  return <section id="dua" className="alt"><div className="w">
    <h2>{t('h_dua')}</h2><p className="lead">{t('l_dua')}</p>
    <div className="tools"><input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder={t('search')}/>
      <div className="chips">{['all','daily','food','place','quran'].map(k=><button key={k} className={cat===k?'on':''} onClick={()=>setCat(k)}>{t(k)}</button>)}</div></div>
    {list.length?list.map((d,i)=><Dua key={d[3]+i} d={d} lg={lg} t={t}/>):<p className="lead">{t('none')}</p>}
  </div></section>
}
