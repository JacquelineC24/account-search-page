import React from 'react';

/**
 * Component for filtering accounts based on date created metadata.
 * Uses a date range (from and to) to filter the accounts by.
 * 
 * This is an advanced filter that can be found in the Secondary Search Page.
 * 
 * Props:
 * - dateFrom: The start date of the range to filter by
 * - dateTo: The end date of the range to filter by
 * - onDateFromChange: function to update the start date in the parent component (filters panel)
 * - onDateToChange: function to update the end date in the parent component (filters panel)
 */
interface DateCreatedFilterProps {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (date: string) => void;
  onDateToChange: (date: string) => void;
}

/**
 * Renders the DateCreatedFilter component containing calendar dropdowns for selecting a date range.
 * 
 * @param param0 
 * @returns 
 */
export const DateCreatedFilter: React.FC<DateCreatedFilterProps> = ({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}) => {
  return (
    <div className="filter-content">
      <div className="filter-date-range">
        <label className="filter-date-label">
          <span>From:</span>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => onDateFromChange(e.target.value)}
            className="filter-date-input"
          />
        </label>
        
        <label className="filter-date-label">
          <span>To:</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => onDateToChange(e.target.value)}
            className="filter-date-input"
          />
        </label>
      </div>
    </div>
  );
};