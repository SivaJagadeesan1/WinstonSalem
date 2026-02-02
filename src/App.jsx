import { Routes, Route } from 'react-router-dom'
import './App.css'
import Hamburger from './components/Hamburger'
import ThemeToggle from './components/ThemeToggle'
import TopMenu from './components/TopMenu'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import ExploreTrends from './pages/ExploreTrends'
import ExploreCategories from './pages/ExploreCategories'
import ExploreNew from './pages/ExploreNew'
import SportsFootball from './pages/SportsFootball'
import SportsBasketball from './pages/SportsBasketball'
import SportsTennis from './pages/SportsTennis'
import ExploreHanes from './pages/ExploreHanes'
import ExploreBaily from './pages/ExploreBaily'
import ExploreQuarry from './pages/ExploreQuarry'
import ExploreReynolda from './pages/ExploreReynolda'
import ExploreTanglewood from './pages/ExploreTanglewood'
import ExploreBowmanGray from './pages/ExploreBowmanGray'   
import ExploreYardkin from './pages/ExploreYardkin'

export default function App(){
  return (
    <div>
      <header className="app-header">
        <div style={{display:'flex',alignItems:'center',gap:16}}>
          <div className="app-title">WinstonSalem</div>
          <TopMenu />
        </div>
          <div className="app-controls">
            <ThemeToggle />
            <Hamburger />
          </div>
      </header>

      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />

          <Route path="/explore/trends" element={<ExploreTrends/>} />
           <Route path="/explore/hanes-park" element={<ExploreHanes/>} />
          <Route path="/explore/categories" element={<ExploreCategories/>} />
          <Route path="/explore/new" element={<ExploreNew/>} />
          <Route path="/explore/baily-park" element={<ExploreBaily/>} />
          <Route path="/explore/quarry-park" element={<ExploreQuarry/>} />
          <Route path="/explore/reynolda-gardens" element={<ExploreReynolda/>} />
          <Route path="/explore/tangle-wood" element={<ExploreTanglewood/>} />
          <Route path="/explore/bowman-gray" element={<ExploreBowmanGray/>} />
          <Route path="/explore/yardkin-valley" element={<ExploreYardkin/>} />

          <Route path="/sports/football" element={<SportsFootball/>} />
          <Route path="/sports/basketball" element={<SportsBasketball/>} />
          <Route path="/sports/tennis" element={<SportsTennis/>} />
        </Routes>
      </div>
    </div>
  )
}
