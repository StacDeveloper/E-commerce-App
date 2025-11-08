"use client"
import { useWixContext } from '@/app/hooks/useWixClient'
import { currentCart } from '@wix/ecom'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

interface OrderDetailsProps {
    order: any // Replace with proper type from @wix/ecom
    cart: any  // Replace with proper type from @wix/ecom
    orderId: string
}

const OrderDetails = ({ order, cart, orderId }: OrderDetailsProps) => {
    const wixClient = useWixContext()
    const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null)

    useEffect(() => {
        // Any client-side operations you need
        const createCheckout = async () => {
            try {
                const checkout = await wixClient.currentCart.createCheckoutFromCurrentCart({
                    channelType: currentCart.ChannelType.WEB,
                })
                setCheckoutUrl(checkout.checkoutId || null)
            } catch (error) {
                console.error('Checkout creation failed:', error)
            }
        }

        // Only create checkout if needed
        if (cart && cart.lineItems && cart.lineItems.length > 0) {
            createCheckout()
        }
    }, [wixClient, cart])

    return (
        <div className='flex flex-col h-[calc(100vh-180px)] px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64'>
            <h1 className='text-2xl font-bold mb-6'>Order Details</h1>

            <div className='flex flex-col gap-4'>
                <div className='flex gap-2'>
                    <span className='font-medium'>Order Id:</span>
                    <span>{orderId}</span>
                </div>

                {cart._id && (
                    <div className='flex gap-2'>
                        <span className='font-medium'>Cart Id:</span>
                        <span>{cart._id}</span>
                    </div>
                )}

                <div className='flex gap-2'>
                    <span className='font-medium'>Receiver Name:</span>
                    <span>
                        {order.billingInfo?.contactDetails?.firstName} {order.billingInfo?.contactDetails?.lastName}
                    </span>
                </div>

                <div className='flex gap-2'>
                    <span className='font-medium'>Receiver Email:</span>
                    <span>{order.buyerInfo?.email}</span>
                </div>

                <div className='flex gap-2'>
                    <span className='font-medium'>Price:</span>
                    <span>${order.priceSummary?.subtotal?.amount}</span>
                </div>

                <div className='flex gap-2'>
                    <span className='font-medium'>Payment Status:</span>
                    <span className='text-green-600 font-semibold'>Paid</span>
                </div>

                <div className='flex gap-2'>
                    <span className='font-medium'>Order Status:</span>
                    <span className='capitalize'>{order.status}</span>
                </div>

                <div className='flex gap-2'>
                    <span className='font-medium'>Delivery Address:</span>
                    <span>
                        {order.billingInfo?.address?.addressLine1}
                        {order.billingInfo?.address?.city && `, ${order.billingInfo?.address?.city}`}
                    </span>
                </div>

                {checkoutUrl && (
                    <div className='flex gap-2'>
                        <span className='font-medium'>Checkout ID:</span>
                        <span>{checkoutUrl}</span>
                    </div>
                )}
            </div>

            <Link href={"/"} className='underline mt-6 text-blue-600 hover:text-blue-800'>
                Have a problem? Contact us
            </Link>
        </div>
    )
}

export default OrderDetails