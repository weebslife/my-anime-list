import Logo from './Logo.jsx';
import Searchbar from './Searhbar.jsx';
export default function Navbar({children}) {
  return (
    <nav className="nav-bar">
      <Logo />
      { children }
      
    </nav>
  )
}