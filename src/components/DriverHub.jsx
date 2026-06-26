import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { 
  ShieldAlert, BookOpen, MessageSquare, IndianRupee, MapPin, Clock, Star, 
  PhoneCall, Car, Award, Battery, Wrench, Navigation, CheckCircle2 
} from 'lucide-react';
import { GoogleMap, LoadScript, Marker, Circle } from '@react-google-maps/api';

const earningsData = [
  { day: 'Mon', amount: 850 },
  { day: 'Tue', amount: 1100 },
  { day: 'Wed', amount: 950 },
  { day: 'Thu', amount: 1250 },
  { day: 'Fri', amount: 1600 },
  { day: 'Sat', amount: 1850 },
  { day: 'Sun', amount: 1400 },
];

export default function DriverHub({ onSosClick }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

      {/* Header Profile Section */}
      <div className="glass-card flex-between delay-100 animate-fade-in" style={{ padding: '32px', background: 'var(--brand-gradient)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ 
            width: '80px', height: '80px', borderRadius: '50%', 
            background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '32px', fontWeight: 'bold', color: 'var(--accent-primary)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
          }}>
            L
          </div>
          <div>
            <h1 style={{ fontSize: '32px', margin: 0, color: 'white' }}>Welcome back, Lakshmi</h1>
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px', color: 'rgba(255,255,255,0.9)' }}>
              <span className="flex-center" style={{ gap: '4px' }}><Star size={16} fill="currentColor" /> 4.9 Rating</span>
              <span className="flex-center" style={{ gap: '4px' }}><Clock size={16} /> 1,240 Hours</span>
              <span className="flex-center" style={{ gap: '4px' }}><MapPin size={16} /> Indiranagar Base</span>
            </div>
          </div>
        </div>
        
        <button 
          className="flex-center" 
          onClick={onSosClick}
          style={{ 
            background: '#ef4444', color: 'white', border: 'none', 
            padding: '16px 32px', borderRadius: '16px', fontSize: '20px', fontWeight: 'bold',
            gap: '12px', cursor: 'pointer', boxShadow: '0 4px 20px rgba(239, 68, 68, 0.4)',
            animation: 'pulse 2s infinite'
          }}
        >
          <ShieldAlert size={28} />
          SOS EMERGENCY
        </button>
      </div>

      {/* Main Stats Grid */}
      <div className="grid-cols-3 delay-200 animate-fade-in">
        
        {/* Earnings Card */}
        <div className="glass-card" style={{ gridColumn: 'span 2' }}>
          <div className="flex-between" style={{ marginBottom: '24px' }}>
            <div>
              <h2 style={{ marginBottom: '4px' }}>Weekly Earnings</h2>
              <p className="text-muted">You are on track for your goal!</p>
            </div>
            <h2 style={{ color: 'var(--success)', fontSize: '36px' }}>₹9,000</h2>
          </div>
          
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={earningsData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-secondary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-secondary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" tickFormatter={(value) => `₹${value}`} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--accent-secondary)' }}
                />
                <Area type="monotone" dataKey="amount" stroke="var(--accent-secondary)" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gamification & Health Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Sakhi Stars Gamification */}
          <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <span style={{ fontWeight: 600, color: 'var(--accent-tertiary)' }}>Sakhi Stars Rewards</span>
              <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '8px', borderRadius: '8px' }}><Award size={20} color="var(--accent-tertiary)" /></div>
            </div>
            <div className="flex-between" style={{ alignItems: 'flex-end' }}>
              <h2 style={{ fontSize: '36px', marginBottom: '0', color: 'var(--text-primary)' }}>1,250</h2>
              <span className="text-muted" style={{ fontSize: '14px', marginBottom: '6px' }}>Pts</span>
            </div>
            <div style={{ marginTop: '16px', background: 'var(--bg-primary)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ background: 'var(--brand-gradient)', width: '75%', height: '100%' }}></div>
            </div>
            <p className="text-muted" style={{ fontSize: '12px', marginTop: '8px' }}>250 pts to Gold Tier</p>
          </div>
          
          {/* Vehicle Health Tracker */}
          <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <span style={{ fontWeight: 600, color: 'var(--success)' }}>Vehicle Status</span>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '8px', borderRadius: '8px' }}><Battery size={20} color="var(--success)" /></div>
            </div>
            <div className="flex-between" style={{ alignItems: 'center', marginBottom: '12px' }}>
              <span className="text-muted">EV Charge</span>
              <span style={{ fontWeight: 'bold', color: 'var(--success)' }}>82%</span>
            </div>
            <div className="flex-between" style={{ alignItems: 'center' }}>
              <span className="text-muted">Next Service</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}>
                <Wrench size={14} color="var(--warning)" /> In 15 Days
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Safe Routes Heatmap & Community Section */}
      <div className="grid-cols-2 delay-300 animate-fade-in">
        
        {/* Interactive Safe Routes Mockup */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px', marginBottom: '24px' }}>
            <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}>
              <Navigation color="var(--accent-secondary)" size={24} />
            </div>
            <h2>Safe Routes Heatmap</h2>
          </div>
          
          {/* Interactive Google Map */}
          <div style={{ 
            flex: 1, minHeight: '250px', borderRadius: '12px', overflow: 'hidden', position: 'relative',
            border: '1px solid var(--border-light)'
          }}>
            <LoadScript googleMapsApiKey="AIzaSyAHw9pdAYYQ471Gs1eshdGGLPC32xk7BOs">
              <GoogleMap
                mapContainerStyle={{ width: '100%', height: '100%' }}
                center={{ lat: 12.9716, lng: 77.5946 }}
                zoom={12}
                options={{
                  disableDefaultUI: true,
                  styles: [
                    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
                    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
                    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
                    {
                      featureType: "administrative.locality",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#d59563" }],
                    },
                    {
                      featureType: "poi",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#d59563" }],
                    },
                    {
                      featureType: "poi.park",
                      elementType: "geometry",
                      stylers: [{ color: "#263c3f" }],
                    },
                    {
                      featureType: "poi.park",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#6b9a76" }],
                    },
                    {
                      featureType: "road",
                      elementType: "geometry",
                      stylers: [{ color: "#38414e" }],
                    },
                    {
                      featureType: "road",
                      elementType: "geometry.stroke",
                      stylers: [{ color: "#212a37" }],
                    },
                    {
                      featureType: "road",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#9ca5b3" }],
                    },
                    {
                      featureType: "road.highway",
                      elementType: "geometry",
                      stylers: [{ color: "#746855" }],
                    },
                    {
                      featureType: "road.highway",
                      elementType: "geometry.stroke",
                      stylers: [{ color: "#1f2835" }],
                    },
                    {
                      featureType: "road.highway",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#f3d19c" }],
                    },
                    {
                      featureType: "transit",
                      elementType: "geometry",
                      stylers: [{ color: "#2f3948" }],
                    },
                    {
                      featureType: "transit.station",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#d59563" }],
                    },
                    {
                      featureType: "water",
                      elementType: "geometry",
                      stylers: [{ color: "#17263c" }],
                    },
                    {
                      featureType: "water",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#515c6d" }],
                    },
                    {
                      featureType: "water",
                      elementType: "labels.text.stroke",
                      stylers: [{ color: "#17263c" }],
                    },
                  ],
                }}
              >
                {/* Driver Marker */}
                <Marker position={{ lat: 12.9716, lng: 77.5946 }} icon={{ url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png" }} />
                {/* Safe Zone (Green) */}
                <Circle center={{ lat: 12.9816, lng: 77.5846 }} radius={1500} options={{ fillColor: "#10b981", fillOpacity: 0.3, strokeColor: "transparent" }} />
                {/* Hotspot Zone (Yellow) */}
                <Circle center={{ lat: 12.9516, lng: 77.6146 }} radius={1200} options={{ fillColor: "#f59e0b", fillOpacity: 0.3, strokeColor: "transparent" }} />
              </GoogleMap>
            </LoadScript>

            <div style={{ position: 'absolute', bottom: '16px', left: '16px', display: 'flex', gap: '8px' }}>
              <span style={{ fontSize: '12px', background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px', color: 'white' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%' }}></div> Safe Zone
              </span>
              <span style={{ fontSize: '12px', background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px', color: 'white' }}>
                <div style={{ width: '8px', height: '8px', background: 'var(--warning)', borderRadius: '50%' }}></div> High Demand
              </span>
            </div>
          </div>
        </div>

        {/* Driver Community */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px', marginBottom: '24px' }}>
            <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}>
              <MessageSquare color="var(--accent-primary)" size={24} />
            </div>
            <h2>Driver Community</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
            {[
              { user: 'Saraswati M.', msg: 'Traffic alert: Avoid MG Road due to waterlogging.', time: '10m ago' },
              { user: 'Kavitha R.', msg: 'Who is taking the night shift near Koramangala today?', time: '1h ago' },
              { user: 'Priya S.', msg: 'Just completed 500 rides! Thanks for the support.', time: '3h ago' }
            ].map((msg, idx) => (
              <div key={idx} style={{ padding: '16px', background: 'var(--bg-glass-light)', borderRadius: '12px' }}>
                <div className="flex-between" style={{ marginBottom: '8px' }}>
                  <span style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{msg.user}</span>
                  <span className="text-muted" style={{ fontSize: '12px' }}>{msg.time}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.4' }}>{msg.msg}</p>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>Join Discussion</button>
        </div>

      </div>

    </div>
  );
}
