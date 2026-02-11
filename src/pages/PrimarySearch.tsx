import React, {useState} from 'react';
import { TopBar } from '../components/TopBar';
import { AccountTable } from '../components/AccountTable';
import { FiltersPanel, type ActiveFilters } from '../components/FiltersPanel';
import { mockAccounts } from '../data/mockData';
import { filterAccountsBySearchTerms, type SearchTerms } from '../utils/searchUtils';
import type { Account } from '../account';

/**
 * Primary Search Page that acts as the main landing page for the account search application.
 * Displays a breadcrumb for navigation, a title, TopBar with action buttons, and a table of accounts and default search filters.
 */

interface PrimarySearchProps {
    onToggleFilters: () => void;
    filterPanelOpen: boolean;
}

export const PrimarySearch: React.FC<PrimarySearchProps> = ({
    onToggleFilters,
    filterPanelOpen,
}) => {
    // allows mock data accounts to be filtered
    const [filteredAccounts, setFilteredAccounts] = useState<Account[]>(mockAccounts);

    //Uses the searchUtils function to filter the list of accounts based on any provided default filters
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

    // render the primary search page with the breadcrumb, title, top bar, and account table
    return (
        <div className="page primary-search-page">
            <nav className="breadcrumb">
                Dashboard {'>'} Search Results {'>'} <span className="current-page">Accounts</span>
            </nav>

            <h1 className="page-title">Accounts</h1>

            <TopBar onToggleFilters={onToggleFilters} showFiltersButton={true} />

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
