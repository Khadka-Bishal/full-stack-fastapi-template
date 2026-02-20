import {
  createFileRoute,
  redirect,
} from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Appearance } from "@/components/Common/Appearance"
import { Footer } from "@/components/Common/Footer"
import { isLoggedIn } from "@/hooks/useAuth"

export const Route = createFileRoute("/login")({
  component: CreativeLogin,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({
        to: "/",
      })
    }
  },
  head: () => ({
    meta: [
      {
        title: "AI Agent Creation - FastAPI Template",
      },
    ],
  }),
})

// Floating Shape Component with improved animations
function FloatingShape({ 
  delay = 0, 
  duration = 3, 
  size = 100, 
  color = "rgba(139, 69, 19, 0.1)",
  shape = "circle" 
}: {
  delay?: number
  duration?: number
  size?: number
  color?: string
  shape?: "circle" | "square" | "triangle"
}) {
  const [position, setPosition] = useState({
    x: Math.random() * 90 + 5, // Keep shapes away from edges
    y: Math.random() * 90 + 5,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition({
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
      })
    }, (duration + Math.random() * 2) * 1000)

    return () => clearInterval(interval)
  }, [duration])

  const shapeClasses = {
    circle: "rounded-full",
    square: "rounded-lg rotate-45",
    triangle: "rounded-sm clip-path-triangle",
  }

  return (
    <div
      className={`absolute ${shapeClasses[shape]} transition-all ease-in-out blur-sm hover:blur-none transform hover:scale-125 opacity-60 hover:opacity-90`}
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        animationDelay: `${delay}s`,
        transitionDuration: `${duration}s`,
        background: shape === "triangle" 
          ? `conic-gradient(from 0deg, ${color}, transparent, ${color})`
          : color,
        clipPath: shape === "triangle" ? "polygon(50% 0%, 0% 100%, 100% 100%)" : undefined,
      }}
    />
  )
}

// Enhanced Particle System
function ParticleSystem() {
  const colors = [
    "rgba(59, 130, 246, 0.4)",   // Blue
    "rgba(147, 51, 234, 0.4)",   // Purple
    "rgba(236, 72, 153, 0.4)",   // Pink
    "rgba(34, 197, 94, 0.4)",    // Green
    "rgba(251, 191, 36, 0.4)",   // Yellow
    "rgba(239, 68, 68, 0.4)",    // Red
    "rgba(14, 165, 233, 0.4)",   // Sky blue
    "rgba(168, 85, 247, 0.4)",   // Violet
  ]

  const shapes: Array<"circle" | "square" | "triangle"> = ["circle", "square", "triangle"]

  const particles = Array.from({ length: 25 }, (_, i) => (
    <FloatingShape
      key={i}
      delay={i * 0.15}
      duration={2.5 + Math.random() * 3}
      size={15 + Math.random() * 45}
      color={colors[Math.floor(Math.random() * colors.length)]}
      shape={shapes[Math.floor(Math.random() * shapes.length)]}
    />
  ))

  return <>{particles}</>
}

