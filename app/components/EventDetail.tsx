'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Event, ticketTypes, formatDate, formatTime, getAvailabilityPercent } from '../data/mockData';

const BASE = '/nightlife-ticketing-mvp';

export default function EventDetail({ event }: { event: Event }) {
  const [selectedTicketType, setSelectedTicketType] = useState('general');
  const [quantity, setQuantity] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const availability = getAvailabilityPercent(event);
  const remaining = event.capacity - event.sold;
  const selectedType = ticketTypes.find((t) => t.id === selectedTicketType)!;
  const totalPrice = (event.price * selectedType.priceMultiplier * quantity).toFixed(2);

  return (
    <div>
      {/* Hero Section */}
      <div className={`relative h-[50vh] min-h-[400px] bg-gradient-to-br ${event.gradient}`}>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/60 to-transparent" />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-12">
          <Link
            href={`${BASE}/events`}
            className="text-white/60 hover:text-white text-sm mb-4 inline-flex items-center gap-1 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Events
          </Link>

          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-white/80 bg-white/10 backdrop-blur px-3 py-1 rounded-full mb-3 w-fit">
            {event.category}
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4">
            {event.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-gray-300 text-sm sm:text-base">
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
              {event.venue}, {event.location}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">About This Event</h2>
              <p className="text-gray-400 leading-relaxed">{event.description}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Lineup</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {event.lineup.map((artist, i) => (
                  <div
                    key={artist}
                    className="glass rounded-xl p-4 text-center hover:border-violet-500/30 transition-all duration-300 group"
                  >
                    <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${event.gradient} mb-3 flex items-center justify-center`}>
                      <span className="text-white font-bold text-lg">
                        {artist.charAt(0)}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">
                      {artist}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {i === 0 ? 'Headliner' : 'Artist'}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Availability</h2>
              <div className="glass rounded-xl p-6">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <span className="text-3xl font-bold text-white">{remaining}</span>
                    <span className="text-gray-500 ml-2">tickets remaining</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-white">{event.sold}</span>
                    <span className="text-gray-500 ml-1">/ {event.capacity} sold</span>
                  </div>
                </div>
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      availability >= 90
                        ? 'bg-gradient-to-r from-red-500 to-orange-500'
                        : availability >= 70
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                        : 'bg-gradient-to-r from-violet-500 to-fuchsia-500'
                    }`}
                    style={{ width: `${availability}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">{availability}% of tickets sold</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Venue</h2>
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-bold text-white">{event.venue}</h3>
                <p className="text-sm text-gray-400 mt-1">{event.location}</p>
                <div className="mt-4 h-40 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center">
                  <span className="text-gray-600 text-sm">Map Placeholder</span>
                </div>
              </div>
            </section>
          </div>

          {/* Right: Ticket Selector */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="glass rounded-2xl p-6 pulse-glow">
                <h3 className="text-xl font-bold text-white mb-6">Get Tickets</h3>

                <div className="space-y-3 mb-6">
                  {ticketTypes.map((type) => {
                    const typePrice = (event.price * type.priceMultiplier).toFixed(0);
                    return (
                      <button
                        key={type.id}
                        onClick={() => setSelectedTicketType(type.id)}
                        className={`w-full text-left rounded-xl p-4 transition-all duration-200 border ${
                          selectedTicketType === type.id
                            ? 'bg-violet-500/10 border-violet-500/50'
                            : 'bg-white/5 border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className={`font-semibold ${
                              selectedTicketType === type.id ? 'text-violet-300' : 'text-white'
                            }`}>
                              {type.label}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">{type.description}</p>
                          </div>
                          <span className="text-lg font-bold text-white">${typePrice}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mb-6">
                  <label className="text-sm text-gray-400 mb-2 block">Quantity</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      -
                    </button>
                    <span className="text-xl font-bold text-white w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(10, quantity + 1))}
                      className="w-10 h-10 glass rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 mb-6">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>{selectedType.label} x {quantity}</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Service fee</span>
                    <span>${(Number(totalPrice) * 0.05).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-white mt-3">
                    <span>Total</span>
                    <span>${(Number(totalPrice) * 1.05).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowConfirmation(true)}
                  className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold py-4 rounded-xl transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/25"
                >
                  Get Tickets &mdash; ${(Number(totalPrice) * 1.05).toFixed(2)}
                </button>

                <p className="text-xs text-gray-600 text-center mt-3">
                  Secure checkout &middot; Instant delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass rounded-2xl p-8 max-w-md w-full">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Tickets Reserved!</h3>
              <p className="text-gray-400 mb-6">
                {quantity}x {selectedType.label} for {event.title}
              </p>
              <p className="text-sm text-gray-500 mb-6">
                This is a demo. In a real app, you would proceed to payment.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1 glass py-3 rounded-xl text-white font-medium hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
                <Link
                  href={`${BASE}/tickets`}
                  className="flex-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 rounded-xl text-white font-medium text-center hover:from-violet-500 hover:to-fuchsia-500 transition-all"
                >
                  View Tickets
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
