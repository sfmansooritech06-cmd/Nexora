
import { useState } from 'react'
import {
  MessageCircle,
  Users,
  Compass,
  Settings,
  Bell,
  Search,
  Plus,
  MoreHorizontal,
  Paperclip,
  Smile,
  Send,
  Phone,
  Video,
  Image,
  CheckCheck,
} from 'lucide-react'
import './App.css'

const initialChats = [
  { id: 1, name: 'Aarav Sharma', message: 'Hey! How are you?', time: '10:42 AM', unread: 2, color: 'lavender', online: true },
  { id: 2, name: 'Priya Verma', message: 'That sounds amazing! ✨', time: '9:30 AM', unread: 0, color: 'pink', online: true },
  { id: 3, name: 'Team Nexora', message: 'You: Let’s start the meeting', time: 'Yesterday', unread: 0, color: 'blue', online: false },
  { id: 4, name: 'Rahul Mehta', message: 'Sent you a photo', time: 'Yesterday', unread: 0, color: 'orange', online: false },
  { id: 5, name: 'Ananya Singh', message: 'Thank you so much!', time: 'Monday', unread: 0, color: 'green', online: true },
]

function App() {
  const [chats, setChats] = useState(initialChats)
  const [selectedId, setSelectedId] = useState(1)
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState({
    1: [
      { from: 'them', text: 'Hey! How are you doing?' },
      { from: 'me', text: 'I am doing great! What about you?' },
      { from: 'them', text: 'Doing good too! Are we still working on the project today?' },
      { from: 'me', text: 'Absolutely! Let’s catch up in the evening.' },
    ],
  })

  const selectedChat = chats.find((chat) => chat.id === selectedId)
  const currentMessages = messages[selectedId] || []

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  )

  function sendMessage(e) {
    e.preventDefault()
    if (!message.trim()) return

    setMessages((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] || []), { from: 'me', text: message.trim() }],
    }))

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedId ? { ...chat, message: `You: ${message.trim()}`, time: 'Now' } : chat
      )
    )
    setMessage('')
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><MessageCircle size={23} /></div>
          <span>NEXORA</span>
        </div>

        <div className="nav-label">MENU</div>
        <nav className="main-nav">
          <button className="nav-item active"><MessageCircle size={19} /> Messages <span className="nav-count">4</span></button>
          <button className="nav-item"><Users size={19} /> Friends</button>
          <button className="nav-item"><Compass size={19} /> Discover</button>
        </nav>

        <div className="nav-label settings-label">PREFERENCES</div>
        <nav className="main-nav">
          <button className="nav-item"><Bell size={19} /> Notifications</button>
          <button className="nav-item"><Settings size={19} /> Settings</button>
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-spark">✦</div>
            <h3>Your space, your people.</h3>
            <p>Make every conversation count.</p>
          </div>
          <div className="my-profile">
            <div className="avatar profile-avatar">S</div>
            <div className="profile-info">
              <strong>Your Profile</strong>
              <span>Available</span>
            </div>
            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>

      <section className="conversation-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">YOUR SPACE</p>
            <h1>Messages <span>({chats.length})</span></h1>
          </div>
          <button className="icon-button add-button" aria-label="New chat"><Plus size={20} /></button>
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations..."
          />
          <span className="search-shortcut">⌘ K</span>
        </div>

        <div className="chat-filter">
          <button className="filter-active">All chats</button>
          <button>Unread</button>
          <button>Groups</button>
        </div>

        <div className="conversation-list">
          {filteredChats.map((chat) => (
            <button
              key={chat.id}
              className={`conversation ${selectedId === chat.id ? 'selected' : ''}`}
              onClick={() => setSelectedId(chat.id)}
            >
              <div className={`avatar ${chat.color}`}>
                {chat.name === 'Team Nexora' ? <Users size={21} /> : chat.name.charAt(0)}
                {chat.online && <i className="online-dot" />}
              </div>
              <div className="conversation-details">
                <div className="conversation-top">
                  <strong>{chat.name}</strong>
                  <time>{chat.time}</time>
                </div>
                <div className="conversation-bottom">
                  <span>{chat.message}</span>
                  {chat.unread > 0 && <b className="unread-count">{chat.unread}</b>}
                </div>
              </div>
            </button>
          ))}
          {filteredChats.length === 0 && <p className="empty-search">No conversations found.</p>}
        </div>
        <div className="encryption-note"> <span>✦</span> Your conversations, your privacy.</div>
      </section>

      <section className="chat-panel">
        <header className="chat-header">
          <div className={`avatar header-avatar ${selectedChat.color}`}>
            {selectedChat.name === 'Team Nexora' ? <Users size={21} /> : selectedChat.name.charAt(0)}
            {selectedChat.online && <i className="online-dot" />}
          </div>
          <div className="chat-user-info">
            <h2>{selectedChat.name}</h2>
            <p>{selectedChat.online ? '● Online now' : 'Last seen recently'}</p>
          </div>
          <div className="header-actions">
            <button className="icon-button" aria-label="Voice call"><Phone size={19} /></button>
            <button className="icon-button" aria-label="Video call"><Video size={20} /></button>
            <button className="icon-button" aria-label="More options"><MoreHorizontal size={21} /></button>
          </div>
        </header>

        <div className="chat-date"><span>TODAY</span></div>

        <div className="messages-area">
          {currentMessages.length === 0 && (
            <div className="empty-chat">
              <div className="empty-chat-icon"><MessageCircle size={27} /></div>
              <h3>Start a conversation</h3>
              <p>Say hello to {selectedChat.name}!</p>
            </div>
          )}
          {currentMessages.map((msg, index) => (
            <div key={index} className={`message-row ${msg.from === 'me' ? 'my-message-row' : ''}`}>
              <div className={`message-bubble ${msg.from === 'me' ? 'my-message' : 'their-message'}`}>
                <p>{msg.text}</p>
                {msg.from === 'me' && <span className="message-status"><CheckCheck size={14} /></span>}
              </div>
            </div>
          ))}
        </div>

        <form className="message-composer" onSubmit={sendMessage}>
          <div className="composer-tools">
            <button type="button" className="icon-button" aria-label="Attach file"><Paperclip size={19} /></button>
            <button type="button" className="icon-button" aria-label="Add image"><Image size={19} /></button>
          </div>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={`Message ${selectedChat.name}...`}
          />
          <button type="button" className="icon-button emoji-button" aria-label="Emoji"><Smile size={20} /></button>
          <button type="submit" className="send-button" aria-label="Send message"><Send size={18} /></button>
        </form>
        <p className="composer-hint">Press <kbd>Enter</kbd> to send your message</p>
      </section>
    </main>
  )
}

export default App
