import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, BarChart3 } from 'lucide-react';

const Navigation: React.FC = () => {
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/insights', icon: Search, label: 'Insights' },
    { path: '/analysis', icon: BarChart3, label: 'Analysis' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50 print:hidden">
      <div className="flex justify-around">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`
            }
          >
            <Icon size={20} />
            <span className="text-xs font-medium mt-1">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;