export default function Home(){
  return (
    <main>
      <section className="page-card">
        <h2><u>History of Winston-Salem</u></h2>
        <p className="muted">Winston‑Salem’s history is a blend of Moravian heritage, early American industry, and a 20th‑century merger that shaped the modern city you know today. Its story begins in the 1700s with the settlement of Salem and later the founding of Winston, which officially combined in 1913 to form Winston‑Salem.</p>
        <div style={{display:'flex',gap:12,marginTop:12}}>
                Origins of Salem (1766)
- Founded by Moravian settlers, a Protestant group from Central Europe seeking religious community and craftsmanship‑based living.
- Salem became known for:
- Skilled trades (tinsmithing, pottery, carpentry)
- Strong community planning and record‑keeping
- Much of what we know comes from the Records of the Moravians in North Carolina.
        </div>
        {/* <div style={{display:'flex',gap:12,marginTop:12}}>
          <button className="btn">Get Started</button>
          <a href="/about" className="btn" style={{background:'transparent',color:'var(--text)',border:'1px solid rgba(0,0,0,0.06)'}}>Learn More</a>
        </div> */}
      </section>
    </main>
  )
}
