import React from 'react';

const ProgramFilter = ({ programs, activeProgram, totalCount, onChange }) => {
  return (
    <div
      className="impact-filter-bar"
      role="tablist"
      aria-label="تصفية الحكايات حسب البرنامج"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeProgram === 'ALL'}
        className={`impact-filter-pill ${activeProgram === 'ALL' ? 'is-active' : ''}`}
        onClick={() => onChange('ALL')}
      >
        <span>جميع الحكايات</span>
        <span className="filter-count">{totalCount}</span>
      </button>

      {programs.map(({ name, count }) => (
        <button
          key={name}
          type="button"
          role="tab"
          aria-selected={activeProgram === name}
          className={`impact-filter-pill ${activeProgram === name ? 'is-active' : ''}`}
          onClick={() => onChange(name)}
        >
          <span>{name}</span>
          <span className="filter-count">{count}</span>
        </button>
      ))}
    </div>
  );
};

export default ProgramFilter;
