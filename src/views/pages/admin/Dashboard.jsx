import React from "react";
import { MapPin } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Area,
  AreaChart,
} from "recharts";

// Example data for ANN Forecast
const data = [
  { month: "JAN", value: 1.2, min: 0.8, max: 1.6 },
  { month: "FEB", value: 1.0, min: 0.6, max: 1.4 },
  { month: "MAR", value: 1.5, min: 1.0, max: 2.0 },
  { month: "APR", value: 0.9, min: 0.4, max: 1.5 },
  { month: "MAY", value: 1.4, min: 0.9, max: 2.1 },
  { month: "JUN", value: 1.3, min: 0.7, max: 1.8 },
  { month: "JUL", value: 1.6, min: 1.0, max: 2.3 },
  { month: "AUG", value: 1.8, min: 1.2, max: 2.6 },
  { month: "SEP", value: 1.7, min: 1.1, max: 2.5 },
  { month: "OCT", value: 1.4, min: 0.8, max: 2.0 },
  { month: "NOV", value: 1.2, min: 0.6, max: 1.7 },
  { month: "DEC", value: 1.0, min: 0.5, max: 1.5 },
];

function Dashboard() {
  return (
    <div>
      <div className="flex flex-col gap-4 p-4">
        {/* Header */}
        <div className="bg-blue-900 text-white text-center py-3 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold">DASHBOARD</h1>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#74b4da] p-6 rounded-lg shadow-md">
          {/* Stats */}
          <div className="bg-white p-6 rounded-lg shadow flex justify-between">
            <div className="flex gap-2 text-2xl font-bold">
              <span className="text-red-600">●</span> 100
            </div>
            <div className="flex gap-2 text-2xl items-center h-fit font-bold">
              <span className="text-green-600">
                ● <span className="text-black">10</span>
              </span>
              <p className="text-gray-600 text-sm ml-2">Active Outbreaks</p>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white p-6 rounded-lg shadow relative">
            <div className="rounded-lg shadow overflow-hidden">
              <iframe
                title="Valencia City Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d252915.38711339343!2d124.89595480460272!3d7.915644311497208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32ff197dcc3e6a41%3A0xfd73c3a172dc74bc!2sValencia%20City%2C%20Bukidnon!5e0!3m2!1sen!2sph!4v1755744159733!5m2!1sen!2sph"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden shadow-lg">
                <img
                  src=""
                  alt="Marker"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-bold mb-2">Recent Alerts</h2>
          </div>

          {/* ANN Forecast */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-bold">ANN Forecast</h2>
            <p className="text-xs text-gray-500">Source: YR</p>
            <AreaChart width={440} height={200} data={data}>
              <defs>
                <linearGradient id="colorRange" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="max"
                stroke="none"
                fill="url(#colorRange)"
              />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" dot />
            </AreaChart>
            <p className="text-center text-sm mt-2">RMSE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
