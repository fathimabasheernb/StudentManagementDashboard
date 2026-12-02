import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Users,
  UserRound,
  UserRoundCheck,
  UserPlus,
  TrendingUp,
  ArrowUpRight,
  CloudSun,
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
  Wind,
  Droplets,
  MoreHorizontal,
  CalendarDays,
  RefreshCw,
  MapPin,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ==========================================
// WEATHER ICON INFORMATION
// ==========================================

const weatherInfo = (code) => {
  if (code === 0) return { label: "Clear Sky", icon: Sun };

  if ([1, 2].includes(code))
    return { label: "Partly Cloudy", icon: CloudSun };

  if (code === 3)
    return { label: "Overcast", icon: Cloud };

  if ([45, 48].includes(code))
    return { label: "Foggy", icon: CloudFog };

  if ([51, 53, 55, 56, 57].includes(code))
    return { label: "Drizzle", icon: CloudRain };

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
    return { label: "Rainy", icon: CloudRain };

  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { label: "Snowy", icon: CloudSnow };

  if ([95, 96, 99].includes(code))
    return { label: "Thunderstorm", icon: CloudLightning };

  return { label: "Cloudy", icon: Cloud };
};

// ==========================================
// ENROLLMENT CHART DATA
// ==========================================

const enrollmentData = [
  { month: "Jan", students: 1200 },
  { month: "Feb", students: 1450 },
  { month: "Mar", students: 1380 },
  { month: "Apr", students: 1650 },
  { month: "May", students: 1780 },
  { month: "Jun", students: 1950 },
  { month: "Jul", students: 1850 },
  { month: "Aug", students: 2150 },
  { month: "Sep", students: 2250 },
  { month: "Oct", students: 2450 },
];

// ==========================================
// REUSABLE STATISTICS CARD
// ==========================================

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="dashboard-card group rounded-2xl border border-[#E8EEE8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#477D68]/10">

      <div className="flex items-center justify-between">

        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: item.background,
            color: item.color,
          }}
        >
          <Icon size={23} strokeWidth={2} />
        </div>

        <button className="rounded-lg p-2 text-[#A0AAA2] transition hover:bg-[#F0F5F0]">
          <MoreHorizontal size={20} />
        </button>

      </div>

      <p className="mt-5 text-sm font-medium text-[#858F88]">
        {item.title}
      </p>

      <div className="mt-2 flex flex-wrap items-end justify-between gap-2">

        <h3 className="text-3xl font-extrabold tracking-tight text-[#28352E]">
          {item.value}
        </h3>

        <span className="flex items-center gap-1 rounded-full bg-[#EAF5EE] px-2 py-1 text-[11px] font-bold text-[#32966F]">
          <TrendingUp size={12} />
          {item.change}
        </span>

      </div>

      <p className="mt-2 text-[11px] text-[#A0AAA2]">
        {item.description}
      </p>

    </div>
  );
}

// ==========================================
// MAIN DASHBOARD
// ==========================================

