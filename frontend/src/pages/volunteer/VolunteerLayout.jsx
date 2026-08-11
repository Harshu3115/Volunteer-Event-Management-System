import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";

function VolunteerLayout() {

    const profile = JSON.parse(localStorage.getItem("user")) || {};
    const notifications = [];

    return (
        <div className="d-flex min-vh-100">

            <Sidebar />

            <div className="flex-grow-1">

                <Header
                    profile={profile}
                    notifications={notifications}
                />

                <Outlet />

            </div>

        </div>
    );
}

export default VolunteerLayout;