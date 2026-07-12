import { useState, useEffect, useCallback } from 'react'
import TopNav from './components/TopNav'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import ChatInput from './components/ChatInput'
import DocumentButton from './components/DocumentButton'
import DocumentDrawer from './components/DocumentDrawer'
import { fetchChatHistory, fetchMessages, sendMessage } from './services/api'

export default function App() {
  const [chatHistory, setChatHistory] = useState({})
  const [activeChatId, setActiveChatId] = useState('t1')
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedDocIds, setSelectedDocIds] = useState(['d1', 'd2'])

  useEffect(() => {
    fetchChatHistory().then(setChatHistory)
  }, [])

  useEffect(() => {
    fetchMessages(activeChatId).then(setMessages)
  }, [activeChatId])

  const handleSend = useCallback(
    async (text) => {
      const userMsg = { id: `u-${Date.now()}`, role: 'user', content: text }
      setMessages((prev) => [...prev, userMsg])
      setIsTyping(true)
      try {
        const reply = await sendMessage(activeChatId, text, selectedDocIds)
        setMessages((prev) => [...prev, reply])
      } finally {
        setIsTyping(false)
      }
    },
    [activeChatId, selectedDocIds]
  )

  function handleNewChat() {
    const id = `chat-${Date.now()}`
    setActiveChatId(id)
    setMessages([])
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-canvas overflow-hidden">
      <TopNav />

      <div className="flex-1 flex min-h-0">
        <Sidebar
          chatHistory={chatHistory}
          activeChatId={activeChatId}
          onSelectChat={setActiveChatId}
          onNewChat={handleNewChat}
        />

        <main className="flex-1 flex flex-col min-w-0 relative">
          <ChatArea messages={messages} isTyping={isTyping} onPromptSelect={handleSend} />

          <div className="px-6 pb-6 pt-2">
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-end mb-2">
                <DocumentButton
                  selectedCount={selectedDocIds.length}
                  open={drawerOpen}
                  onClick={() => setDrawerOpen((v) => !v)}
                />
              </div>
              <ChatInput onSend={handleSend} disabled={isTyping} />
            </div>
          </div>

          <DocumentDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            selectedIds={selectedDocIds}
            onApply={setSelectedDocIds}
          />
        </main>
      </div>
    </div>
  )
}
