import React from 'react';

//defines the functions accepted by the TopBar component
interface TopBarProps {
    onToggleFilters: () => void; // tells the parent component (App) to toggle the filters panel 
    showFiltersButton?: boolean; // filters button shown when true
}


/**
 * TopBar component that uses the React TopBarProps interface to define props and display action buttons for the account search page
 * Contains the buttons shown in the Figma TopBar design
 * Includes conditional rendering to show the filter bar (secondary search page) when the filters button is clicked
 * 
 * Button Design:
 * - btn-primary: main action button in bolder color to draw attention
 * - btn-secondary: supporting actions that draw less attention
 * @param param0 
 * @returns 
 */
export const TopBar: React.FC<TopBarProps> = ({ onToggleFilters, showFiltersButton = true }) => {
    return (
        <div className="top-bar">
            <div className="left-actions">
                <button className="btn-primary">
                    + New Account
                </button>
                <button className="btn-secondary">
                    ✎ Edit Columns
                </button>
            </div>
            <div className="right-actions">
                <button className="btn-secondary">
                    ↓ Export
                </button>
                <button className="btn-secondary">
                    + Save Options
                </button>
                {showFiltersButton && (
                    <button 
                        className="btn-secondary" 
                        onClick={onToggleFilters}
                    >
                        ☰ Filters
                    </button>
                )}
            </div>
        </div>
    );
};