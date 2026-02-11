
// Define the Account interface to represent the attributes of an account in the system.
// These will be used to search for accounts in the application
export interface Account {
    accountNumber: string;
    companyName: string;
    contactName: string;
    phoneNumber: string;
    email: string;
    status: AccountStatus;
    virtualCompany: string;
    balance: number; 
    createdDate: string; 
}

// Define the account status type, assuming the status types are  "Open", "Closed", "Collections", or "Suspended"
export type AccountStatus = 'Open' | 'Closed' | 'Collections' | 'Suspended';

export interface SearchCriteria {
    query: string;
    statuses: AccountStatus[]; // chechbox filter for open/closed accounts
}

