"use client"
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import React from 'react'

const Pagination = (
    { currrentPage,
        hasPrev,
        hasNext }: {
            currrentPage: number,
            hasPrev: boolean,
            hasNext: boolean
        }) => {

    const pathname = usePathname()
    const searchParams = useSearchParams()
    const { replace } = useRouter()

    const createPageUrl = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams)
        params.set("page", pageNumber.toString())
        replace(`${pathname}?${params.toString()}`)
    }
    return (
        <div className='mt-12 flex justify-between w-full'>
            <button className='rounded-md soham text-white p-2 text-sm w-24 cursor-pointer disabled:cursor-not-allowed disabled:bg-pink-200'
                disabled={!hasPrev} onClick={() => createPageUrl(currrentPage - 1)}>
                Previous
            </button>
            <button className='rounded-md soham text-white p-2 text-sm w-24 cursor-pointer disabled:cursor-not-allowed disabled:bg-pink-200'
                disabled={!hasNext} onClick={() => createPageUrl(currrentPage + 1)}>
                Next
            </button>
        </div>
    )
}

export default Pagination