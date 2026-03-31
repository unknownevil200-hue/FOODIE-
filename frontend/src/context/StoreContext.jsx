import { createContext, useEffect, useState } from "react";
import axios from 'axios';

export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

    const [food_list, setFoodList] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [token, setToken] = useState(localStorage.getItem('token'));

    // Listen to localStorage changes for token updates
    useEffect(() => {
        const handleStorageChange = () => {
            const newToken = localStorage.getItem('token');
            setToken(newToken);
        };

        window.addEventListener('storage', handleStorageChange);
        
        // Also check token on component mount
        const checkToken = setInterval(() => {
            const newToken = localStorage.getItem('token');
            if (newToken && newToken !== token) {
                setToken(newToken);
            }
        }, 500);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            clearInterval(checkToken);
        };
    }, [token]);

    // Fetch food list
    const fetchFoodList = async () => {
        try {
            const response = await axios.get('/api/food/list');
            if (response.data.success) {
                setFoodList(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching food list:', error);
        }
    };

    // Load cart data
    const loadCartData = async (token) => {
        try {
            const response = await axios.post('/api/cart/get', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.data.success) {
                setCartItems(response.data.cartData);
            }
        } catch (error) {
            console.error('Error loading cart:', error);
        }
    };

    useEffect(() => {
        fetchFoodList();
        if (token) {
            loadCartData(token);
        }
    }, [token]);

    const addToCart = async (itemId) => {
            if (!token) {
            alert('Please login to add items to cart');
            return;
        }

        const totalItems = Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
        if (totalItems >= 50) {
            alert('You can add up to 50 items only.');
            return;
        }

        const nextTotal = totalItems + 1;
        if (nextTotal > 50) {
            alert('You can add up to 50 items only.');
            return;
        }

        setCartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
        try {
            const response = await axios.post('/api/cart/add', { itemId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (!response.data.success) {
                // Revert optimistic update when backend rejects
                setCartItems((prev) => {
                    const value = (prev[itemId] || 1) - 1;
                    const updated = { ...prev };
                    if (value <= 0) delete updated[itemId];
                    else updated[itemId] = value;
                    return updated;
                });
                alert(response.data.message || 'Unable to add more items.');
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
            // Revert optimistic update on network error
            setCartItems((prev) => {
                const value = (prev[itemId] || 1) - 1;
                const updated = { ...prev };
                if (value <= 0) delete updated[itemId];
                else updated[itemId] = value;
                return updated;
            });
        }
    };

    const removeFromCart = async (itemId) => {
        setCartItems((prev) => {
            const newCart = { ...prev };
            if (newCart[itemId] > 1) {
                newCart[itemId] -= 1;
            } else {
                delete newCart[itemId];
            }
            return newCart;
        });
        try {
            await axios.post('/api/cart/remove', { itemId }, {
                headers: { Authorization: `Bearer ${token}` }
            });
        } catch (error) {
            console.error('Error removing from cart:', error);
        }
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                const itemInfo = food_list.find((product) => product._id === item);
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    const ContextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        token,
        setToken
    };

    return (
        <StoreContext.Provider value={ContextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;