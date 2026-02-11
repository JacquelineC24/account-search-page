import React, { useState } from 'react';
import { mockAccounts } from '../data/mockData';
import { AccountTable } from '../components/AccountTable';
import { TopBar } from '../components/TopBar';
import { FiltersPanel, type ActiveFilters } from '../components/FiltersPanel';
import type { Account } from '../account';
import { filterAccountsBySearchTerms, type SearchTerms } from '../utils/searchUtils';


/**
 * Secondary Search Page that provides an advanced search experience for users with additional filtering options.
 * 
 * Props:
 * - onToggleFilters: function to toggle the visibility of the filters panel
 * - filterPanelOpen: boolean indicating whether the filters panel is currently open or closed
 */
interface SecondarySearchProps {
    onToggleFilters: () => void;
    filterPanelOpen: boolean;
}

// Renders the secondary search page with breadcrumb, title, top bar, account table, and filters panel
export const SecondarySearch: React.FC<SecondarySearchProps> = ({
    onToggleFilters,
    filterPanelOpen,
}) => {
  const [filteredAccounts, setFilteredAccounts] = useState<Account[]>(mockAccounts);

  // Handles column search by filtering mock accounts based on provided search terms
  const handleColumnSearch = (searchTerms: SearchTerms) => {
    const filtered = filterAccountsBySearchTerms(mockAccounts, searchTerms);
    setFilteredAccounts(filtered);
  };

  // Handles applying filters from the FiltersPanel by filtering based on the active filters provided
  const handleApplyFilters = (filters: ActiveFilters) => {
    let filtered = mockAccounts;


    // Apply Balance filter (logic operator)
    if (filters.balanceOperator && filters.balanceValue) {
      const balanceValue = parseFloat(filters.balanceValue);
      
      filtered = filtered.filter(account => {
        switch (filters.balanceOperator) {
          case 'gt':
            return account.balance > balanceValue;
          case 'lt':
            return account.balance < balanceValue;
          case 'eq':
            return account.balance === balanceValue;
          default:
            return true;
        }
      });
    }

    // Apply Date filter (range)
    if (filters.dateFrom || filters.dateTo) {
      filtered = filtered.filter(account => {
        const accountDate = new Date(account.createdDate);
        
        if (filters.dateFrom) {
          const fromDate = new Date(filters.dateFrom);
          if (accountDate < fromDate) return false;
        }
        
        if (filters.dateTo) {
          const toDate = new Date(filters.dateTo);
          if (accountDate > toDate) return false;
        }
        
        return true;
      });
    }

    // updates the filtered accounts state with the results of applying the advanced filters
    setFilteredAccounts(filtered);
  };

  // renders the secondary search page with breadcrumb, title, top bar, account table, and filters panel
  return (
    <div className="page secondary-search-page">
      <nav className="breadcrumb">
        Dashboard &gt; Search Results &gt; <span className="current-page">Accounts</span>
      </nav>

      <h1 className="page-title">Accounts</h1>

      <TopBar 
        showFiltersButton={true} 
        onToggleFilters={onToggleFilters}
      />

      <div className="search-content-wrapper">
        <AccountTable
          accounts={filteredAccounts}
          onSearch={handleColumnSearch}
        />
        <FiltersPanel
          isOpen={filterPanelOpen}
          onClose={onToggleFilters}
          onApplyFilters={handleApplyFilters}
        />
      </div>
    </div>
  );
};