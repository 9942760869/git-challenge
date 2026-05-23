import "./Header.css";

function Header() {
    return (
        <div className="header">
            <input type="text" placeholder="Search here..." />

            <div className="admin-profile">
                <h4>Admin User</h4>
                <p>Super Admin</p>
            </div>
        </div>
    );
}

export default Header;