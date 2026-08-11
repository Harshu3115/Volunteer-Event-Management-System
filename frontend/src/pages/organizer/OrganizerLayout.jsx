import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar";


export default function OrganizerLayout() {

    return (

        <div className="d-flex">

            <Sidebar />

            <div className="flex-grow-1">

                <Outlet />

            </div>

        </div>

    );

}