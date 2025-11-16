import React, { useState } from 'react';
import './TagFilter.css';

interface TagFilterProps {
  tags: Record<string, string>;
  onChange: (tags: Record<string, string>) => void;
}

const TagFilter: React.FC<TagFilterProps> = ({ tags, onChange }) => {
  const [tagKey, setTagKey] = useState('');
  const [tagValue, setTagValue] = useState('');

  const handleAddFilter = () => {
    if (tagKey.trim()) {
      onChange({
        ...tags,
        [tagKey.trim()]: tagValue.trim(),
      });
      setTagKey('');
      setTagValue('');
    }
  };

  const handleRemoveFilter = (key: string) => {
    const newTags = { ...tags };
    delete newTags[key];
    onChange(newTags);
  };

  return (
    <div className="tag-filter">
      <h4>Tag Filters</h4>
      <div className="filter-inputs">
        <input
          type="text"
          value={tagKey}
          onChange={(e) => setTagKey(e.target.value)}
          placeholder="Tag key"
          className="filter-input"
          onKeyPress={(e) => e.key === 'Enter' && handleAddFilter()}
        />
        <input
          type="text"
          value={tagValue}
          onChange={(e) => setTagValue(e.target.value)}
          placeholder="Tag value"
          className="filter-input"
          onKeyPress={(e) => e.key === 'Enter' && handleAddFilter()}
        />
        <button className="btn btn-sm" onClick={handleAddFilter}>
          Add
        </button>
      </div>
      {Object.keys(tags).length > 0 && (
        <div className="active-filters">
          {Object.entries(tags).map(([key, value]) => (
            <span key={key} className="filter-tag">
              {key}: {value}
              <button
                className="filter-remove"
                onClick={() => handleRemoveFilter(key)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagFilter;


