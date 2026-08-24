import React from 'react'
import AdminNavigation from '@/components/AdminNavigation'
import { Card } from '@/components/ui/card'
import AnalyticsCategory from '@/components/AnalyticsCategory'
import AnalyticsStatus from '@/components/AnalyticsStatus'
import AnalyticsPriority from '@/components/AnalyticsPriority'
import AnalyticsMonthly from '@/components/AnalyticsMonthly'
const Analytics = () => {
  return (
    <div className='bg-slate-950 min-h-screen flex flex-col space-y-10'>
      <AdminNavigation />
      <div>
        <div className='w-full max-w-6xl px-6 mx-auto'>
          <div className='flex justify-start items-center'>
            <div className='flex flex-col'>
              <h1 className='text-white text-3xl font-bold'>Analytics</h1>
              <h2 className='text-white opacity-70'>Detailed Analysis of Citizen reports</h2>
            </div>
          </div>
        </div>

        <div className='flex justify-center items-center'>
          <Card className="rounded-lg shadow-lg w-full max-w-6xl grid md:grid-cols-2 grid-cols-1 gap-6 p-4 border border-none ">
            <div className='text-white border-2 border-gray-700  shadow-lg rounded-lg h-96 p-2'>
               <h1 className='text-white text-xl font-semibold'>Reports By Category</h1>
               <AnalyticsCategory />
            </div>
            <div className='text-white border-2 border-gray-700 shadow-lg rounded-lg h-96 p-2'>
              <h1 className='text-white text-xl font-semibold'>Reports By Status</h1>
              <AnalyticsStatus />
            </div>
            <div className='text-white  border-2 border-gray-700 shadow-lg  rounded-lg h-96 p-2'>
              <h1 className='text-white text-xl font-semibold'>Reports By priority</h1>
              <AnalyticsPriority />
            </div>
            <div className='text-white  border-2 border-gray-700 shadow-lg  rounded-lg h-96 p-2'>
              <h1 className='text-white text-xl font-semibold'>Monthly reports</h1>
              <AnalyticsMonthly />
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Analytics