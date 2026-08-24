import React, { useEffect, useState } from 'react'
import { Legend, Pie, PieChart, ResponsiveContainer, Tooltip} from 'recharts';
import api from '@/lib/axios';

const AnalyticsStatus = () => {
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
            const response = await api.get('/analytics/status');
            
            const formatted = response.data.data.map((r, index) => (
                {
                    name: r.status,
                    value:Number( r.total),
                    fill: COLORS[index % COLORS.length],
                }
            ))
            
            setData(formatted);
        }
        fetchReports()
    }, [])
    return (
        <div>
            <ResponsiveContainer width="100%" height={340} >
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                     >

                    </Pie>

                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}

export default AnalyticsStatus