import React from 'react'
import AdminNavigation from '@/components/AdminNavigation'
import { useState, useEffect } from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import api from '@/lib/axios'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from "@/components/ui/badge"
import MapComponent from '@/components/MapComponent'
import LocationPinIcon from '@mui/icons-material/LocationPin';
import { BeatLoader } from 'react-spinners'
import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { Sparkles } from 'lucide-react'
const AdminDashboard = () => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [updateStatus, setUpdateStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [openPreview, setOpenPreview] = useState(false);
  const [previewImage, setImagePreview] = useState("");
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get('/reports/');
        setReports(response.data.reports);
      }
      catch (error) {
        console.log(error)
      }
    }
    fetchReports();
  }, [])
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get('/categories/');
        setCategories(response.data.categories);
      }
      catch (error) {
        console.log(error);
      }
    }
    fetchCategories();
  }, [])

  const handleUpdateStatus = async (reportId) => {
    if (!updateStatus || updateStatus === "Status") {
      throw new Error("Status Value is required")
    }
    setLoading(true);
    try {
      await api.put(`/reports/${reportId}/status`, { status: updateStatus });

      setUpdateStatus("");
      await new Promise(resolve => setTimeout(resolve, 2000));
      window.location.reload();

    }
    catch (error) {
      console.log(error);
    }
    finally {
      setLoading(false);
    }
  }

  const filteredReports = reports.filter((report) => ((
    report.title.toLowerCase().includes(search.toLocaleLowerCase()) ||
    report.category.toLowerCase().includes(search.toLocaleLowerCase())
  ) && (filterCategory ? report.category === filterCategory : true) &&
    (filterPriority ? report.priority === filterPriority : true) &&
    (filterStatus ? report.status === filterStatus : true)))
  return (
    <div className='min-h-screen bg-slate-950 flex flex-col space-y-8'>
      <AdminNavigation />
      <div>
        <div className='w-full max-w-5xl mx-auto px-6 '>
          <div className=' flex flex-row justify-between items-center'>
            <div className='flex flex-col'>
              <h1 className='text-white md:text-3xl text-xl font-bold'>Admin Dashboard</h1>
              <h2 className='text-white opacity-70 md:text-lg text-base'>Manage and monitor Citizen reports</h2>
            </div>
            <Link to='/admin/analytics' >
              <Button className='text-white bg-blue-600'>View Analytics</Button>
            </Link>
          </div>
        </div>

        <div className='flex justify-center items-center'>

          <Card className=" max-w-5xl w-full grid md:grid-cols-4 grid-cols-1 gap-8 p-4 border border-none">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-32 rounded-xl flex items-center justify-start p-5 shadow-lg text-white">
              <div className='flex flex-col'>
                <span className='text-white font-bold text-base'>Total Reports</span>
                <h1 className='text-5xl font-semibold'>{reports.length}</h1>
              </div>
            </div>
            <div className="bg-gradient-to-r font-bold from-yellow-500 to-orange-500 h-32 rounded-xl flex items-center justify-start p-5 shadow-lg text-white">
              <div className='flex flex-col'>
                <span className='text-white text-base'>Pending Reports</span>
                <h1 className='text-5xl font-semibold'>{reports.filter(report => (report.status === "Pending")).length}</h1>
              </div>
            </div>
            <div className="bg-gradient-to-r font-bold from-purple-500 to-pink-500 h-32 rounded-xl flex items-center justify-start p-5 shadow-lg text-white">
              <div className='flex flex-col'>
                <span className='text-white text-base'>In Progress Reports</span>
                <h1 className='text-5xl font-semibold'>{reports.filter(report => (report.status === "In Progress")).length}</h1>
              </div>
            </div>
            <div className="bg-gradient-to-r font-bold from-green-500 to-emerald-600 h-32 rounded-xl flex items-center justify-start p-5 shadow-lg text-white">
              <div className='flex flex-col'>
                <span className='text-white text-base'>Resolved Reports</span>
                <h1 className='text-5xl font-semibold'>{reports.filter(report => (report.status === "Resolved")).length}</h1>
              </div>
            </div>
          </Card>
        </div>
      </div>
      <div className='flex justify-center items-center'>
        <Card className=" md:max-w-5xl max-w-2xl px-4 w-full bg-gray-700 shadow-lg  border border-none p-4">
          <div className='flex justify-between items-center space-x-4'>
            <h2 className='text-white md:text-2xl text-lg font-semibold'>Reports</h2>
            <div className='w-full max-w-xl h-10 rounded-full bg-white/10 shadow-lg flex justify-center items-center  p-3'>
              <Input type="text" placeholder="Search for reports" value={search} onChange={(e) => { setSearch(e.target.value) }} className="outline-none  bg-transparent border border-none focus-visible:ring-0 focus-visible:ring-offset-0  w-full text-white md:text-xl text-base font-semibold p-2" />
              <Search color='white' className='mr-2' size={19} />
            </div>
          </div>
          <div className='flex justify-between items-center space-x-2 '>
            <select value={filterStatus} className='border-2 border-gray-500 rounded-lg shadow-lg w-50 p-2 text-white' onChange={(e) => { setFilterStatus(e.target.value) }} >
              <option value="">Status</option>
              <option className='bg-gray-700' value="Submitted">Submitted</option>
              <option className='bg-gray-700' value="Pending">Pending</option>
              <option className='bg-gray-700' value="In Progress">In Progress</option>
              <option className='bg-gray-700' value="Resolved">Resolved</option>
            </select>
            <select value={filterPriority} className='border-2 border-gray-500 rounded-lg shadow-lg w-50 p-2 text-white' onChange={(e) => { setFilterPriority(e.target.value) }} >
              <option value="">Priority</option>
              <option className='bg-gray-700' value="Low">Low</option>
              <option className='bg-gray-700' value="Medium">Medium</option>
              <option className='bg-gray-700' value="High">High</option>
            </select>
            <select value={filterCategory} className='border-2 border-gray-500 rounded-lg shadow-lg w-50 p-2 text-white' onChange={(e) => { setFilterCategory(e.target.value) }} >
              <option value="">Category</option>
              {categories.map(category => (
                <option key={category.id} className='bg-gray-700' value={category.name}>{category.name}</option>
              ))}
            </select>
          </div>
          <div className="w-full overflow-x-auto rounded-lg mt-4">
            <table className="w-full min-w-[700px] border border-gray-500 shadow-lg rounded-lg">
              <thead className="text-white">
                <tr>
                  <th className="border border-gray-500 px-4 py-2 text-left min-w-[250px]">
                    Report
                  </th>

                  <th className="border border-gray-500 px-4 py-2 text-center min-w-[130px]">
                    Category
                  </th>

                  <th className="border border-gray-500 px-4 py-2 text-center min-w-[120px]">
                    Priority
                  </th>

                  <th className="border border-gray-500 px-4 py-2 text-center min-w-[130px]">
                    Status
                  </th>

                  <th className="border border-gray-500 px-4 py-2 text-center min-w-[120px]">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredReports.map((report) => (
                  <tr
                    key={report.id}
                    className="text-white border-gray-500"
                  >
                    <td className="border border-gray-500 px-4 py-2 max-w-[300px]">
                      <p className="truncate">
                        {report.title}
                      </p>
                    </td>

                    <td className="text-center border border-gray-500 px-4 py-2">
                      {report.category}
                    </td>

                    <td className="text-center border border-gray-500 px-4 py-2">
                      {report.priority}
                    </td>

                    <td className="text-center border border-gray-500 px-4 py-2">
                      {report.status}
                    </td>

                    <td className="border border-gray-500 px-4 py-2">
                      <div className="flex justify-center">
                        <Dialog>
                          <DialogTrigger asChild>
                            <button className="bg-blue-600 text-white px-4 py-1 rounded">
                              View
                            </button>
                          </DialogTrigger>
                          <DialogContent
                            className="
    w-[95vw]
    max-w-4xl
    max-h-[95vh]
    overflow-hidden
    p-4 md:p-6
  "
                          >
                            <DialogHeader className="shrink-0">
                              <DialogTitle className="text-lg md:text-xl">
                                {report.title}
                              </DialogTitle>

                              <p className="text-sm">
                                Report Details
                              </p>
                            </DialogHeader>

                            {/* Scrollable dialog content */}
                            <div className="overflow-y-auto max-h-[calc(95vh-100px)] pr-1 space-y-3">

                              {/* Image + Report Information */}
                              <div className="flex flex-col sm:flex-row gap-4">

                                {/* Report Image */}
                                <img
                                  src={report.image_url}
                                  alt={report.title}
                                  onClick={() => {
                                    setOpenPreview(true);
                                    setImagePreview(report.image_url);
                                  }}
                                  className="
          w-full
          sm:w-52
          h-48
          sm:h-52
          object-cover
          rounded-lg
          cursor-pointer
          shrink-0
        "
                                />

                                {/* Report Info */}
                                <div
                                  className="
          bg-gray-800/60
          border-2
          w-full
          rounded-lg
          border-gray-700/60
          flex flex-col
        "
                                >

                                  {/* Category */}
                                  <div className="p-2 md:p-3">
                                    <p className="opacity-70 text-sm md:text-base">
                                      Category
                                    </p>

                                    <p className="font-bold text-sm md:text-base">
                                      {report.category}
                                    </p>
                                  </div>

                                  {/* Status */}
                                  <div className="p-2 md:p-3 flex justify-between items-center gap-3">
                                    <p className="opacity-70 text-sm md:text-base">
                                      Status
                                    </p>

                                    <select
                                      value={updateStatus || report.status}
                                      onChange={(e) => {
                                        setUpdateStatus(e.target.value);
                                      }}
                                      className="
              border-2
              border-gray-500
              rounded-lg
              shadow-lg
              w-28
              h-9
              text-white
              bg-gray-700
              text-sm
            "
                                    >
                                      <option value="">Status</option>

                                      <option
                                        className="bg-gray-700"
                                        value="Pending"
                                      >
                                        Pending
                                      </option>

                                      <option
                                        className="bg-gray-700"
                                        value="In Progress"
                                      >
                                        In Progress
                                      </option>

                                      <option
                                        className="bg-gray-700"
                                        value="Resolved"
                                      >
                                        Resolved
                                      </option>
                                    </select>
                                  </div>

                                  {/* Priority */}
                                  <div className="p-2 md:p-3 flex justify-between items-center">
                                    <p className="opacity-70 text-sm md:text-base">
                                      Priority
                                    </p>

                                    <Badge className="bg-red-800 text-red-500 w-27 h-8 flex justify-center">
                                      <p className="text-extrabold text-center text-sm">
                                        {report.priority}
                                      </p>
                                    </Badge>
                                  </div>

                                  {/* Location + Update */}
                                  <div
                                    className="
            flex
            flex-col
            sm:flex-row
            sm:items-center
            sm:justify-between
            gap-3
            p-2 md:p-3
          "
                                  >

                                    <div className="flex items-start gap-1 min-w-0">
                                      <LocationPinIcon
                                        style={{
                                          fontSize: "17px",
                                          color: "red",
                                          flexShrink: 0
                                        }}
                                      />

                                      <p className="text-sm break-words">
                                        {report.address}
                                      </p>
                                    </div>

                                    {report.status !== "Resolved" && (
                                      <Button
                                        className="bg-blue-600 w-27 text-white shrink-0"
                                        disabled={loading}
                                        onClick={() => handleUpdateStatus(report.id)}
                                      >
                                        {loading ? (
                                          <BeatLoader
                                            color="#000"
                                            size={10}
                                          />
                                        ) : (
                                          "Update"
                                        )}
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Description */}
                              <div>
                                <div
                                  className="
          w-full
          border-2
          p-3
          border-blue-700/60
          bg-blue-950/40
          rounded-lg
        "
                                >
                                  <div className="flex items-center gap-3">
                                    <FileText
                                      size={17}
                                      className="text-blue-400 shrink-0"
                                    />

                                    <p className="text-blue-100 font-semibold text-sm md:text-base">
                                      Description
                                    </p>
                                  </div>

                                  <p className="text-sm text-gray-200 mt-1 break-words">
                                    {report.description}
                                  </p>
                                </div>
                              </div>

                              {/* AI Summary */}
                              {report.ai_summary && (
                                <div
                                  className="
          w-full
          border-2
          p-3
          border-violet-700/60
          bg-violet-950/40
          rounded-lg
        "
                                >
                                  <div className="flex items-center gap-3">
                                    <Sparkles
                                      className="text-violet-400 shrink-0"
                                      size={17}
                                    />

                                    <p className="text-sm md:text-base font-semibold text-violet-100">
                                      AI Summary
                                    </p>
                                  </div>

                                  <p className="text-sm text-gray-200 mt-1 break-words">
                                    {report.ai_summary}
                                  </p>
                                </div>
                              )}

                              {/* Location Map */}
                              <div>
                                <p className="opacity-70 text-sm md:text-base mb-1">
                                  Location
                                </p>

                                <div className="w-full border p-2 border-gray-700 rounded-lg overflow-hidden">
                                  <MapComponent
                                    lat={report.latitude}
                                    long={report.longitude}
                                  />
                                </div>
                              </div>

                              {/* Reporter + Date */}
                              <div
                                className="
        flex
        flex-col
        sm:flex-row
        sm:justify-between
        gap-2
      "
                              >

                                {/* Reporter */}
                                <div className="flex items-center gap-2 min-w-0">
                                  <p className="opacity-70 text-sm md:text-base shrink-0">
                                    Reporter
                                  </p>

                                  <div className="max-w-full border p-2 border-gray-700 rounded-lg">
                                    <p className="text-sm font-semibold truncate">
                                      {report.full_name}
                                    </p>
                                  </div>
                                </div>

                                {/* Reported At */}
                                <div className="flex items-center gap-2 min-w-0">
                                  <p className="opacity-70 text-sm md:text-base shrink-0">
                                    Reported at
                                  </p>

                                  <div className="max-w-full border p-2 border-gray-700 rounded-lg">
                                    <p className="text-sm font-semibold">
                                      {report.created_at.split("T")[0]}
                                    </p>
                                  </div>
                                </div>

                              </div>

                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

      </div>
    </div>
  )
}

export default AdminDashboard