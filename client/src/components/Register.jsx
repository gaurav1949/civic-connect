import React from 'react'
import { useState } from 'react';
import api from '@/lib/axios';
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { email } from 'zod';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { BeatLoader } from "react-spinners";

const Register = ({setTab}) => {
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        password: "",
        confirmPassword: "",
    })
    const [error, setError] = useState({
        full_name: "",
        email: "",
        password: "",
        confirmPassword: "",
    })
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        setError({
            ...error,
            [e.target.name]: ""
        })
    }
    const handleRegister = async (e) => {
        e.preventDefault();
        let newErrors = {};

        if (!formData.full_name.trim()) {
            newErrors.full_name = "Full name is required";
        }
        if (!formData.email) {
            newErrors.email = "Email is required";
        }
        if (!formData.password) {
            newErrors.password = "Password is required";
        }
        else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Comfirm Password is required";
        }
        else if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = "Password does not match"
        }
        if (Object.keys(newErrors).length > 0) {
            setError(newErrors);
            return;
        }
        setLoading(true);
        try {
            const response = await api.post('/auth/register', {
                full_name: formData.full_name, email: formData.email, password: formData.password
            })
            localStorage.setItem("token", response.data.token)
            setFormData({
                full_name: "",
                email: "",
                password: "",
                confirmPassword: "",
            })
            setError({
                full_name: "",
                email: "",
                password: "",
                confirmPassword: "",
            })
            setTab("login");
        }
        catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message);
        }
        finally {
            setLoading(false);
        }
    }
    return (
        <div className='flex justify-center items-center' >
            <Card className="w-full max-w-md text-white">
                <form onSubmit={handleRegister}>
                    <CardContent className="space-y-5 flex justify-center items-center flex-col">
                        <Input type="text" name="full_name" value={formData.full_name} placeholder="Enter Full Name" onChange={handleChange} className="text-white md:text-xl text-sm w-80 h-9 px-5 border-gray-700" />
                        {error.full_name && (<p className="text-red-500 text-sm">
                            {error.full_name}
                        </p>)}

                        <Input type="email" name="email" value={formData.email} placeholder="Enter Email" onChange={handleChange} className="text-white md:text-xl text-sm w-80 h-9 px-5 border-gray-700 " />
                        {error.email && (<p className="text-red-500 text-sm">
                            {error.email}
                        </p>)}

                        <Input type="password" name="password" value={formData.password} placeholder="Enter Password" onChange={handleChange} className="text-white md:text-xl text-sm w-80 h-9 px-5 border-gray-700 " />
                        {error.password && (<p className="text-red-500 text-sm">
                            {error.password}
                        </p>)}

                        <Input type="password" name="confirmPassword" value={formData.confirmPassword} placeholder="Confirm Password" onChange={handleChange} className="text-white md:text-xl text-sm w-80 h-9 px-5 border-gray-700 " />
                        {error.confirmPassword && (<p className="text-red-500 text-sm">
                            {error.confirmPassword}
                        </p>)}

                    </CardContent>
                    <div className='flex justify-center'>
                        <Button type="submit" disabled={loading} className="bg-purple-700 hover:bg-purple-800 text-white text-lg mt-4 h-9 w-81">
                            {loading ? <BeatLoader size={10} color="#fff" /> : "Register"}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    )
}

export default Register;