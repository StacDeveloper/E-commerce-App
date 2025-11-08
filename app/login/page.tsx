"use client"

import { wixClientServer } from "@/lib/wixClientServer"
import React, { useEffect, useState } from "react"
import { useWixContext } from "../hooks/useWixClient"
import { usePathname, useRouter } from "next/navigation"
import { LoginState } from "@wix/sdk"
import Cookies from "js-cookie"

enum Mode {
  LOGIN = "LOGIN",
  REGISTER = "REGISTER",
  RESET_PASSWORD = "RESET_PASSWORD",
  EMAIL_VERIFICATION = "EMAIL_VERIFICATION"
}


const LoginPage = () => {

  const [mode, setMode] = useState(Mode.LOGIN)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [EmailCode, setEmailCode] = useState("")
  const [username, setUsername] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  const wixClient = useWixContext()
  const pathname = usePathname()
  const router = useRouter()
  const isLoggedIn = wixClient.auth.loggedIn()

  if (isLoggedIn) {
    router.push("/")
  }


  const formTitle =
    mode === Mode.LOGIN ? "Log-in" :
      mode === Mode.REGISTER ? "Register" :
        mode === Mode.RESET_PASSWORD ? "Reset Your Password" :
          "Verfify Your Email"

  const buttonTitle =
    mode === Mode.LOGIN ? "Log-in" :
      mode === Mode.REGISTER ? "Register" :
        mode === Mode.RESET_PASSWORD ? "Reset" :
          "Verfify"



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    try {
      let res
      switch (mode) {
        case Mode.LOGIN:
          res = await wixClient.auth.login({
            email,
            password
          })
          break
        case Mode.REGISTER:
          res = await wixClient.auth.register({
            email,
            password,
            profile: { nickname: username }
          })
          break
        case Mode.RESET_PASSWORD:
          res = await wixClient.auth.sendPasswordResetEmail(
            email,
            pathname

          )
          setMessage("Password reset email sent. Please check your e-mail")
          break
        case Mode.EMAIL_VERIFICATION:
          res = await wixClient.auth.processVerification({
            verificationCode: EmailCode
          })
          break
        default: break




      }
      switch (res?.loginState) {
        case LoginState.SUCCESS:
          setMessage("Successful! You are being redirected.")
          const tokens = await wixClient.auth.getMemberTokensForDirectLogin(res.data.sessionToken)
          console.log(tokens)
          Cookies.set("refreshToken", JSON.stringify(tokens.refreshToken), {
            expires: 2
          })
          wixClient.auth.setTokens(tokens)
          router.push("/")

          break
        case LoginState.FAILURE:
          if (res.errorCode === "invalidEmail" || res.errorCode === "invalidPassword")
            setError("Inavlid Email or Password")
          else if (res.errorCode === "emailAlreadyExists") {
            setError("Email Already Exist!!")
          }
          else if (res.errorCode === "resetPassword") {
            setError("You need to reset your password!!")
          } else {
            setError("Something went wrong!!")
          }
        case LoginState.EMAIL_VERIFICATION_REQUIRED:
          setMode(Mode.EMAIL_VERIFICATION)
        case LoginState.OWNER_APPROVAL_REQUIRED:
          setMessage("Your Account is pending approval")

        default:
          break
      }
      console.log(res)

    } catch (error) {
      console.log(error)
      setError("Something went wrong")
    } finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    const isLoggedIn = wixClient.auth.loggedIn()
    if (isLoggedIn) {
      router.push("/")
    }
  }, [wixClient, router])

  return (
    <div className="px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 h-[calc(100vh-80px)] flex items-center justify-center">
      <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-semibold">{formTitle}</h1>
        {mode === Mode.REGISTER ? (
          <div className="flex flex-col gap-2">
            <label htmlFor="" className="text-sm text-gray-700">Username</label>
            <input type="text" name="username" placeholder="Soham" className="ring-2 ring-gray-300 rounded-md p-4" onChange={(e) => setUsername(e.target.value)} />
          </div>
        ) : (
          null)}
        {
          mode !== Mode.EMAIL_VERIFICATION ? (
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="text-sm text-gray-700">Email</label>
              <input type="email" name="email" placeholder="soham@email.com" className="ring-2 ring-gray-300 rounded-md p-4" onChange={(e) => setEmail(e.target.value)} />
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <label htmlFor="" className="text-sm text-gray-700">Verfication Code</label>
              <input type="text" name="emailcode" placeholder="code" className="ring-2 ring-gray-300 rounded-md p-4" onChange={(e) => setEmailCode(e.target.value)} />
            </div>
          )
        }
        {mode === Mode.LOGIN || mode === Mode.REGISTER ? (
          <div className="flex flex-col gap-2">
            <label htmlFor="" className="text-sm text-gray-700">Password</label>
            <input type="password" name="emailcode" placeholder="Enter Your Password" className="ring-2 ring-gray-300 rounded-md p-4" onChange={(e) => setPassword(e.target.value)} />
          </div>
        ) : (
          null
        )}
        {mode === Mode.LOGIN && <div className="text-sm underline cursor-pointer" onClick={() => setMode(Mode.RESET_PASSWORD)}>Forget Password</div>}
        <button className="soham text-white p-2 rounded-md disabled:bg-pink-200 disabled:cursor-not-allowed" disabled={isLoading}>{isLoading ? "Loading" : buttonTitle}

        </button>
        {error && <div className="text-red-600">{error}</div>}
        {mode === Mode.LOGIN && (
          <div className="text-sm underline cursor-pointer" onClick={() => setMode(Mode.REGISTER)}>{"Don't"} have an account</div>
        )}
        {mode === Mode.REGISTER && (
          <div className="text-sm underline cursor-pointer" onClick={() => setMode(Mode.LOGIN)}>Have an account</div>
        )}
        {mode === Mode.RESET_PASSWORD && (
          <div className="text-sm underline cursor-pointer" onClick={() => setMode(Mode.LOGIN)}>Go back to login</div>
        )}
        {message && <div className="text-green-400 text-sm">{message}</div>}
      </form>
    </div>
  )
}

export default LoginPage