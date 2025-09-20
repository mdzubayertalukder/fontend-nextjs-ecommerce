"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, RotateCcw, CheckCircle } from "lucide-react";

export default function VerifyPhonePage() {
    const [verificationCode, setVerificationCode] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isVerified, setIsVerified] = useState(false);
    const [timeLeft, setTimeLeft] = useState(60);
    const [canResend, setCanResend] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");

    useEffect(() => {
        // Get phone number from URL params
        const urlParams = new URLSearchParams(window.location.search);
        const phone = urlParams.get('phone');
        if (phone) {
            setPhoneNumber(phone);
        }
    }, []);

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [timeLeft]);

    const handleInputChange = (e) => {
        const value = e.target.value.replace(/\D/g, ""); // Only allow digits
        if (value.length <= 6) {
            setVerificationCode(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (verificationCode.length !== 6) {
            alert("Please enter the complete 6-digit verification code");
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            console.log("Verification code:", verificationCode);
            setIsVerified(true);
            setIsLoading(false);

            // Redirect to complete registration after 2 seconds
            setTimeout(() => {
                window.location.href = `/complete-registration?phone=${encodeURIComponent(phoneNumber)}`;
            }, 2000);
        }, 1000);
    };

    const handleResendCode = () => {
        setTimeLeft(60);
        setCanResend(false);
        setVerificationCode("");
        // Simulate resending code
        console.log("Resending verification code to:", phoneNumber);
    };

    if (isVerified) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8">
                    <Card className="shadow-lg">
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
                                <h2 className="text-2xl font-bold text-gray-900 mb-2">Phone Verified!</h2>
                                <p className="text-gray-600 mb-4">
                                    Your phone number has been successfully verified.
                                </p>
                                <p className="text-sm text-gray-500">
                                    Redirecting to complete your registration...
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">


                {/* Header */}
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Phone Number</h1>
                    <p className="text-gray-600">
                        We sent a 6-digit code to{" "}
                        <span className="font-medium text-gray-900">+880{phoneNumber}</span>
                    </p>
                </div>

                {/* Verification Form */}
                <Card className="shadow-lg">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl text-center">Enter Verification Code</CardTitle>
                        <CardDescription className="text-center">
                            Please enter the 6-digit code sent to your phone
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Verification Code Input */}
                            <div className="space-y-2">
                                <label htmlFor="verificationCode" className="text-sm font-medium text-gray-700">
                                    Verification Code
                                </label>
                                <Input
                                    id="verificationCode"
                                    name="verificationCode"
                                    type="text"
                                    required
                                    value={verificationCode}
                                    onChange={handleInputChange}
                                    className="text-center text-2xl tracking-widest"
                                    placeholder="000000"
                                    maxLength={6}
                                />
                                <p className="text-xs text-gray-500 text-center">
                                    Enter the 6-digit code from your SMS
                                </p>
                            </div>

                            {/* Timer and Resend */}
                            <div className="text-center space-y-2">
                                {!canResend ? (
                                    <p className="text-sm text-gray-500">
                                        Resend code in {timeLeft} seconds
                                    </p>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleResendCode}
                                        className="text-sm text-primary hover:underline font-medium"
                                    >
                                        <RotateCcw className="inline h-4 w-4 mr-1" />
                                        Resend Code
                                    </button>
                                )}
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                                disabled={isLoading || verificationCode.length !== 6}
                            >
                                {isLoading ? "Verifying..." : "Verify Phone Number"}
                            </Button>
                        </form>

                        {/* Help Text */}
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-500">
                                Didn't receive the code?{" "}
                                <button
                                    onClick={handleResendCode}
                                    className="text-primary hover:underline font-medium"
                                    disabled={!canResend}
                                >
                                    Resend SMS
                                </button>
                            </p>
                            <p className="text-xs text-gray-400 mt-2">
                                Make sure your phone can receive SMS messages
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
