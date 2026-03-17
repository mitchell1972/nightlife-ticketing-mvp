'use client';

import { useState } from 'react';
import FeaturedCarousel from './components/FeaturedCarousel';
import EventCard from './components/EventCard';
import { events, categories, getEventsByCategory } from './data/mockData';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredEvents = getEventsByCategory(activeCategory);
  const trendingEvents = [...events]
    .sort((a, b) => (b.sold / b.capacity) - (a.sold / a.capacity))
    .slice(0, 4);

  return (
    <div>
      {/* Hero / Featured Carousel */}
      <FeaturedCarousel />

      {/* Category Filter + Events Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="text-3xl font-bold text-white">Upcoming Events</h2>
        </div>

        {/* Category filter buttons */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25'
                  : 'glass text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              <span className="mr-1.5">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No events found in this category.</p>
          </div>
        )}
      </section>

      {/* Trending This Week */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Trending This Week</h2>
          <p className="text-gray-500">The hottest events selling fast right now</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trendingEvents.map((event, index) => (
            <div
              key={event.id}
              className="glass rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 group"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Gradient block */}
                <div className={`sm:w-48 h-32 sm:h-auto bg-gradient-to-br ${event.gradient} relative flex-shrink-0`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-black text-white/30">#{index + 1}</span>
                  </div>
                </div>
                {/* Content */}
                <div className="p-5 flex-1 min-w-0">
                  <span className="text-xs font-medium text-violet-400 uppercase tracking-wider">
                    {event.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 group-hover:text-violet-300 transition-colors truncate">
                    {event.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    {event.venue} &middot; {event.location}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-bold text-white">${event.price}</span>
                    <span className="text-xs text-red-400 font-medium">
                      {Math.round((event.sold / event.capacity) * 100)}% sold
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
