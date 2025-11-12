"use client"

import { useState, useRef, useEffect } from "react"
import { Volume2, VolumeX } from "lucide-react"

export function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.3)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!audioRef.current || !isMounted) return

    if (isPlaying) {
      audioRef.current.play().catch(() => {
        // Auto-play may be blocked, silent fail
        setIsPlaying(false)
      })
    } else {
      audioRef.current.pause()
    }
  }, [isPlaying, isMounted])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  if (!isMounted) return null

  return (
    <>
      {/* Hidden audio element */}
      <audio ref={audioRef} src="https://assets.codepen.io/assets/audiofiles/Aesthetic.mp3" loop />

      {/* Floating audio control */}
      <div className="fixed bottom-8 right-8 z-40 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-3 hover:bg-white/20 transition-colors">
        <button
          onClick={togglePlay}
          className="p-2 hover:bg-white/20 rounded-full transition-colors"
          aria-label={isPlaying ? "Pause ambient music" : "Play ambient music"}
        >
          {isPlaying ? <Volume2 className="w-5 h-5 text-white" /> : <VolumeX className="w-5 h-5 text-white" />}
        </button>

        {/* Volume slider */}
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(Number.parseFloat(e.target.value))}
          className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-red-500"
          aria-label="Volume control"
        />
      </div>
    </>
  )
}
