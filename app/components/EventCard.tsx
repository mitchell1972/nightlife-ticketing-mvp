'use client';

import Link from 'next/link';
import { Event, formatDate, formatTime, getAvailabilityPercent } from '../data/mockData';

const BASE = '/nightlife-ticketing-mvp';

const categoryColors: Record<string, string> = {
  club: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  concert: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  festival: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30',
  lounge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
};

export default function EventCard({ event }: { event: Event }) {
  const availability = getAvailabilityPercent(event);
  const remaining = event.capacity - event.sold;
  const isAlmostSoldOut = availability >= 85;

  return (
    <Link href={`${BASE}/events/${event.id}`}>
      <div className="group glass rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/10 cursor-pointer">
        {/* Gradient Image Placeholder */}
        <div className={`relative h-48 bg-gradient-to-br ${event.gradient}`}>
          <div className="absolute inset-0 bg-black/20" />
          {/* Date badge */}
          <div className="absolute top-3 left-3 glass rounded-lg px-3 py-1.5">
            <p className="text-xs font-bold text-white">{formatDate(event.date)}</p>
          </div>
          {/* Category tag */}
          <div className="absolute top-3 right-3">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${categoryColors[event.category]}`}>
              {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
            </span>
          </div>
          {/* Almost sold out indicator */}
          {isAlmostSoldOut && (
            <div className="absolute bottom-3 left-3 bg-red-500/90 text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
              Almost Sold Out
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors mb-1 truncate">
            {event.title}
          </h3>
          <p className="text-sm text-gray-400 mb-3 flex items-center gap-1.5">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{event.venue} &middot; {event.location}</span>
          </p>

          {/* Time */}
          <p className="text-sm text-gray-500 mb-3 flex items-center gap-1.5">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {formatTime(event.time)}
          </p>

          {/* Availability bar */}
          <div className="mb-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-500">{remaining} tickets left</span>
              <span className="text-gray-500">{availability}% sold</span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  availability >= 90
                    ? 'bg-red-500'
                    : availability >= 70
                    ? 'bg-amber-500'
                    : 'bg-gradient-to-r from-violet-500 to-fuchsia-500'
                }`}
                style={{ width: `${availability}%` }}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-white">${event.price}</span>
              <span className="text-xs text-gray-500 ml-1">/ person</span>
            </div>
            <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-xs font-semibold px-4 py-2 rounded-lg group-hover:from-violet-500 group-hover:to-fuchsia-500 transition-all">
              Get Tickets
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
