import {motion} from 'framer-motion'
import {Play,HelpCircle,Info} from 'lucide-react'
import {useState} from 'react'
export default function Home({go}:{go:(p:string)=>void}){
 const [about,setAbout]=useState(false)
 const B=(t:string,I:any,f:()=>void,c:string)=><button onClick={f} className={`flex items-center justify-center gap-2 w-64 py-3 rounded-full text-white text-xl font-semibold shadow-lg active:scale-95 hover:scale-105 transition ${c}`}><I size={22}/>{t}</button>
 return <div className="relative min-h-screen flex flex-col items-center justify-center gap-4 p-4 text-center">
  <motion.div className="text-8xl" animate={{y:[0,-20,0],rotate:[-5,5,-5]}} transition={{repeat:Infinity,duration:2}}>🐸</motion.div>
  <h1 className="text-4xl sm:text-6xl font-semibold text-white drop-shadow-lg">Froggy Arabic Adventure</h1>
  <p className="font-arab text-3xl text-yellow-200" dir="rtl">مغامرة الضفدع العربية</p>
  {B('MULAI BERMAIN',Play,()=>go('map'),'bg-green-500')}{B('PETUNJUK',HelpCircle,()=>go('help'),'bg-orange-500')}{B('TENTANG GAME',Info,()=>setAbout(!about),'bg-purple-500')}
  {about&&<div className="bg-white/90 rounded-2xl p-4 max-w-sm">Game belajar Bahasa Arab untuk siswa MTs. Bantu Froggy melompati daun teratai dengan menjawab soal kosakata. Progres tersimpan otomatis di perangkatmu.</div>}
 </div>}
