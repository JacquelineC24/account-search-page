import React from 'react';

/**
 * Component for filtering accounts based on their balance metadata.
 * Uses a logic operator (>, <, or =) and a numeric balance to filter the accounts by.
 * 
 * This is an advanced filter that can be found in the Secondary Search Page.
 * 
 * Props:
 * - operator: The logic operator to apply to balance (<, >, or =)
 * - value: The balance value to compare against
 * - onOperatorChange: function to update the selected operator in the parent component (filters panel)
 * - onValueChange: function to update the balance value in the parent component (filters panel)
 */
interface BalanceFilterProps {
  operator: 'gt' | 'lt' | 'eq' | '';
  value: string;
  onOperatorChange: (operator: 'gt' | 'lt' | 'eq' | '') => void;
  onValueChange: (value: string) => void;
}

/**
 * Renders the BalanceFilter component containing a dropdown for the operator and an input for the balance value. 
 * 
 * @param param0 
 * @returns 
 */
export const BalanceFilter: React.FC<BalanceFilterProps> = ({
  operator,
  value,
  onOperatorChange,
  onValueChange,
}) => {
  return (
    <div className="filter-content">
      <div className="filter-logic-operator">
        <select
          value={operator}
          onChange={(e) => onOperatorChange(e.target.value as 'gt' | 'lt' | 'eq' | '')}
          className="filter-select"
        >
          <option value="">Select operator</option>
          <option value="gt">Greater than</option>
          <option value="lt">Less than</option>
          <option value="eq">Equal to</option>
        </select>
        
        <input
          type="number"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder="Enter amount"
          step="0.01"
          className="filter-input"
          disabled={!operator}
        />
      </div>
    </div>
  );
};