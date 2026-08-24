import React from 'react'
import Navigation from '@/components/Navigation'
import ReportCard from '@/components/ReportCard'
import api from '@/lib/axios'
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ImageUpscaleIcon, Plus } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { supabase } from '@/lib/supabase';
import { BeatLoader } from 'react-spinners';
import Pagination from '@/components/Pagination';

const Dashboard = () => {
    const [loading, setLoading] = useState(false);
    const [reports, setReports] = useState([]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [imagePreview, setImagePreview] = useState("");
    const[location,setLocation]=useState({
        latitude:null,
        longitude:null,
    })
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        image_url: "",
        address: "",
    })

    const [error, setError] = useState({
        title: "",
        description: "",
        image_url: "",
        latitude: "",
        longitude: "",
        address: "",
    })

    const getLocation=()=>{
        if(!navigator.geolocation){
            console.log("Geolocation is not supported!");
        }
        navigator.geolocation.getCurrentPosition(
            (position)=>{
                const{latitude,longitude}=position.coords
                setLocation({latitude,longitude})
            },
            (error)=>{
                console.log(error);
            }
        )
            
        
    }

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files && files.length > 0) {
            const file = files[0]
            setFormData({
                ...formData,
                [name]: file,

            })
            const previewURL = URL.createObjectURL(file);
            setImagePreview(previewURL);

        }
        else {
            setFormData({
                ...formData,
                [name]: value,
            })
        }


        setError({
            ...error,
            [name]: "",
        })

    }

    const compressImage = async (file) => {
        const options = {
            maxSizeMB: 1,
            maxWidthOrHeight: 1280,
            useWebWorker: true,
        }
        const compressedImage = await imageCompression(file, options)
        return compressedImage;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        let newErrors = {}
        if (!formData.title) {
            newErrors.title = "Title is required"
        }
        if (!formData.description) {
            newErrors.description = "Description is required"
        }
        if (!formData.image_url) {
            newErrors.image_url = "Description is required"
        }
        if (Object.keys(newErrors).length > 0) {
            setError(newErrors);
            return;
        }
        try {
            setLoading(true);
            const file = formData.image_url;
            const optimizedFile = await compressImage(file)
            const file_name = `${Date.now()}-${optimizedFile.name}`
            const { data, error } = await supabase.storage.from('reports').upload(file_name, optimizedFile)
            if (error) throw error;
            const { data: publicUrlData } = await supabase.storage.from('reports').getPublicUrl(file_name);
            const ImageUrl = publicUrlData.publicUrl;
            const response = await api.post('/reports/', {
                title: formData.title, description: formData.description, image_url: ImageUrl, latitude: location.latitude, longitude: location.longitude, address: formData.address
            })
            setReports(prev => [...prev, response.data.reports])
            
            setFormData({
                title: "",
                description: "",
                image_url: "",
                address: "",
            })
            setError({})
            setImagePreview("");
            setDialogOpen(false);
            window.location.reload()
        }
        catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await api.get('/reports/');
                const newReports = response.data.reports;
                setReports(newReports)
            }
            catch (err) {
                console.log(err);
            }
        }
        fetchReports()
    }, [])


    const filteredReports = reports.filter((report) => (
        report.title.toLowerCase().includes(search.toLocaleLowerCase()) ||
        report.description.toLowerCase().includes(search.toLocaleLowerCase()) ||
        report.address.toLowerCase().includes(search.toLocaleLowerCase()) ||
        report.category.toLowerCase().includes(search.toLocaleLowerCase())
    ))

    const [currentPage, setCurrentPage] = useState(1);
    const ItemsPerPage = 5;
    const totalpages = Math.ceil(filteredReports.length / ItemsPerPage);
    const ItemsLastIndex = currentPage * ItemsPerPage;
    const ItemsFirstIndex = ItemsLastIndex - ItemsPerPage;
    const currentReports = filteredReports.slice(ItemsFirstIndex, ItemsLastIndex)
    return (
        <div className='flex flex-col bg-gray-950 space-y-4 min-h-screen'>
            <Navigation search={search} setSearch={setSearch} />
            <div className='w-full max-w-5xl mx-auto px-6'>
                <div className='flex flex-row justify-between items-center'>
                    <h1 className='text-white text-3xl font-bold'>Reports</h1>

                    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger>
                            <Button className="text-white bg-blue-500 " onClick={getLocation}>
                                <Plus className='font-bold text-white' />
                                <span>New Report</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="w-full md:max-w-md max-w-sm">
                            <DialogHeader>
                                <DialogTitle className='text-2xl font-bold'>Create a New Report</DialogTitle>
                            </DialogHeader>
                            <form className='space-y-3' onSubmit={handleSubmit}>
                                <div className='flex flex-col'>
                                    <Input placeholder="Enter Title" name="title" value={formData.title} onChange={handleChange} type="text" className="border border-gray-700 rounded-lg md:text-xl text-base p-4" />
                                    {error.title && (<p className='text-red-500 text-sm'>{error.title}</p>)}
                                </div>
                                <div className='flex flex-col'>
                                    <Input placeholder="Enter Description" name="description" value={formData.description} onChange={handleChange} type="text" className="border border-gray-700 rounded-lg md:text-xl text-base p-4" />
                                    {error.description && (<p className='text-red-500 text-sm'>{error.description}</p>)}
                                </div>
                                <div className='flex flex-col space-y-1'>
                                    <Input type="file" placeholder="Choose a file" name="image_url" onChange={handleChange} className="border border-gray-700 " />
                                    {imagePreview && <div className='p-1 rounded-lg border border-gray-700' name='image_preview'><img src={imagePreview} className='w-full h-80' /></div>}
                                    {error.image_url && (<p className='text-red-500 text-sm'>{error.image_url}</p>)}
                                </div>
                                <div className='flex flex-col'>
                                    <Input placeholder="Enter Address" type="text" name="address" value={formData.address} onChange={handleChange} className="border border-gray-700 rounded-lg md:text-xl text-base p-4" />
                                    {error.address && (<p className='text-red-500 text-sm'>{error.address}</p>)}
                                </div>

                                <div className='flex justify-center items-center'>
                                    <Button type="submit" className="bg-blue-500 text-white w-full md:text-xl text-base font-bold" disabled={loading}> {loading ? <BeatLoader size={10} color='#fff' /> : "Create Report"} </Button>
                                </div>
                                
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
            {currentReports.map((report) => (
                <ReportCard key={report.id} report={report} />
            ))}
            <Pagination totalpages={totalpages} currentPage={currentPage} onPageChange={setCurrentPage} />
        </div>
    )
}

export default Dashboard