import { useState } from 'react';

interface Channel {
  id: string;
  name: string;
  isPrivate: boolean;
}

interface DirectMessage {
  id: string;
  name: string;
  status: 'online' | 'offline';
  avatar: string;
}

export default function Sidebar() {
  const [channels] = useState<Channel[]>([
    { id: '1', name: 'general', isPrivate: false },
    { id: '2', name: 'random', isPrivate: false },
    { id: '3', name: 'design-team', isPrivate: true },
    { id: '4', name: 'engineering', isPrivate: false },
  ]);

  const [directMessages] = useState<DirectMessage[]>([
    { id: '1', name: 'Sarah Johnson', status: 'online', avatar: 'SJ' },
    { id: '2', name: 'Mike Chen', status: 'online', avatar: 'MC' },
    { id: '3', name: 'Emily Davis', status: 'offline', avatar: 'ED' },
  ]);

  const [activeChannel, setActiveChannel] = useState('1');

  return (
    <div className="w-64 bg-purple-900 text-white flex flex-col h-screen">
      {/* Workspace Header */}
      <div className="p-4 border-b border-purple-800">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">Workspace</h1>
          <button className="text-white hover:bg-purple-800 rounded p-1">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Channels Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-gray-300">Channels</h2>
            <button className="text-gray-300 hover:text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="space-y-1">
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setActiveChannel(channel.id)}
                className={`w-full text-left px-3 py-1.5 rounded flex items-center space-x-2 ${
                  activeChannel === channel.id
                    ? 'bg-purple-700 text-white'
                    : 'text-gray-300 hover:bg-purple-800'
                }`}
              >
                <span className="text-gray-400">{channel.isPrivate ? '🔒' : '#'}</span>
                <span className="text-sm">{channel.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Direct Messages Section */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-gray-300">Direct Messages</h2>
            <button className="text-gray-300 hover:text-white">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          <div className="space-y-1">
            {directMessages.map((dm) => (
              <button
                key={dm.id}
                className="w-full text-left px-3 py-1.5 rounded flex items-center space-x-2 text-gray-300 hover:bg-purple-800"
              >
                <div className="relative">
                  <div className="w-6 h-6 rounded bg-purple-600 flex items-center justify-center text-xs">
                    {dm.avatar}
                  </div>
                  <span
                    className={`absolute bottom-0 right-0 w-2 h-2 rounded-full border border-purple-900 ${
                      dm.status === 'online' ? 'bg-green-500' : 'bg-gray-500'
                    }`}
                  />
                </div>
                <span className="text-sm">{dm.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-purple-800">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center text-sm font-semibold">
            YN
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Your Name</p>
            <p className="text-xs text-gray-400">Active</p>
          </div>
          <button className="text-gray-300 hover:text-white">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
