import { useEffect, useState } from "react";
import {
  Search,
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Wind,
  Droplets,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  MapPin,
  Thermometer,
  RefreshCw,
  CloudFog,
} from "lucide-react";

const weatherInfo = (code) => {
  if (code === 0) return { label: "Clear Sky", icon: Sun };
  if ([1, 2].includes(code)) return { label: "Partly Cloudy", icon: CloudSun };
  if (code === 3) return { label: "Overcast", icon: Cloud };
  if ([45, 48].includes(code)) return { label: "Foggy", icon: CloudFog };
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

const formatTime = (value) => {
  if (!value) return "--";
  return new Date(value).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const getDay = (date, index) => {
  if (index === 0) return "Today";

  return new Date(date).toLocaleDateString("en-IN", {
    weekday: "short",
  });
};

export default function Weather() {
  const [city, setCity] = useState("Kozhikode");
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError("");

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cityName
        )}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) throw new Error("Unable to search for this city.");

      const geoData = await geoResponse.json();

      if (!geoData.results?.length) {
        throw new Error("City not found. Please try another city.");
      }

      const place = geoData.results[0];

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure&hourly=temperature_2m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto&forecast_days=7`
      );

      if (!weatherResponse.ok) {
        throw new Error("Unable to load weather information.");
      }

      const data = await weatherResponse.json();

      setWeather({
        ...data,
        city: place.name,
        country: place.country,
        region: place.admin1,
      });

      setForecast(
        data.daily.time.map((date, index) => ({
          date,
          code: data.daily.weather_code[index],
          max: data.daily.temperature_2m_max[index],
          min: data.daily.temperature_2m_min[index],
          uv: data.daily.uv_index_max[index],
        }))
      );

      setCity(place.name);
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Kozhikode");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      fetchWeather(search);
      setSearch("");
    }
  };

  const current = weather?.current;
  const currentInfo = current ? weatherInfo(current.weather_code) : null;
  const CurrentIcon = currentInfo?.icon || Sun;

  const today = forecast[0];

  return (
    <div className="space-y-7">

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-sm text-[#789184]">
            Overview / Weather
          </p>

          <h2 className="text-2xl font-bold text-[#28352E]">
            Weather Dashboard
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Stay updated with current weather conditions and forecasts.
          </p>
        </div>

        <button
          onClick={() => fetchWeather(city)}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-[#E1E9E2] bg-white px-4 py-3 text-sm font-semibold text-[#315B4B] transition hover:bg-[#EAF2EC] disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh Weather
        </button>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 rounded-2xl border border-[#E8EEE9] bg-white p-4 shadow-sm sm:flex-row"
      >
        <div className="flex flex-1 items-center gap-3 rounded-xl bg-[#F7F8F4] px-4">
          <Search size={19} className="text-[#789184]" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search city... e.g. Kochi, Bengaluru, London"
            className="w-full bg-transparent py-3 text-sm outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !search.trim()}
          className="rounded-xl bg-[#315B4B] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#244B3D] disabled:opacity-50"
        >
          Search Weather
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#E8EEE9] bg-white py-16 text-sm text-[#477D68]">
          <RefreshCw size={20} className="animate-spin" />
          Loading weather information...
        </div>
      )}

      {/* Weather Content */}
      {!loading && weather && current && (
        <>
          {/* Current Weather */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#244B3D] via-[#315B4B] to-[#477D68] p-7 text-white shadow-lg sm:p-9">

            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/5" />
            <div className="absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-white/5" />

            <div className="relative grid gap-8 md:grid-cols-2 md:items-center">

              <div>
                <div className="mb-5 flex items-center gap-2 text-sm text-green-100/80">
                  <MapPin size={17} />
                  <span>
                    {weather.city}, {weather.country}
                  </span>
                </div>

                <p className="text-sm text-green-100/70">
                  Current Weather
                </p>

                <div className="my-3 flex items-center gap-3">
                  <h3 className="text-6xl font-bold tracking-tight sm:text-7xl">
                    {Math.round(current.temperature_2m)}°
                  </h3>

                  <CurrentIcon size={65} strokeWidth={1.3} />
                </div>

                <h4 className="text-xl font-semibold">
                  {currentInfo.label}
                </h4>

                <p className="mt-2 text-sm text-green-100/70">
                  Feels like {Math.round(current.apparent_temperature)}°C
                </p>

                <div className="mt-7 flex gap-5 text-sm text-green-100/80">
                  <span>
                    High: {today?.max ?? "--"}°C
                  </span>

                  <span>
                    Low: {today?.min ?? "--"}°C
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <WeatherMetric
                  icon={Droplets}
                  label="Humidity"
                  value={`${current.relative_humidity_2m}%`}
                />

                <WeatherMetric
                  icon={Wind}
                  label="Wind Speed"
                  value={`${current.wind_speed_10m} km/h`}
                />

                <WeatherMetric
                  icon={Gauge}
                  label="Pressure"
                  value={`${Math.round(current.surface_pressure)} hPa`}
                />

                <WeatherMetric
                  icon={Thermometer}
                  label="Feels Like"
                  value={`${Math.round(current.apparent_temperature)}°C`}
                />
              </div>
            </div>
          </section>

          {/* Forecast */}
          <section className="rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#28352E]">
                7-Day Forecast
              </h3>

              <p className="mt-1 text-sm text-gray-400">
                Weather outlook for the upcoming days.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {forecast.map((day, index) => {
                const info = weatherInfo(day.code);
                const Icon = info.icon;

                return (
                  <div
                    key={day.date}
                    className="rounded-2xl bg-[#F7F8F4] p-4 text-center transition hover:bg-[#EAF2EC]"
                  >
                    <p className="text-sm font-semibold text-[#526158]">
                      {getDay(day.date, index)}
                    </p>

                    <div className="my-4 flex justify-center text-[#477D68]">
                      <Icon size={30} strokeWidth={1.6} />
                    </div>

                    <p className="text-sm font-bold text-[#28352E]">
                      {Math.round(day.max)}°
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {Math.round(day.min)}° min
                    </p>

                    <p className="mt-2 text-[10px] text-[#789184]">
                      {info.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Additional Information */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            {/* Sun Details */}
            <section className="rounded-2xl border border-[#E8EEE9] bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-lg font-bold text-[#28352E]">
                Sun Details
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F7F8F4] p-5">
                  <Sunrise size={25} className="mb-3 text-[#C58B51]" />

                  <p className="text-xs text-gray-400">
                    Sunrise
                  </p>

                  <p className="mt-1 text-lg font-bold text-[#28352E]">
                    {formatTime(today?.date ? weather.daily.sunrise[0] : null)}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F8F4] p-5">
                  <Sunset size={25} className="mb-3 text-[#C58B51]" />

                  <p className="text-xs text-gray-400">
                    Sunset
                  </p>

                  <p className="mt-1 text-lg font-bold text-[#28352E]">
                    {formatTime(today?.date ? weather.daily.sunset[0] : null)}
                  </p>
                </div>
              </div>
            </section>

            {/* UV Index */}
            <section className="rounded-2xl border border-[#E8EEE9] bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-lg font-bold text-[#28352E]">
                UV Index
              </h3>

              <div className="rounded-xl bg-[#F7F8F4] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">
                      Today's Maximum UV
                    </p>

                    <p className="mt-1 text-3xl font-bold text-[#315B4B]">
                      {today?.uv ?? "--"}
                    </p>
                  </div>

                  <Sun size={40} className="text-[#C58B51]" />
                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#E1E9E2]">
                  <div
                    className="h-full rounded-full bg-[#C58B51]"
                    style={{
                      width: `${Math.min((today?.uv || 0) / 11 * 100, 100)}%`,
                    }}
                  />
                </div>

                <p className="mt-3 text-xs text-gray-400">
                  UV index is an indicator of ultraviolet radiation intensity.
                </p>
              </div>
            </section>
          </div>

          <p className="text-center text-xs text-gray-400">
            Weather data provided by Open-Meteo. Values are updated when you refresh or search for a city.
          </p>
        </>
      )}
    </div>
  );
}

function WeatherMetric({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
      <Icon size={21} className="mb-3 text-green-100/80" />

      <p className="text-xs text-green-100/65">
        {label}
      </p>

      <p className="mt-1 text-lg font-bold">
        {value}
      </p>
    </div>
  );
}