import React, { useState } from 'react';
import { Search, Filter, MapPin, Calendar, Tag } from 'lucide-react';

const dummyItems = [
  { id: 1, title: 'MacBook Pro', description: 'Left in Library 2nd floor. Has a small scratch on the logo.', category: 'Electronics', location: 'Central Library', date: '2026-08-15', status: 'lost', imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800', postedBy: 'John Doe' },
  { id: 2, title: 'Water Bottle', description: 'Blue Hydroflask with stickers found near gym entrance.', category: 'Personal', location: 'University Gym', date: '2026-08-16', status: 'found', imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800', postedBy: 'Jane Smith' },
  { id: 3, title: 'Keys', description: 'Car keys with a red lanyard. Found on a table.', category: 'Keys', location: 'Cafeteria', date: '2026-08-17', status: 'lost', imageUrl: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=800', postedBy: 'Alex J.' },
  { id: 4, title: 'Notebook', description: 'Math 101 notes, black spiral notebook.', category: 'Books', location: 'Room 304', date: '2026-08-14', status: 'found', imageUrl: 'https://images.unsplash.com/photo-1531346878377-a541e4ab04ce?auto=format&fit=crop&q=80&w=800', postedBy: 'Admin' },
  { id: 5, title: 'Wireless Earbuds', description: 'White earbuds case left on a bench.', category: 'Electronics', location: 'Quad', date: '2026-08-18', status: 'found', imageUrl: 'https://images.unsplash.com/photo-1606220588913-b3aecb492021?auto=format&fit=crop&q=80&w=800', postedBy: 'Sam K.' },
];

export default function Directory() {
  const [filter, setFilter] = useState('all'); // all, lost, found
  
  const filteredItems = dummyItems.filter(item => filter === 'all' ? true : item.status === filter);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <h1 className="font-sans font-bold text-4xl text-primary">Directory Archive</h1>
          <p className="text-slate max-w-md">Browse through the central ledger of lost and found items. Claim what is yours or help others recover theirs.</p>
        </div>
        
        {/* Filters */}
        <div className="flex gap-2 p-1 bg-primary/5 rounded-full self-start md:self-auto">
          <button onClick={() => setFilter('all')} className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'all' ? 'bg-primary text-background shadow-md' : 'text-slate hover:bg-primary/10'}`}>All</button>
          <button onClick={() => setFilter('lost')} className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'lost' ? 'bg-primary text-background shadow-md' : 'text-slate hover:bg-primary/10'}`}>Lost</button>
          <button onClick={() => setFilter('found')} className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${filter === 'found' ? 'bg-primary text-background shadow-md' : 'text-slate hover:bg-primary/10'}`}>Found</button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="group bg-white border border-primary/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer">
            <div className="relative h-48 w-full overflow-hidden">
              <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${item.status === 'lost' ? 'bg-red-500/90 text-white' : 'bg-green-500/90 text-white'}`}>
                  {item.status}
                </span>
              </div>
            </div>
            
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-sans font-bold text-xl mb-2 text-primary">{item.title}</h3>
              <p className="text-sm text-slate line-clamp-2 mb-4 flex-1">{item.description}</p>
              
              <div className="flex flex-col gap-2 mt-auto text-xs font-mono text-slate/80">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-accent" />
                  <span>{item.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3 h-3 text-accent" />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-3 h-3 text-accent" />
                  <span>{item.category}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <div className="w-full py-20 flex flex-col items-center justify-center text-center">
          <Search className="w-12 h-12 text-slate/30 mb-4" />
          <h3 className="font-sans font-bold text-xl text-primary mb-2">No items found</h3>
          <p className="text-slate">Try adjusting your filters.</p>
        </div>
      )}
    </div>
  );
}
