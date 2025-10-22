import React, { useState } from 'react';
import './App.css';
import { FAQS } from './data/faqs'; 
import SearchBar from './components/SearchBar';
import FAQList from './components/FAQList';

import { useFaqSearch } from './hooks/useFaqSearch';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const top3Faqs = useFaqSearch(FAQS, searchQuery);
  return (
    <div className="App">
      <div className="container">
        <header className="app-header">
          <h2>Hệ thống UniFAQ 🚀</h2>
          <p>Tìm kiếm câu hỏi thường gặp nhanh nhất.</p>
        </header>
        <SearchBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <FAQList faqs={top3Faqs} />
      </div>
    </div>
  );
}

export default App;