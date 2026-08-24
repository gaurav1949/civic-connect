import React from 'react'
import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
const AnalyticsMonthly = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        const fetchReports = async () => {
            const response = await api.get('/analytics/monthly');
            console.log(response.data);
            const formatted = response.data.data.map(r => (
                {
                    name: r.month,
                    value: Number(r.total),
                }
            ))
            setData(formatted)
        }
        fetchReports();
    }, [])
    return (
        <div className='w-full h-[370px]'>
            <ResponsiveContainer width="100%" height="100%" >
                <LineChart
                    responsive
                    data={data}
                    margin={{
                        top: 20,
                        right: 20,
                        left: 20,
                        bottom: 30,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                        dataKey="name"
                        stroke="white"
                        tick={{ fill: "white", fontSize: 14 }}
                    />
                    <YAxis
                        width={90}
                        stroke="white"
                        tick={{ fill: "white", fontSize: 14 }}
                    />
                    <Tooltip
                        
                        contentStyle={{
                            backgroundColor: '#1f2937',
                            borderColor: '1px solid #4b5563',
                        }}
                    />
                    

                    <Line
                        type="monotone"
                        dataKey="value"
                        name='Report'
                        stroke="#8884d8"
                        strokeWidth={3}
                        dot={{
                            r:5,
                            fill: '#8884d8',
                        }}
                        activeDot={{ r:7}}
                    />

                </LineChart>

            </ResponsiveContainer>
        </div>
    )
}

export default AnalyticsMonthly