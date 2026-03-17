import Link from 'next/link';
import { events, getEventById } from '../../data/mockData';
import EventDetail from '../../components/EventDetail';

const BASE = '/nightlife-ticketing-mvp';

export function generateStaticParams() {
  return events.map((event) => ({
    id: event.id,
  }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="pt-24 pb-20 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-4">Event Not Found</h1>
          <p className="text-gray-500 mb-8">The event you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href={`${BASE}/events`}
            className="text-violet-400 hover:text-violet-300 font-medium"
          >
            &larr; Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return <EventDetail event={event} />;
}