export default function Dashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  // ==========================================
  // LOAD STUDENT AND COURSE DATA
  // ==========================================

  useEffect(() => {
    const loadDashboardData = () => {
      try {
        const savedStudents = JSON.parse(
          localStorage.getItem("edumanage_students") || "[]"
        );

        const savedCourses = JSON.parse(
          localStorage.getItem("edumanage_courses") || "[]"
        );

        setStudents(
          Array.isArray(savedStudents) ? savedStudents : []
        );

        setCourses(
          Array.isArray(savedCourses) ? savedCourses : []
        );
      } catch (error) {
        console.error("Dashboard data loading error:", error);
      }
    };

    loadDashboardData();

    window.addEventListener("storage", loadDashboardData);

    return () => {
      window.removeEventListener("storage", loadDashboardData);
    };
  }, []);

  // ==========================================
  // LIVE WEATHER API
  // ==========================================

  const fetchWeather = async (cityName = "Kozhikode") => {
    setWeatherLoading(true);
    setWeatherError("");

    try {
      // STEP 1: GET CITY COORDINATES

      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cityName
        )}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error("Unable to search for the city.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results?.length) {
        throw new Error("City not found.");
      }

      const place = geoData.results[0];

      // STEP 2: GET WEATHER INFORMATION

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`
      );

      if (!weatherResponse.ok) {
        throw new Error("Unable to load weather information.");
      }

      const weatherData = await weatherResponse.json();

      setWeather({
        city: place.name,
        country: place.country,
        current: weatherData.current,
        daily: weatherData.daily,
      });

    } catch (error) {
      console.error("Weather loading error:", error);

      setWeatherError(
        error.message || "Unable to load weather."
      );
    } finally {
      setWeatherLoading(false);
    }
  };

  // LOAD DEFAULT WEATHER

  useEffect(() => {
    fetchWeather("Kozhikode");
  }, []);

  // ==========================================
  // STUDENT STATISTICS
  // ==========================================

  const totalStudents = students.length;

  const maleCount = students.filter(
    (student) => student.gender?.toLowerCase() === "male"
  ).length;

  const femaleCount = students.filter(
    (student) => student.gender?.toLowerCase() === "female"
  ).length;

  const genderData = [
    {
      name: "Male",
      value: totalStudents
        ? Math.round((maleCount / totalStudents) * 100)
        : 0,
      color: "#477D68",
    },
    {
      name: "Female",
      value: totalStudents
        ? Math.round((femaleCount / totalStudents) * 100)
        : 0,
      color: "#B7CDBB",
    },
  ];

  // ==========================================
  // RECENT STUDENTS
  // ==========================================

  const recentStudents = useMemo(() => {
    return [...students].reverse().slice(0, 4).map((student) => ({
      ...student,
      initials: (student.name || "NA")
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    }));
  }, [students]);

  // ==========================================
  // DASHBOARD STATISTICS
  // ==========================================

  const stats = [
    {
      title: "Total Students",
      value: totalStudents.toLocaleString(),
      change: "Live",
      description: "Registered students",
      icon: Users,
      color: "#477D68",
      background: "#EAF2EC",
    },
    {
      title: "Male Students",
      value: maleCount.toLocaleString(),
      change: "Live",
      description: "Male registrations",
      icon: UserRound,
      color: "#5687A0",
      background: "#EAF3F7",
    },
    {
      title: "Female Students",
      value: femaleCount.toLocaleString(),
      change: "Live",
      description: "Female registrations",
      icon: UserRoundCheck,
      color: "#B47B91",
      background: "#F8EDF1",
    },
    {
      title: "Total Courses",
      value: courses.length.toLocaleString(),
      change: "Live",
      description: "Available courses",
      icon: UserPlus,
      color: "#32966F",
      background: "#E6F4EC",
    },
  ];

  // ==========================================
  // WEATHER DISPLAY DATA
  // ==========================================

  const current = weather?.current;

  const currentInfo = current
    ? weatherInfo(current.weather_code)
    : null;

  const CurrentWeatherIcon = currentInfo?.icon || CloudSun;

  const today = weather?.daily;

  // ==========================================
  // CURRENT DATE
  // ==========================================

  const todayDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // ==========================================
  // DASHBOARD UI
  // ==========================================

  return (
    <div className="space-y-7">

      {/* WELCOME BANNER */}

      <section className="relative min-h-[210px] overflow-hidden rounded-3xl bg-gradient-to-r from-[#244B3D] via-[#477D68] to-[#83A991] p-7 text-white shadow-xl shadow-[#477D68]/15 md:p-9">

        <div className="relative z-10 max-w-xl">

          <p className="mb-2 text-sm font-medium text-[#DDEBE0]">
            {todayDate}
          </p>

          <h1 className="text-2xl font-extrabold tracking-tight md:text-3xl">
            Welcome back, Fathima! 👋
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-[#E0EBE2]">
            Here's what's happening with your students today.
            Keep track of progress and manage everything in one place.
          </p>

          <button
            onClick={() => navigate("/students")}
            className="mt-6 flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#315B4B] shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <CalendarDays size={17} />
            View Students
            <ArrowUpRight size={16} />
          </button>

        </div>

        <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />

        <div className="absolute -bottom-32 right-40 h-72 w-72 rounded-full border-[30px] border-white/10" />

        <div className="absolute right-12 top-12 hidden text-[110px] opacity-20 lg:block">
          🎓
        </div>

      </section>

      {/* STATISTICS */}

      <section>

        <div className="mb-4 flex items-center justify-between">

          <div>
            <h2 className="text-lg font-extrabold text-[#28352E]">
              Overview
            </h2>

            <p className="mt-1 text-xs text-[#858F88]">
              Your student statistics at a glance
            </p>
          </div>

          <button
            onClick={() => navigate("/students")}
            className="text-xs font-semibold text-[#477D68] transition hover:text-[#244B3D] hover:underline"
          >
            View details →
          </button>

        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => (
            <StatCard key={item.title} item={item} />
          ))}

        </div>

      </section>

      {/* ANALYTICS */}

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ENROLLMENT CHART */}

        <div className="dashboard-card rounded-2xl border border-[#E8EEE8] bg-white p-5 xl:col-span-2 md:p-6">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="text-base font-extrabold text-[#28352E]">
                Student Enrollment
              </h2>

              <p className="mt-1 text-xs text-[#858F88]">
                Student growth throughout the year
              </p>
            </div>

            <select className="rounded-xl border border-[#E8EEE8] bg-[#F7F8F4] px-3 py-2 text-xs font-semibold text-[#477D68] outline-none focus:ring-2 focus:ring-[#B7CDBB]">
              <option>2026</option>
              <option>2025</option>
            </select>

          </div>

          <div className="mt-7 h-[260px] w-full">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={enrollmentData}>

                <defs>
                  <linearGradient
                    id="studentGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#477D68"
                      stopOpacity={0.28}
                    />

                    <stop
                      offset="95%"
                      stopColor="#477D68"
                      stopOpacity={0.01}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#EDF1ED"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#929D94", fontSize: 11 }}
                  dy={12}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#929D94", fontSize: 11 }}
                  width={38}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid #E8EEE8",
                    fontSize: "12px",
                    boxShadow: "0 8px 25px rgba(36,75,61,0.08)",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#477D68"
                  strokeWidth={3}
                  fill="url(#studentGradient)"
                  activeDot={{
                    r: 6,
                    fill: "#315B4B",
                    strokeWidth: 0,
                  }}
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* GENDER DISTRIBUTION */}

        <div className="dashboard-card rounded-2xl border border-[#E8EEE8] bg-white p-5 md:p-6">

          <h2 className="text-base font-extrabold text-[#28352E]">
            Gender Distribution
          </h2>

          <p className="mt-1 text-xs text-[#858F88]">
            Student population by gender
          </p>

          <div className="relative mt-3 h-[210px]">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >

                  {genderData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

              <span className="text-3xl font-extrabold text-[#28352E]">
                {totalStudents.toLocaleString()}
              </span>

              <span className="text-[10px] text-[#858F88]">
                Total Students
              </span>

            </div>

          </div>

          <div className="mt-3 space-y-4">

            {genderData.map((item) => (

              <div
                key={item.name}
                className="flex items-center justify-between"
              >

                <div className="flex items-center gap-2">

                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />

                  <span className="text-xs font-medium text-[#68766C]">
                    {item.name}
                  </span>

                </div>

                <span className="text-sm font-bold text-[#28352E]">
                  {item.value}%
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* RECENT STUDENTS AND WEATHER */}

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* RECENT STUDENTS */}

        <div className="dashboard-card overflow-hidden rounded-2xl border border-[#E8EEE8] bg-white xl:col-span-2">

          <div className="flex items-center justify-between border-b border-[#EDF1ED] p-5 md:p-6">

            <div>
              <h2 className="text-base font-extrabold text-[#28352E]">
                Recent Students
              </h2>

              <p className="mt-1 text-xs text-[#858F88]">
                Latest student registrations
              </p>
            </div>

            <button
              onClick={() => navigate("/students")}
              className="rounded-xl bg-[#EAF2EC] px-4 py-2 text-xs font-bold text-[#315B4B] transition hover:bg-[#DDE9DF]"
            >
              View all
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[620px] text-left">

              <thead className="bg-[#F7F8F4]">

                <tr className="text-[10px] font-bold uppercase tracking-wider text-[#858F88]">

                  <th className="px-6 py-4">
                    Student
                  </th>

                  <th className="px-4 py-4">
                    Phone
                  </th>

                  <th className="px-4 py-4">
                    Age
                  </th>

                  <th className="px-4 py-4">
                    Gender
                  </th>

                </tr>

              </thead>

              <tbody>

                {recentStudents.length > 0 ? (

                  recentStudents.map((student, index) => (

                    <tr
                      key={student.id || student.email || index}
                      className="border-b border-[#F0F3EF] transition hover:bg-[#F7FAF7]"
                    >

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2EC] text-xs font-bold text-[#315B4B]">
                            {student.initials}
                          </div>

                          <div>

                            <p className="text-xs font-bold text-[#28352E]">
                              {student.name}
                            </p>

                            <p className="mt-1 text-[10px] text-[#929D94]">
                              {student.email}
                            </p>

                          </div>

                        </div>

                      </td>

                      <td className="px-4 py-4 text-xs text-[#68766C]">
                        {student.phone || "—"}
                      </td>

                      <td className="px-4 py-4 text-xs font-semibold text-[#68766C]">
                        {student.age || "—"}
                      </td>

                      <td className="px-4 py-4">

                        <span
                          className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                            student.gender?.toLowerCase() === "female"
                              ? "bg-[#F8EDF1] text-[#B47B91]"
                              : "bg-[#EAF3F7] text-[#5687A0]"
                          }`}
                        >
                          {student.gender || "—"}
                        </span>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-12 text-center"
                    >
                      <Users
                        size={32}
                        className="mx-auto mb-3 text-[#B7CDBB]"
                      />

                      <p className="text-sm font-semibold text-[#28352E]">
                        No students available
                      </p>

                      <p className="mt-1 text-xs text-[#858F88]">
                        Add students to see their information here.
                      </p>

                      <button
                        onClick={() => navigate("/students?add=true")}
                        className="mt-4 rounded-xl bg-[#315B4B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#244B3D]"
                      >
                        Add Student
                      </button>

                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* LIVE WEATHER WIDGET */}

        <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#244B3D] via-[#477D68] to-[#6D9B82] p-6 text-white shadow-lg shadow-[#477D68]/15">

          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[25px] border-white/10" />

          <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/5" />

          <div className="relative z-10">

            {/* WEATHER HEADER */}

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs font-medium tracking-wider text-[#DDEBE0]">
                  LIVE WEATHER
                </p>

                <h2 className="mt-2 text-lg font-bold">
                  {weather?.city || "Kozhikode"}, Kerala
                </h2>

              </div>

              <button
                onClick={() => fetchWeather(weather?.city || "Kozhikode")}
                disabled={weatherLoading}
                className="rounded-xl bg-white/10 p-2 transition hover:bg-white/20 disabled:opacity-50"
                title="Refresh weather"
              >
                <RefreshCw
                  size={17}
                  className={weatherLoading ? "animate-spin" : ""}
                />
              </button>

            </div>

            {/* WEATHER LOADING */}

            {weatherLoading && !weather && (

              <div className="flex min-h-[210px] flex-col items-center justify-center gap-3">
                <RefreshCw size={28} className="animate-spin" />

                <p className="text-sm text-[#DDEBE0]">
                  Loading live weather...
                </p>
              </div>

            )}

            {/* WEATHER ERROR */}

            {weatherError && !weather && (

              <div className="flex min-h-[210px] flex-col items-center justify-center text-center">

                <CloudSun size={38} className="mb-3 text-[#E5D9A9]" />

                <p className="text-sm font-semibold">
                  Weather unavailable
                </p>

                <p className="mt-2 text-xs text-[#DDEBE0]">
                  {weatherError}
                </p>

                <button
                  onClick={() => fetchWeather("Kozhikode")}
                  className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#315B4B]"
                >
                  Try Again
                </button>

              </div>

            )}

            {/* WEATHER INFORMATION */}

            {weather && current && (

              <>

                <div className="mt-8 flex items-center gap-3">

                  <span className="text-6xl font-extrabold">
                    {Math.round(current.temperature_2m)}°
                  </span>

                  <div>

                    <CurrentWeatherIcon
                      size={34}
                      className="mb-1 text-[#E5D9A9]"
                    />

                    <p className="text-sm font-semibold">
                      {currentInfo?.label}
                    </p>

                    <p className="mt-1 text-xs text-[#DDEBE0]">
                      Feels like {Math.round(current.apparent_temperature)}°C
                    </p>

                  </div>

                </div>

                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/20 pt-5">

                  <div className="flex items-center gap-2">

                    <Droplets
                      size={18}
                      className="text-[#DDEBE0]"
                    />

                    <div>

                      <p className="text-[10px] text-[#DDEBE0]">
                        Humidity
                      </p>

                      <p className="text-sm font-bold">
                        {current.relative_humidity_2m}%
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-2">

                    <Wind
                      size={18}
                      className="text-[#DDEBE0]"
                    />

                    <div>

                      <p className="text-[10px] text-[#DDEBE0]">
                        Wind Speed
                      </p>

                      <p className="text-sm font-bold">
                        {current.wind_speed_10m} km/h
                      </p>

                    </div>

                  </div>

                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">

                  <div>
                    <p className="text-[10px] text-[#DDEBE0]">
                      Today's High
                    </p>

                    <p className="mt-1 text-sm font-bold">
                      {today?.temperature_2m_max?.[0] ?? "--"}°C
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] text-[#DDEBE0]">
                      Today's Low
                    </p>

                    <p className="mt-1 text-sm font-bold">
                      {today?.temperature_2m_min?.[0] ?? "--"}°C
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/weather")}
                    className="flex items-center gap-1 text-xs font-bold text-white transition hover:text-[#DDEBE0]"
                  >
                    Details
                    <ArrowUpRight size={14} />
                  </button>

                </div>

              </>

            )}

          </div>

        </div>

      </section>

    </div>
  );
}