import { useState } from 'react';

interface Message {
  id: string;
  user: string;
  avatar: string;
  timestamp: string;
  content: string;
  reactions?: { emoji: string; count: number }[];
}

export default function MessageList() {
  const [messages] = useState<Message[]>([
    {
      id: '1',
      user: 'Sarah Johnson',
      avatar: 'SJ',
      timestamp: '10:30 AM',
      content: 'Hey team! Just finished the new design mockups. Would love to get your feedback on them.',
      reactions: [
        { emoji: '👍', count: 3 },
        { emoji: '🎨', count: 2 },
      ],
    },
    {
      id: '2',
      user: 'Mike Chen',
      avatar: 'MC',
      timestamp: '10:35 AM',
      content: 'Looking great! The color scheme really works well with our brand.',
    },
    {
      id: '3',
      user: 'Emily Davis',
      avatar: 'ED',
      timestamp: '10:42 AM',
      content: 'I agree! One suggestion - could we make the CTA button a bit larger?',
      reactions: [{ emoji: '💡', count: 1 }],
    },
    {
      id: '4',
      user: 'Your Name',
      avatar: 'YN',
      timestamp: '10:45 AM',
      content: 'Thanks for the feedback everyone! I\'ll make those adjustments and share an updated version.',
    },
  ]);

  return (
    <div className="flex-1 overflow-y-auto bg-white p-4 space-y-4">
      {/* Channel Start Message */}
      <div className="py-8 text-center border-b border-gray-200 mb-6">
        <div className="w-16 h-16 bg-purple-600 rounded-lg mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
          #
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2"># general</h3>
        <p className="text-gray-600">
          This is the very beginning of the <strong>#general</strong> channel.
        </p>
      </div>

      {/* Messages */}
      {messages.map((message) => (
        <div key={message.id} className="group hover:bg-gray-50 -mx-4 px-4 py-2">
          <div className="flex space-x-3">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded bg-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                {message.avatar}
              </div>
            </div>

            {/* Message Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline space-x-2">
                <span className="font-bold text-gray-900">{message.user}</span>
                <span className="text-xs text-gray-500">{message.timestamp}</span>
              </div>
              <p className="text-gray-900 mt-1">{message.content}</p>

              {/* Reactions */}
              {message.reactions && (
                <div className="flex space-x-2 mt-2">
                  {message.reactions.map((reaction, idx) => (
                    <button
                      key={idx}
                      className="flex items-center space-x-1 px-2 py-1 bg-white border border-purple-300 rounded-full text-xs hover:bg-purple-50"
                    >
                      <span>{reaction.emoji}</span>
                      <span className="text-gray-700">{reaction.count}</span>
                    </button>
                  ))}
                  <button className="px-2 py-1 bg-white border border-gray-300 rounded-full text-xs hover:bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-gray-500">+</span>
                  </button>
                </div>
              )}
            </div>

            {/* Message Actions (visible on hover) */}
            <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="flex space-x-1 bg-white border border-gray-300 rounded shadow-sm">
                <button className="p-1.5 hover:bg-gray-50 text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                  </svg>
                </button>
                <button className="p-1.5 hover:bg-gray-50 text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z" />
                  </svg>
                </button>
                <button className="p-1.5 hover:bg-gray-50 text-gray-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
