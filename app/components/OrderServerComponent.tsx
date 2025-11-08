import { wixClientServer } from '@/lib/wixClientServer'
import { notFound } from 'next/navigation'
import React from 'react'
import OrderDetails from './OrderClientComponent'
import { useWixContext } from '../hooks/useWixClient'

const OrderPage = async ({ params }: { params: { id: string } }) => {
    const id = params.id
    const wixClient = await wixClientServer()
    const wix = useWixContext()

    let order
    let cart

    try {
        order = await wixClient.orders.getOrder(id)
        cart = wix.currentCart
    } catch (error) {
        console.log(error)
        return notFound()
    }

    // Pass data to client component
    return <OrderDetails order={order} cart={cart} orderId={id} />
}

export default OrderPage