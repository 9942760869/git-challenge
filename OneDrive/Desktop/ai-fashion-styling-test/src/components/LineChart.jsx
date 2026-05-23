import {
    LineChart as ReLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import "./Chart.css";

const data = [
    { name: "May 17", revenue: 20000 },
    { name: "May 24", revenue: 40000 },
    { name: "May 31", revenue: 30000 },
    { name: "Jun 7", revenue: 45000 },
    { name: "Jun 14", revenue: 55000 },
];

function LineChart() {
    return (
        <div className="chart-box">

            <h3>Sales Overview</h3>

            <ResponsiveContainer width="100%" height={220}>

                <ReLineChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="name" />

                    <YAxis />

                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#4f46e5"
                        strokeWidth={2}
                    />

                </ReLineChart>

            </ResponsiveContainer>

        </div>
    );
}

export default LineChart;