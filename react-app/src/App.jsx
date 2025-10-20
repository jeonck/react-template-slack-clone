import { useState } from 'react'

function App() {
  const [selectedChannel, setSelectedChannel] = useState('general')
  const [messages, setMessages] = useState([
    { id: 1, user: 'John Doe', text: 'Hello team!', time: '10:30 AM' },
    { id: 2, user: 'Jane Smith', text: 'Hi everyone!', time: '10:32 AM' },
    { id: 3, user: 'Mike Johnson', text: 'Good morning!', time: '10:35 AM' },
  ])
  const [messageInput, setMessageInput] = useState('')

  const channels = [
    { id: 'general', name: 'general', icon: '#' },
    { id: 'random', name: 'random', icon: '#' },
    { id: 'development', name: 'development', icon: '#' },
    { id: 'design', name: 'design', icon: '#' },
  ]

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (messageInput.trim()) {
      const newMessage = {
        id: messages.length + 1,
        user: 'You',
        text: messageInput,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      }
      setMessages([...messages, newMessage])
      setMessageInput('')
    }
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-purple-900 text-white flex flex-col">
        <div className="p-4 border-b border-purple-800">
          <h1 className="text-xl font-bold">Slack Clone</h1>
          <p className="text-sm text-purple-300">Workspace</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-purple-300 mb-2">Channels</h2>
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel.id)}
                className={`w-full text-left px-3 py-1.5 rounded mb-1 transition-colors ${
                  selectedChannel === channel.id
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-purple-800 text-purple-100'
                }`}
              >
                <span className="mr-2">{channel.icon}</span>
                {channel.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-300 px-6 py-4">
          <h2 className="text-xl font-bold text-gray-800"># {selectedChannel}</h2>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex gap-3">
              <div className="w-10 h-10 rounded bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                {message.user[0]}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900">{message.user}</span>
                  <span className="text-xs text-gray-500">{message.time}</span>
                </div>
                <p className="text-gray-800">{message.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-6 bg-white border-t border-gray-300">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Message #${selectedChannel}`}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App
