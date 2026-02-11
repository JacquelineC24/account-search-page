import React, { useState } from 'react';

/**
 * SearchBar component that provides an input field for searching/filtering accounts 
 * parent component: Primary Search page (for column search)
 * 
 * Props:
 * - onSearch: function to handle search input changes to trigger filtering in the parent component (Primary Search page)
 * - placeHolder: optional placeholder text for the search input field
 */
interface SearchBarProps {
    onSearch: (query: string) => void;
    placeHolder: string;
} 

// Renders the SearchBar component with an input field and a search icon button (magnifying glass).
export const SearchBar: React.FC<SearchBarProps> = ({ 
    onSearch,
    placeHolder = 'Search accounts...',
}) => {
    // Manages the state of the search query input by the user
    const [query, setQuery] = useState('');

    // Handles submitting new search queries by calling the onSearch function passed from Primary Search Page
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    // renders the search bar 
    return (
        <form onSubmit={handleSubmit} className="search-bar-container">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeHolder}
                className="search-bar-input"
            />
            <button type="submit" className="search-bar-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <path d="M12.5 12.5L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
            </button>
        </form>
    );
};