import React, { useState } from 'react';
import { ReliefRequest, RequestType, UrgencyLevel, RequestStatus } from '../types';
import { analyzeRequestWithAI } from '../services/geminiService';
import { Send, MapPin, AlertCircle, Loader2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface RequestHelpProps {
  onSubmit: (request: ReliefRequest) => void;
}

// Simple UUID generator fallback if no library
const generateId = () => Math.random().toString(36).substr(2, 9);

const RequestHelp: React.FC<RequestHelpProps> = ({ onSubmit }) => {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [name, setName] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !location || !name) return;

    setIsAnalyzing(true);

    try {
      // AI Processing
      const aiResult = await analyzeRequestWithAI(description);

      const newRequest: ReliefRequest = {
        id: generateId(),
        requesterName: name,
        location,
        description,
        type: aiResult.type as RequestType,
        urgency: aiResult.urgency as UrgencyLevel,
        status: RequestStatus.OPEN,
        timestamp: Date.now(),
        aiAnalysis: aiResult.summary
      };

      onSubmit(newRequest);
      setSubmitted(true);
      // Reset after delay or navigation logic
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl shadow-lg border border-green-100 text-center animate-fade-in">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
          <Send className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Request Received</h3>
        <p className="text-gray-600 max-w-md">
          Help is on the way, {name}. We have analyzed your request and prioritized it based on urgency. A volunteer will be assigned shortly.
        </p>
        <button 
          onClick={() => { setSubmitted(false); setDescription(''); setLocation(''); setName(''); }}
          className="mt-6 text-indigo-600 font-medium hover:text-indigo-800 hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <AlertCircle className="w-6 h-6" /> Request Immediate Assistance
          </h2>
          <p className="text-indigo-100 mt-2">
            Describe your situation clearly. Our AI will automatically categorize and prioritize your request for the fastest response.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              placeholder="Full Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                placeholder="Address, Building, or GPS Coordinates"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Situation Description</label>
            <textarea 
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none h-32 resize-none"
              placeholder="E.g., We are stuck on the second floor, water is rising. 3 adults, 1 child. Need evacuation and drinking water."
            />
            <p className="text-xs text-gray-500 mt-2 text-right">
              AI analysis will determine urgency automatically.
            </p>
          </div>

          <button 
            type="submit" 
            disabled={isAnalyzing}
            className={`w-full py-3 px-6 rounded-lg text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.99]
              ${isAnalyzing ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'}
            `}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Analyzing Situation...
              </>
            ) : (
              <>
                Submit Request <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>

      <div className="mt-6 flex gap-4 justify-center">
         <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-medium border border-red-100 flex items-center gap-2">
           <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
           Emergency: Call 911 if life-threatening
         </div>
      </div>
    </div>
  );
};

export default RequestHelp;