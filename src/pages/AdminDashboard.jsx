import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Activity, Smartphone, Globe, MapPin } from 'lucide-react'

export default function AdminDashboard() {
  const [data, setData] = useState({ totalScans: 0, timeline: [], devices: [], locations: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      // Hardcoded local API url for dev
      const res = await axios.get('http://10.11.59.242:5000/api/admin/analytics')
      setData(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center p-10 animate-pulse text-indigo-500 font-medium">Loading Analytics...</div>

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Scans" value={data.totalScans} icon={<Activity className="text-indigo-500" size={24} />} />
        <StatCard title="Unique Locations" value={data.locations.length} icon={<MapPin className="text-green-500" size={24} />} />
        <StatCard title="Device Types" value={data.devices.length} icon={<Smartphone className="text-blue-500" size={24} />} />
        <StatCard title="Countries" value={new Set(data.locations.map(l => l.country)).size} icon={<Globe className="text-purple-500" size={24} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Timeline Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
            <Activity className="mr-2 text-indigo-500" size={20} />
            Scans Over Time (Last 7 Days)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.timeline}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" tick={{fill: '#64748b'}} tickFormatter={(v) => new Date(v).toLocaleDateString()} />
                <YAxis tick={{fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Devices Breakdown */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
            <Smartphone className="mr-2 text-blue-500" size={20} />
            Device Breakdown
          </h3>
          <div className="space-y-4">
            {data.devices.length === 0 && <div className="text-slate-500">No device data yet</div>}
            {data.devices.map((d, i) => (
              <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                <span className="font-medium text-slate-700">{d.deviceType || 'Unknown'}</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-bold">{d.count} scans</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Locations List */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
           <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
            <MapPin className="mr-2 text-green-500" size={20} />
            Scan Locations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.locations.length === 0 && <div className="text-slate-500 md:col-span-3">No location data yet</div>}
            {data.locations.map((l, i) => (
              <div key={i} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <Globe className="text-slate-400" size={20} />
                <div>
                  <p className="font-semibold text-slate-800">{l.city}, {l.country}</p>
                  <p className="text-sm text-slate-500">{l.count} scans</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between transition-transform transform hover:-translate-y-1">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <p className="text-3xl font-bold text-slate-800">{value}</p>
      </div>
      <div className="p-3 bg-slate-50 rounded-xl">
        {icon}
      </div>
    </div>
  )
}
