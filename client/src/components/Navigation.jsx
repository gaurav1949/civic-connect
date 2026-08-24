import React from 'react'
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { Bell } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { useState, useEffect } from 'react';
import api from '@/lib/axios';
import { useNavigate } from 'react-router-dom';
import { Hourglass } from 'lucide-react';
import { Loader } from 'lucide-react';
import { CheckCircle } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardTitle, CardDescription } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LogOut } from 'lucide-react';
const Navigation = ({ search, setSearch }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [notification, setNotification] = useState([]);
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await api.get('/auth/me');
                const user = response.data.user;
                setUser(user);
            }
            catch (error) {
                console.log(error);
            }
        }
        fetchUser()
    }, [])


    useEffect(() => {
        const getNotifications = async () => {
            try {
                const response = await api.get('/notifications/');
                setNotification(response.data.notifications);
            }
            catch (error) {
                console.log(error);
            }
        }
        getNotifications()
    }, [])

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate('/');
    }
    const handleRead = async () => {
        try {
            await api.put('/notifications/readAll');
            window.location.reload();
        }
        catch (err) {
            console.log(err);
        }
    }
    const getTimeAgo = (date) => {
        const d = new Date(date)
        const diff = Math.floor((Date.now() - d.getTime()) / 1000);
        if (diff < 60) return `${diff}s ago`
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
        return `${Math.floor(diff / 86400)}d ago`
    }
    const unread_count = notification.filter(n => n.is_read === false).length;
    return (
        <div className="w-full min-h-16 bg-gray-800 shadow-lg">
            <div className="w-full px-4 py-3">

                <div className="flex items-center justify-between gap-3">

                    
                    <div className="flex items-center gap-2 shrink-0">
                        <ConnectWithoutContactIcon
                            sx={{ fontSize: 35 }}
                            className="text-white"
                        />

                        <h1 className="font-bold text-white text-lg md:text-2xl lg:text-3xl">
                            Civic-Connect
                        </h1>
                    </div>

                   
                    <div className="hidden md:flex flex-1 max-w-xl mx-6">
                        <div className="w-full h-10 rounded-full bg-gray-700 shadow-lg flex items-center px-3">
                            <Input
                                type="text"
                                placeholder="Search for reports"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="
              outline-none
              bg-transparent
              border-none
              focus-visible:ring-0
              focus-visible:ring-offset-0
              w-full
              text-white
              text-base
              font-medium
              p-2
            "
                            />

                            <Search
                                color="white"
                                size={19}
                                className="shrink-0"
                            />
                        </div>
                    </div>

                
                    <div className="flex items-center gap-3 shrink-0">

                       
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="relative p-1">
                                    <Bell
                                        color="white"
                                        size={28}
                                    />

                                    {unread_count > 0 && (
                                        <span
                                            className="
                    absolute
                    -top-1
                    -right-1
                    min-w-5
                    h-5
                    px-1
                    rounded-full
                    bg-red-500
                    text-white
                    text-xs
                    flex
                    items-center
                    justify-center
                  "
                                        >
                                            {unread_count}
                                        </span>
                                    )}
                                </button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                align="end"
                                className="
              w-[calc(100vw-2rem)]
              max-w-80
              space-y-3
              border-2
              bg-gray-800
              border-gray-700
              shadow-lg
            "
                            >

                                <DropdownMenuGroup className="flex justify-between items-center text-white">
                                    <h1 className="text-lg font-bold">
                                        My Notifications
                                    </h1>

                                    {unread_count > 0 && (
                                        <Button
                                            variant="ghost"
                                            className="text-blue-500 text-xs"
                                            onClick={handleRead}
                                        >
                                            Mark All Read
                                        </Button>
                                    )}
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                {notification.map((n) => (
                                    <DropdownMenuGroup
                                        key={n.id}
                                        className="
                  flex
                  gap-3
                  border
                  rounded-lg
                  border-gray-700
                  shadow-xl
                  items-start
                  p-2
                "
                                    >
                                        <div className="shrink-0">
                                            {n.status === "Pending" && (
                                                <Hourglass
                                                    size={25}
                                                    className="text-yellow-500"
                                                />
                                            )}

                                            {n.status === "Resolved" && (
                                                <CheckCircle
                                                    size={25}
                                                    className="text-green-500"
                                                />
                                            )}

                                            {n.status === "In Progress" && (
                                                <Loader
                                                    size={25}
                                                    className="text-blue-500"
                                                />
                                            )}
                                        </div>

                                        <div className="text-white flex-1 min-w-0">
                                            <h1 className="font-semibold text-sm truncate">
                                                {n.title}
                                            </h1>

                                            <p className="text-xs opacity-70 line-clamp-2">
                                                {n.message}
                                            </p>
                                        </div>

                                        <span className="text-white text-[11px] opacity-70 shrink-0">
                                            {getTimeAgo(n.created_at)}
                                        </span>
                                    </DropdownMenuGroup>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>

                        {/* Avatar */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button>
                                    <Avatar className="w-10 h-10 bg-gray-700 shadow-lg">
                                        <AvatarFallback className="text-white text-lg">
                                            {user?.full_name?.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                </button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent
                                align="end"
                                className="text-white w-40 space-y-2"
                            >
                                <DropdownMenuGroup>

                                    <DropdownMenuLabel>
                                        My Account
                                    </DropdownMenuLabel>

                                    <DropdownMenuItem>
                                        {user?.full_name}
                                    </DropdownMenuItem>

                                    <DropdownMenuItem
                                        className="flex items-center gap-2"
                                        onClick={handleLogout}
                                    >
                                        <LogOut
                                            color="red"
                                            size={19}
                                        />

                                        <span>Logout</span>
                                    </DropdownMenuItem>

                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>

                    </div>
                </div>

                {/* Mobile Search */}
                <div className="md:hidden mt-3">
                    <div className="w-full h-10 rounded-full bg-gray-700 shadow-lg flex items-center px-3">

                        <Input
                            type="text"
                            placeholder="Search for reports"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="
            outline-none
            bg-transparent
            border-none
            focus-visible:ring-0
            focus-visible:ring-offset-0
            w-full
            text-white
            text-sm
            p-2
          "
                        />

                        <Search
                            color="white"
                            size={19}
                            className="shrink-0"
                        />

                    </div>
                </div>

            </div>
        </div>
    )
}

export default Navigation;