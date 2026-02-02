import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './hamburger.css'

export default function Hamburger() {
  const [open, setOpen] = useState(false)
  const [sections, setSections] = useState({ explore: false, sports: false })
  const rootRef = useRef(null)

  function toggleSection(name){
    setSections(s => ({ ...s, [name]: !s[name] }))
  }

  function closeNav(){
    setOpen(false)
    setSections({ explore: false, sports: false })
  }

  useEffect(()=>{
    function onDocClick(e){
      if(!rootRef.current) return
      if(!rootRef.current.contains(e.target)){
        if(open) closeNav()
      }
    }
    function onKey(e){ if(e.key === 'Escape') closeNav() }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return ()=>{
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  },[open])
  return (
    <div className="hamburger-root" ref={rootRef}>
      <button
        className={`hamburger-btn ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => {
          const next = !v
          if(!next) setSections({ explore: false, sports: false })
          return next
        })}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path className="line top" d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path className="line middle" d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path className="line bottom" d="M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
        <nav className={`hamburger-nav ${open ? 'show' : ''}`}>
          <ul className="hamburger-menu">
            <li>
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            </li>

            <li>
              <button
                className={`menu-toggle ${sections.explore ? 'open' : ''}`}
                onClick={() => toggleSection('explore')}
                aria-expanded={sections.explore}
              >
                <span>Explore</span>
                <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M8 5l8 7-8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <ul className={`submenu ${sections.explore ? 'show' : ''}`}>
                <li><Link to="/explore/trends" onClick={closeNav}>Quarry Park</Link></li>
                <li><Link to="/explore/categories" onClick={closeNav}>Yardkin Valley Winary</Link></li>
                <li><Link to="/explore/new" onClick={closeNav}>Hanes Park</Link></li>
                <li><Link to="/explore/categories" onClick={closeNav}>Tanglewood Park</Link></li>
                <li><Link to="/explore/new" onClick={closeNav}>Reynolda Gardens</Link></li>
                <li><Link to="/explore/categories" onClick={closeNav}> Bowman Gray Racing Stadium </Link></li>                
              </ul>
            </li>

            <li>
              <button
                className={`menu-toggle ${sections.sports ? 'open' : ''}`}
                onClick={() => toggleSection('sports')}
                aria-expanded={sections.sports}
              >
                <span>Sports</span>
                <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path d="M8 5l8 7-8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <ul className={`submenu ${sections.sports ? 'show' : ''}`}>
                <li><Link to="/sports/football" onClick={closeNav}>Football</Link></li>
                <li><Link to="/sports/basketball" onClick={closeNav}>Basketball</Link></li>
                <li><Link to="/sports/tennis" onClick={closeNav}>Tennis</Link></li>
              </ul>
            </li>

            <li>
              <Link to="/contact" onClick={closeNav}>Contact</Link>
            </li>
          </ul>
        </nav>
    </div>
  )
}
