import type { Account } from '../account';

/**
 * Defines the search terms that can be used to filter the list of companies
 */
export interface SearchTerms {
  accountNumber?: string;
  companyName?: string;
  contactName?: string;
  phoneNumber?: string;
  email?: string;
  status?: string;
  virtualCompany?: string;
}

/**
 * Filters an array of companies based on the provided search terms.
 *
 * @param accounts - The array of accounts to filter
 * @param searchTerms - Object containing optional search criteria for each field
 * @returns Filtered array of accounts matching all provided filters
 */
export const filterAccountsBySearchTerms = (
  accounts: Account[],
  searchTerms: SearchTerms
): Account[] => {
  let filtered = accounts;

  // Filter by account number (case-insensitive)
  if (searchTerms.accountNumber) {
    filtered = filtered.filter(account =>
      account.accountNumber.toLowerCase().includes(searchTerms.accountNumber!.toLowerCase())
    );
  }

  // Filter by company name (case-insensitive)
  if (searchTerms.companyName) {
    filtered = filtered.filter(account =>
      account.companyName.toLowerCase().includes(searchTerms.companyName!.toLowerCase())
    );
  }

  // Filter by contact name (case-insensitive)
  if (searchTerms.contactName) {
    filtered = filtered.filter(account =>
      account.contactName.toLowerCase().includes(searchTerms.contactName!.toLowerCase())
    );
  }

  // Filter by phone number (exact match)
  if (searchTerms.phoneNumber) {
    filtered = filtered.filter(account =>
      account.phoneNumber.includes(searchTerms.phoneNumber!)
    );
  }

  // Filter by email (case-insensitive)
  if (searchTerms.email) {
    filtered = filtered.filter(account =>
      account.email.toLowerCase().includes(searchTerms.email!.toLowerCase())
    );
  }

  // Filter by status (exact match)
  if (searchTerms.status) {
    filtered = filtered.filter(account =>
      account.status === searchTerms.status
    );
  }

  // Filter by virtual company (case-insensitive)
  if (searchTerms.virtualCompany) {
    filtered = filtered.filter(account =>
      account.virtualCompany.toLowerCase().includes(searchTerms.virtualCompany!.toLowerCase())
    );
  }

  return filtered;
};
