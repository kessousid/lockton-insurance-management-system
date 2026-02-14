import React, { createContext, useContext, useState } from 'react';

const QuoteContext = createContext();

export const QuoteProvider = ({ children }) => {
    const [quotes, setQuotes] = useState([]);

    const addQuote = (quoteData) => {
        const newQuote = {
            ...quoteData,
            id: `QT-${Date.now().toString().slice(-6)}`,
            status: 'Pending Review',
            submittedDate: new Date().toISOString().split('T')[0],
            submittedTime: new Date().toLocaleTimeString(),
        };
        setQuotes(prev => [newQuote, ...prev]);
        return newQuote;
    };

    return (
        <QuoteContext.Provider value={{ quotes, addQuote }}>
            {children}
        </QuoteContext.Provider>
    );
};

export const useQuotes = () => {
    const context = useContext(QuoteContext);
    if (!context) throw new Error('useQuotes must be used within QuoteProvider');
    return context;
};
