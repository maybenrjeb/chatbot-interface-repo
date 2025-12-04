"use client"

import { useState, useRef, useEffect } from "react"
import { Send, RotateCcw, Volume2 } from "lucide-react"
import type { AgentConfig, Message } from "../types/agent"
import "./chat-interface.css"

interface ChatInterfaceProps {
  agent: AgentConfig
  onReset: () => void
}

export function ChatInterface({ agent, onReset }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "agent",
      content: `Hey there! I'm ${agent.name}, and I'm here to help! Feel free to ask me anything. ${agent.avatar.emoji}`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const playSound = async () => {
    try {
      const audio = new Audio(agent.sound.url)
      await audio.play()
    } catch {
      console.error("Failed to play sound")
    }
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    setTimeout(() => {
      const responses = [
        `That's interesting! Tell me more about what you mean.`,
        `I think I understand. Here's my perspective on that...`,
        `Great question! Let me think about that for a moment...`,
        `I completely agree with you.`,
        `Hmm, that's something I hadn't considered before!`,
        `Wow, that's fascinating! Do you have any examples?`,
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "agent",
        content: randomResponse,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, agentMessage])
      setIsLoading(false)
      playSound()
    }, 1500)
  }

  const getAvatarGradient = (avatarId: number) => {
    const avatars: { [key: number]: string } = {
      1: "from-blue-400 to-blue-600",
      2: "from-purple-400 to-purple-600",
      3: "from-yellow-400 to-orange-600",
      4: "from-red-400 to-red-600",
      5: "from-pink-400 to-pink-600",
      6: "from-green-400 to-emerald-600",
    }
    return avatars[avatarId] || "from-blue-400 to-blue-600"
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white/40 backdrop-blur border-b border-purple-200/50">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarGradient(agent.avatar.id)} flex items-center justify-center text-2xl shadow-lg`}
          >
            {agent.avatar.emoji}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{agent.name}</h1>
            <p className="text-sm text-gray-600">Ready to chat</p>
          </div>
        </div>
        <button
          onClick={onReset}
          className="border-2 border-purple-200 text-gray-700 hover:bg-purple-100 bg-transparent px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          New Agent
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.role === "user"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-br-none"
                  : "bg-white text-gray-900 shadow-md border border-purple-200/50 rounded-bl-none"
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <p className={`text-xs mt-1 ${message.role === "user" ? "text-purple-100" : "text-gray-500"}`}>
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-900 shadow-md border border-purple-200/50 rounded-lg rounded-bl-none px-4 py-3">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white/40 backdrop-blur border-t border-purple-200/50 px-6 py-4">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            disabled={isLoading}
            className="flex-1 border-2 border-purple-200 focus:border-purple-500 rounded-lg py-3 px-4 focus:outline-none disabled:opacity-60"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-lg font-medium transition-all disabled:opacity-60 flex items-center gap-2"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-600 mt-2 text-center flex items-center justify-center gap-1">
          <Volume2 className="w-3 h-3" />
          Sound enabled: {agent.sound.name}
        </p>
      </div>
    </div>
  )
}
