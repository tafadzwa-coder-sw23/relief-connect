import React, { useState } from 'react';
import { ReliefRequest, UrgencyLevel, RequestStatus, Volunteer } from '../types';
import { MapPin, Clock, CheckCircle, Search, User, Users, X, Phone, BadgeCheck } from 'lucide-react';

interface VolunteerFeedProps {
  requests: ReliefRequest[];
  volunteers: Volunteer[];
  onAccept: (id: string) => void;
}

const VolunteerFeed: React.FC<VolunteerFeedProps> = ({ requests, volunteers, onAccept }) => {
  const [filter, setFilter] = useState('ALL');
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);
  
  const filteredRequests = requests.filter(r => {
    if (r.status === RequestStatus.RESOLVED) return false;
    if (filter === 'ALL') return true;
    if (filter === 'CRITICAL') return r.urgency === UrgencyLevel.CRITICAL || r.urgency === UrgencyLevel.HIGH;
    return true;
  });

  const getUrgencyColor = (u: UrgencyLevel) => {
    switch (u) {
      case UrgencyLevel.CRITICAL: return 'bg-red-100 text-red-700 border-red-200';
      case UrgencyLevel.HIGH: return 'bg-orange-100 text-orange-700 border-orange-200';
      case UrgencyLevel.MEDIUM: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getVolunteerName = (id: string) => {
    return volunteers.find(v => v.id === id)?.name || 'Unknown Volunteer';
  };

  return (
    <div className="animate-fade-in relative">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content: Mission Feed */}
        <div className="flex-1 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Mission Feed</h2>
              <p className="text-gray-500 text-sm">Find tasks matching your location and skills.</p>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setFilter('ALL')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === 'ALL' ? 'bg-gray-800 text-white' : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'}`}
              >
                All Requests
              </button>
              <button 
                onClick={() => setFilter('CRITICAL')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === 'CRITICAL' ? 'bg-red-600 text-white' : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'}`}
              >
                Critical Only
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRequests.map((req) => (
              <div key={req.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col h-full">
                <div className="p-5 flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold border ${getUrgencyColor(req.urgency)}`}>
                      {req.urgency}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {new Date(req.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                  
                  <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">{req.type.replace('_', ' & ')}</h3>
                  
                  <div className="flex items-start gap-2 text-gray-500 text-sm mb-3">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-1">{req.location}</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {req.description}
                  </p>

                  {req.aiAnalysis && (
                    <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 mb-4">
                      <p className="text-xs text-indigo-800 italic">
                        <span className="font-semibold not-italic">AI Summary:</span> {req.aiAnalysis}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-xl flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User className="w-4 h-4" />
                    <span>{req.requesterName}</span>
                  </div>
                  
                  {req.status === RequestStatus.IN_PROGRESS ? (
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                        In Progress <CheckCircle className="w-3 h-3" />
                      </span>
                      {req.assignedVolunteerId && (
                        <button 
                          onClick={() => {
                            const vol = volunteers.find(v => v.id === req.assignedVolunteerId);
                            if (vol) setSelectedVolunteer(vol);
                          }}
                          className="text-xs text-indigo-600 hover:underline"
                        >
                          by {getVolunteerName(req.assignedVolunteerId)}
                        </button>
                      )}
                    </div>
                  ) : (
                    <button 
                      onClick={() => onAccept(req.id)}
                      className="px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition"
                    >
                      Accept Mission
                    </button>
                  )}
                </div>
              </div>
            ))}

            {filteredRequests.length === 0 && (
              <div className="col-span-full py-12 text-center text-gray-400 bg-white rounded-xl border border-dashed border-gray-300">
                <Search className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>No active requests matching your criteria.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: Volunteer Directory */}
        <div className="w-full lg:w-80 flex-shrink-0 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600"/> Active Volunteers
            </h3>
            <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
              {volunteers.length} Online
            </span>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {volunteers.map((vol, idx) => (
              <div 
                key={vol.id} 
                onClick={() => setSelectedVolunteer(vol)}
                className={`p-4 cursor-pointer hover:bg-gray-50 transition border-b border-gray-50 last:border-0 flex items-start gap-3 group
                  ${selectedVolunteer?.id === vol.id ? 'bg-indigo-50 hover:bg-indigo-50' : ''}`}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {vol.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 border-2 border-white rounded-full ${vol.status === 'AVAILABLE' ? 'bg-green-500' : 'bg-amber-500'}`} />
                </div>
                
                <div>
                  <p className="font-semibold text-gray-800 text-sm group-hover:text-indigo-600 transition-colors">{vol.name}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span className="truncate max-w-[140px]">{vol.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Volunteer Profile Modal */}
      {selectedVolunteer && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div 
            className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 relative"
            onClick={e => e.stopPropagation()}
          >
            {/* Header / Cover */}
            <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
               <button 
                 onClick={() => setSelectedVolunteer(null)}
                 className="absolute top-4 right-4 p-1.5 bg-white/20 hover:bg-white/40 text-white rounded-full transition"
               >
                 <X className="w-5 h-5" />
               </button>
            </div>

            {/* Profile Content */}
            <div className="px-6 pb-6">
              <div className="relative -mt-12 mb-4 flex justify-between items-end">
                <div className="w-24 h-24 rounded-full border-4 border-white bg-white shadow-md flex items-center justify-center text-3xl font-bold text-indigo-600">
                  {selectedVolunteer.name.charAt(0)}
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${selectedVolunteer.status === 'AVAILABLE' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {selectedVolunteer.status}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedVolunteer.name}</h2>
                <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                  <MapPin className="w-4 h-4" /> {selectedVolunteer.location}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">About</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {selectedVolunteer.bio || "No bio available for this volunteer."}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Skills & Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedVolunteer.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium flex items-center gap-1">
                        <BadgeCheck className="w-3 h-3" /> {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedVolunteer.contact && (
                   <div className="pt-4 border-t border-gray-100">
                     <button 
                       onClick={() => alert(`Contacting ${selectedVolunteer.name} at ${selectedVolunteer.contact}...`)}
                       className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-2.5 rounded-lg hover:bg-gray-800 transition shadow-sm font-medium text-sm"
                     >
                       <Phone className="w-4 h-4" /> Contact Volunteer
                     </button>
                   </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Backdrop click handler */}
          <div className="absolute inset-0" onClick={() => setSelectedVolunteer(null)} />
        </div>
      )}
    </div>
  );
};

export default VolunteerFeed;