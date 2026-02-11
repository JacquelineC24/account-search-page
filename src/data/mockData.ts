/**
 * Mock data for accounts. Used for testing purposes.
 */
import type { Account } from '../account';

export const mockAccounts: Account[] = [
  {
    accountNumber: '1',
    companyName: 'Acme Corporation',
    contactName: 'Jane Doe',
    phoneNumber: '(554) 123-4567',
    email: 'jane.doe@acme.com',
    status: 'Open',
    virtualCompany: 'Acme Virtual',
    balance: 15000.00,
    createdDate: '2024-01-15',
  },
  {
    accountNumber: '2',
    companyName: 'Acme Corporation',
    contactName: 'Jane Smith',
    phoneNumber: '(553) 123-4567',
    email: 'jane.smith@acme.com',
    status: 'Closed',
    virtualCompany: 'Acme Virtual',
    balance: 0.00,
    createdDate: '2023-11-20',
  },
  {
    accountNumber: '3',
    companyName: 'Acme Corporation',
    contactName: 'John Smith',
    phoneNumber: '(555) 123-4567',
    email: 'john.smith@acme.com',
    status: 'Collections',
    virtualCompany: 'Acme Virtual',
    balance: 5000.00,
    createdDate: '2023-09-10',
  },
  {
    accountNumber: '4',
    companyName: 'Acme Corporation',
    contactName: 'John Smith',
    phoneNumber: '(555) 123-4567',
    email: 'john.smith@acme.com',
    status: 'Suspended',
    virtualCompany: 'Acme Virtual',
    balance: 2000.00,
    createdDate: '2023-08-05',
    
  },
  {
    accountNumber: '5',
    companyName: 'Acme Corporation',
    contactName: 'John Smith',
    phoneNumber: '(555) 123-4567',
    email: 'john.smith@acme.com',
    status: 'Open',
    virtualCompany: 'Acme Virtual',
    balance: 10000.00,
    createdDate: '2025-02-01',
  },
];