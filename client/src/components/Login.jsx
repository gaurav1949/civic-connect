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
import { Input } from './ui/input';
import { Button } from './ui/button';
import { BeatLoader } from 'react-spinners';
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [error, setError] = useState({
    email: "",
    password: "",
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
  const handleLogin = async (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (Object.keys(newErrors).length > 0) {
      setError(newErrors);
      return;
    }
    setLoading(true);
    try {
      const response = await api.post('/auth/login', {
        email: formData.email, password: formData.password
      })
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))
      const user = response.data.user
      if (user.role === "admin") {
        navigate('/admin')
      }
      else {
        navigate('/dashboard')
      }
      setFormData({
        email: "",
        password: "",
      })
      setError({
        email: "",
        password: "",
      })
    }
    catch (error) {
      console.log(error);
    }
    finally {
      setLoading(false);
    }
  }
  return (
    <div className='flex justify-center items-center' >
      <Card className="w-full md:max-w-md max-w-sm text-white">
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-5 flex justify-center items-center flex-col">

            <Input type="email" name="email" value={formData.email} placeholder="Enter Email" onChange={handleChange} className="text-white md:text-xl text-base w-80 h-9 px-5 border-gray-700 " />
            {error.email && (<p className="text-red-500 text-sm">
              {error.email}
            </p>)}

            <Input type="password" name="password" value={formData.password} placeholder="Enter Password" onChange={handleChange} className="text-white md:text-xl text-base w-80 h-9 px-5 border-gray-700 " />
            {error.password && (<p className="text-red-500 text-sm">
              {error.password}
            </p>)}

          </CardContent>
          <div className='flex justify-center mt-4'>
            <Button type="submit" disabled={loading} className="bg-purple-700 hover:bg-purple-800 h-9 text-lg w-81" >
              {loading ? <BeatLoader size={10} color="#fff" /> : "Login"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default Login;