import React, { createContext, useState, useEffect, useContext } from 'react';
import { products as initialProducts } from '../data/products';

// 1. Create the Context
const ProductContext = createContext();

// 2. Custom Hook to use the Product Context
export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
};

// 3. Provider Component
export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulate an API fetch with a useEffect Hook
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                
                await new Promise(resolve => setTimeout(resolve, 800));
                setProducts(initialProducts); // Load the data
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Context value including state and any potential updater functions
    const value = {
        products,
        loading
    };

    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    );
};
