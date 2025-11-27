import { Utensils, Compass, Tag, BarChart3, ChefHat } from 'lucide-react';
import './MainNav.css';

interface MainNavProps {
  activeNav: string;
  onNavChange: (nav: string) => void;
}

export function MainNav({ activeNav, onNavChange }: MainNavProps) {
  const navItems = [
    { id: 'for-you', label: 'For You', icon: Utensils },
    { id: 'browse', label: 'Browse', icon: Compass },
    { id: 'specials', label: 'Specials', icon: Tag },
    { id: 'compare', label: 'Compare', icon: BarChart3 },
    { id: 'cook', label: 'Cook', icon: ChefHat },
  ];

  return (
    <nav className="main-nav">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-item ${activeNav === id ? 'active' : ''}`}
          onClick={() => onNavChange(id)}
        >
          <Icon size={18} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
