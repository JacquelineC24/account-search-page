import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Sidebar component that renders the left navigation menu of the application.
 * 
 * Props:
 * - collapsed: boolean indicating whether the sidebar is collapsed or expanded
 * - onToggleCollapse: function to toggle the collapsed state of the sidebar
 * 
 * @returns JSX.Element
 */
interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

// Sidebar component that renders the left navigation menu with icons and labels, and supports collapsing/expanding functionality
export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggleCollapse }) => {
  const location = useLocation();
  const [myOptionsOpen, setMyOptionsOpen] = useState(false);

  // Define the menu items with their names, icons, paths, and active state
  const menuItems = [
    { 
      name: 'Dashboard', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 22V12H15V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ), 
      path: '/dashboard' 
    },
    { 
      name: 'Accounts', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ), 
      path: '/',
      active: true 
    },
    { 
      name: 'Users', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ), 
      path: '/users' 
    },
    { 
      name: 'Services', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M14.7 6.3C15.3 5.7 16.2 5.7 16.8 6.3L17.7 7.2C18.3 7.8 18.3 8.7 17.7 9.3L10.5 16.5C10.3 16.7 10 16.8 9.8 16.8L6.3 17.7C6 17.8 5.7 17.7 5.5 17.5C5.3 17.3 5.2 17 5.3 16.7L6.2 13.2C6.2 13 6.3 12.7 6.5 12.5L13.7 5.3C14.3 4.7 15.2 4.7 15.8 5.3L16.7 6.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14.5 21.5H21.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ), 
      path: '/services' 
    },
    { 
      name: 'Tickets', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M13.5 3L20.29 9.79C20.9256 10.4254 21.2838 11.288 21.2838 12.1875C21.2838 13.087 20.9256 13.9496 20.29 14.585L14.585 20.29C13.9496 20.9256 13.087 21.2838 12.1875 21.2838C11.288 21.2838 10.4254 20.9256 9.79 20.29L3 13.5V3H13.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7.5 7.5H7.51" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ), 
      path: '/tickets' 
    },
    { 
      name: 'Appointments', 
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ), 
      path: '/appointments' 
    },
  ];

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Company branding */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">X</div>
          {!collapsed && (
            <div className="sidebar-logo-text">
              <h2 className="sidebar-title">BillMax 2026</h2>
              <p className="sidebar-subtitle">HyperNet Solutions</p>
            </div>
          )}
        </div>
      </div>

      {/* Menu items */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`sidebar-item ${item.active || location.pathname === item.path ? 'active' : ''}`}
            title={collapsed ? item.name : undefined}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-label">{item.name}</span>}
          </Link>
        ))}

        {/* My Options - Expandable (only when not collapsed) */}
        {!collapsed && (
          <div className="sidebar-item-expandable">
            <button 
              className={`sidebar-item ${myOptionsOpen ? 'active' : ''}`}
              onClick={() => setMyOptionsOpen(!myOptionsOpen)}
            >
              <span className="sidebar-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18.5 2.49998C18.8978 2.10216 19.4374 1.87866 20 1.87866C20.5626 1.87866 21.1022 2.10216 21.5 2.49998C21.8978 2.89781 22.1213 3.43737 22.1213 3.99998C22.1213 4.56259 21.8978 5.10216 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="sidebar-label">My Options</span>
              <svg 
                width="12" 
                height="12" 
                viewBox="0 0 12 12" 
                fill="none" 
                className={`sidebar-expand-arrow ${myOptionsOpen ? 'open' : ''}`}
              >
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            {myOptionsOpen && (
              <div className="sidebar-submenu">
                <Link to="/my-options/profile" className="sidebar-subitem">
                  Profile
                </Link>
                <Link to="/my-options/preferences" className="sidebar-subitem">
                  Preferences
                </Link>
                <Link to="/my-options/notifications" className="sidebar-subitem">
                  Notifications
                </Link>
              </div>
            )}
          </div>
        )}

        {collapsed && (
          <button 
            className="sidebar-item"
            title="My Options"
          >
            <span className="sidebar-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18.5 2.49998C18.8978 2.10216 19.4374 1.87866 20 1.87866C20.5626 1.87866 21.1022 2.10216 21.5 2.49998C21.8978 2.89781 22.1213 3.43737 22.1213 3.99998C22.1213 4.56259 21.8978 5.10216 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </button>
        )}
      </nav>

      {/* Bottom section */}
      <div className="sidebar-footer">
        <Link to="/settings" className="sidebar-item" title={collapsed ? "Settings" : undefined}>
          <span className="sidebar-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 1C12.2652 1 12.5196 1.10536 12.7071 1.29289C12.8946 1.48043 13 1.73478 13 2V3C13 3.26522 12.8946 3.51957 12.7071 3.70711C12.5196 3.89464 12.2652 4 12 4C11.7348 4 11.4804 3.89464 11.2929 3.70711C11.1054 3.51957 11 3.26522 11 3V2C11 1.73478 11.1054 1.48043 11.2929 1.29289C11.4804 1.10536 11.7348 1 12 1Z" fill="currentColor"/>
              <path d="M19.071 4.929C19.2585 4.74147 19.5128 4.63611 19.778 4.63611C20.0432 4.63611 20.2975 4.74147 20.485 4.929C20.6726 5.11653 20.7779 5.37088 20.7779 5.63611C20.7779 5.90133 20.6726 6.15568 20.485 6.34321L19.778 7.05021C19.5905 7.23774 19.3361 7.3431 19.0709 7.3431C18.8057 7.3431 18.5513 7.23774 18.3638 7.05021C18.1763 6.86268 18.071 6.60833 18.071 6.3431C18.071 6.07788 18.1763 5.82353 18.3638 5.636L19.071 4.929Z" fill="currentColor"/>
              <path d="M21 11C21.2652 11 21.5196 11.1054 21.7071 11.2929C21.8946 11.4804 22 11.7348 22 12C22 12.2652 21.8946 12.5196 21.7071 12.7071C21.5196 12.8946 21.2652 13 21 13H20C19.7348 13 19.4804 12.8946 19.2929 12.7071C19.1054 12.5196 19 12.2652 19 12C19 11.7348 19.1054 11.4804 19.2929 11.2929C19.4804 11.1054 19.7348 11 20 11H21Z" fill="currentColor"/>
              <path d="M19.071 19.071C19.2585 18.8835 19.5128 18.7781 19.778 18.7781C20.0432 18.7781 20.2975 18.8835 20.485 19.071C20.6726 19.2585 20.7779 19.5129 20.7779 19.7781C20.7779 20.0433 20.6726 20.2977 20.485 20.4852L19.778 21.1922C19.5905 21.3797 19.3361 21.4851 19.0709 21.4851C18.8057 21.4851 18.5513 21.3797 18.3638 21.1922C18.1763 21.0047 18.071 20.7503 18.071 20.4851C18.071 20.2199 18.1763 19.9655 18.3638 19.778L19.071 19.071Z" fill="currentColor"/>
              <path d="M12 19C12.2652 19 12.5196 19.1054 12.7071 19.2929C12.8946 19.4804 13 19.7348 13 20V21C13 21.2652 12.8946 21.5196 12.7071 21.7071C12.5196 21.8946 12.2652 22 12 22C11.7348 22 11.4804 21.8946 11.2929 21.7071C11.1054 21.5196 11 21.2652 11 21V20C11 19.7348 11.1054 19.4804 11.2929 19.2929C11.4804 19.1054 11.7348 19 12 19Z" fill="currentColor"/>
              <path d="M4.929 19.071C5.11653 18.8835 5.37088 18.7781 5.63611 18.7781C5.90133 18.7781 6.15568 18.8835 6.34321 19.071L7.05021 19.778C7.23774 19.9655 7.3431 20.2199 7.3431 20.4851C7.3431 20.7503 7.23774 21.0047 7.05021 21.1922C6.86268 21.3797 6.60833 21.4851 6.3431 21.4851C6.07788 21.4851 5.82353 21.3797 5.636 21.1922L4.929 20.4852C4.74147 20.2977 4.63611 20.0433 4.63611 19.7781C4.63611 19.5129 4.74147 19.2585 4.929 19.071Z" fill="currentColor"/>
              <path d="M1 12C1 11.7348 1.10536 11.4804 1.29289 11.2929C1.48043 11.1054 1.73478 11 2 11H3C3.26522 11 3.51957 11.1054 3.70711 11.2929C3.89464 11.4804 4 11.7348 4 12C4 12.2652 3.89464 12.5196 3.70711 12.7071C3.51957 12.8946 3.26522 13 3 13H2C1.73478 13 1.48043 12.8946 1.29289 12.7071C1.10536 12.5196 1 12.2652 1 12Z" fill="currentColor"/>
              <path d="M4.929 4.929C5.11653 4.74147 5.37088 4.63611 5.63611 4.63611C5.90133 4.63611 6.15568 4.74147 6.34321 4.929C6.53074 5.11653 6.6361 5.37088 6.6361 5.63611C6.6361 5.90133 6.53074 6.15568 6.34321 6.34321L5.636 7.05021C5.44847 7.23774 5.19412 7.3431 4.92889 7.3431C4.66367 7.3431 4.40932 7.23774 4.22179 7.05021C4.03426 6.86268 3.92889 6.60833 3.92889 6.3431C3.92889 6.07788 4.03426 5.82353 4.22179 5.636L4.929 4.929Z" fill="currentColor"/>
            </svg>
          </span>
          {!collapsed && <span className="sidebar-label">Settings</span>}
        </Link>
        
        <button 
          className="sidebar-collapse-button" 
          onClick={onToggleCollapse}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className="sidebar-icon">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none"
              style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
            >
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>
      </div>
    </aside>
  );
};