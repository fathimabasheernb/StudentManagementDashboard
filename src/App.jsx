import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Weather from "./pages/Weather";
import Settings from "./pages/Settings";
import StudentDetails from "./pages/StudentDetails";
import Attendance from "./pages/Attendance";
import Fees from "./pages/Fees";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <main className="app-main">
          <Header />

          <div className="dashboard-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />

              {/* Students */}
              <Route path="/students" element={<Students />} />
              <Route path="/students/:id" element={<StudentDetails />} />

              {/* Courses */}
              <Route path="/courses" element={<Courses />} />
              <Route path="/courses/:id" element={<CourseDetails />} />

              {/* Other Modules */}
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/fees" element={<Fees />} />
              <Route path="/weather" element={<Weather />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;