import React from 'react';

/**
 * MenuBar component that renders the top navigation bar of the application, including the logo, search bar, menu links, and user profile section.
 * 
 * @returns 
 */
export const MenuBar: React.FC = () => {
  return (
    <nav className="navbar">
      {/* Left side - Search */}
      <div className="navbar-left">
        {/* Search section */}
        <div className="navbar-search-section">
          <select className="navbar-dropdown">
            <option>All</option>
            <option>Accounts</option>
            <option>Invoices</option>
            <option>Tickets</option>
          </select>
          
          <div className="navbar-search-container">
            <input
              type="text"
              placeholder="Search"
              className="navbar-search-input"
            />
            <button className="navbar-search-button">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M7 12C9.76142 12 12 9.76142 12 7C12 4.23858 9.76142 2 7 2C4.23858 2 2 4.23858 2 7C2 9.76142 4.23858 12 7 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 14L10.5 10.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Right side - Menu items */}
      <div className="navbar-right">
        <a href="#" className="navbar-link">Reports</a>
        <a href="#" className="navbar-link">Billing Administration</a>
        <a href="#" className="navbar-link">Correspondence</a>
        <a href="#" className="navbar-link">System</a>
        
        {/* User profile */}
        <button className="navbar-profile">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" fill="currentColor"/>
            <path d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="dropdown-arrow">
            <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </nav>
  );
};