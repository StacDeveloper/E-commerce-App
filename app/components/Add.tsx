"use client"
import React, { useState } from 'react'
import { useWixContext } from '../hooks/useWixClient'
import { useCartStore } from '../hooks/useCartStore'

const Add = (
  { productId,
    variant,
    stockNumber }:
    {
      productId: string,
      variant: string,
      stockNumber: number
    }) => {

  const [quantity, setQuantity] = useState(1)
  const { addItem, isLoading } = useCartStore()

  // const stock = 4
  const wixClient = useWixContext()
  const handleQuantity = (type: "i" | "d") => {
    if (type === "d" && quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
    if (type === "i" && quantity < stockNumber) {
      setQuantity((prev) => prev + 1)
    }
  }

  return (
    <div className='flex flex-col gap-4'>
      <h4 className='font-medium'>Choose a Quantity</h4>
      <div className='flex justify-between'>
        <div className='flex items-center gap-4'>
          <div className='bg-gray-100 py-2 px-4 rounded-3xl flex items-center justify-between w-32'>
            <button className='cursor-pointer text-xl' onClick={() => { handleQuantity("d") }}>-</button>
            {quantity}
            <button className='cursor-pointer text-xl' onClick={() => { handleQuantity("i") }}>+</button>
          </div>
          {stockNumber < 1 ? (
            <div>Product is Out of Stock</div>
          ) : (
            <div className='text-xs'>Only <span className='text-orange-500'>{stockNumber} items</span>  left! <br /> {"Dont"} miss it
            </div>
          )}
        </div>
        <button disabled={isLoading} onClick={() => addItem(wixClient, productId, variant, quantity)} className='w-36 text-sm rounded-3xl ring-1 ring-[#F35C7A] text-[#F35C7A] py-2 px-4 hover:bg-[#F35C7A] hover:text-white disabled:cursor-not-allowed disabled:bg-pink-200 disabled:text-white disabled:ring-none cursor-pointer disabled:ring-0 '>Add to Cart</button>
      </div >
    </div >
  )
}

export default Add