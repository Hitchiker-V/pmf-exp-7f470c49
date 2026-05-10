'use client';

import { useState } from 'react';

export default function Home() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailInput = (document.getElementById('email') as HTMLInputElement).value.trim();
    if (!emailInput) return;

    setStatus('loading');

    try {
      const response = await fetch('https://xfkziloyyotnnxkypgmb.supabase.co/functions/v1/capture-signal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer sb_publishable_d3kt6XD5eiRULfvjDZ2IUg_iPgfRNut'
        },
        body: JSON.stringify({
          experiment_id: "7f470c49",
          signal_type: "email_signup",
          value: emailInput,
          raw_data: { source: "landing_page" }
        })
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* HERO */}
      <div className="max-w-4xl mx-auto text-center pt-20 px-6">
        <h1 className="text-6xl font-bold tracking-tighter mb-6">Unlock Peer Secrets</h1>
        <p className="text-2xl text-zinc-400 mb-10">Discover what sets high-achievers apart and get ahead in your career</p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input 
            type="email" 
            id="email" 
            placeholder="your@email.com" 
            required 
            className="w-full px-8 py-5 bg-zinc-900 border border-zinc-700 rounded-3xl text-xl focus:outline-none focus:border-white"
          />
          <button 
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-white hover:bg-zinc-100 text-black py-5 px-8 rounded-3xl font-semibold text-2xl transition disabled:opacity-70"
          >
            {status === 'loading' ? 'Submitting...' : 
             status === 'success' ? '✅ Success!' : 
             'Get Instant Access'}
          </button>
        </form>
        <p className="text-xs text-zinc-500 mt-6">$49 one-time — limited time offer</p>
      </div>

      {/* PROBLEM SECTION */}
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Are You Stuck in a Career Rut?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="bg-zinc-900 p-8 rounded-3xl">Feeling undervalued and overlooked for promotions</div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">Uncertain about the skills you need to succeed</div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">Frustrated with the lack of clear guidance on career advancement</div>
          
        </div>
      </div>

      {/* SOLUTION SECTION */}
      <div className="bg-zinc-900 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8">Introducing CareerCompare</h2>
          <p className="text-xl text-zinc-400 text-center max-w-2xl mx-auto mb-12">Our innovative platform analyzes your skills and experience against those of successful peers, providing you with a personalized roadmap to career success</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Expert-driven analysis of your strengths and weaknesses</div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Benchmarking against high-achievers in your industry</div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">Actionable recommendations for skill development and career growth</div>
            
          </div>
        </div>
      </div>

      <div className="text-center py-12 text-zinc-500 text-sm">
        Powered by PMF Autopilot • Experiment #7f470c49
      </div>
    </main>
  );
}