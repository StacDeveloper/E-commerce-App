import { create } from 'zustand'
import { currentCart } from '@wix/ecom'
import { WixClient } from '../context/wixContext';


type CartState = {
    cart: currentCart.Cart;
    isLoading: boolean;
    counter: number;
    getCart: (wixClient: WixClient) => void
    addItem: (wixClient: WixClient, productId: string, variant: string, quantity: number) => void
    removeItem: (wixClient: WixClient, itemId: string) => void

}

export const useCartStore = create<CartState>((set) => ({
    cart: [],
    isLoading: true,
    counter: 0,
    getCart: async (wixClient) => {
        const cart = await wixClient.currentCart.getCurrentCart()
        set({ cart: (cart || []), isLoading: false, counter: cart?.lineItems?.length || 0 })
    },
    addItem: async (wixClient, productId, variant, quantity) => {
        set((state) => ({ ...state, isLoading: true }))
        const response = await wixClient.currentCart.addToCurrentCart({
            lineItems: [{
                catalogReference: {
                    appId: process.env.NEXT_PUBLIC_WIX_APP_ID!,
                    catalogItemId: productId,
                    ...(variant && { options: { variantId: variant } }),
                },
                quantity: quantity,
            }]
        })
        set({cart:response.cart, counter:response.cart?.lineItems?.length, isLoading:false})
    },
    removeItem: async (wixClient, itemId) => {
        set((state) => ({ ...state, isLoading: true }))
        const response = await wixClient.currentCart.removeLineItemsFromCurrentCart([itemId])
            
        set({cart:response.cart, counter:response.cart?.lineItems?.length, isLoading:false})
    },
    

}))