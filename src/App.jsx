import {useState,useEffect} from 'react'
import {CFG,T,P,RT,TC,NT,ST} from './data.js'
import Logo from './components/Logo.jsx'
import Learn from './components/Learn.jsx'
import Duas from './components/Duas.jsx'
import './index.css'

const HERO_IMAGE='https://maguramadrasha.netlify.app/static/media/home.97e071a282125322c97d.gif'
const NAV=[['about','n_about'],['programs','n_prog'],['teachers','n_teach'],['learn','n_learn'],['dua','n_dua']]

function Contact({lg,t}){
  return <div id="contact">
    <h2>{t('h_con')}</h2>
    <p className="lead"><b>{t('Mobile_No')}:</b> {CFG.phone}</p>
    <p className="lead"><b>{t('Location')}:</b> <a href={CFG.location} target="_blank" rel="noopener noreferrer">Google Maps</a></p>
    <iframe className="map" src={CFG.mapEmbed} title="Madrasa location" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
  </div>
}

export default function App(){
  const [lg,setLg]=useState(()=>{try{return +localStorage.getItem('lg')||0}catch(e){return 0}})
  const [open,setOpen]=useState(false)
  const [loading,setLoading]=useState(true)
  const t=k=>T[k][lg]
  useEffect(()=>{document.documentElement.lang=lg?'en':'bn';document.title=T.name[lg];try{localStorage.setItem('lg',lg)}catch(e){}},[lg])
  useEffect(()=>{
    let timer
    const image=new Image()
    const finish=()=>{timer=setTimeout(()=>setLoading(false),900)}
    image.onload=finish
    image.onerror=finish
    image.src=HERO_IMAGE
    return ()=>clearTimeout(timer)
  },[])
  return <div id="top">
    {loading && <div className="preloader" role="status" aria-label="Loading">
      <img src={HERO_IMAGE} alt="" />
    </div>}
    <header><div className="w nav">
      <a className="brand" href="/"><Logo/><span>{t('name')}</span></a>
      <nav className={open?'open':''} onClick={()=>setOpen(false)}>{NAV.map(([id,k])=><a key={id} href={'#'+id}>{t(k)}</a>)}</nav>
      <button id="lg" aria-label="Change language" onClick={()=>setLg(1-lg)}>{lg?'বাংলা':'EN'}</button>
      <button id="mb" aria-label="Menu" onClick={()=>setOpen(!open)}>☰</button>
    </div></header>

    <div className="hero"><div className="w">
      <img className="herologo" src={HERO_IMAGE} alt="মাদ্রাসার পাঠ ও শিক্ষা" style={{
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        objectFit: 'cover',
      }} />
      <div className="bism ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <h1>{t('name')}</h1><p>{t('tag')}</p>
      <div className="cta"><a className="btn" href="#admission">{t('c1')}</a><a className="btn o" href="#learn">{t('c2')}</a></div>
    </div></div>
    <div className="ticker" aria-label={NT.map(n=>n[2+lg]).join(' | ')}>
      <div className="ticker-track">
        <span>{NT.map(n=>n[2+lg]).join('   |   ')}</span>
      </div>
    </div>

    <section id="about"><div className="w two">
      <div><h2>{t('h_about')}</h2><p>{t('about1')}</p><br/><p>{t('about2')}</p></div>
      <div><h2>{t('h_routine')}</h2><div className="tl">{RT.map(r=><div key={r[1]}><b>{r[lg]}</b><p>{r[2+lg]}</p></div>)}</div></div>
    </div></section>

    <section id="programs" className="alt"><div className="w"><h2>{t('h_prog')}</h2><p className="lead">{t('l_prog')}</p>
      <div className="grid">{P.map(p=><div className="prog" key={p[2]}><i>{p[0]}</i><h3>{p[1+lg]}</h3><p>{p[3+lg]}</p></div>)}</div></div></section>

    <section id="teachers"><div className="w"><h2>{t('h_teach')}</h2><p className="lead">{t('l_teach')}</p>
      <div className="grid">{TC.map(x=><div className="teach" key={x[1]}><div className="av ar">م</div><b>{x[lg]}</b></div>)}</div></div></section>

    <Learn lg={lg} t={t}/>
    <Duas lg={lg} t={t}/>

    <section id="admission"><div className="w two">
      <div><h2>{t('h_adm')}</h2><p className="lead">{t('l_adm')}</p><ol className="steps">{ST.map(s=><li key={s[1]}>{s[lg]}</li>)}</ol></div>
      <Contact lg={lg} t={t}/>
    </div></section>

    <footer><div className="w">{t('name')} &copy; {new Date().getFullYear()}</div></footer>
  </div>
}