// Enhanced Animated Robot with more personality
function AnimatedRobot() {
  const [isWinking, setIsWinking] = useState(false)

  useEffect(() => {
    const winkInterval = setInterval(() => {
      setIsWinking(true)
      setTimeout(() => setIsWinking(false), 200)
    }, 4000 + Math.random() * 2000)

    return () => clearInterval(winkInterval)
  }, [])

  return (
    <div className="relative">
      <div className="w-24 h-24 mx-auto mb-8 relative animate-bounce hover:animate-pulse transition-all duration-300">
        {/* Robot head with enhanced gradients */}
        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl mx-auto relative shadow-2xl hover:shadow-blue-500/30 transition-all duration-300">
          {/* Eyes with winking animation */}
          <div className="flex justify-center pt-5 space-x-3">
            <div className={`w-4 h-4 bg-white rounded-full animate-pulse transition-all duration-200 ${isWinking ? 'scale-y-10 scale-x-150' : ''}`}></div>
            <div className="w-4 h-4 bg-white rounded-full animate-pulse"></div>
          </div>
          {/* Mouth with smile */}
          <div className="w-8 h-3 bg-white rounded-full mx-auto mt-3 opacity-90 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200 to-transparent rounded-full"></div>
          </div>
          {/* Antenna with more animation */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <div className="w-1.5 h-6 bg-gradient-to-t from-purple-600 to-pink-500 rounded-full"></div>
            <div className="w-3 h-3 bg-pink-400 rounded-full mx-auto animate-ping shadow-lg shadow-pink-400/50"></div>
          </div>
        </div>
        {/* Robot body with more details */}
        <div className="w-16 h-10 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-xl mx-auto -mt-3 shadow-xl">
          <div className="flex justify-center pt-3 space-x-1">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
        {/* Robot arms */}
        <div className="absolute top-16 -left-3 w-6 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute top-16 -right-3 w-6 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
      </div>
    </div>
  )
}

// Enhanced Glitch Text Effect
function GlitchText({ children, className = "" }: { children: string; className?: string }) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 150)
    }, 2500 + Math.random() * 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`relative ${className}`}>
      <span 
        className={`${isGlitching ? 'animate-pulse' : ''} transition-all duration-150 hover:scale-105`}
        style={{
          textShadow: isGlitching 
            ? '3px 0 #ff0040, -3px 0 #00ffff, 0 3px #ffff00, 0 -3px #ff8000' 
            : '0 0 30px rgba(147, 51, 234, 0.5), 0 0 60px rgba(59, 130, 246, 0.3)'
        }}
      >
        {children}
      </span>
    </div>
  )
}

