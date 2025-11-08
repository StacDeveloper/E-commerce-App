import { createClient, OAuthStrategy } from "@wix/sdk";
import { collections, products } from "@wix/stores";
import { orders } from "@wix/ecom";
import { cookies } from "next/headers";

export const wixClientServer = async () => {

    let refreshToken

    try {
        const CookieStore = await cookies()

        refreshToken = JSON.parse(CookieStore.get("refreshToken")?.value || "{}")
    } catch (error) {
        console.log(error)
    }
    const wixclient = createClient({
        modules: {
            products,
            collections,
            orders,
            // currentCart,
        },
        auth: OAuthStrategy({
            clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID!,
            tokens: {
                refreshToken,
                accessToken: { value: "", expiresAt: 0 }
            }
        }),
    });

    return wixclient


}
