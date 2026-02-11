import React, { useState } from 'react';
import { BalanceFilter } from './filters/BalanceFilter';
import { DateCreatedFilter } from './filters/DateCreatedFilter';

/**
 * FiltersPanel component that renders a side panel to introduce advanced filtering options
 * 
 * Props:
 * - isOpen: boolean to control whether the panel is open or closed
 * - onClose: function to handle closing the panel
 * - onApplyFilters: function to handle applying the selected filters to trigger filtering in the parent component (Secondary Search page)
 */
interface FiltersPanelProps {
    isOpen: boolean;
    onClose: () => void;
    onApplyFilters?: (filters: ActiveFilters) => void; 
}

// Defines the possible advanced filters that can be applied to accounts
export interface ActiveFilters {
  balanceOperator: 'gt' | 'lt' | 'eq' | '';
  balanceValue: string;
  dateFrom: string;
  dateTo: string;
}

// Defines the shape of the filtering panel's internal state 
export const FiltersPanel: React.FC<FiltersPanelProps> = ({ isOpen, onClose, onApplyFilters}) => {
    if (!isOpen) return null;

    // Defining each of the pieces of state to manage the filter's panel
    const [searchQuery, setSearchQuery] = useState('');
    const [defaultFiltersOpen, setDefaultFiltersOpen] = useState(true);
    const [advancedFiltersOpen, setAdvancedFiltersOpen] = useState(false);

    const [balanceExpanded, setBalanceExpanded] = useState(false);
    const [dateCreatedExpanded, setDateCreatedExpanded] = useState(false);

    const [balanceOperator, setBalanceOperator] = useState<'gt' | 'lt' | 'eq' | ''>('');
    const [balanceValue, setBalanceValue] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    // ensures default filters are also displayed in the panel
    const defaultFilters = [
        'Company',
        'Contact',
        'Phone Number',
        'Email',
        'Status',
        'Virtual Company',
    ];

    // defines the list of possible advanced filters to choose from
    const advancedFilters = [
        'Account Class',
        'Address',
        'Advertising Code',
        'Allow Customer Self Service',
        { name: 'Balance', component: 'balance', expanded: balanceExpanded, setExpanded: setBalanceExpanded },
        'Billing Methods',
        'Cancel Reason',
        'Cash Balance',
        'City',
        'Contact Method',
        'Contact Time',
        'Controlling User for Customer Self Service',
        'Country',
        'County',
        'Created By',
        { name: 'Date Created', component: 'dateCreated', expanded: dateCreatedExpanded, setExpanded: setDateCreatedExpanded },
        'Financial Activity Flags',
        'Grace Date',
        'Guarantor',
        'Immune from Overdue Processing',
        'Import ID',
        'Internal Flags',
        'Last Date of Late Notice',
        'Last Modified By',
        'Lock Owner',
        'Middle Name',
        'Name of Referrer',
        'Number of Late Notices',
        'Past Due Balance',
        'Payment Type',
        'Percent Discount',
        'Profile',
        'Projected Suspension Date',
        'Reason for Non-Open Status',
        'Reseller Identifier (Tax ID)',
        'Sales Balance',
        'Start Date',
        'State/Province',
        'Store Credit Balance',
        'Taxable',
        'Text Message Address',
        'Time Created',
        'Usage Discount Expiration Date',
        'Usage Percent Discount',
        'VAT Identifier',
        'Zip/Postal Code',
    ];

    // handles applying the selected filters and passing them to the parent component (Secondary Search page) to trigger filtering
    const handleApplyFilters = () => {
      onApplyFilters?.({
        balanceOperator,
        balanceValue,
        dateFrom,
        dateTo,
      });
    };

    // handles clearing the selected filters and resetting the state in the panel and the parent component (Secondary Search page)
    const handleClearFilters = () => {
      setBalanceOperator('');
      setBalanceValue('');
      setDateFrom('');
      setDateTo('');
    
      onApplyFilters?.({
        balanceOperator: '',
        balanceValue: '',
        dateFrom: '',
        dateTo: '',
      });
    };

    // renders the filtering panel with sections for default and advanced filters
    return (
        <div className="filter-panel">
      {/* Header - no close button, just title */}
      <div className="filter-panel-header">
        <h2 className="filter-panel-title">Filters</h2>
      </div>

      {/* Default Filters Section */}
      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => setDefaultFiltersOpen(!defaultFiltersOpen)}
        >
          <span className="filter-section-title">Default Filters</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className={`filter-section-arrow ${defaultFiltersOpen ? 'open' : ''}`}
          >
            <path
              d="M3 5L6 8L9 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {defaultFiltersOpen && (
          <div className="filter-items">
            {defaultFilters.map((filter) => (
              <button key={filter} className="filter-item">
                <span>{filter}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M3 5L6 8L9 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Advanced Filters Section */}
      <div className="filter-section">
        <button
          className="filter-section-header"
          onClick={() => setAdvancedFiltersOpen(!advancedFiltersOpen)}
        >
          <span className="filter-section-title">All Filters</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            className={`filter-section-arrow ${advancedFiltersOpen ? 'open' : ''}`}
          >
            <path
              d="M3 5L6 8L9 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {advancedFiltersOpen && (
          <>
            {/* Search within filters */}
            <div className="filter-search-container">
              <input
                type="text"
                placeholder="Search"
                className="filter-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="filter-search-icon"
              >
                <path
                  d="M7 12C9.76142 12 12 9.76142 12 7C12 4.23858 9.76142 2 7 2C4.23858 2 2 4.23858 2 7C2 9.76142 4.23858 12 7 12Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 14L10.5 10.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* All filter items */}
            <div className="filter-items">
              {advancedFilters
                .filter((filter) => {
                  const name = typeof filter === 'string' ? filter : filter.name;
                  return name.toLowerCase().includes(searchQuery.toLowerCase());
                })
                .map((filter) => {
                  // Handle interactive filters
                  if (typeof filter === 'object') {
                    const { name, component, expanded, setExpanded } = filter;
                    
                    return (
                      <div key={name} className="filter-item-expandable">
                        <button 
                          className="filter-item"
                          onClick={() => setExpanded(!expanded)}
                        >
                          <span>{name}</span>
                          <svg 
                            width="12" 
                            height="12" 
                            viewBox="0 0 12 12" 
                            fill="none"
                            className={`filter-item-arrow ${expanded ? 'open' : ''}`}
                          >
                            <path
                              d="M3 5L6 8L9 5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                        
                        {expanded && (
                          <>
                            {component === 'balance' && (
                              <BalanceFilter
                                operator={balanceOperator}
                                value={balanceValue}
                                onOperatorChange={setBalanceOperator}
                                onValueChange={setBalanceValue}
                              />
                            )}
                            {component === 'dateCreated' && (
                              <DateCreatedFilter
                                dateFrom={dateFrom}
                                dateTo={dateTo}
                                onDateFromChange={setDateFrom}
                                onDateToChange={setDateTo}
                              />
                            )}
                          </>
                        )}
                      </div>
                    );
                  }
                  
                  // Handle non-interactive filters
                  return (
                    <button key={filter} className="filter-item">
                      <span>{filter}</span>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M3 5L6 8L9 5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  );
                })}
            </div>
          </>
        )}
      </div>

      {/* Advanced Filters Button */}
      <button className="advanced-filters-button">Advanced Filters</button>

      {/* Action Buttons */}
      <div className="filter-actions">
        <button className="clear-filters-button" onClick={handleClearFilters}>
          Clear Filters
        </button>
        <button className="apply-filters-button" onClick={handleApplyFilters}>
          Apply Filters
        </button>
      </div>
    </div>
  );
};