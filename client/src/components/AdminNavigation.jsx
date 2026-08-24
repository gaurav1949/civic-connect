import React from 'react'
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { Bell } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { useState, useEffect } from 'react';
import api from '@/lib/axios';
import { useNavigate } from 'react-router-dom';
import { UserCog } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LogOut } from 'lucide-react';
import { Send } from 'lucide-react';
const AdminNavigation = ({ search, setSearch }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [adminNotifications, setadminNotifications] = useState([]);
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
        const fetchNotifications = async () => {
            try {
                const response = await api.get('/adminnotifications/');
                console.log("Notification response:", response.data);
                setadminNotifications(response.data.notifications);
            }
            catch (error) {
                console.log(error);
            }
        }
        fetchNotifications();
    }, [])
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate('/');
    }
    const handleRead=async()=>{
        try{
            await api.put('/adminnotifications/readAll')
            window.location.reload()
        }
        catch(error){
            console.log(error)
        }
    }
    const getTimeAgo=(date)=>{
          const d=new Date(date);
          const diff=Math.floor((Date.now()-d.getTime())/1000)
          if(diff<60) return `${diff}s ago`;
          if(diff<3600) return `${Math.floor(diff/60)}m ago`
          if(diff<86400) return `${Math.floor(diff/3600)}h ago`
          return `${Math.floor(diff/86400)}d ago`
    }
    const unread_count = adminNotifications.filter(n => n.is_read === false).length;
    return (
        <div className='min-w-screen  h-15 shadow-lg bg-gray-800 flex justify-between relative'>
            <div className='flex  items-center space-x-4 absolute left-4 top-3'>
                <ConnectWithoutContactIcon sx={{ fontSize: 35 }} className="text-white" />

                <h1 className='font-bold text-white md:text-3xl text-xl'>Civic-Connect</h1>
            </div>

            <div className='flex items-center md:space-x-4 space-x-2 absolute right-10 top-4'>

                <DropdownMenu>
                    <DropdownMenuTrigger className='flex items-center justify-center'>
                        <Bell color='white' size={30} />
                        {unread_count > 0 && (
                            <div className='bg-red-500 w-5 h-5 rounded-full'>
                                <p className='text-white text-center text-[13px] font-bold'>{unread_count}</p>
                            </div>
                        )}
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className='text-white md:w-80 w-70 space-y-3 border-2 border-gray-700 bg-gray-800'>
                        <DropdownMenuGroup className='flex justify-between items-center'>
                            <h1 className='text-xl font-bold'>Notifications</h1>
                            {unread_count > 0 && (<Button className='text-blue-500 text-sm' onClick={handleRead} >Mark All Read</Button>)}
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        {adminNotifications.map(n => (
                            <DropdownMenuGroup className='border  border-gray-600 shadow-xl rounded-xl' key={n.id}>
                                <div className='flex items-center gap-5 p-1'>
                                    <div>
                                        <Send size={30} className='text-blue-400' />
                                    </div>
                                    <div className='flex flex-col'>
                                        <h1 className='text-sm font-semibold'>{n.title}</h1>
                                        <p className='text-sm text-gray-200'>{n.message}</p>
                                        <p className='text-xs text-gray-400'>by {n.full_name}</p>
                                    </div>
                                    <div>
                                        <p className='text-sm opacity-80 whitespace-nowrap'>{getTimeAgo(n.created_at)}</p>
                                    </div>
                                </div>
                            </DropdownMenuGroup>
                        ))}


                    </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>

                    <DropdownMenuTrigger asChild>

                        <Button
                            variant="ghost"
                            className="p-0 hover:bg-transparent"
                        >

                            <Avatar className="w-10 h-10 bg-gray-700">

                                <AvatarFallback className="text-white text-lg">

                                    {user?.full_name
                                        ?.charAt(0)
                                        .toUpperCase()
                                    }

                                </AvatarFallback>

                            </Avatar>

                        </Button>

                    </DropdownMenuTrigger>


                    <DropdownMenuContent
                        align="end"
                        className="w-48 bg-gray-800 text-white border-gray-700"
                    >
                        <DropdownMenuGroup>
                            <DropdownMenuLabel>
                                Admin
                            </DropdownMenuLabel>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem className='text-white'>
                                <UserCog size={18} />
                                {user?.full_name}

                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem
                                onClick={handleLogout}
                                className="text-red-400"
                            >

                                <LogOut size={18} />

                                <span>Logout</span>

                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>

                </DropdownMenu>
            </div>
        </div>
    )
}

export default AdminNavigation;