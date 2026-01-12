/**
 * Entries component - manages the list of wheel entries
 */

import React, { useState, useCallback } from 'react';
import { makeId } from '../utils/helpers';
import type { SpinnerWheelEntriesProps, WheelEntry } from '../types/wheel';
import './SpinnerWheelEntries.css';

export const SpinnerWheelEntries: React.FC<SpinnerWheelEntriesProps> = ({
  entries,
  winner,
  isSpinning,
  variant = 'white',
  maxEntryLength = 2500,
  onAdd,
  onRemove,
  className = '',
}) => {
  const [newEntry, setNewEntry] = useState('');

  const remainingChars = maxEntryLength - newEntry.length;

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value;
      if (value.length > maxEntryLength) {
        value = value.substring(0, maxEntryLength);
      }
      setNewEntry(value);
    },
    [maxEntryLength]
  );

  const handleSubmit = useCallback(() => {
    if (!newEntry.trim() || isSpinning) return;

    const newEntries: WheelEntry[] = newEntry
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name.length > 0)
      .map((name) => ({
        id: makeId(),
        name,
      }));

    if (newEntries.length > 0) {
      onAdd(newEntries);
    }

    setNewEntry('');
  }, [newEntry, isSpinning, onAdd]);

  const handleKeyUp = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  const handleRemove = useCallback(
    (index: number) => {
      if (isSpinning) return;
      onRemove(index);
    },
    [isSpinning, onRemove]
  );

  return (
    <div className={`entries --${variant} ${className}`}>
      {/* Header with entry count */}
      <div className="entries__header">
        <span className="entries__title">Entries</span>
        <span className="entries__count">{entries.length}</span>
      </div>

      {/* Input for new entries */}
      <div className="entries__input-wrapper">
        <div className="entries__input">
          <div className="entries__input-container">
            <input
              type="text"
              className="entries__input-field"
              placeholder="entry1, entry2, ..."
              value={newEntry}
              disabled={isSpinning}
              onChange={handleInputChange}
              onKeyUp={handleKeyUp}
            />
            <span className="entries__input-limit">{remainingChars}</span>
          </div>
          <button
            className="entries__add-btn"
            disabled={isSpinning || !newEntry.trim()}
            onClick={handleSubmit}
          >
            Add
          </button>
        </div>
        <p className="entries__input-hint">Enter entries separated by a comma</p>
      </div>

      {/* Entry list */}
      <div className="entries-box __list">
        <ul>
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className={winner && winner.id === entry.id ? '--winner' : ''}
            >
              {entry.name}
              {!isSpinning && (
                <button
                  className="remove-entry"
                  onClick={() => handleRemove(index)}
                  aria-label="Remove entry"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M9.5 3.205L8.795 2.5 6 5.295 3.205 2.5l-.705.705L5.295 6 2.5 8.795l.705.705L6 6.705 8.795 9.5l.705-.705L6.705 6 9.5 3.205z" />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>
        {entries.length === 0 && <p>No entries yet. Add some above!</p>}
      </div>
    </div>
  );
};

export default SpinnerWheelEntries;
