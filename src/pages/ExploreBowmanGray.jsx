import { useEffect } from 'react'
import hanes from '../assets/hanes-park.jpg'

export default function ExploreBowmanGray(){
  useEffect(()=>{
    const prev = document.title
    document.title = 'Bowman Gray — WinstonSalem'
    return () => { document.title = prev }
  },[])

  return (
    <main>
      <div className="tile-bg">
        <section className="image-grid" style={{marginTop:8}}>
          <figure className="image-card"><img src={hanes} alt="Hanes Park" /><figcaption>Hanes Park</figcaption></figure>
          <figure className="image-card"><img src={hanes} alt="Hanes Park" /><figcaption>Hanes Park</figcaption></figure>
          <figure className="image-card"><img src={hanes} alt="Hanes Park" /><figcaption>Hanes Park</figcaption></figure>
        </section>

        <section className="page-card" style={{marginTop:18}}>
          <h2>About: Bowman Gray Racing Stadium</h2>
          <p className="muted">Discover the beauty and history of Bowman Gray Racing Stadium.</p>
          <div style={{display:'block',gap:12,marginTop:12}}>Bowman Gray Racing Stadium in Winston-Salem is a 47-acre public recreational space donated by textile industrialist P.H. Hanes, Sr. in 1919 to the city. Located near the historic West End, it was developed in the 1920s as a major sports hub featuring tennis courts, running tracks, and baseball fields, while supporting the adjacent Reynolds High School</div>
        </section>
      </div>
    </main>
  )
}
