import {NavLink} from "react-router-dom";
import '../styles/SideBar.css'

const SideBar = () => {
    return (
        <aside className="admin-sidebar">
            <nav className="admin-sidebar-nav">
                <NavLink className="admin-sidebar-link" to="/admin/orders">
                    All orders
                </NavLink>
                <NavLink className="admin-sidebar-link" to="/admin/product">
                    Add features
                </NavLink>
                <NavLink className="admin-sidebar-link" to="/admin/analytics">
                    Analytics
                </NavLink>
            </nav>
        </aside>
    )
}

export default SideBar;