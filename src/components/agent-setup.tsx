"use client"

import { useState } from "react"
import { Sparkles, Volume2 } from "lucide-react"
import type { AgentConfig } from "../types/agent"
import "./agent-setup.css"

interface AgentSetupProps {
  onComplete: (agent: AgentConfig) => void
}

const AVATAR_OPTIONS = [
  { id: 1, emoji: "🤖", name: "Robot", color: "from-blue-400 to-blue-600" },
  { id: 2, emoji: "🧠", name: "Brain", color: "from-purple-400 to-purple-600" },
  { id: 3, emoji: "⚡", name: "Energy", color: "from-yellow-400 to-orange-600" },
  { id: 4, emoji: "🎯", name: "Focused", color: "from-red-400 to-red-600" },
  { id: 5, emoji: "🌟", name: "Star", color: "from-pink-400 to-pink-600" },
  { id: 6, emoji: "🎨", name: "Creative", color: "from-green-400 to-emerald-600" },
]

const SOUND_OPTIONS = [
  { id: 1, name: "Gentle Bell", url: "https://assets.codepen.io/4358584/Ping1.ogg", icon: "🔔" },
  { id: 2, name: "Digital Ping", url: "https://assets.codepen.io/4358584/Basso.ogg", icon: "⚙️" },
  { id: 3, name: "Sparkle", url: "https://assets.codepen.io/4358584/pong.ogg", icon: "✨" },
  { id: 4, name: "Bright Chime", url: "https://assets.codepen.io/4358584/Pluck.ogg", icon: "🎵" },
]

export function AgentSetup({ onComplete }: AgentSetupProps) {
  const [step, setStep] = useState<"name" | "avatar" | "sound">("name")
  const [name, setName] = useState("")
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_OPTIONS[0])
  const [selectedSound, setSelectedSound] = useState(SOUND_OPTIONS[0])
  const [testingSound, setTestingSound] = useState(false)



  const handlePlaySound = async () => {
    setTestingSound(true)
    try {
      const audio = new Audio(selectedSound.url)
      await audio.play()
    } catch {
      console.error("Failed to play sound")
    } finally {
      setTimeout(() => setTestingSound(false), 500)
    }
  }

  const handleComplete = () => {
    onComplete({
      name: name || "Agent",
      avatar: selectedAvatar,
      sound: selectedSound,
    })
  }

  const handleContinueToAvatar = () => {
    if (name.trim()) {
      setStep("avatar")
    } else {
      console.log("what's next")
    }
  }

  const handleContinueToSound = () => {
    setStep("sound")
  }

  const handleBackToName = () => {
    setStep("name")
  }

  const handleBackToAvatar = () => {
    setStep("avatar")
  }

  return (
    <div className="flex items-center justify-center h-screen px-4">
      <div className="w-full max-w-2xl">
        {/* Progress Indicator */}
        <div className="flex gap-2 mb-8 justify-center">
          {(["name", "avatar", "sound"] as const).map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-all ${
                step === s
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 w-12"
                  : s === "name" || (s === "avatar" && step !== "name") || s === "sound"
                    ? "bg-purple-200"
                    : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* Name Step */}
        {step === "name" && (
          <div className="p-8 bg-white/80 backdrop-blur border-2 border-purple-200 rounded-lg">
            <div className="text-center mb-8">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-purple-500" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Give Your Agent a Name</h2>
              <p className="text-gray-600">What would you like to call your AI companion?</p>
            </div>
            <input
              type="text"
              placeholder="e.g., Alex, Nova, Sage..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-6 px-4 py-3 text-lg border-2 border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && name.trim()) {
                  handleContinueToAvatar()
                }
              }}
            />
            <button
              onClick={handleContinueToAvatar}
              className="w-full py-6 text-lg font-semibold rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transition-all"
            >
              Continue to Avatar
            </button>
          </div>
        )}

        {/* Avatar Step */}
        {step === "avatar" && (
          <div className="p-8 bg-white/80 backdrop-blur border-2 border-purple-200 rounded-lg">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Choose an Avatar for {name}</h2>
              <p className="text-gray-600">Pick the personality that matches your agent</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6 sm:grid-cols-2">
              {AVATAR_OPTIONS.map((avatar) => (
                <button
                  key={avatar.id}
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`p-4 rounded-lg transition-all transform hover:scale-105 ${
                    selectedAvatar.id === avatar.id
                      ? `bg-gradient-to-br ${avatar.color} shadow-lg scale-105`
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  <div className="text-4xl mb-2">{avatar.emoji}</div>
                  <p
                    className={`text-sm font-medium ${
                      selectedAvatar.id === avatar.id ? "text-white" : "text-gray-700"
                    }`}
                  >
                    {avatar.name}
                  </p>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleBackToName}
                className="flex-1 border-2 border-purple-200 text-gray-700 py-6 text-lg font-semibold bg-transparent rounded-lg hover:bg-gray-100 transition-all"
              >
                Back
              </button>
              <button
                onClick={handleContinueToSound}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-6 text-lg font-semibold rounded-lg transition-all"
              >
                Continue to Sound
              </button>
            </div>
          </div>
        )}

        {/* Sound Step */}
        {step === "sound" && (
          <div className="p-8 bg-white/80 backdrop-blur border-2 border-purple-200 rounded-lg">
            <div className="text-center mb-8">
              <Volume2 className="w-12 h-12 mx-auto mb-4 text-purple-500" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Pick a Response Sound</h2>
              <p className="text-gray-600">How should {name} notify you when responding?</p>
            </div>

            <div className="space-y-3 mb-6">
              {SOUND_OPTIONS.map((sound) => (
                <button
                  key={sound.id}
                  onClick={() => setSelectedSound(sound)}
                  className={`w-full p-4 rounded-lg transition-all flex items-center justify-between ${
                    selectedSound.id === sound.id
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{sound.icon}</span>
                    <span className="font-medium text-left">{sound.name}</span>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={handlePlaySound}
              disabled={testingSound}
              className="w-full border-2 border-purple-200 text-gray-700 py-2 mb-4 font-semibold bg-transparent rounded-lg hover:bg-purple-100 transition-all disabled:opacity-60"
            >
              {testingSound ? "🔊 Playing..." : "🔊 Preview Sound"}
            </button>

            <div className="flex gap-3">
              <button
                onClick={handleBackToAvatar}
                className="flex-1 border-2 border-purple-200 text-gray-700 py-6 text-lg font-semibold bg-transparent rounded-lg hover:bg-gray-100 transition-all"
              >
                Back
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-6 text-lg font-semibold rounded-lg transition-all"
              >
                Start Chatting
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
