import React, {useState} from 'react';
import type { Account } from '../account';

/**
 * Table component for displaying the list of accounts (filtered or unfiltered).
 * Includes a header row with separate search inputs for each column.
 * 
 * Props:
 * - accounts: The array of company accounts to display in the table 
 * - onSearch: function to handle search input changes to trigger filtering in the parent component (Primary or Secondary Search pages)
 */
interface AccountTableProps {
    accounts: Account[];
    onSearch?: (searchTerms: any) => void;
}

// Defines the possible fields in an account that they can be filtered by
type SearchInputs = {
    accountNumber: string;
    companyName: string;
    contactName: string;
    phoneNumber: string;
    email: string;
    status: string;
    virtualCompany: string;
};

// Column keys that are displayed in the table and can be used for filtering
type DisplayableAccountKey = 'accountNumber' | 'companyName' | 'contactName' | 'phoneNumber' | 'email' | 'status' | 'virtualCompany';

// Configures the columns of the account table to include the column key, display label, input type for filtering, and options for dropdowns 
interface ColumnConfig {
    key: DisplayableAccountKey;
    label: string;
    type: 'text' | 'select';
    options?: Array<{ value: string; label: string }>;
}

// Configures the columns of the account table with the actual values for each key
const COLUMNS: ColumnConfig[] = [
    { key: 'accountNumber', label: 'Account Number', type: 'text' },
    { key: 'companyName', label: 'Company', type: 'text' },
    { key: 'contactName', label: 'Contact', type: 'text' },
    { key: 'phoneNumber', label: 'Phone Number', type: 'text' },
    { key: 'email', label: 'Email', type: 'text' },
    {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
            { value: '', label: 'All' },
            { value: 'Open', label: 'Open' },
            { value: 'Closed', label: 'Closed' },
            { value: 'Collections', label: 'Collections' },
            { value: 'Suspended', label: 'Suspended' },
        ]
    },
    {
        key: 'virtualCompany',
        label: 'Virtual Company',
        type: 'select',
        options: [
            { value: '', label: 'All' }
        ]
    },
];

// Reusable Sort Icon Component (stacked up and down arrows) to indicate that a column can be sorted by 
const SortIcon: React.FC = () => (
    <button className="sort-icon">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M12 10L8 14L4 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M4 6L8 2L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    </button>
);

/**
 * Renders the AccountTable component including the header, search input, and account rows
 * 
 * @param param0 
 * @returns 
 */
export const AccountTable: React.FC<AccountTableProps> = ({ accounts, onSearch }) => {
    const [searchInputs, setSearchInputs] = useState<SearchInputs>({
        accountNumber: '',
        companyName: '',
        contactName: '',
        phoneNumber: '',
        email: '',
        status: '',
        virtualCompany: '',
    });


    // handles changes to the search inputs to cause refiltering
    const handleInputChange = (field: DisplayableAccountKey, value: string) => {
        const newSearchInputs = { ...searchInputs, [field]: value };
        setSearchInputs(newSearchInputs);
    };

    // ensures that refiltering occurs when a user presses the enter key
    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (onSearch) {
                onSearch(searchInputs);
            }
        }
    };

    // ensures that refiltering occurs when a user clicks the search icon (magnifying glass)
    const handleSearchClick = () => {
        if (onSearch) {
            onSearch(searchInputs);
        }
    };

    // renders the search button (magnifying glass icon) for text input columns
    const renderSearchButton = () => (
        <button
            type="button"
            className="column-search-button"
            onClick={handleSearchClick}
            aria-label="Search"
        >
            <svg className="column-search-icon" width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
                <path d="M12.5 12.5L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
        </button>
    );

    // renders the account table and its contents
    return (
        <div className="table-container">
            <div className="table-scroll-wrapper">
                <table className="account-table">
                    <thead>
                        {/* Header row with column names and sort icons */}
                        <tr>
                            {COLUMNS.map((column) => (
                                <th key={column.key}>
                                    <div className="th-content">
                                        {column.label}
                                        <SortIcon />
                                    </div>
                                </th>
                            ))}
                        </tr>
                        {/* Search row with input fields */}
                        <tr className="search-row">
                            {COLUMNS.map((column) => (
                                <th key={column.key}>
                                    <div className="column-search-container">
                                        {column.type === 'select' ? (
                                            <select
                                                value={searchInputs[column.key]}
                                                onChange={(e) => handleInputChange(column.key, e.target.value)}
                                                onKeyDown={handleKeyPress}
                                                className="column-search-input"
                                            >
                                                {column.options?.map((opt) => (
                                                    <option key={opt.value} value={opt.value}>
                                                        {opt.label}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                type="text"
                                                placeholder="Search"
                                                value={searchInputs[column.key]}
                                                onChange={(e) => handleInputChange(column.key, e.target.value)}
                                                onKeyDown={handleKeyPress}
                                                className="column-search-input"
                                            />
                                        )}
                                        {column.type === 'text' && renderSearchButton()}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                <tbody>
                    {accounts.length === 0 ? (
                        <tr>
                            <td colSpan={COLUMNS.length} style = {{textAlign: 'center', padding: '20rem'}}>
                                No accounts found, please adjust your search criteria.
                            </td>
                        </tr>
                ) : (
                    accounts.map((account) => (
                        <tr key={account.accountNumber}>
                            {COLUMNS.map((column) => (
                                <td key={column.key}>{account[column.key]}</td>
                            ))}
                        </tr>
                    ))
                    )}
                </tbody>
            </table>
            </div>

            <div className="table-footer">
                <div className="pagination">
                    <select className="items-per-page">
                        <option>20</option>
                        <option>50</option>
                        <option>100</option>
                    </select>
                    <span>items per page</span>
                    <button className="page-nav">‹</button>
                    <span>1</span>
                    <button className="page-nav">›</button>
                    <span>of {Math.ceil(accounts.length / 20)} pages</span>
                </div>
            </div>
        </div>
    );
};