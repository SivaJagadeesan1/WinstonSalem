import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './topmenu.css'

export default function TopMenu(){
  const [open, setOpen] = useState({ explore: false, sports: false })
  const root = useRef(null)

  function toggle(name){
    setOpen(o => ({ ...o, [name]: !o[name] }))
  }

  function closeAll(){
    setOpen({ explore: false, sports: false })
  }

  useEffect(()=>{
    function onDoc(e){ if(!root.current) return; if(!root.current.contains(e.target)) closeAll() }
    function onKey(e){ if(e.key === 'Escape') closeAll() }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return ()=>{ document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  },[])

  return (
    <nav className="topmenu" ref={root}>
      <ul>
        <li><Link to="/">Home</Link></li>

        <li className="has-dropdown">
          <button className={`menu-btn ${open.explore ? 'open' : ''}`} onClick={() => toggle('explore')} aria-expanded={open.explore}>
            <span>Explore</span>
            <svg className="chev" width="12" height="12" viewBox="0 0 24 24" aria-hidden>
              <path d="M8 10l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </button>
          <div className={`dropdown ${open.explore ? 'show' : ''}`}>
            <Link to="/explore/quarry-park" onClick={closeAll}>Quarry Park</Link>
            <Link to="/explore/yardkin-valley" onClick={closeAll}>Yardkin Valley Winary</Link>
            <Link to="/explore/hanes-park" onClick={closeAll}>Hanes Park</Link>
            <Link to="/explore/tangle-wood" onClick={closeAll}>Tanglewood Park</Link>
            <Link to="/explore/bowman-gray" onClick={closeAll}>Bowman Gray Racing Stadium</Link>
            <Link to="/explore/baily-park" onClick={closeAll}>Baily Park</Link>
            <Link to="/explore/reynolda-gardens" onClick={closeAll}>Reynolda Gardens</Link>    
          </div>
        </li>

        <li className="has-dropdown">
          <button className={`menu-btn ${open.sports ? 'open' : ''}`} onClick={() => toggle('sports')} aria-expanded={open.sports}>
            <span>Sports</span>
            <svg className="chev" width="12" height="12" viewBox="0 0 24 24" aria-hidden>
              <path d="M8 10l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </button>
          <div className={`dropdown ${open.sports ? 'show' : ''}`}>
            <Link to="/sports/football" onClick={closeAll}>Football</Link>
            <Link to="/sports/basketball" onClick={closeAll}>Basketball</Link>
            <Link to="/sports/tennis" onClick={closeAll}>Tennis</Link>
          </div>
        </li>

        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  )
}
