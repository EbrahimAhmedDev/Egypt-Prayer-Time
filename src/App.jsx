import { useEffect, useState } from "react";
import Prayer from "./components/Prayer";

function App() {
  const [prayerTime, setPrayerTime] = useState({});
  const [selectedCity, setSelectedCity] = useState("Cairo");

  const cites = [
    { name: "القاهرة", value: "Cairo" },
    { name: "الاسكندرية", value: "Alexandria" },
    { name: "البحيرة", value: "Beheira" },
    { name: "الجيزة", value: "Giza" },
    { name: "اسوان", value: "Aswan" },
  ];

  const formatTime = (time) => {
    if (!time) return "";
    const [hour, minute] = time.split(":").map(Number);
    const period = hour >= 12 ? "م" : "ص";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minute.toString().padStart(2, "0")} ${period}`;
  };

  const fetchPrayerTimes = async (city) => {
    try {
      const response = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`
      );
      const data = await response.json();
      setPrayerTime(data.data.timings);
    } catch (error) {
      console.error("❌ Error fetching prayer times:", error);
    }
  };

  useEffect(() => {
    fetchPrayerTimes(selectedCity);
  }, [selectedCity]);

  return (
    <section>
      <div className="container">
        <div className="top_sec">
          <div className="city">
            <h3>المدينه</h3>
            <select
              onChange={(e) => setSelectedCity(e.target.value)}
              value={selectedCity}
            >
              {cites.map((city, index) => (
                <option key={index} value={city.value}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div className="date">
            <h3>التاريخ</h3>
            <h4>{new Date().toLocaleDateString("ar-EG")}</h4>
          </div>
        </div>

        <hr className="after_top_sec" />

        <Prayer name="الفجر" time={formatTime(prayerTime.Fajr)} />
        <Prayer name="الظهر" time={formatTime(prayerTime.Dhuhr)} />
        <Prayer name="العصر" time={formatTime(prayerTime.Asr)} />
        <Prayer name="المغرب" time={formatTime(prayerTime.Maghrib)} />
        <Prayer name="العشاء" time={formatTime(prayerTime.Isha)} />
      </div>
    </section>
  );
}

export default App;
