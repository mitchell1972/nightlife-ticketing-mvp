'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getFeaturedEvents, formatDate, formatTime } from '../data/mockData';

const BASE = '/nightlife-ticketing-mvp';

export default function FeaturedCarousel() {
  const featured = getFeaturedEvents();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featured.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const event = featured[current];

  return (
    <section className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      {/* Background gradient */}
      {featured.map((e, i) => (
        <div
          key={e.id}
          className={`absolute inset-0 bg-gradient-to-br ${e.gradient} transition-opacity duration-1000 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16">
        <div className="max-w-2xl">
          {/* Category badge */}
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-white/80 bg-white/10 backdrop-blur px-3 py-1 rounded-full mb-4">
            {event.category} &middot; {event.location}
          </span>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
            {event.title}
          </h1>

          {/* Details */}
          <div className="flex flex-wrap items-center gap-4 text-gray-300 mb-6">
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(event.date)}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatTime(event.time)}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {event.venue}
            </span>
          </div>

          {/* Price & CTA */}
          <div className="flex items-center gap-4">
            <Link
              href={`${BASE}/events/${event.id}`}
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold px-8 py-3 rounded-xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-violet-500/25"
            >
              Get Tickets &mdash; From ${event.price}
            </Link>
            <Link
              href={`${BASE}/events/${event.id}`}
              className="text-white/70 hover:text-white transition-colors font-medium"
            >
              Learn More &rarr;
            </Link>
          </div>
        </div>

        {/* Carousel indicators */}
        <div className="flex gap-2 mt-8">
          {featured.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-8 bg-white'
                  : 'w-4 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
