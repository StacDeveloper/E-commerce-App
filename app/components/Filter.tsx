"use client"
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

const Filter = () => {

    const pathname = usePathname()
    const searchParams = useSearchParams()
    const { replace } = useRouter()

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        const { name, value } = e.target
        const params = new URLSearchParams(searchParams)
        params.set(name, value)
        replace(`${pathname}?${params.toString()}`)
    }

    return (
        <div className='mt-12 flex justify-between'>
            <div className='flex gap-6 flex-wrap'>
                <select name='type' id='' className=' px-2 py-2 rounded-2xl text-xs font-medium bg-[#EBEDED]' onChange={handleFilterChange}>
                    <option value="">Type</option>
                    <option value="physical">Physical</option>
                    <option value="digital">Digital</option>
                </select>
                <input
                    type="text"
                    name='min'
                    placeholder='min price'
                    className='text-xs rounded-2xl pl-2 w-24 ring-1 ring-gray-400' onChange={handleFilterChange} />
                <input
                    type="text"
                    name='max'
                    placeholder='max price'
                    className='text-xs rounded-2xl pl-2 w-24 ring-1 ring-gray-400' onChange={handleFilterChange} />
                <select name='Category' id='' className=' px-2 py-2 rounded-2xl text-xs font-medium bg-[#EBEDED]' >
                    <option value="">Category</option>
                    <option value="physical">New Arrival</option>
                    <option value="digital">Popular</option>
                </select>
                <select name='All Filter' id='' className=' px-2 py-2 rounded-2xl text-xs font-medium bg-[#EBEDED]'>
                    <option value="">All filter</option>
                    <option value="physical">Physical</option>
                    <option value="digital">Digital</option>
                </select>
            </div>
            <select name='sort' id='' className=' px-2 py-2 rounded-2xl text-xs font-medium bg-[#EBEDED]' onChange={handleFilterChange}>
                <option value="">Sort By</option>
                <option value="asc price">Price (low to high)</option>
                <option value="desc price">Price (high to low)</option>
                <option value="asc lastUpdated">Newest</option>
                <option value="desc lastUpdated">Oldest</option>
            </select>
            <div></div>
        </div>
    )
}

export default Filter