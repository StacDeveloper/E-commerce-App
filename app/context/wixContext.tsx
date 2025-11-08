"use client"

import { createClient, OAuthStrategy } from "@wix/sdk";
import { products, collections } from "@wix/stores";
import Cookies from "js-cookie"
import { currentCart } from "@wix/ecom";
import { createContext, ReactNode } from "react";
import { redirects } from "@wix/redirects"

const refreshToken = JSON.parse(Cookies.get("refreshToken") || "{}")

const wixclient = createClient({
    modules: {
        products,
        collections,
        currentCart,
        redirects
    },
    auth: OAuthStrategy({
        clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID!,
        tokens: {
            refreshToken,
            accessToken: { value: "", expiresAt: 0 }
        }
    }),
});

export type WixClient = typeof wixclient

export const WixClientContext = createContext<WixClient>(wixclient)

export const WixClientContextProvider = ({ children }: { children: ReactNode }) => {
    return (
        <WixClientContext.Provider value={wixclient}>
            {children}
        </WixClientContext.Provider>
    )
}

// "use client"

// import { createClient, OAuthStrategy } from "@wix/sdk";
// import { products, collections } from "@wix/stores";
// import { members } from "@wix/members"; // ADD THIS
// import Cookies from "js-cookie"
// import { createContext, ReactNode, useContext } from "react";

// const refreshToken = JSON.parse(Cookies.get("refreshToken") || "{}")

// const wixclient = createClient({
//     modules: {
//         products,
//         collections,
//         members, // ADD THIS
//     },
//     auth: OAuthStrategy({
//         clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID!,
//         tokens: {
//             refreshToken,
//             accessToken: { value: "", expiresAt: 0 }
//         }
//     }),
// });

// export type WixClient = typeof wixclient

// export const WixClientContext = createContext<WixClient>(wixclient)

// export const WixClientContextProvider = ({ children }: { children: ReactNode }) => {
//     return (
//         <WixClientContext.Provider value={wixclient}>
//             {children}
//         </WixClientContext.Provider>
//     )
// }

// // ADD THIS HOOK
// export const useWixContext = () => {
//     return useContext(WixClientContext)
// }