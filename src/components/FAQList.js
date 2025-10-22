import React from 'react';
import FAQItem from './FAQItem'; 

function FAQList({ faqs }) {
  return (
    <div className="faq-list">
      {faqs.length === 0 ? (
        <p className="no-results">Không tìm thấy kết quả phù hợp.</p>
      ) : (
        faqs.map(faq => (
          <FAQItem key={faq.id} faq={faq} />
        ))
      )}
    </div>
  );
}

export default FAQList;