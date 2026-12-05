import {useState} from 'react'
import {LT,WD} from '../data.js'
import {say} from '../util.js'

const newQ=()=>{const cur=LT[Math.random()*28|0];const s=new Set([cur]);while(s.size<4)s.add(LT[Math.random()*28|0]);return{cur,opts:[...s].sort(()=>Math.random()-.5)}}

function Quiz({lg,t}){
  const [q,setQ]=useState(newQ),[sc,setSc]=useState([0,0]),[pick,setPick]=useState(null)
  const choose=o=>{if(pick)return;setPick(o);setSc([sc[0]+(o===q.cur?1:0),sc[1]+1]);say(q.cur[0]);setTimeout(()=>{setPick(null);setQ(newQ())},900)}
  return <div className="quiz"><p>{t('qask')}</p><div className="ar">{q.cur[0]}</div>
    <div id="qO">{q.opts.map(o=><button key={o[0]} className={pick?(o===q.cur?'ok':o===pick?'no':''):''} onClick={()=>choose(o)}>{o[1+lg]}</button>)}</div>
    <b>{t('score')}</b> <b>{sc[0]} / {sc[1]}</b></div>
}

export default function Learn({lg,t}){
  const [tab,setTab]=useState('a')
  return <section id="learn"><div className="w">
    <h2>{t('h_learn')}</h2><p className="lead">{t('l_learn')}</p>
    <div className="tabs" role="tablist">
      {[['a','t_let'],['b','t_word'],['c','t_quiz']].map(([k,l])=><button key={k} className={tab===k?'on':''} onClick={()=>setTab(k)}>{t(l)}</button>)}
    </div>
    {tab==='a'&&<div className="slate"><p className="hint">{t('hint')}</p><div className="letters">
      {LT.map(l=><button key={l[0]} onClick={()=>say(l[0])}><span className="ar">{l[0]}</span><small>{l[1+lg]}</small></button>)}</div></div>}
    {tab==='b'&&<div className="slate"><p className="hint">{t('hint')}</p><div className="words">
      {WD.map(w=><button key={w[0]} onClick={()=>say(w[0])}><span className="ar">{w[0]}</span><i>{w[1]}</i><br/>{w[2+lg]}</button>)}</div></div>}
    {tab==='c'&&<Quiz lg={lg} t={t}/>}
  </div></section>
}
