import React from 'react'
import Login from '@/components/Login'
import Register from '@/components/Register'
import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
const Auth = () => {
    const[Tab,setTab]=useState("login")
    return (
        <div className='min-h-screen bg-slate-950 flex justify-center items-center'>
            <Tabs value={Tab} onValueChange={setTab}  className="w-full md:max-w-md max-w-sm text-white flex flex-col justify-center items-center space-y-2">
                <TabsList className="grid grid-cols-2 w-full md:max-w-md max-w-sm text-white rounded-xl space-x-2">
                    <TabsTrigger className='text-xl font-semibold' value="login">Login</TabsTrigger>
                    <TabsTrigger className='text-xl font-semibold' value="register">Register</TabsTrigger>
                </TabsList>
                <TabsContent  value="login">  <Login /> </TabsContent>
                <TabsContent  value="register"> <Register setTab={setTab} /> </TabsContent>
            </Tabs>
        </div>
    )
}

export default Auth