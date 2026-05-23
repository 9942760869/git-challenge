import "./RecentUsers.css";

function RecentUsers() {
    return (
        <div className="recent-users">

            <div className="users-header">
                <h2>Recent Users</h2>
                <span>View all</span>
            </div>

            <div className="user-item">
                <div className="user-info">
                    <h3>Jane Cooper</h3>
                    <p>jane@example.com</p>
                </div>

                <div className="user-date">
                    May 17, 2025
                </div>
            </div>

            <div className="user-item">
                <div className="user-info">
                    <h3>Cody Fisher</h3>
                    <p>cody@example.com</p>
                </div>

                <div className="user-date">
                    May 16, 2025
                </div>
            </div>

            <div className="user-item">
                <div className="user-info">
                    <h3>Esther Howard</h3>
                    <p>esther@example.com</p>
                </div>

                <div className="user-date">
                    May 15, 2025
                </div>
            </div>

        </div>
    );
}

export default RecentUsers;