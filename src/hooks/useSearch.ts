import { useState, useEffect, useMemo } from 'react';

interface UseSearchProps<T> {
  data: T[];
  searchFields: (keyof T)[];
  initialQuery?: string;
}

interface UseSearchReturn<T> {
  query: string;
  setQuery: (query: string) => void;
  filteredData: T[];
  hasResults: boolean;
}

export const useSearch = <T>({
  data,
  searchFields,
  initialQuery = '',
}: UseSearchProps<T>): UseSearchReturn<T> => {
  const [query, setQuery] = useState(initialQuery);

  const filteredData = useMemo(() => {
    if (!query.trim()) {
      return data;
    }

    const lowercaseQuery = query.toLowerCase();
    
    return data.filter((item) => {
      return searchFields.some((field) => {
        const value = item[field];
        if (typeof value === 'string') {
          return value.toLowerCase().includes(lowercaseQuery);
        }
        if (typeof value === 'number') {
          return value.toString().includes(lowercaseQuery);
        }
        return false;
      });
    });
  }, [data, query, searchFields]);

  const hasResults = filteredData.length > 0;

  return {
    query,
    setQuery,
    filteredData,
    hasResults,
  };
};
