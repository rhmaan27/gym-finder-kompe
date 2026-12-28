import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `pb-1 text-sm ${isActive ? 'border-b-2 border-navy text-navy' : 'text-slate-500 hover:text-navy'}`

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div>
          <p className="text-lg font-medium text-navy">GymFinder</p>
          <p className="text-[10px] uppercase tracking-wide text-slate-400">Bandar Lampung</p>
        </div>  
        <nav className="flex gap-8">
          <NavLink to="/" end className={linkClass}>Beranda</NavLink>
          <NavLink to="/jelajahi-gym" className={linkClass}>Jelajahi Gym</NavLink>
        </nav>
      </div>
    </header>
  )
}