import { useState } from "react"
import { CartContext, SetCartContext } from "./CartContext";

export default function CartProvider({children}) {
    const [cart, setCart] = useState([]);
    return (
        <CartContext value={cart}>
            <SetCartContext value={setCart}>{children}</SetCartContext>
        </CartContext>
    );
}
