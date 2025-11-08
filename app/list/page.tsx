import Image from 'next/image'
import React, { Suspense } from 'react'
import Filter from '../components/Filter'
import ProductList from '../components/ProductList'
import { wixClientServer } from '@/lib/wixClientServer'

const Listpage = async ({ searchParams }: { searchParams: any }) => {

  const searchparams = await searchParams
  const wixClient = await wixClientServer()
  const cat = await wixClient.collections.getCollectionBySlug(searchparams.cat || "all-products")

  console.log(searchParams)

  return (
    <div className='px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 relative'>
      {/* Campaign */}
      <div className='hidden bg-pink-50 px-4 sm:flex justify-between h-64'>
        <div className='w-2/3 flex flex-col items-center justify-center gap-8'>
          <h1 className='text-4xl font-semibold leading-[48px] text-gray-700'>Grab up to 50% off on
            <br /> Selected Products</h1>
          <button className='rounded-3xl soham text-white w-max py-5 px-5 text-sm'>Buy Now</button>
        </div>
        <div className='relative w-1/3'>
          <Image src={"/woman.png"} fill alt='woman.png' className='object-contain' />
        </div>
      </div>
      {/* Filter */}
      <Filter />
      {/* Products */}
      <h1 className='mt-12 text-xl font-semibold'>{cat.collection?.name} for you!</h1>
      <Suspense fallback={"loading"}>
        <ProductList
          category={cat.collection?._id || "00000000-000000-000000-000000000001"} searchParams={searchparams}
        />
      </Suspense>

    </div>
  )
}

export default Listpage