function CreativeLogin() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Trigger loaded state for entrance animations
    const timer = setTimeout(() => setIsLoaded(true), 100)
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(timer)
    }
  }, [])

  const gradientStyle = {
    background: `
      radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
        rgba(59, 130, 246, 0.4) 0%, 
        rgba(147, 51, 234, 0.3) 25%, 
        rgba(236, 72, 153, 0.3) 50%, 
        rgba(34, 197, 94, 0.2) 75%, 
        transparent 100%
      ),
      linear-gradient(135deg, 
        rgba(59, 130, 246, 0.1) 0%, 
        rgba(147, 51, 234, 0.15) 25%, 
        rgba(236, 72, 153, 0.1) 50%, 
        rgba(34, 197, 94, 0.15) 75%, 
        rgba(251, 191, 36, 0.1) 100%
      ),
      conic-gradient(from 0deg at center, 
        rgba(59, 130, 246, 0.05) 0deg,
        rgba(147, 51, 234, 0.05) 90deg,
        rgba(236, 72, 153, 0.05) 180deg,
        rgba(34, 197, 94, 0.05) 270deg,
        rgba(59, 130, 246, 0.05) 360deg
      )
    `,
    backgroundSize: '400% 400%, 200% 200%, 100% 100%',
    animation: 'gradientShift 12s ease infinite, gradientRotate 20s linear infinite',
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced CSS animations */}
      <style>
        {`
          @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%, 0% 50%, center; }
            33% { background-position: 100% 50%, 50% 0%, center; }
            66% { background-position: 50% 100%, 100% 50%, center; }
          }
          
          @keyframes gradientRotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            25% { transform: translateY(-15px) rotate(1deg); }
            50% { transform: translateY(-10px) rotate(0deg); }
            75% { transform: translateY(-20px) rotate(-1deg); }
          }
          
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(50px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-100px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(100px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
          
          .animate-slide-in-left {
            animation: slideInLeft 0.8s ease-out;
          }
          
          .animate-slide-in-right {
            animation: slideInRight 0.8s ease-out;
          }
          
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
          
          .hover-glow:hover {
            box-shadow: 0 0 40px rgba(147, 51, 234, 0.4), 0 0 80px rgba(59, 130, 246, 0.2);
          }
          
          .text-glow {
            text-shadow: 0 0 20px rgba(147, 51, 234, 0.6);
          }
        `}
      </style>

      {/* Enhanced Animated Gradient Background */}
      <div 
        className="absolute inset-0 opacity-95 transition-all duration-1000"
        style={gradientStyle}
      />

      {/* Floating Particles with better distribution */}
      <div className="absolute inset-0 pointer-events-none">
        <ParticleSystem />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header with entrance animation */}
        <div className={`flex justify-end p-6 ${isLoaded ? 'animate-slide-in-right' : 'opacity-0'}`}>
          <Appearance />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className={`text-center max-w-5xl mx-auto ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
            {/* Enhanced Animated Robot */}
            <AnimatedRobot />

            {/* Main Title with enhanced effects */}
            <GlitchText className="text-4xl md:text-6xl lg:text-8xl font-bold mb-10 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent text-glow">
              This is all done by an agent autonomously
            </GlitchText>

            {/* Enhanced Subtitle */}
            <div className="text-xl md:text-3xl lg:text-4xl font-light mb-14 text-gray-700 dark:text-gray-300 animate-fade-in-up">
              <span className="inline-block animate-bounce text-3xl" style={{ animationDelay: '0s' }}>🤖</span>
              <span className="mx-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent font-medium">
                Artificial Intelligence in Creative Action
              </span>
              <span className="inline-block animate-bounce text-3xl" style={{ animationDelay: '1s' }}>✨</span>
            </div>

            {/* Enhanced Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
              {[
                { 
                  icon: "🎨", 
                  title: "Creative Design", 
                  desc: "Dynamic visual effects and stunning animations",
                  color: "from-pink-500 to-rose-500"
                },
                { 
                  icon: "⚡", 
                  title: "Smooth Animations", 
                  desc: "Fluid transitions and responsive interactions",
                  color: "from-blue-500 to-cyan-500"
                },
                { 
                  icon: "🌈", 
                  title: "Gradient Magic", 
                  desc: "Beautiful color schemes and lighting effects",
                  color: "from-purple-500 to-violet-500"
                },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="bg-white/15 dark:bg-gray-800/25 backdrop-blur-xl rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 hover:bg-white/25 dark:hover:bg-gray-800/35 border border-white/30 hover-glow group"
                  style={{ animationDelay: `${index * 0.2 + 0.3}s` }}
                >
                  <div className="text-5xl mb-6 animate-pulse group-hover:scale-125 transition-transform duration-300">{item.icon}</div>
                  <h3 className={`text-xl font-bold mb-4 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Enhanced Interactive Tags */}
            <div className="flex flex-wrap justify-center gap-6 mb-16">
              {[
                { word: "Responsive", color: "from-purple-500 to-pink-500" },
                { word: "Interactive", color: "from-blue-500 to-purple-500" },
                { word: "Modern", color: "from-green-500 to-blue-500" },
                { word: "Autonomous", color: "from-orange-500 to-red-500" },
              ].map((item, index) => (
                <span
                  key={index}
                  className={`px-8 py-4 bg-gradient-to-r ${item.color} text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-125 cursor-pointer animate-float hover-glow`}
                  style={{ 
                    animationDelay: `${index * 0.4 + 0.8}s`,
                  }}
                >
                  {item.word}
                </span>
              ))}
            </div>

            {/* Enhanced Call-to-Action */}
            <div className="relative">
              <div className="inline-block">
                <button className="group relative px-12 py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full text-white font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 overflow-hidden transform hover:rotate-1">
                  <span className="relative z-10 flex items-center gap-3">
                    <span>Witness AI Creativity</span>
                    <span className="text-2xl animate-bounce">🚀</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-500 animate-pulse"></div>
                </button>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full blur-2xl opacity-40 animate-pulse -z-10 scale-110"></div>
            </div>

            {/* Additional decorative text */}
            <div className="mt-12 text-sm md:text-base text-gray-500 dark:text-gray-400 animate-fade-in-up opacity-80">
              <p>Powered by advanced AI algorithms • Built with modern web technologies</p>
              <p className="mt-2">No human intervention required • Fully autonomous creation</p>
            </div>
          </div>
        </div>

        {/* Footer with entrance animation */}
        <div className={`${isLoaded ? 'animate-slide-in-left' : 'opacity-0'}`} style={{ animationDelay: '1.2s' }}>
          <Footer />
        </div>
      </div>
    </div>
  )
}