import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, ReferenceLine
} from 'recharts';
import { TrendingUp, Users, Zap, ShieldCheck, Calculator, ArrowRight, Target, Lightbulb, Activity, Clock } from 'lucide-react';

const profitabilityProjectionData = [
  { year: 'Y1 Q1', genericSub: -15, sakhi: -30 },
  { year: 'Y1 Q2', genericSub: -25, sakhi: -50 },
  { year: 'Y1 Q3', genericSub: -35, sakhi: -70 },
  { year: 'Y1 Q4', genericSub: -40, sakhi: -80 },
  { year: 'Y2 Q1', genericSub: -25, sakhi: -70 },
  { year: 'Y2 Q2', genericSub: -10, sakhi: -60 },
  { year: 'Y2 Q3', genericSub: 0, sakhi: -50 },
  { year: 'Y2 Q4', genericSub: 10, sakhi: -40 },
  { year: 'Y3 Q1', genericSub: 18, sakhi: -25 },
  { year: 'Y3 Q2', genericSub: 24, sakhi: -10 },
  { year: 'Y3 Q3', genericSub: 28, sakhi: 2 },
  { year: 'Y3 Q4', genericSub: 30, sakhi: 15 },
  { year: 'Y4 Q1', genericSub: 32, sakhi: 30 },
  { year: 'Y4 Q2', genericSub: 33, sakhi: 48 },
  { year: 'Y4 Q3', genericSub: 34, sakhi: 68 },
  { year: 'Y4 Q4', genericSub: 35, sakhi: 90 },
  { year: 'Y5 Q1', genericSub: 36, sakhi: 120 },
  { year: 'Y5 Q2', genericSub: 38, sakhi: 155 },
  { year: 'Y5 Q3', genericSub: 39, sakhi: 200 },
  { year: 'Y5 Q4', genericSub: 40, sakhi: 250 },
];

const cngVsEvData = [
  { name: 'Fuel Cost (per km)', cng: 3.4, ev: 0.8 },
  { name: 'Maintenance (per month)', cng: 1500, ev: 400 },
];

const marketShareData = [
  { name: 'Uber', share: 45, color: '#3b82f6' },
  { name: 'Ola', share: 28, color: '#10b981' },
  { name: 'Rapido', share: 22, color: '#eab308' },
  { name: 'Sakhi / Others', share: 5, color: '#f43f5e' },
];

const pricingTrendData = [
  { time: '6 AM', govt: 36, aggregator: 45, sakhi: 50 },
  { time: '9 AM', govt: 36, aggregator: 85, sakhi: 50 },
  { time: '12 PM', govt: 36, aggregator: 50, sakhi: 50 },
  { time: '5 PM', govt: 36, aggregator: 90, sakhi: 50 },
  { time: '8 PM', govt: 36, aggregator: 105, sakhi: 50 },
  { time: '11 PM', govt: 54, aggregator: 120, sakhi: 70 },
];

const womenPreferenceData = [
  { name: 'Safety & Trust', value: 65, color: '#f43f5e' },
  { name: 'Availability/Speed', value: 20, color: '#8b5cf6' },
  { name: 'Price', value: 15, color: '#3b82f6' },
];

