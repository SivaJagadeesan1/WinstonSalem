import { useEffect, useState } from 'react'

export default function ThemeToggle(){
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'light' } catch { return 'light' }
  })

  useEffect(()=>{
    const root = document.documentElement
    if(theme === 'dark') root.classList.add('theme-dark')
    else root.classList.remove('theme-dark')
    try { localStorage.setItem('theme', theme) } catch {}
  },[theme])

  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {theme === 'light' ? '🌞' : '🌙'}
    </button>
  )
}
