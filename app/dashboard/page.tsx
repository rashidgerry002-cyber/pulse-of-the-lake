'use client';
import { useState } from 'react';
import {
  Calendar, FileText, MessageCircle, QrCode,
  Clock, CheckCircle2, TrendingUp, Bell, Upload
} from 'lucide-react';

const mockBookings = [
  {
    id: 'POL-2024-001',
    event: 'Luxury Wedding Reception',
    date: '2025-02-14',
    status: 'confirmed',
    progress: 75,
    guests: '250-500',
    location: 'Kisumu',
  },
  {
    id: 'POL-2024-002',
    event: 'Corporate Annual Gala',
    date: '2025-03-22',
    status: 'planning',
    progress: 40,
    guests: '100-250',
    location: 'Kisumu',
  },
];

const statusColors: Record<string, string> = {
  confirmed: 'text-green-400 border-green-400/30 bg-green-400/8',
  planning: 'text-gold-400 border-gold-400/30 bg-gold-400/8',
  pending: 'text-cream/50 border-cream/20 bg-cream/5',
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('bookings');

  const tabs = [
    { id: 'bookings', label: 'My Bookings', icon: Calendar },
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'tickets', label: 'QR Tickets', icon: QrCode },
  ];

  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex items-start justify-between mb-12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gold-600 mb-2">Welcome Back</p>
            <h1 className="font-cormorant text-4xl italic text-cream">Your Dashboard</h1>
          </div>
          <button className="relative w-10 h-10 glass border border-white/10 flex items-center justify-center text-cream/50 hover:text-gold-400 transition-colors">
            <Bell size={16} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold-500 rounded-full text-[9px] font-bold text-obsidian flex items-center justify-center">2</span>
          </button>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Active Events', value: '2', icon: Calendar, delta: '' },
            { label: 'Days to Event', value: '78', icon: Clock, delta: 'days' },
            { label: 'Planning Progress', value: '75%', icon: TrendingUp, delta: '+5% this week' },
            { label: 'Messages', value: '3', icon: MessageCircle, delta: 'unread' },
          ].map(({ label, value, icon: Icon, delta }) => (
            <div key={label} className="glass border border-white/5 p-5">
              <Icon size={16} className="text-gold-600 mb-3" />
              <p className="font-cormorant text-3xl text-cream mb-1">{value}</p>
              <p className="text-cream/40 text-xs">{label}</p>
              {delta && <p className="text-gold-600 text-xs mt-1">{delta}</p>}
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-white/5 mb-8">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-6 py-4 text-xs font-medium tracking-[0.15em] uppercase transition-all relative ${
                activeTab === id ? 'text-gold-400' : 'text-cream/30 hover:text-cream/60'
              }`}
            >
              <Icon size={13} />
              <span className="hidden sm:inline">{label}</span>
              {activeTab === id && <span className="absolute bottom-0 left-0 right-0 h-px bg-gold-500" />}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {mockBookings.map((booking) => (
              <div key={booking.id} className="glass border border-white/5 p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-[10px] font-semibold tracking-[0.15em] uppercase border px-2 py-0.5 ${statusColors[booking.status]}`}>
                        {booking.status}
                      </span>
                      <span className="text-cream/30 text-xs">{booking.id}</span>
                    </div>
                    <h3 className="font-cormorant text-2xl italic text-cream mb-1">{booking.event}</h3>
                    <p className="text-cream/40 text-sm">
                      {new Date(booking.date).toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      {' · '}{booking.location} · {booking.guests} guests
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button className="btn-outline-gold text-xs py-2 px-4">View Invoice</button>
                    <button className="btn-gold text-xs py-2 px-4">Message Planner</button>
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-cream/40 tracking-wide">Planning Progress</span>
                    <span className="text-xs text-gold-400 font-semibold">{booking.progress}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold-700 to-gold-400 rounded-full transition-all duration-1000"
                      style={{ width: `${booking.progress}%` }}
                    />
                  </div>
                </div>

                {/* Milestones */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                  {['Booking Confirmed', 'Venue Secured', 'Vendors Booked', 'Final Review'].map((m, i) => (
                    <div key={m} className={`flex items-center gap-2 text-xs ${
                      i < Math.floor(booking.progress / 25) ? 'text-green-400' : 'text-cream/30'
                    }`}>
                      <CheckCircle2 size={12} />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Upload inspiration */}
            <div className="glass border border-dashed border-gold-800/40 p-8 text-center hover:border-gold-600/40 transition-colors cursor-pointer group">
              <Upload size={24} className="text-gold-600/40 group-hover:text-gold-400 transition-colors mx-auto mb-3" />
              <p className="text-cream/40 text-sm group-hover:text-cream/60 transition-colors">
                Upload inspiration images, mood boards, or references
              </p>
              <p className="text-cream/20 text-xs mt-1">JPEG, PNG, PDF up to 20MB</p>
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div className="glass border border-white/5 p-12 text-center">
            <FileText size={40} className="text-cream/20 mx-auto mb-4" />
            <p className="font-cormorant text-2xl italic text-cream/40">No invoices yet.</p>
            <p className="text-cream/30 text-sm mt-2">Invoices will appear here once your booking is confirmed.</p>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="glass border border-white/5 p-12 text-center">
            <MessageCircle size={40} className="text-cream/20 mx-auto mb-4" />
            <p className="font-cormorant text-2xl italic text-cream/40">Chat coming soon.</p>
            <p className="text-cream/30 text-sm mt-2">Direct communication with your event planner will appear here.</p>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="glass border border-white/5 p-12 text-center">
            <QrCode size={40} className="text-gold-600/40 mx-auto mb-4" />
            <p className="font-cormorant text-2xl italic text-cream/40">Your QR tickets.</p>
            <p className="text-cream/30 text-sm mt-2">Digital event tickets will be generated 7 days before your event.</p>
          </div>
        )}
      </div>
    </div>
  );
}
