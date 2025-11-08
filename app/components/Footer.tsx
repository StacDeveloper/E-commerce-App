import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <div className='py-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 bg-gray-100 text-sm mt-24'>
      {/* Top */}
      <div className='flex justify-between gap-24 flex-col md:flex-row'>
        {/* Left */}
        <div className='lg:w-1/4 md:w-1/2 w-full flex flex-col gap-8'>
          <Link href={"/"}>
            <div className='text-2xl tracking-wide'>
              Shopify
            </div>
          </Link>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cumque, facilis?</p>
          <span className='font-semibold'>sohammuleofficial@gmail.com</span>
          <span className='font-semibold'>+1 234 567 890</span>
          <div className='flex gap-6'>
            <Image src={"/facebook.png"} alt='' width={16} height={16} />
            <Image src={"/youtube.png"} alt='' width={16} height={16} />
            <Image src={"/instagram.png"} alt='' width={16} height={16} />
            <Image src={"/pinterest.png"} alt='' width={16} height={16} />
            <Image src={"/x.png"} alt='' width={16} height={16} />
          </div>
        </div>
        
        {/* Center - Three Columns */}
        <div className='hidden lg:flex justify-between w-1/2'>
          <div className='flex flex-col gap-6'>
            <h1 className='font-medium text-lg'>Company</h1>
            <Link href={""}>About Us</Link>
            <Link href={""}>Careers</Link>
            <Link href={""}>Affiliates</Link>
            <Link href={""}>Blog</Link>
            <Link href={""}>Contact Us</Link>
          </div>
          
          <div className='flex flex-col gap-6'>
            <h1 className='font-medium text-lg'>Shop</h1>
            <Link href={""}>New Arrivals</Link>
            <Link href={""}>Accesories</Link>
            <Link href={""}>Men</Link>
            <Link href={""}>Women</Link>
            <Link href={""}>All Products</Link>
          </div>
          
          <div className='flex flex-col gap-6'>
            <h1 className='font-medium text-lg'>Help</h1>
            <Link href={""}>Customer Service</Link>
            <Link href={""}>My Account</Link>
            <Link href={""}>Find a Store</Link>
            <Link href={""}>Legal & Privacy</Link>
            <Link href={""}>Gift Card</Link>
          </div>
        </div>
        
        {/* Right */}
        <div className='lg:w-1/4 md:w-1/2 w-full flex flex-col gap-8'>
          <h1 className='font-medium text-lg'>Subscribe</h1>
          <p>Be the first to get the latest news about trends, promotions, and much more!</p>
          <div className='flex'>
            <input
              type="text"
              placeholder='Email Address'
              className='p-4 w-3/4 rounded-l-md' />
            <button className='w-1/4 soham text-white rounded-r-md hover:bg-blue-700'>Join</button>
          </div>
          <span className='font-semibold'>Secure Payments</span>
          <div className='flex justify-between'>
            <Image src={"/discover.png"} alt='' width={40} height={20} />
            <Image src={"/skrill.png"} alt='' width={40} height={20} />
            <Image src={"/paypal.png"} alt='' width={40} height={20} />
            <Image src={"/mastercard.png"} alt='' width={40} height={20} />
            <Image src={"/visa.png"} alt='' width={40} height={20} />
          </div>
        </div>
      </div>
      
      {/* Bottom */}
      <div className='flex flex-col md:flex-row items-center justify-between gap-8 mt-16'>
        <div>© 2025 Shopify</div>
        <div className='flex flex-col gap-8 md:flex-row'>
          <div>
            <span className='text-gray-500 mr-4'>Language</span>
            <span className='font-medium'>United Kingdom │ English </span>
          </div>
          <div>
            <span className='text-gray-500 mr-4'>Currency</span>
            <span className='font-medium'>£ GBP</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer