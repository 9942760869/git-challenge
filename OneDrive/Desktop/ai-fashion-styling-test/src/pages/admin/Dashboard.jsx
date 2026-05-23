import Sidebar from "../../components/Sidebar";
import StatCard from "../../components/StatCard";
import LineChart from "../../components/LineChart";
import PieChart from "../../components/PieChart";
import RecentUsers from "../../components/RecentUsers";
import RecentActivites from "../../components/RecentActivites";



import "./Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard">


            <Sidebar />


            <div className="dashboard-content">


                <div className="top-bar">

                    <div className="search-box">
                        <input type="text" placeholder="Search here..." />
                    </div>

                    <div className="admin-profile">

                        <div className="notification">
                            🔔
                        </div>

                        <img
                            src="https://i.pravatar.cc/150?img=12"
                            alt="admin"
                        />

                        <div>
                            <h3>Admin User</h3>
                            <p>Super Admin</p>
                        </div>

                    </div>

                </div>


                <div className="welcome-section">
                    <h1>Welcome back, Admin! 👋</h1>
                    <p>Here's what's happening in your system today.</p>
                </div>

                <div className="stats-container">

                    <StatCard
                        title="Total Users"
                        value="12,450"
                        growth="+12.5% from last month"
                        icon="👥"
                        color="#4f46e5"
                    />

                    <StatCard
                        title="Total Brands"
                        value="320"
                        growth="+8.2% from last month"
                        icon="🛡️"
                        color="#8b5cf6"
                    />

                    <StatCard
                        title="Total Orders"
                        value="8,756"
                        growth="+15.3% from last month"
                        icon="🛒"
                        color="#3b82f6"
                    />

                    <StatCard
                        title="Total Revenue"
                        value="$1.45M"
                        growth="+18.7% from last month"
                        icon="💲"
                        color="#10b981"
                    />

                </div>


                <div className="charts-section">

                    <LineChart />

                    <PieChart />

                </div>

                <div className="bottom-section">

                    <RecentUsers />

                    <RecentActivites />

                </div>

            </div>

        </div>
    );
}

export default Dashboard;