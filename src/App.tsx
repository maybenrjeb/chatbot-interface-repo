"use client"

import { useState } from "react"
import { AgentSetup } from "./components/agent-setup"
import { ChatInterface } from "./components/chat-interface"
import type { AgentConfig } from "./types/agent"
import "./App.css"

export default function App() {
  const [agent, setAgent] = useState<AgentConfig | null>(null)

  return (
    <main className="w-full h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      {!agent ? <AgentSetup onComplete={setAgent} /> : <ChatInterface agent={agent} onReset={() => setAgent(null)} />}
    </main>
  )
}
