import React from 'react'
import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '@/lib/axios'
const AnalyticsPriority = () => {
    const [data, setData] = useState([]);
    const COLORS = [
        "#0088FE", // Blue
        "#00C49F", // Green
        "#FFBB28", // Yellow
        "#FF8042", // Orange
        "#AF19FF", // Purple
        "#FF4560", // Red
    ];
    useEffect(() => {
        const fetchReports = async () => {
            const response = await api.get('/analytics/priority');
            console.log(response.data);
            const formatted = response.data.data.map((r,index) => (
                {
                    name: r.priority,
                    value: Number(r.total),
                    fill:COLORS[index%COLORS.length],
                }
            ))
            setData(formatted)
        }
        fetchReports();
    }, [])
    return (
        <div className='w-full h-[370px]'>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    layout="vertical"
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
                        type="number"
                        stroke="#fff"
                        axisLine={{stroke:"white"}}
                        tickLine={{stroke:"white"}}
                        tick={{fill:"white",fontSize:14}}
                    />
                    <YAxis 
                       type="category"
                       dataKey="name" 
                       width={90}
                       stroke="#fff" 
                       axisLine={{stroke:"white"}}
                       tickLine={{stroke:"white"}}
                       tick={{fill:"white",fontSize:14}}
                    />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" name='Report' fill="#8884d8" radius={[10, 10, 0, 0]} />

                    
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default AnalyticsPriority