import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  UserPlus,
  CloudSun,
  Settings,
  LogOut,
  BookOpen,
  CalendarCheck,
  Wallet,
} from "lucide-react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { name: "Dashboard", path: "/", icon: LayoutDashboard },
    ],
  },
  {
  title: "MANAGEMENT",
  items: [
    { name: "Students", path: "/students", icon: Users },
    { name: "Add Student", path: "/students?add=true", icon: UserPlus },
    { name: "Courses", path: "/courses", icon: BookOpen },
    { name: "Attendance", path: "/attendance", icon: CalendarCheck },
    { name: "Fees & Payments", path: "/fees", icon: Wallet },
  ],
},
  {
    title: "OTHERS",
    items: [
      { name: "Weather", path: "/weather", icon: CloudSun },
      { name: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[260px] flex-col bg-gradient-to-b from-[#244B3D] via-[#2D5C49] to-[#193A30] px-5 py-7 text-white">

      {/* Logo */}
      <div className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
          <GraduationCap size={25} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-wide">EduManage</h1>
          <p className="text-[9px] font-medium tracking-[2px] text-green-100/70">
            STUDENT PORTAL
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-8">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[2px] text-green-100/50">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-white text-[#244B3D] shadow-lg"
                          : "text-green-50/80 hover:bg-white/10 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={19} strokeWidth={2} />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile */}
      <div className="border-t border-white/15 pt-5">
        <div className="mb-5 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2EC] text-sm font-bold text-[#315B4B]">
            FB
          </div>

          <div>
            <p className="text-sm font-semibold">Fathima Basheer</p>
            <p className="text-xs text-green-100/60">Administrator</p>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-green-50/75 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}