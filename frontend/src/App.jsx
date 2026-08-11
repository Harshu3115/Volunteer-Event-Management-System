import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";


import OrganizerDashboard from "./pages/organizer/Dashboard";
import VolunteerDashboard from "./pages/volunteer/Dashboard";
import EventList from "./pages/organizer/EventList";
import AddEvent from "./pages/organizer/AddEvent";
import EventDetails from "./pages/organizer/EventDetails";
import VolunteerList from "./pages/organizer/VolunteerList";
import Profile from "./pages/organizer/Profile";
import Reports from "./pages/organizer/Reports";
import OrganizerLayout from "./pages/organizer/OrganizerLayout";
import VolunteerEventList from "./pages/volunteer/VolunteerEventList";
import MyRegistrations from "./pages/volunteer/MyRegistrations";
import VolunteerEventDetails from "./pages/volunteer/VolunteerEventDetails";
import VolunteerLayout from "./pages/volunteer/VolunteerLayout";
import Feedback from "./pages/organizer/Feedback";
import VerifyOtp from "./pages/auth/VerifyOtp";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/register" element={<Register />} />
                <Route
                    path="/verify-otp"
                    element={<VerifyOtp />}
                />

                {/* Organizer */}

                <Route path="/organizer" element={<OrganizerLayout />}>

                    <Route path="dashboard" element={<OrganizerDashboard />} />
                    <Route path="events" element={<EventList />} />
                    <Route path="events/add" element={<AddEvent />} />
                    <Route path="events/edit/:id" element={<AddEvent />} />
                    <Route path="events/view/:id" element={<EventDetails />} />
                    <Route path="volunteers" element={<VolunteerList />} />
                    <Route path="reports" element={<Reports />} />
                    <Route
                        path="feedback"
                        element={<Feedback />}
                    />
                    <Route path="profile" element={<Profile />} />

                </Route>

                <Route path="/volunteer" element={<VolunteerLayout />}>

                    <Route path="dashboard" element={<VolunteerDashboard />} />

                    <Route path="events" element={<VolunteerEventList />} />

                    <Route path="events/:id" element={<VolunteerEventDetails />} />

                    <Route path="registrations" element={<MyRegistrations />} />

                    <Route path="profile" element={<Profile />} />

                </Route>

            </Routes>

        </BrowserRouter>

    );

}

export default App;