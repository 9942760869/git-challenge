import {
    PieChart as RePieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import "./Chart.css";

const data = [
    { name: "Nike", value: 28 },
    { name: "Adidas", value: 22 },
    { name: "Puma", value: 18 },
    { name: "Apple", value: 15 },
];

const COLORS = ["#4f46e5", "#8b5cf6", "#06b6d4", "#f59e0b"];

function PieChart() {
    return (
        <div className="chart-box">

            <h3>Top Brands</h3>

            <ResponsiveContainer width="100%" height={220}>

                <RePieChart>

                    <Pie
                        data={data}
                        dataKey="value"
                        outerRadius={75}
                        fill="#8884d8"
                        label
                    >

                        {data.map((entry, index) => (

                            <Cell
                                key={index}
                                fill={COLORS[index % COLORS.length]}
                            />

                        ))}

                    </Pie>

                    <Tooltip />

                </RePieChart>

            </ResponsiveContainer>

        </div>
    );
}

export default PieChart;