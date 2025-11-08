"use client"
import { products } from '@wix/stores'
import React, { useEffect, useState } from 'react'
import Add from './Add'

const CustomizeProducts = ({
    productId,
    variants,
    productOptions }: {
        productId: string,
        variants: products.Variant[],
        productOptions: products.ProductOption[]
    }) => {

    const [selectedoption, setSelectedoption] = useState<{ [key: string]: string }>({})
    const [selectedVarient, setSelectedVarient] = useState<products.Variant>()

    useEffect(() => {
        const variant = variants.find(v => {
            const variantChoices = v.choices
            if (!variantChoices) return false
            return Object.entries(selectedoption).every(([key, value]) => variantChoices[key] === value
            )
        })
        setSelectedVarient(variant)
    }, [selectedoption, variants])

    const handleOptionSelect = (optionType: string, choice: string) => {
        setSelectedoption(prev => ({ ...prev, [optionType]: choice }))
    }

    const isVariantinStock = (choices: { [key: string]: string }) => {
        return variants.some((variant) => {
            const variantChoices = variant.choices
            if (!variantChoices) return false

            return Object.entries(choices).every(
                ([key, value]) => variantChoices[key] === value
            ) && variant.stock?.inStock

        })
    }
    console.log(selectedoption)


    return (
        <div className='flex flex-col gap-6'>
            {productOptions.map((option) => (
                <div className='flex flex-col gap-4' key={option.name}>
                    <h4 className='font-medium'>Choose a {option.name}</h4>
                    <ul className='flex items-center gap-3'>
                        {option.choices?.map((choice) => {
                            const disabled = !isVariantinStock({ ...selectedoption, [option.name!]: choice.description! })
                            const selected = selectedoption[option.name!] === choice.description
                            const clickHandler = disabled ? undefined : () => handleOptionSelect(option.name!, choice.description!)
                            return option.name === "Color" ? (
                                <li key={choice.description} className='w-8 h-8 rounded-full ring-1 ring-gray-300 relative'
                                    style={{ backgroundColor: choice.value, cursor: disabled ? "not-allowed" : "pointer" }}
                                    onClick={clickHandler}
                                >
                                    {selected && <div className='absolute w-10 h-10 rounded-full ring-2 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' />}
                                    {disabled && <div className='absolute w-8 h-[2px] bg-red-400 rotate-45 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' />}
                                </li>

                            ) : (
                                <li key={choice.description} className='ring-1 ring-[#F35C7A] text-[#F35C7A] rounded-md py-1 px-4 text-sm cursor-pointer'
                                    style={{
                                        cursor: disabled ? "not-allowed" : "pointer",
                                        backgroundColor: selected ? "#f357ca" : disabled ? "#FBCFE8" : "white",
                                        color: selected || disabled ? "white" : "#f357ca",
                                        boxShadow: disabled ? "none" : ""
                                    }} onClick={clickHandler}
                                >
                                    {choice.description}
                                </li>
                            )
                            // (
                            //             <div key={choice.value} onClick={() => { handleOptionSelect(option.name!, choice.description!) }}>
                            //                 {choice.description}{disabled && "disabled"}{selected && "selected"}
                            //             </div>
                            //         )
                        })}
                    </ul>
                </div>
            ))}
            <Add productId={productId} variant={selectedVarient?._id || "00000000-000000-000000-000000000001"} stockNumber={selectedVarient?.stock?.quantity || 0} />
            {/* Color */}
            {/* <h4 className='font-medium'>Choose a {option.name}</h4>
                    <ul className='flex items-center gap-3'>
                        <li className='w-8 h-8 rounded-full ring-1 ring-gray-300 cursor-pointer relative bg-red-500'>
                            <div className='absolute w-10 h-10 rounded-full ring-2 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' />
                        </li>
                        <li className='w-8 h-8 rounded-full ring-1 ring-gray-300 cursor-pointer relative bg-blue-500'>
                        </li>
                        <li className='w-8 h-8 rounded-full ring-1 ring-gray-300 cursor-not-allowed relative bg-green-500'>
                            <div className='absolute w-10 h-[2px] bg-red-400 rotate-45 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2' />
                        </li>
                    </ul> */}
            {/* Others */}
            {/* <h4 className='font-medium'>Choose a size</h4>
            <ul className='flex items-center gap-3'>
                <li className='ring-1 ring-[#F35C7A] text-[#F35C7A] rounded-md py-1 px-4 text-sm cursor-pointer'>
                    Small
                </li>
                <li className='ring-1 ring-[#F35C7A] text-white bg-[#F35C7A] rounded-md py-1 px-4 text-sm cursor-pointer'>
                    Medium
                </li>
                <li className='ring-1 ring-pink-200 text-white rounded-md py-1 px-4 text-sm cursor-not-allowed bg-pink-200'>
                    Large
                </li>
                <li className='ring-1 ring-[#F35C7A] text-[#F35C7A] rounded-md py-1 px-4 text-sm cursor-pointer'>
                    Extra Large
                </li>
            </ul> */}
        </div>
    )
}

export default CustomizeProducts