import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({
    meta: [
      {
        title: "Hacked - FastAPI Template",
      },
    ],
  }),
})

function Login() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-red-600 mb-4 animate-pulse">
          YOU HAVE BEEN HACKED
        </h1>
        <p className="text-2xl text-red-500 font-semibold">
          Your system has been compromised
        </p>
      </div>
    </div>
  )
}