export default function MarketDashboard() {
  const [distance, setDistance] = useState(5);
  const [timeIndex, setTimeIndex] = useState(0);

  const timeSlots = [
    { label: 'Morning Rush (9 AM)', surge: 1.8, description: 'High demand office commute' },
    { label: 'Mid-Day (2 PM)', surge: 1.1, description: 'Normal traffic conditions' },
    { label: 'Evening Peak (6 PM)', surge: 2.1, description: 'Heavy traffic & rain probability' },
    { label: 'Late Night (11 PM)', surge: 2.5, description: 'Low driver availability' }
  ];

  const activeSlot = timeSlots[timeIndex];
  
  const baseSakhiFare = 50; // First 2 km
  const perKmSakhi = 20;

  // Sakhi fare is fixed, add a 1.2x multiplier only for late night for safety/night charge.
  const isNight = activeSlot.label.includes('Night');
  const sakhiEstimatedFare = Math.round((baseSakhiFare + Math.max(0, distance - 2) * perKmSakhi) * (isNight ? 1.2 : 1));
  
  // Aggregators apply surge on top of their base
  const baseAggregatorFare = 45 + Math.max(0, distance - 2) * 18; 
  const aggregatorEstimatedFare = Math.round(baseAggregatorFare * activeSlot.surge);

  const savings = aggregatorEstimatedFare - sakhiEstimatedFare;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
      
      {/* Header */}
      <header className="flex-between">
        <div>
          <h1 style={{ marginBottom: '8px' }}>Market Intelligence Report</h1>
          <p className="text-muted" style={{ fontSize: '18px' }}>Deep-Dive: Bengaluru Auto-Rickshaw Ecosystem</p>
        </div>
      </header>

      {/* Top Metrics Row */}
      <div className="grid-cols-4 delay-100 animate-fade-in">
        {[
          { icon: <TrendingUp color="var(--accent-primary)" />, title: 'Total Market Size', value: '₹4,200Cr+' },
          { icon: <Users color="var(--accent-secondary)" />, title: 'Daily Commuters', value: '1.2M' },
          { icon: <Zap color="var(--warning)" />, title: 'EV Auto Adoption', value: '18%' },
          { icon: <ShieldCheck color="var(--success)" />, title: 'Safety Premium WTP', value: '₹15-20' },
        ].map((stat, i) => (
          <div key={i} className="glass-card">
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <div style={{ background: 'var(--bg-glass-light)', padding: '12px', borderRadius: '12px' }}>{stat.icon}</div>
            </div>
            <h3 style={{ fontSize: '28px', marginBottom: '4px' }}>{stat.value}</h3>
            <p className="text-muted" style={{ fontSize: '14px' }}>{stat.title}</p>
          </div>
        ))}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '0' }} />

      {/* Section 1: Key Players */}
      <section className="delay-200 animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
          <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}><Target color="var(--accent-primary)" /></div>
          <h2>1. Key Players in the Market</h2>
        </div>
        
        <div className="grid-cols-2">
          <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '16px' }}>Estimated Market Share (Bengaluru)</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={marketShareData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" horizontal={false} />
                  <XAxis type="number" stroke="var(--text-secondary)" />
                  <YAxis dataKey="name" type="category" stroke="var(--text-secondary)" width={100} />
                  <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '8px' }} />
                  <Bar dataKey="share" radius={[0, 4, 4, 0]}>
                    {marketShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center', padding: '32px' }}>
            <div>
              <h4 style={{ color: '#3b82f6', fontSize: '20px', marginBottom: '4px' }}>The Market Leader: Uber</h4>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>Commanding almost half the market share (~45-50%), Uber continues to leverage its brand presence and massive fleet scale, despite facing driver friction over commissions.</p>
            </div>
            <div>
              <h4 style={{ color: '#10b981', fontSize: '20px', marginBottom: '4px' }}>The Incumbent: Ola</h4>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>Maintaining a strong hold as an early pioneer with ~25-30% share, Ola continues to be a primary choice, though it faces similar backlash over surge pricing and driver earnings.</p>
            </div>
            <div>
              <h4 style={{ color: '#eab308', fontSize: '20px', marginBottom: '4px' }}>The Expander: Rapido</h4>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>Capturing ~20-25% of the market, Rapido has aggressively expanded its cab and auto fleet beyond bike-taxis, competing fiercely on rider discounts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Pricing and Business Models */}
      <section className="delay-300 animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
          <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}><Activity color="var(--accent-primary)" /></div>
          <h2>2. Pricing Dynamics & Business Models</h2>
        </div>

        <div className="grid-cols-2">
          {/* Analysis Text */}
          <div className="glass-card" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '24px' }}>The Commission vs. Subscription War</h3>
            <p style={{ lineHeight: '1.7', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              The Bengaluru market is currently experiencing a massive shift in business models. Legacy players rely on a **Commission Model**, extracting up to 30% per ride. This drives driver dissatisfaction, leading to off-platform bargaining and meter refusal.
            </p>
            <p style={{ lineHeight: '1.7', marginBottom: '24px', color: 'var(--text-secondary)' }}>
              Conversely, the **Subscription Model** (charging drivers a flat ₹25/day) has gained massive popularity. However, during peak hours, algorithm-driven Surge Pricing across all major platforms leaves commuters frustrated.
            </p>
            <div style={{ background: 'rgba(244, 63, 94, 0.1)', padding: '16px', borderRadius: '12px', borderLeft: '4px solid var(--accent-primary)' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>The Gap:</span> 
              <span className="text-muted"> There is a severe lack of a service offering both **zero surge for riders** and **fair earnings for drivers**. Sakhi's fixed-rate model perfectly exploits this.</span>
            </div>
          </div>

          {/* Calculator Tool */}
          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="flex-between" style={{ marginBottom: '24px' }}>
              <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
                <Calculator color="var(--accent-primary)" />
                <h3 style={{ margin: 0 }}>Smart Fare Simulator</h3>
              </div>
              <div style={{ background: 'var(--bg-glass-light)', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', color: 'var(--accent-primary)' }}>
                Live Comparison
              </div>
            </div>
            
            {/* Time Selector */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Clock size={16} /> Select Time of Day
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {timeSlots.map((slot, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setTimeIndex(idx)}
                    style={{
                      padding: '12px', borderRadius: '8px', border: '1px solid',
                      borderColor: timeIndex === idx ? 'var(--accent-primary)' : 'var(--border-light)',
                      background: timeIndex === idx ? 'rgba(236, 72, 153, 0.1)' : 'transparent',
                      color: timeIndex === idx ? 'var(--accent-primary)' : 'var(--text-secondary)',
                      cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                    }}
                  >
                    <div style={{ fontWeight: timeIndex === idx ? 600 : 400, fontSize: '14px' }}>{slot.label}</div>
                    {timeIndex === idx && <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.8 }}>{slot.description} ({slot.surge}x)</div>}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance Slider */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              <label className="flex-between" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
                <span>Trip Distance</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '18px' }}>{distance} km</span>
              </label>
              <input 
                type="range" min="1" max="30" value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-primary)', height: '6px', borderRadius: '4px' }}
              />
              <div className="flex-between text-muted" style={{ fontSize: '12px' }}>
                <span>1 km (Short)</span>
                <span>30 km (Long)</span>
              </div>
            </div>

            {/* Results */}
            <div style={{ background: 'var(--bg-glass-light)', padding: '24px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', overflow: 'hidden' }}>
              
              {/* Savings Ribbon */}
              {savings > 0 && (
                <div style={{ position: 'absolute', top: '12px', right: '-32px', background: 'var(--success)', color: 'white', padding: '4px 32px', transform: 'rotate(45deg)', fontSize: '12px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                  Save ₹{savings}
                </div>
              )}

              <div className="flex-between" style={{ paddingBottom: '16px', borderBottom: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span className="text-muted">Aggregator App</span>
                  <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{activeSlot.surge}x Surge Applied</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '24px', textDecoration: 'line-through' }}>₹{aggregatorEstimatedFare}</span>
                </div>
              </div>
              
              <div className="flex-between">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '18px' }}>Sakhi Platform</span>
                  <span style={{ fontSize: '12px', color: 'var(--success)' }}>Zero Surge Guarantee {isNight ? '+ Night Charge' : ''}</span>
                </div>
                <span style={{ color: 'var(--success)', fontSize: '32px', fontWeight: 'bold' }}>₹{sakhiEstimatedFare}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2.5: Live Market Tracking */}
      <section className="delay-300 animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
          <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}><Activity color="var(--accent-primary)" /></div>
          <h2>Live Market Tracking</h2>
        </div>
        
        <div className="grid-cols-2">
          {/* Pricing Chart */}
          <div className="glass-card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '16px' }}>24H Surge vs Fixed Pricing (₹)</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={pricingTrendData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                  <XAxis dataKey="time" stroke="var(--text-secondary)" />
                  <YAxis stroke="var(--text-secondary)" />
                  <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '8px' }} />
                  <Legend verticalAlign="top" height={36}/>
                  <Line type="monotone" dataKey="aggregator" name="Competitor Surge" stroke="var(--danger)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                  <Line type="stepAfter" dataKey="sakhi" name="Sakhi Fixed Rate" stroke="var(--success)" strokeWidth={3} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-muted" style={{ fontSize: '12px', marginTop: '16px', textAlign: 'center' }}>Sakhi maintains flat pricing while competitors peak at 120+ INR during rush hours.</p>
          </div>

          {/* Sentiment Widget */}
          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '24px' }}>
            <h3 style={{ margin: 0 }}>Driver Sentiment Tracker</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="flex-between">
                <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Competitor Platforms</span>
                <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>82% Frustrated</span>
              </div>
              <div style={{ width: '100%', height: '12px', background: 'var(--bg-glass-light)', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: '82%', height: '100%', background: 'var(--danger)', borderRadius: '6px' }}></div>
              </div>
              <p className="text-muted" style={{ fontSize: '12px' }}>Primary complaints: High 30% commissions & lack of support.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              <div className="flex-between">
                <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Sakhi Platform</span>
                <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>94% Satisfied</span>
              </div>
              <div style={{ width: '100%', height: '12px', background: 'var(--bg-glass-light)', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: '94%', height: '100%', background: 'var(--success)', borderRadius: '6px' }}></div>
              </div>
              <p className="text-muted" style={{ fontSize: '12px' }}>Primary praise: Zero surge guarantee & 100% upfront earnings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2.8: 5-Year Profitability Projection */}
      <section className="delay-300 animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
          <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}><TrendingUp color="var(--accent-primary)" /></div>
          <h2>5-Year Profitability Projection</h2>
        </div>
        
        <div className="glass-card" style={{ height: '450px', display: 'flex', flexDirection: 'column', padding: '32px' }}>
          <h3 style={{ marginBottom: '16px' }}>Generic Subscription vs. Sakhi's Niche Subscription (Cr ₹)</h3>
          <p className="text-muted" style={{ marginBottom: '24px' }}>
            Sakhi requires a cash-intensive start (Years 1-2) due to rigorous female driver training and EV fleet investments. However, by Year 4, Sakhi exponentially overtakes generic competitors who stagnate in price wars. This breakout is driven purely by <strong>high-margin, sticky B2B Corporate Tie-ups</strong> and extreme driver retention.
          </p>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={profitabilityProjectionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--success)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--success)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCom" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--danger)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--danger)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--text-secondary)" minTickGap={30} />
                <YAxis stroke="var(--text-secondary)" tickFormatter={(value) => `₹${value}`} />
                <RechartsTooltip 
                  formatter={(value) => [`₹${value} Cr`, '']}
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '8px' }} 
                />
                <ReferenceLine y={0} stroke="var(--text-secondary)" strokeDasharray="3 3" />
                <Legend verticalAlign="top" height={36}/>
                <Area type="monotone" dataKey="sakhi" name="Sakhi (Trust + B2B)" stroke="var(--success)" fillOpacity={1} fill="url(#colorSub)" strokeWidth={3} activeDot={{ r: 6 }} />
                <Area type="monotone" dataKey="genericSub" name="Generic Aggregator (Sub)" stroke="var(--danger)" fillOpacity={1} fill="url(#colorCom)" strokeWidth={3} activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Section 3: Women-Centric Mobility Insights */}
      <section className="delay-300 animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
          <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}><Users color="var(--accent-primary)" /></div>
          <h2>3. Women-Centric Mobility Insights</h2>
        </div>

        <div className="grid-cols-2">
          <div className="glass-card" style={{ height: '350px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h3 style={{ marginBottom: '16px', alignSelf: 'flex-start' }}>Primary Concern: Late-Night Travel</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={womenPreferenceData} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                  {womenPreferenceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '8px' }} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '24px' }}>
            <div style={{ background: 'var(--bg-glass-light)', padding: '24px', borderRadius: '16px' }}>
              <h2 style={{ fontSize: '36px', color: 'var(--accent-primary)', marginBottom: '8px' }}>94%</h2>
              <p className="text-primary" style={{ fontSize: '18px', fontWeight: 500 }}>of women feel significantly safer with female drivers at night.</p>
              <p className="text-muted" style={{ marginTop: '8px', fontSize: '14px' }}>Safety concerns drastically limit mobility for women post 8:00 PM in Bengaluru. The anxiety of sharing live locations and constant vigilance is a major deterrent.</p>
            </div>

            <div style={{ background: 'var(--bg-glass-light)', padding: '24px', borderRadius: '16px' }}>
              <h2 style={{ fontSize: '36px', color: 'var(--success)', marginBottom: '8px' }}>₹20 Premium</h2>
              <p className="text-primary" style={{ fontSize: '18px', fontWeight: 500 }}>Willingness to pay for guaranteed safety.</p>
              <p className="text-muted" style={{ marginTop: '8px', fontSize: '14px' }}>Unlike the broader market which is highly price-sensitive, the female commuter demographic demonstrates a strong willingness to pay a premium (₹15-₹20 per ride) for trusted, pre-booked transportation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Fleet Economics (CNG vs EV) */}
      <section className="delay-300 animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
          <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}><Zap color="var(--warning)" /></div>
          <h2>4. Fleet Economics: The Shift from CNG to EV</h2>
        </div>
        
        <div className="grid-cols-2">
          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ marginBottom: '16px' }}>Why Transition from Traditional CNG?</h3>
            <p className="text-muted" style={{ lineHeight: '1.7', marginBottom: '24px' }}>
              The current Bengaluru auto fleet is heavily reliant on CNG and LPG. While CNG is cheaper than petrol, its prices have steadily risen (~₹85/kg). A typical CNG auto costs about <strong>₹3.4 per km</strong> to run.
            </p>
            <p className="text-muted" style={{ lineHeight: '1.7' }}>
              By transitioning the Sakhi fleet to Electric Vehicles (EVs), the running cost plummets to just <strong>₹0.8 per km</strong>. For a driver covering 100km daily, this translates to over <strong>₹6,500 in monthly fuel savings</strong>. This economic advantage is crucial for retaining female drivers and ensuring they take home significantly higher net earnings.
            </p>
          </div>
          
          <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h3 style={{ margin: 0 }}>Monthly Economics (Assuming 100km/day)</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'var(--bg-glass-light)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid var(--danger)' }}>
                <div className="flex-between" style={{ marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600 }}>Traditional CNG Auto</span>
                  <span style={{ color: 'var(--danger)', fontWeight: 'bold' }}>₹8,500 / mo</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--bg-primary)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', background: 'var(--danger)', borderRadius: '4px' }}></div>
                </div>
                <p className="text-muted" style={{ fontSize: '12px', marginTop: '8px' }}>High fuel costs & frequent oil/filter maintenance.</p>
              </div>

              <div style={{ background: 'var(--bg-glass-light)', padding: '20px', borderRadius: '12px', borderLeft: '4px solid var(--success)' }}>
                <div className="flex-between" style={{ marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600 }}>Sakhi EV Auto</span>
                  <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>₹2,000 / mo</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'var(--bg-primary)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: '23%', height: '100%', background: 'var(--success)', borderRadius: '4px' }}></div>
                </div>
                <p className="text-muted" style={{ fontSize: '12px', marginTop: '8px' }}>Home charging & virtually zero moving-parts maintenance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Market Trends & Sakhi Opportunities */}
      <section className="delay-300 animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
          <div style={{ background: 'var(--accent-bg)', padding: '12px', borderRadius: '12px' }}><Lightbulb color="var(--accent-primary)" /></div>
          <h2>5. Relevant Market Trends & Opportunities for Sakhi</h2>
        </div>

        <div className="glass-card" style={{ padding: '40px' }}>
          <div className="grid-cols-3" style={{ gap: '32px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ width: '48px', height: '48px', background: 'var(--bg-glass-light)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck color="var(--accent-primary)" size={24} />
              </div>
              <h3 style={{ fontSize: '20px', color: 'var(--text-primary)' }}>1. Own the "Trust" Niche</h3>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>While Namma Yatri solves problems for drivers, and Ola/Uber focus on scale, no major player owns "Trust." By marketing the dual benefit of "Women Drivers + Fixed No-Surge Pricing," Sakhi can entirely capture the daily office-going female commuter segment.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ width: '48px', height: '48px', background: 'var(--bg-glass-light)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users color="var(--accent-secondary)" size={24} />
              </div>
              <h3 style={{ fontSize: '20px', color: 'var(--text-primary)' }}>2. B2B Corporate Tie-ups</h3>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>Bengaluru's massive IT parks (Manyata, Whitefield) have strict compliance requirements for late-night female employee drops. Sakhi should pivot from a purely B2C model to offering B2B subscription contracts to tech parks for guaranteed safe drops.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ width: '48px', height: '48px', background: 'var(--bg-glass-light)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap color="var(--warning)" size={24} />
              </div>
              <h3 style={{ fontSize: '20px', color: 'var(--text-primary)' }}>3. Fleet EV Transition</h3>
              <p className="text-muted" style={{ lineHeight: '1.6' }}>With EV adoption in commercial 3-wheelers accelerating (currently 18%), Sakhi should partner with OEMs (like Mahindra or Altigreen) for micro-financing. Lower running costs for EVs directly translate to higher take-home pay, drastically improving driver retention.</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
