import React from 'react'
import { useState, useEffect } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import api from '@/lib/axios';
const AnalyticsCategory = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        const fetchReports = async () => {
            const response = await api.get('/analytics/category');

            const formatted = response.data.data.map(r => (
                {
                    name: r.category,
                    value: Number(r.total),
                }
            ))
            setData(formatted);
        }
        fetchReports();
    }, [])
    return (
        <div className='w-full md:h-[370px] h-[340px] '>
            <div className="w-full h-[340px] md:h-[370px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{
                            top: 20,
                            right: 10,
                            left: 0,
                            bottom: 35,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis
                            dataKey="name"
                            stroke="#fff"
                            axisLine={{ stroke: "white" }}
                            tickLine={{ stroke: "white" }}
                            tick={{
                                fill: "white",
                                fontSize: 11,
                            }}
                            interval={0}
                            angle={-25}
                            textAnchor="end"
                        />

                        <YAxis
                            width={40}
                            stroke="#fff"
                            axisLine={{ stroke: "white" }}
                            tickLine={{ stroke: "white" }}
                            tick={{
                                fill: "white",
                                fontSize: 11,
                            }}
                        />

                        <Tooltip />

                        <Legend />

                        <Bar
                            dataKey="value"
                            name="Reports"
                            fill="#8884d8"
                            radius={[10, 10, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default AnalyticsCategory