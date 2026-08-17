import React, { useState } from 'react';
import { UploadCloud, CheckCircle } from 'lucide-react';

export default function Report() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Electronics',
    location: '',
    date: '',
    status: 'lost',
    imageUrl: '',
    postedBy: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center px-6">
        <div className="bg-white border border-primary/10 rounded-[2rem] p-12 shadow-2xl max-w-lg w-full text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="font-sans font-bold text-3xl mb-4 text-primary">Report Logged</h2>
          <p className="text-slate mb-8">Your item report has been securely added to the ledger. Our telemetry matching algorithms are now monitoring the database.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="magnetic-btn bg-primary text-accent px-8 py-4 rounded-full font-bold text-sm"
          >
            <span className="relative z-10">File Another Report</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-16 flex justify-center">
      <div className="w-full max-w-3xl">
        <div className="mb-12">
          <h1 className="font-sans font-bold text-4xl text-primary mb-4">Report an Item</h1>
          <p className="text-slate">Submit the details of a lost or found item. Accuracy improves algorithmic matching.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-primary/10 rounded-[2rem] p-8 md:p-12 shadow-2xl flex flex-col gap-8">
          
          <div className="flex gap-4">
            <label className="flex-1 cursor-pointer">
              <input type="radio" name="status" value="lost" checked={formData.status === 'lost'} onChange={handleChange} className="peer sr-only" />
              <div className="py-4 text-center rounded-xl border border-primary/20 peer-checked:bg-primary peer-checked:text-accent font-bold transition-colors">
                I Lost Something
              </div>
            </label>
            <label className="flex-1 cursor-pointer">
              <input type="radio" name="status" value="found" checked={formData.status === 'found'} onChange={handleChange} className="peer sr-only" />
              <div className="py-4 text-center rounded-xl border border-primary/20 peer-checked:bg-primary peer-checked:text-accent font-bold transition-colors">
                I Found Something
              </div>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm text-primary">Item Title</label>
              <input required name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Space Gray MacBook Pro" className="bg-background rounded-xl p-4 border border-primary/10 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm text-primary">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="bg-background rounded-xl p-4 border border-primary/10 focus:outline-none focus:border-accent transition-colors text-sm appearance-none">
                <option>Electronics</option>
                <option>Personal</option>
                <option>Keys</option>
                <option>Books</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm text-primary">Detailed Description</label>
            <textarea required name="description" value={formData.description} onChange={handleChange} placeholder="Describe any distinguishing features, stickers, scratches..." rows={4} className="bg-background rounded-xl p-4 border border-primary/10 focus:outline-none focus:border-accent transition-colors text-sm resize-none"></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm text-primary">Last Known Location</label>
              <input required name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Library 2nd Floor" className="bg-background rounded-xl p-4 border border-primary/10 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm text-primary">Date</label>
              <input required type="date" name="date" value={formData.date} onChange={handleChange} className="bg-background rounded-xl p-4 border border-primary/10 focus:outline-none focus:border-accent transition-colors text-sm" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm text-primary">Image URL (Optional)</label>
            <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://..." className="bg-background rounded-xl p-4 border border-primary/10 focus:outline-none focus:border-accent transition-colors text-sm font-mono" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm text-primary">Your Name</label>
            <input required name="postedBy" value={formData.postedBy} onChange={handleChange} placeholder="John Doe" className="bg-background rounded-xl p-4 border border-primary/10 focus:outline-none focus:border-accent transition-colors text-sm" />
          </div>

          <div className="pt-6 border-t border-primary/10 flex justify-end">
             <button type="submit" className="magnetic-btn bg-accent text-primary px-10 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2">
                <span className="relative z-10">Submit Report</span>
             </button>
          </div>

        </form>
      </div>
    </div>
  );
}
