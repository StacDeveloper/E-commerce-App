"use client"
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import CartModel from './CartModel'
import { useWixContext } from '../hooks/useWixClient'
import Cookies from 'js-cookie'
import { useCartStore } from '../hooks/useCartStore'

const NavbarIcons = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const wixclient = useWixContext()
  // const isLoggedIn = false
  const isLoggedIn = wixclient.auth.loggedIn()

  const handleProfile = () => {
    if (!isLoggedIn) {
      router.push("/login")
    }
    else {

      setIsProfileOpen((prev) => !prev)
    }
  }

  const handleLogout = async () => {
    setIsLoading(true)
    Cookies.remove("refreshToken")
    const { logoutUrl } = await wixclient.auth.logout(window.location.href)
    setIsLoading(false)
    setIsProfileOpen(false)
    router.push(logoutUrl)

  }

  const { cart, getCart, counter } = useCartStore()
  useEffect(() => {
    getCart(wixclient)
  }, [wixclient, getCart])



  // Auth with Wix Manage

  const login = async () => {
    try {
      const loginRequest = wixclient.auth.generateOAuthData(
        "http://localhost:3000" // Changed to callback route
      )
      console.log('OAuth Request:', loginRequest)

      // Use sessionStorage instead of localStorage
      localStorage.setItem("oAuthRedirectData", JSON.stringify(loginRequest))

      const { authUrl } = await wixclient.auth.getAuthUrl(loginRequest)
      console.log('Auth URL:', authUrl)
      window.location.href = authUrl

    } catch (error) {
      console.error('Login error:', error)
    }
  }

  return (
    <div className='flex items-center gap-4 xl:gap-6 relative'>
      <Image
        src={"/profile.png"}
        alt=''
        width={22}
        height={22}
        className='cursor-pointer'
        onClick={handleProfile}
      />
      {isProfileOpen && (
        <div className='absolute p-4 rounded-md top-12 left-0 text-sm shadow-[0_3px_10px_rgb(0,0,0,0.2)] z-20 bg-white'>
          <Link href={"/"}>
            Profile
            <div className='mt-2 cursor-pointer' onClick={handleLogout}>{isLoading ? "Logging Out" : "Logout"}</div>
          </Link>
        </div>
      )}
      <Image
        src={"/notification.png"}
        alt=''
        width={22}
        height={22}
        className='cursor-pointer' />
      <div className='relative cursor-pointer '
        onClick={() => setIsCartOpen((prev) => !prev)}>
        <Image
          src={"/cart.png"}
          alt=''
          width={22}
          height={22}
          className='cursor-pointer'
        />
        <div className='absolute -top-4 -right-4 w-6 h-6 soham rounded-full text-white text-sm flex items-center justify-center'>{counter}</div>
      </div>
      {isCartOpen && (
        <div>
          <CartModel />
        </div>
      )}
    </div>
  )
}

export default NavbarIcons