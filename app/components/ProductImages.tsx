"use client"
import Image from 'next/image'
import React, { useState } from 'react'

const ProductImages = ({ items }: { items: any }) => {

    // const images = [
    //     {
    //         id: 1,
    //         url: "https://images.pexels.com/photos/34563097/pexels-photo-34563097.jpeg"
    //     },
    //     {
    //         id: 2,
    //         url: "https://images.pexels.com/photos/16642613/pexels-photo-16642613.jpeg"
    //     },
    //     {
    //         id: 3,
    //         url: "https://images.pexels.com/photos/33539853/pexels-photo-33539853.jpeg"
    //     },
    //     {
    //         id: 4,
    //         url: "https://images.pexels.com/photos/34359529/pexels-photo-34359529.jpeg"
    //     },
    // ]

    const [index, Setindex] = useState(0)
    return (
        <div>
            <div className='h-[500px] relative'>
                <Image
                    src={items[index].image?.url}
                    alt=''
                    fill
                    className='object-cover rounded-md'
                    sizes='50vw' />
            </div>
            <div className='flex justify-between gap-4 mt-8'>
                {items.map((item:any, i:number) => (
                    <div key={item._id} className='w-1/4 h-32 relative gap-4 mt-8 cursor-pointer' onClick={() => Setindex(i)}>
                        <Image
                            src={item?.image?.url}
                            alt=''
                            fill
                            className='object-cover rounded-md'
                            sizes='30vw' />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProductImages