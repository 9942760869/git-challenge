import "./StatCard.css";

function StatCard({ title, value, growth, icon, color }) {
    return (
        <div className="stat-card">

            <div className="stat-top">

                <div>
                    <h4>{title}</h4>
                    <h2>{value}</h2>
                </div>

                <div
                    className="stat-icon"
                    style={{ backgroundColor: `${color}20`, color: color }}
                >
                    {icon}
                </div>

            </div>

            <p>{growth}</p>

        </div>
    );
}

export default StatCard;