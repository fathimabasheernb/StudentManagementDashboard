import { useLocation } from "react-router-dom";
import {
  Search,
  Bell,
  ChevronRight,
} from "lucide-react";

export default function Header() {
  const location = useLocation();

  const getPageTitle = () => {
    if (location.pathname === "/") return "Dashboard";
    if (location.pathname === "/students") return "Students";
    if (location.pathname === "/courses") return "Courses";
    if (location.pathname === "/weather") return "Weather";
    if (location.pathname === "/settings") return "Settings";

    return "Dashboard";
  };

  const pageTitle = getPageTitle();

  return (
    <header className="sticky top-0 z-30 flex h-[85px] w-full items-center justify-between border-b border-[#E8EEE9] bg-white/90 px-8 backdrop-blur-xl">

      {/* Page Title */}
      <div>
        <div className="mb-1 flex items-center gap-2 text-xs text-gray-400">
          <span>Pages</span>
          <ChevronRight size={13} />
          <span className="font-medium text-[#477D68]">
            {pageTitle}
          </span>
        </div>

        <h1 className="text-xl font-bold text-[#28352E]">
          {pageTitle}
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="hidden items-center gap-3 rounded-xl border border-[#E8EEE9] bg-[#F7F8F4] px-4 py-2.5 md:flex">
          <Search size={18} className="text-[#789184]" />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-40 bg-transparent text-sm text-[#28352E] outline-none placeholder:text-gray-400 lg:w-52"
          />

          <span className="rounded-md border border-gray-200 bg-white px-2 py-1 text-[10px] text-gray-400">
            ⌘ K
          </span>
        </div>

        {/* Notifications */}
        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EEE9] bg-white text-[#477D68] transition hover:bg-[#EAF2EC]">
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#D68B75]"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-[#E8EEE9] pl-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2EC] text-sm font-bold text-[#315B4B]">
            FB
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-[#28352E]">
              Fathima Basheer
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}