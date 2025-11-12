"use client"

import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"
import dynamic from "next/dynamic"

const UnicornScene = dynamic(() => import("unicornstudio-react"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />,
})

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener("resize", handleResize)
    handleResize()

    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return windowSize
}

export const Component = () => {
  const { width, height } = useWindowSize()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
  }

  return (
    <div className={cn("flex flex-col items-center w-full h-full")}>
      <UnicornScene production={true} projectId="cbmTT38A0CcuYxeiyj5H" width={width} height={height} />
    </div>
  )
}
