"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle } from "lucide-react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"

const signupSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  businessName: z.string().min(2, "Business name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
})

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
})

type SignupForm = z.infer<typeof signupSchema>
type OtpForm = z.infer<typeof otpSchema>

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState<"signup" | "otp">("signup")
  const [signupData, setSignupData] = useState<SignupForm | null>(null)
  const [generatedOtp, setGeneratedOtp] = useState("")
  const router = useRouter()

  const signupForm = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      businessName: "",
      phone: "",
    },
  })

  const otpForm = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  })

  const onSignupSubmit = async (data: SignupForm) => {
    setIsLoading(true)
    console.log("[v0] Signup attempt with:", data.phone, data.businessName)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const otp = Math.floor(100000 + Math.random() * 900000).toString()
      setGeneratedOtp(otp)
      setSignupData(data)
      console.log("[v0] OTP generated for signup:", otp)
      setStep("otp")
    } catch (error) {
      console.log("[v0] Signup error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const onOtpSubmit = async (data: OtpForm) => {
    setIsLoading(true)
    console.log("[v0] OTP verification for signup:", data.otp)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      if (data.otp === generatedOtp) {
        console.log("[v0] Account created successfully, redirecting to dashboard")
        router.push("/dashboard")
      } else {
        console.log("[v0] Invalid OTP")
        otpForm.setError("otp", { message: "Invalid OTP. Please try again." })
      }
    } catch (error) {
      console.log("[v0] OTP verification error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const resendOtp = async () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    setGeneratedOtp(otp)
    console.log("[v0] New OTP generated for signup:", otp)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MessageCircle className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">WhatsApp Business</h1>
          </div>
          <CardTitle>Create Your Account</CardTitle>
          <CardDescription>
            {step === "signup"
              ? "Start connecting with your customers today"
              : `Enter the OTP sent to +91 ${signupData?.phone}`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "signup" ? (
            <Form {...signupForm}>
              <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={signupForm.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} disabled={isLoading} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={signupForm.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" {...field} disabled={isLoading} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={signupForm.control}
                  name="businessName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Business Name" {...field} disabled={isLoading} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={signupForm.control}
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
                  {isLoading ? "Sending OTP..." : "Create Account"}
                </Button>
              </form>
            </Form>
          ) : (
            <Form {...otpForm}>
              <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-4">
                <FormField
                  control={otpForm.control}
                  name="otp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Enter OTP</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="123456"
                          maxLength={6}
                          className="text-center text-lg tracking-widest"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Verifying..." : "Verify & Create Account"}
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
              <Button variant="ghost" onClick={() => setStep("signup")} className="text-sm">
                Change Details
              </Button>
            </div>
          )}

          <div className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
