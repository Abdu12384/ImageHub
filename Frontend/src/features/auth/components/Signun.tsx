"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useFormik } from "formik"
import * as Yup from "yup"
import { bgIcons } from "@/utils/icons/bg.Icons"
import { useSignupMutation } from "../hooks/AuthCustomHook"
import { toast } from "react-hot-toast"
import { useNavigate } from "react-router-dom"

export const SignupPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const  SignupMutation = useSignupMutation()
  let navigate = useNavigate()

  const signupSchema = Yup.object().shape({
  name: Yup.string()
    .trim() // removes spaces before validation
    .required("Full Name is required")
    .min(2, "Name must be at least 2 characters"),
    email: Yup.string().email("Invalid email address").required("Email is required"),
    phone: Yup.string()
      .matches(/^\+?[1-9]\d{1,14}$/, "Phone number is not valid")
      .required("Phone number is required"),
   password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(/[@$!%*?&]/, "Password must contain at least one special character (@$!%*?&)")
    .required("Password is required"),
    confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm Password is required"),
  })

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: signupSchema,
    onSubmit: async (values) => {
      SignupMutation.mutate(
        values,
        {
          onSuccess: (data) => {
            console.log(data)
            toast.success(data.message)
            setTimeout(() => {
              navigate("/login")
            }, 2000)
          },
          onError: (error) => {
            toast.error(error.message)
          }
        }
      )
    },
  })



  const formFields = [
    { name: "name", type: "text", placeholder: "Enter your full name", Icon: User, label: "Full Name" },
    { name: "email", type: "email", placeholder: "Enter your email", Icon: Mail, label: "Email Address" },
    { name: "phone", type: "tel", placeholder: "Enter your phone number", Icon: Phone, label: "Phone Number" },
    {
      name: "password",
      type: showPassword ? "text" : "password",
      placeholder: "Create a password",
      Icon: Lock,
      label: "Password",
      hasToggle: true,
      toggleState: showPassword,
      setToggle: setShowPassword,
    },
    {
      name: "confirmPassword",
      type: showConfirmPassword ? "text" : "password",
      placeholder: "Confirm your password",
      Icon: Lock,
      label: "Confirm Password",
      hasToggle: true,
      toggleState: showConfirmPassword,
      setToggle: setShowConfirmPassword,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 flex items-center justify-center p-2 relative overflow-hidden">
    {/* Background Animation */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -inset-10 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </div>

    {/* Background Icons */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {bgIcons.map(({ Icon, className, duration, rotate, x, y, sizeClass }, index) => (
        <motion.div
          key={index}
          animate={{
            rotate: rotate,
            x: x,
            y: y,
          }}
          transition={{
            duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className={`absolute opacity-10 ${className}`}
        >
          <Icon className={`text-blue-400 ${sizeClass}`} />
        </motion.div>
      ))}
    </div>

    {/* Split Layout */}
    <div className="relative z-10 w-full max-w-4xl mx-auto grid lg:grid-cols-2 gap-6 items-center">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:block space-y-6"
      >
        <div className="space-y-4">
          <div className="inline-flex items-center px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
            ✨ Join ImageHub Today
          </div>
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">
            Start Your
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {" "}
              Creative Journey
            </span>
          </h1>
          <p className="text-base text-gray-600 leading-relaxed">
            Join thousands of creators who trust ImageHub to manage, organize, and share their visual content
            seamlessly.
          </p>
        </div>

        <div className="space-y-3">
          {[
            { icon: "🚀", title: "Fast & Secure", desc: "Lightning-fast uploads with enterprise-grade security" },
            { icon: "🎨", title: "Creative Tools", desc: "Built-in editing and organization features" },
            { icon: "🌐", title: "Easy Sharing", desc: "Share your work with the world in one click" },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center text-white text-lg">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm">{feature.title}</h3>
                <p className="text-gray-600 text-xs">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Form Section */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full"
      >
        <Card className="bg-white/80 backdrop-blur-xl border-gray-200/50 shadow-2xl">
          <CardHeader className="space-y-1 text-center pb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mx-auto w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-3"
            >
              <User className="w-6 h-6 text-white" />
            </motion.div>
            <CardTitle className="text-2xl font-bold text-gray-900">Create Account</CardTitle>
            <CardDescription className="text-gray-600 text-sm">Join us today and get started</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 px-6 pb-6">
            <form onSubmit={formik.handleSubmit} className="space-y-4">
              {formFields.map(
                ({ name, type, Icon, label, hasToggle, toggleState, setToggle }, index) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="relative"
                  >
                    <div className="relative">
                      <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 z-10" />
                      <Input
                        id={name}
                        name={name}
                        type={type}
                        placeholder=" "
                        value={formik.values[name as keyof typeof formik.values]}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className={`${hasToggle ? "pl-10 pr-10" : "pl-10"} pt-6 pb-2 h-12 bg-white border-2 border-gray-200 text-gray-900 placeholder-transparent focus:border-blue-500 focus:ring-0 transition-all duration-200 ${formik.touched[name as keyof typeof formik.touched] && formik.errors[name as keyof typeof formik.errors] ? "border-red-400" : ""}`}
                        required
                      />
                      <label
                        htmlFor={name}
                        className={`absolute left-10 transition-all duration-200 pointer-events-none ${
                          formik.values[name as keyof typeof formik.values] || document.activeElement?.id === name
                            ? "top-1.5 text-xs font-medium text-blue-600"
                            : "top-3.5 text-sm text-gray-500"
                        }`}
                      >
                        {label}
                      </label>
                      {hasToggle && setToggle && (
                        <button
                          type="button"
                          onClick={() => setToggle(!toggleState)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors z-10"
                        >
                          {toggleState ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                    {formik.touched[name as keyof typeof formik.touched] &&
                      formik.errors[name as keyof typeof formik.errors] && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-500 text-xs mt-1 ml-1"
                        >
                          {formik.errors[name as keyof typeof formik.errors] as string}
                        </motion.p>
                      )}
                  </motion.div>
                ),
              )}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="pt-2"
              >
                <Button
                  type="submit"
                  disabled={formik.isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
                >
                  <div className="flex items-center justify-center">
                    {formik.isSubmitting && (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    )}
                    {formik.isSubmitting ? "Creating Account..." : "Create Account"}
                    {!formik.isSubmitting && <ArrowRight className="ml-2 w-4 h-4" />}
                  </div>
                </Button>
              </motion.div>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="text-center pt-3 border-t border-gray-200"
            >
              <p className="text-gray-600 text-sm">
                Already have an account?{" "}
                <a href="/login" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                  Sign in
                </a>
              </p>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  </div>
  )
}
