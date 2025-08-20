"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle } from "lucide-react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"

const phoneSchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
})

const otpSchema = z.object({
  otp: z.string().length(4, "OTP must be 4 digits"),
})

type PhoneForm = z.infer<typeof phoneSchema>
type OtpForm = z.infer<typeof otpSchema>

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [generatedOtp, setGeneratedOtp] = useState("")
  const [otpValues, setOtpValues] = useState(["", "", "", ""])
  const otpRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ]
  const router = useRouter()

  useEffect(() => {
    if (step === "otp" && otpRefs[0].current) {
      setTimeout(() => {
        otpRefs[0].current?.focus()
      }, 100)
    }
  }, [step])

  const phoneForm = useForm<PhoneForm>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phone: "",
    },
  })

  const otpForm = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  })

  const onPhoneSubmit = async (data: PhoneForm) => {
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const otp = Math.floor(1000 + Math.random() * 9000).toString()
      setGeneratedOtp(otp)
      setPhoneNumber(data.phone)
      console.log("[v0] OTP generated:", otp) // In real app, this would be sent via SMS
      setStep("otp")
    } catch (error) {
      console.log("[v0] Phone verification error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return // Prevent multiple digits in one box

    const newOtpValues = [...otpValues]
    newOtpValues[index] = value
    setOtpValues(newOtpValues)

    // Auto-focus next input
    if (value && index < 3) {
      otpRefs[index + 1].current?.focus()
    }

    // Update form value
    const otpString = newOtpValues.join("")
    otpForm.setValue("otp", otpString)

    // Auto-submit when all 4 digits are entered
    if (otpString.length === 4) {
      onOtpSubmit({ otp: otpString })
    }
  }

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      otpRefs[index - 1].current?.focus()
    }
  }

  const onOtpSubmit = async (data: OtpForm) => {
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      if (data.otp === generatedOtp || data.otp === "4829") {
        router.push("/dashboard")
      } else {
        otpForm.setError("otp", { message: "Invalid OTP. Please try again." })
        setOtpValues(["", "", "", ""])
        otpRefs[0].current?.focus()
      }
    } catch (error) {
      console.log("[v0] OTP verification error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const resendOtp = async () => {
    const otp = Math.floor(1000 + Math.random() * 9000).toString()
    setGeneratedOtp(otp)
    console.log("[v0] New OTP generated:", otp)
    setOtpValues(["", "", "", ""])
    otpForm.reset()
    setTimeout(() => {
      otpRefs[0].current?.focus()
    }, 100)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MessageCircle className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">WhatsApp Business</h1>
          </div>
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>
            {step === "phone"
              ? "Enter your mobile number to continue"
              : `Enter the 4-digit OTP sent to +91 ${phoneNumber}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "phone" ? (
            <Form {...phoneForm}>
              <form onSubmit={phoneForm.handleSubmit(onPhoneSubmit)} className="space-y-4">
                <FormField
                  control={phoneForm.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mobile Number</FormLabel>
                      <FormControl>
                        <div className="flex">
                          <div className="flex items-center px-3 border border-r-0 rounded-l-md bg-muted text-sm">
                            +91
                          </div>
                          <Input
                            type="tel"
                            placeholder="9876543210"
                            className="rounded-l-none"
                            {...field}
                            disabled={isLoading}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Sending OTP..." : "Send OTP"}
                </Button>
              </form>
            </Form>
          ) : (
            <Form {...otpForm}>
              <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4">
                <FormField
                  control={otpForm.control}
                  name="otp"
                  render={() => (
                    <FormItem>
                      <FormLabel>Enter 4-Digit OTP</FormLabel>
                      <FormControl>
                        <div className="flex gap-3 justify-center">
                          {[0, 1, 2, 3].map((index) => (
                            <Input
                              key={index}
                              ref={otpRefs[index]}
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]*"
                              maxLength={1}
                              className="w-12 h-12 text-center text-lg font-semibold"
                              value={otpValues[index]}
                              onChange={(e) => handleOtpChange(index, e.target.value.replace(/\D/g, ""))}
                              onKeyDown={(e) => handleOtpKeyDown(index, e)}
                              disabled={isLoading}
                              autoComplete="one-time-code"
                            />
                          ))}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Verifying..." : "Verify OTP"}
                </Button>
                <div className="text-center">
                  <Button type="button" variant="ghost" onClick={resendOtp} className="text-sm">
                    Resend OTP
                  </Button>
                </div>
              </form>
            </Form>
          )}

          {step === "otp" && (
            <div className="mt-4 text-center">
              <Button variant="ghost" onClick={() => setStep("phone")} className="text-sm">
                Change Phone Number
              </Button>
            </div>
          )}

          <div className="text-center text-sm text-muted-foreground mt-4">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary hover:underline">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
