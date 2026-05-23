import "./Sidebar.css";

import { useNavigate } from "react-router-dom";

function Sidebar() {
    const navigate = useNavigate();

    return (
        <div className="sidebar">

            <div className="logo-section">

                

                <h2 className="logo-text">Admin Panel</h2>

            </div>

            <ul className="menu">

                <li onClick={() => navigate("/Dashboard")}>📊 Dashboard</li>

                <li onClick={() => navigate("/users")}>
                    👤 Users
                </li>

                <li>🏷️ Brands</li>

                <li>📈 Analytics</li>

                <li>🛍️ Orders</li>

                <li>📄 Reports</li>

                <li>⚙️ Settings</li>

                <li>📋 Logs</li>

            </ul>
            <div
                className="logout-btn"
                onClick={() => navigate("/")}
            >
                ⎋ Logout
            </div>
        </div>

    );
}

export default Sidebar;