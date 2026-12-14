import {createContext, useContext} from 'react';
export const CartContext = createContext([]);
export const SetCartContext = createContext(null);

// When a componenet needs to read context it can do it through these functions

export function useCart() {
    return useContext(CartContext);
}

export function useSetCart() {
    return useContext(SetCartContext);
}

