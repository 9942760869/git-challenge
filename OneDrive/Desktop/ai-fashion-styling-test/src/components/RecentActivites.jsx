import "./RecentActivites.css";

function RecentActivities() {
    return (
        <div className="recent-activities">

            <div className="activities-header">
                <h2>Recent Activities</h2>
                <span>View all</span>
            </div>

            <div className="activity-item">
                <p>• Brand "Nike" was onboarded</p>
                <span>2 mins ago</span>
            </div>

            <div className="activity-item">
                <p>• User "Adidas" registered</p>
                <span>19 mins ago</span>
            </div>

            <div className="activity-item">
                <p>• Order #82200 was placed</p>
                <span>1 hour ago</span>
            </div>

        </div>
    );
}

export default RecentActivities;