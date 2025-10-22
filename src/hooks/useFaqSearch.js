import { useMemo } from 'react';

const normalizeText = (text) => {
  if (!text) return '';
  return text
    .toLowerCase() 
    .normalize("NFD") 
    .replace(/[\u0300-\u036f]/g, "") 
    .trim(); 
};

export const useFaqSearch = (allFaqs, query) => {
    const searchResults = useMemo(() => {
    const normalizedQuery = normalizeText(query);
    if (normalizedQuery === '') {
      return [];
    }
    const keywords = normalizedQuery.split(' ').filter(k => k.length > 0);
    const scoredFaqs = allFaqs.map(faq => {
      const normalizedQuestion = normalizeText(faq.question);
      let score = 0;
      keywords.forEach(keyword => {
        if (normalizedQuestion.includes(keyword)) {
          score++;
        }
      });
      if (normalizedQuestion.includes(normalizedQuery)) {
        score += 5;
      }
      return {
        ...faq, 
        score: score 
      };
    });
    return scoredFaqs
      .filter(faq => faq.score > 0) 
      .sort((a, b) => b.score - a.score) 
      .slice(0, 3); 
  }, [allFaqs, query]); 
  return searchResults;
};