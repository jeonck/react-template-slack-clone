import { useState } from 'react';

export default function MessageInput() {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  return (
    <div className="border-t border-gray-300 bg-white p-4">
      <form onSubmit={handleSubmit}>
        <div className="border border-gray-300 rounded-lg focus-within:border-purple-500 focus-within:ring-1 focus-within:ring-purple-500">
          {/* Formatting Toolbar */}
          <div className="border-b border-gray-200 px-3 py-2 flex items-center space-x-1">
            <button
              type="button"
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
              title="Bold"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M12.95 7.5c.83 0 1.5-.67 1.5-1.5S13.78 4.5 12.95 4.5h-6.9C5.47 4.5 5 4.97 5 5.55v8.9c0 .58.47 1.05 1.05 1.05h7.4c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5H7.5V11h4.95c.58 0 1.05-.47 1.05-1.05s-.47-1.05-1.05-1.05H7.5V7.5h5.45z"/>
              </svg>
            </button>
            <button
              type="button"
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
              title="Italic"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.5 5h5v1.5h-1.75L9.5 14.5h1.75V16h-5v-1.5h1.75L11.25 6.5H9.5V5z"/>
              </svg>
            </button>
            <button
              type="button"
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
              title="Strikethrough"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 9h10v2H5V9zm2-4h6v2H7V5zm-1 8h8v2H6v-2z"/>
              </svg>
            </button>
            <div className="w-px h-5 bg-gray-300 mx-1" />
            <button
              type="button"
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
              title="Link"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              type="button"
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
              title="Code"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              type="button"
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
              title="Emoji"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              type="button"
              className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
              title="Mention"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Input Area */}
          <div className="relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message #general"
              className="w-full px-3 py-3 resize-none focus:outline-none text-gray-900"
              rows={3}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
          </div>

          {/* Bottom Actions */}
          <div className="px-3 py-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
                title="Attach file"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a3 3 0 00-3 3v4a5 5 0 0010 0V7a1 1 0 112 0v4a7 7 0 11-14 0V7a5 5 0 0110 0v4a3 3 0 11-6 0V7a1 1 0 012 0v4a1 1 0 102 0V7a3 3 0 00-3-3z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                type="button"
                className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
                title="Record video"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
              </button>
              <button
                type="button"
                className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
                title="Record audio"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <button
              type="submit"
              disabled={!message.trim()}
              className="bg-purple-600 text-white px-4 py-1.5 rounded hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm"
            >
              Send
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
