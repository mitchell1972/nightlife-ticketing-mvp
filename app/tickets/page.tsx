'use client';

import Link from 'next/link';
import { purchasedTickets, formatDate, formatTime } from '../data/mockData';

const BASE = '/nightlife-ticketing-mvp';

function QRCodePlaceholder({ code }: { code: string }) {
  // Generate a deterministic pattern based on the code string
  const cells: boolean[][] = [];
  for (let row = 0; row < 9; row++) {
    cells[row] = [];
    for (let col = 0; col < 9; col++) {
      const charCode = code.charCodeAt((row * 9 + col) % code.length);
      cells[row][col] = charCode % 3 !== 0;
    }
  }
  // Fixed corner patterns (QR code style)
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      cells[i][j] = true;
      cells[i][6 + j] = i === 1 && j === 1 ? false : true;
      cells[6 + i][j] = i === 1 && j === 1 ? false : true;
    }
  }
  cells[1][1] = false;

  return (
    <div className="bg-white p-3 rounded-lg inline-block">
      <div className="grid grid-cols-9 gap-[2px]">
        {cells.map((row, ri) =>
          row.map((cell, ci) => (
            <div
              key={`${ri}-${ci}`}
              className={`w-3 h-3 rounded-[1px] ${cell ? 'bg-gray-900' : 'bg-white'}`}
            />
          ))
        )}
      </div>
      <p className="text-[8px] text-gray-500 text-center mt-1 font-mono">{code}</p>
    </div>
  );
}

export default function TicketsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-white mb-2">My Tickets</h1>
          <p className="text-gray-500">Your upcoming event tickets</p>
        </div>

        {/* Tickets */}
        <div className="space-y-6">
          {purchasedTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="glass rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row">
                {/* Left gradient strip */}
                <div className={`md:w-2 w-full h-2 md:h-auto bg-gradient-to-b ${ticket.gradient}`} />

                {/* Ticket content */}
                <div className="flex-1 p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    {/* Event info */}
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-medium text-violet-400 uppercase tracking-wider">
                        {ticket.ticketType}
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">
                        <Link
                          href={`${BASE}/events/${ticket.eventId}`}
                          className="hover:text-violet-300 transition-colors"
                        >
                          {ticket.eventTitle}
                        </Link>
                      </h3>

                      <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-400">
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {formatDate(ticket.date)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {formatTime(ticket.time)}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {ticket.venue}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-4">
                        <div>
                          <span className="text-xs text-gray-500">Quantity</span>
                          <p className="text-white font-semibold">{ticket.quantity}</p>
                        </div>
                        <div className="w-px h-8 bg-white/10" />
                        <div>
                          <span className="text-xs text-gray-500">Total Paid</span>
                          <p className="text-white font-semibold">${ticket.totalPrice}</p>
                        </div>
                      </div>
                    </div>

                    {/* QR Code */}
                    <div className="flex flex-col items-center">
                      <QRCodePlaceholder code={ticket.qrCode} />
                      <p className="text-xs text-gray-500 mt-2">Scan at entry</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state hint */}
        {purchasedTickets.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              href={`${BASE}/events`}
              className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors font-medium"
            >
              Explore more events
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
