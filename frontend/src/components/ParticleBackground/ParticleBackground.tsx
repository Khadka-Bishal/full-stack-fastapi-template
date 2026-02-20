import React from "react"

interface Particle {
  id: number
  size: "small" | "medium" | "large"
  color: "blue" | "purple" | "teal" | "pink"
  startPosition: { x: number; y: number }
  animationDelay: number
  animationDuration: number
  direction: "up" | "down" | "left" | "right" | "diagonal-up" | "diagonal-down"
}

const ParticleBackground: React.FC = () => {
  // Generate particles with random properties
  const particles: Particle[] = React.useMemo(() => {
    const particleCount = 18
    const particlesArray: Particle[] = []

    const sizes: Particle["size"][] = ["small", "medium", "large"]
    const colors: Particle["color"][] = ["blue", "purple", "teal", "pink"]
    const directions: Particle["direction"][] = [
      "up",
      "down",
      "left",
      "right",
      "diagonal-up",
      "diagonal-down",
    ]

    for (let i = 0; i < particleCount; i++) {
      particlesArray.push({
        id: i,
        size: sizes[Math.floor(Math.random() * sizes.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        startPosition: {
          x: Math.random() * 100, // Percentage
          y: Math.random() * 100, // Percentage
        },
        animationDelay: Math.random() * 8, // 0-8 seconds delay
        animationDuration: 12 + Math.random() * 20, // 12-32 seconds duration
        direction: directions[Math.floor(Math.random() * directions.length)],
      })
    }

    return particlesArray
  }, [])

  const getSizeClasses = (size: Particle["size"]): string => {
    switch (size) {
      case "small":
        return "w-1 h-1 sm:w-1.5 sm:h-1.5"
      case "medium":
        return "w-2 h-2 sm:w-3 sm:h-3"
      case "large":
        return "w-3 h-3 sm:w-4 sm:h-4"
      default:
        return "w-2 h-2"
    }
  }

  const getColorClasses = (color: Particle["color"]): string => {
    switch (color) {
      case "blue":
        return "bg-blue-400/30 shadow-blue-400/20"
      case "purple":
        return "bg-purple-400/30 shadow-purple-400/20"
      case "teal":
        return "bg-teal-400/30 shadow-teal-400/20"
      case "pink":
        return "bg-pink-400/30 shadow-pink-400/20"
      default:
        return "bg-blue-400/30 shadow-blue-400/20"
    }
  }

  const getAnimationClasses = (direction: Particle["direction"]): string => {
    switch (direction) {
      case "up":
        return "animate-float-up"
      case "down":
        return "animate-float-down"
      case "left":
        return "animate-float-left"
      case "right":
        return "animate-float-right"
      case "diagonal-up":
        return "animate-float-diagonal-up"
      case "diagonal-down":
        return "animate-float-diagonal-down"
      default:
        return "animate-float-up"
    }
  }

  return (
    <>
      {/* CSS Animation Styles */}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(100vh) translateX(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-20vh) translateX(20px) scale(1.2);
            opacity: 0;
          }
        }

        @keyframes float-down {
          0% {
            transform: translateY(-20vh) translateX(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(100vh) translateX(-20px) scale(1.2);
            opacity: 0;
          }
        }

        @keyframes float-left {
          0% {
            transform: translateX(100vw) translateY(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateX(-20vw) translateY(20px) scale(1.2);
            opacity: 0;
          }
        }

        @keyframes float-right {
          0% {
            transform: translateX(-20vw) translateY(0) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateX(100vw) translateY(-20px) scale(1.2);
            opacity: 0;
          }
        }

        @keyframes float-diagonal-up {
          0% {
            transform: translateX(-10vw) translateY(100vh) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateX(110vw) translateY(-20vh) scale(1.2);
            opacity: 0;
          }
        }

        @keyframes float-diagonal-down {
          0% {
            transform: translateX(110vw) translateY(-20vh) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateX(-10vw) translateY(100vh) scale(1.2);
            opacity: 0;
          }
        }

        .animate-float-up {
          animation: float-up var(--animation-duration) var(--animation-delay) infinite linear;
        }
        
        .animate-float-down {
          animation: float-down var(--animation-duration) var(--animation-delay) infinite linear;
        }
        
        .animate-float-left {
          animation: float-left var(--animation-duration) var(--animation-delay) infinite linear;
        }
        
        .animate-float-right {
          animation: float-right var(--animation-duration) var(--animation-delay) infinite linear;
        }
        
        .animate-float-diagonal-up {
          animation: float-diagonal-up var(--animation-duration) var(--animation-delay) infinite linear;
        }
        
        .animate-float-diagonal-down {
          animation: float-diagonal-down var(--animation-duration) var(--animation-delay) infinite linear;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-float-up,
          .animate-float-down,
          .animate-float-left,
          .animate-float-right,
          .animate-float-diagonal-up,
          .animate-float-diagonal-down {
            animation: none;
          }
        }
      `}</style>

      {/* Particle Container */}
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        {particles.map((particle) => (
          <div
            key={particle.id}
            className={`
              absolute rounded-full blur-sm shadow-lg
              ${getSizeClasses(particle.size)}
              ${getColorClasses(particle.color)}
              ${getAnimationClasses(particle.direction)}
            `}
            style={
              {
                left: `${particle.startPosition.x}%`,
                top: `${particle.startPosition.y}%`,
                "--animation-delay": `${particle.animationDelay}s`,
                "--animation-duration": `${particle.animationDuration}s`,
              } as React.CSSProperties & { [key: string]: string }
            }
          />
        ))}
      </div>
    </>
  )
}

export default ParticleBackground
