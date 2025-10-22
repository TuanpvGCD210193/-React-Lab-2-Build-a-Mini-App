import React from 'react';
function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Tìm kiếm FAQ (ví dụ: học phí, đăng ký...)"
        value={searchQuery} 
        onChange={(e) => setSearchQuery(e.target.value)} 
      />
    </div>
  );
}

export default SearchBar;