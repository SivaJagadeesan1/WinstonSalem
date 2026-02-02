import hanes from '../assets/hanes-park.jpg'
import { useEffect } from 'react'


export default function ExploreYardkin(){
    useEffect(()=>{
      const prev = document.title
      document.title = 'Yardkin Valley — WinstonSalem'
      return () => { document.title = prev }
    },[])
  return (
    <main>
<section style={{alignItems:8,display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))',gridAutoRows:'1fr',gap:5,marginTop:16}}>
         <img src={hanes} alt="Hanes Park" style={{width:'100%',borderRadius:8}} />
         <img src={hanes} alt="Hanes Park" style={{width:'100%',borderRadius:8}} />
         <img src={hanes} alt="Hanes Park" style={{width:'100%',borderRadius:8}} />
</section>
      <section className="page-card">
        <h2>About: Yardkin Valley Winary</h2>
        
        <p className="muted">Discover the beauty and history of Yardkin Valley Winary.</p>
         <div style={{display:'flex',gap:12,marginTop:12}}>Yardkin Valley Winary in Winston-Salem is a 47-acre public recreational space donated by textile industrialist P.H. Hanes, Sr. in 1919 to the city. Located near the historic West End, it was developed in the 1920s as a major sports hub featuring tennis courts, running tracks, and baseball fields, while supporting the adjacent Reynolds High School</div>
      </section>
    </main>
  )
}
