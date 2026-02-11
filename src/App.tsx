import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { PrimarySearch } from './pages/PrimarySearch'
import './styles/base.css'
import './styles/layout.css'
import './styles/sidebar.css'
import './styles/navigation.css'
import './styles/buttons.css'
import './styles/table.css'
import './styles/filters.css'
import { MenuBar } from './components/MenuBar'
import { SecondarySearch } from './pages/SecondarySearch'
import { useState } from 'react'
import { Sidebar } from './components/SideMenuBar'


/**
 * Main App component that sets up routing for the application.
 * Contains the MenuBar and defines routes for the PrimarySearch and SecondarySearch pages.
 * 
 * @returns JSX.Element
 */

function AppContent() {
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  // Toggles the visibility of the filters panel in the SecondarySearch page
  const handleToggleFilters = () => {
    setFilterPanelOpen(!filterPanelOpen);
  };

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Renders the app with the Sidebar and MenuBar side by side
  return (
    <div className="app">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />

      <div className="app-main">
        <MenuBar />

        <div className="app-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <PrimarySearch
                  onToggleFilters={handleToggleFilters}
                  filterPanelOpen={filterPanelOpen}
                />
              } 
            />
            <Route
              path="/advanced"
              element={
                <SecondarySearch
                  onToggleFilters={handleToggleFilters}
                  filterPanelOpen={filterPanelOpen}
                />
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}

// Main App component that wraps the AppContent with the Router for navigation
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;