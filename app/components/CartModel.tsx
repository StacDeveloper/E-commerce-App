"use client"
import Image from 'next/image'
import React, { useEffect } from 'react'
import { useWixContext } from '../hooks/useWixClient'
import { useCartStore } from '../hooks/useCartStore'
import { media as wixMedia } from '@wix/sdk'
import { currentCart } from '@wix/ecom'
import { usePathname, useRouter } from 'next/navigation'



const CartModel = () => {

  const router = useRouter()
  const pathname = usePathname()

  const handleCheckOut = async () => {
    try {
      const checkout = await wixClient.currentCart.createCheckoutFromCurrentCart({
        channelType: currentCart.ChannelType.WEB,

      })
      const product = await wixClient.currentCart.getCurrentCart()
      // const { redirectSession } = await wixClient.redirects.createRedirectSession({
      //   ecomCheckout: { checkoutId: checkout.checkoutId },
      //   callbacks: {
      //     postFlowUrl: window.location.origin,
      //     thankYouPageUrl: `${window.location.origin}/success`
      //   }
      // })

      // if (redirectSession?.fullUrl) {
      //   window.location.href = redirectSession.fullUrl
      // }
      router.push(`/success?checkoutId=${checkout.checkoutId}`)

    } catch (error) {
      console.log(error)
    }
  }

  const wixClient = useWixContext()

  const { cart, getCart, isLoading } = useCartStore()

  useEffect(() => {
    getCart(wixClient)

  }, [wixClient, getCart])

  const { removeItem } = useCartStore()


  // const CartItem = true

  return (
    <div className='w-max absolute p-4 rounded-md shadow-[0_3px_10px_rgb(0,0,0,0.2)] bg-white top-12 right-0 flex flex-col gap-6 z-20'>
      {!cart.lineItems ? (
        <div className=''>
          Cart is Empty
        </div>
      ) : (
        <div className='flex flex-col gap-8'>
          <h2 className='text-xl'>Shopping Cart</h2>
          {/* Item */}
          {cart.lineItems.map((item) => (

            <div className='flex gap-4' key={item._id}>
              {item.image &&
                <Image src={wixMedia.getScaledToFillImageUrl(item.image, 72, 96, {})}
                  alt=''
                  width={72}
                  height={96}
                  className='object-cover rounded-md' />}
              <div className='flex flex-col justify-between w-full'>
                {/* Top */}
                <div>
                  {/* Title */}
                  <div className='flex items-center justify-between gap-8'>
                    <h3 className='font-semibold'>{item.productName?.original}
                      <div className='p-1 bg-gray-50 rounded-sm flex items-center gap-2 text-green-500'>{item.quantity && item.quantity > 1 && <div className='text-xs'>{item.quantity} x </div>}£{item.price?.amount}</div>
                    </h3>
                  </div>
                  {/* Desc */}
                  <div className='text-sm text-gray-500'>
                    {item.availability?.status}
                  </div>
                </div>
                {/* Bottom */}
                <div className='flex justify-between text-sm'>
                  <span className='text-gray-500' style={{ cursor: isLoading ? "not-allowed" : "pointer" }}>Qty. {item.quantity}</span>
                  <span className='text-blue-500 cursor-pointer' onClick={() => removeItem(wixClient, item._id!)}  >Remove</span>
                </div>
              </div>
            </div>))}

          {/* Bottom */}
          <div>
            <div className='flex items-center justify-between font-semibold'>
              <span>Subtotal</span>
              <span>£{cart.subtotal.amount}</span>
            </div>
            <p className='text-gray-500 text-sm mb-4'>Shipping and Taxes are calculated at checkout</p>
          </div>
          <div className='flex justify-between text-sm'>
            <button disabled={isLoading} className='rounded-md py-3 px-4 ring-1 ring-gray-300 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer'>View Cart</button>
            <button onClick={handleCheckOut} className='rounded-md py-3 px-4 bg-black text-white cursor-pointer'>Check Out</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CartModel