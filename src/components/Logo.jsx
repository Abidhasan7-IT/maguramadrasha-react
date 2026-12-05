import {useState} from 'react'
// Logo order: 1) your own copy at public/logo.gif  2) the live image on the old site  3) a simple badge.
// To make it permanent, download the GIF and save it as public/logo.gif.
const SRC=['/logo.gif','https://maguramadrasha.netlify.app/static/media/small.9026af433c2d33472371.png']
export default function Logo({big}){
  const [i,setI]=useState(0)
  return i<SRC.length
    ? <img className={big?'herologo':'logoimg'} src={SRC[i]} alt="মাগুরা মাদারীপুর মারকাজুল উলুম মাদ্রাসা" onError={()=>setI(i+1)}/>
    : <span className={'logo ar'+(big?' big':'')}>م</span>
}
