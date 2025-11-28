import React, { useState } from 'react';
import { UserRole, ReliefRequest, RequestStatus, Volunteer } from './types';
import { INITIAL_REQUESTS, INITIAL_RESOURCES, INITIAL_VOLUNTEERS } from './constants';
import Dashboard from './components/Dashboard';
import RequestHelp from './components/RequestHelp';
import VolunteerFeed from './components/VolunteerFeed';
import AIChat from './components/AIChat';
import { LayoutDashboard, HandHeart, Radio, Menu, X, ShieldAlert } from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.COORDINATOR);
  const [requests, setRequests] = useState<ReliefRequest[]>(INITIAL_REQUESTS);
  const [volunteers] = useState<Volunteer[]>(INITIAL_VOLUNTEERS);
  const [resources] = useState(INITIAL_RESOURCES);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNewRequest = (req: ReliefRequest) => {
    setRequests(prev => [req, ...prev]);
  };

  const handleAcceptRequest = (id: string) => {
    setRequests(prev => prev.map(r => 
      r.id === id ? { ...r, status: RequestStatus.IN_PROGRESS, assignedVolunteerId: 'current-user' } : r
    ));
  };

  const NavItem = ({ targetRole, icon: Icon, label }: { targetRole: UserRole, icon: any, label: string }) => (
    <button
      onClick={() => { setRole(targetRole); setMobileMenuOpen(false); }}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all font-medium
        ${role === targetRole 
          ? 'bg-white text-indigo-600 shadow-sm' 
          : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'}`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation */}
      <nav className="bg-indigo-600 shadow-lg z-40 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-lg">
                <ShieldAlert className="w-6 h-6 text-indigo-600" />
              </div>
              <span className="text-white text-xl font-bold tracking-tight">ReliefConnect</span>
            </div>
            
            <div className="hidden md:flex space-x-2">
              <NavItem targetRole={UserRole.AFFECTED} icon={Radio} label="I Need Help" />
              <NavItem targetRole={UserRole.VOLUNTEER} icon={HandHeart} label="Volunteer" />
              <NavItem targetRole={UserRole.COORDINATOR} icon={LayoutDashboard} label="Coordinator" />
            </div>

            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white p-2 hover:bg-indigo-700 rounded-md"
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden px-2 pt-2 pb-3 space-y-1 bg-indigo-800 shadow-inner">
             <NavItem targetRole={UserRole.AFFECTED} icon={Radio} label="I Need Help" />
             <NavItem targetRole={UserRole.VOLUNTEER} icon={HandHeart} label="Volunteer Portal" />
             <NavItem targetRole={UserRole.COORDINATOR} icon={LayoutDashboard} label="Coordinator Dashboard" />
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
           <h1 className="text-3xl font-bold text-gray-900">
             {role === UserRole.COORDINATOR && 'Command Center'}
             {role === UserRole.VOLUNTEER && 'Volunteer Operations'}
             {role === UserRole.AFFECTED && 'Emergency Assistance'}
           </h1>
           <p className="text-gray-500 mt-1">
             {role === UserRole.COORDINATOR && 'Real-time overview of disaster response efforts.'}
             {role === UserRole.VOLUNTEER && 'Connect with those in need and make a difference.'}
             {role === UserRole.AFFECTED && 'Submit requests for aid. Help is prioritized by urgency.'}
           </p>
        </div>

        {role === UserRole.COORDINATOR && <Dashboard requests={requests} resources={resources} />}
        {role === UserRole.AFFECTED && <RequestHelp onSubmit={handleNewRequest} />}
        {role === UserRole.VOLUNTEER && <VolunteerFeed requests={requests} volunteers={volunteers} onAccept={handleAcceptRequest} />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center text-sm text-gray-500">
          <p>© 2024 ReliefConnect. AI-Powered Disaster Response.</p>
          <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Emergency: 911</span>
          </div>
        </div>
      </footer>

      {/* Global AI Chat Assistant */}
      <AIChat />
    </div>
  );
};

export default App;