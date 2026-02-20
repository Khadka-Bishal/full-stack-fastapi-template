import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/")({
  component: Dashboard,
  head: () => ({
    meta: [
      {
        title: "Dashboard - FastAPI Template",
      },
    ],
  }),
})

function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-8 flex items-center justify-center">
      <div className="bg-card border border-border rounded-lg shadow-lg p-12 max-w-2xl w-full">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">Test Text</h1>
          <p className="text-lg text-muted-foreground">
            This is a prominently displayed test component with proper styling
            and visibility.
          </p>
        </div>
      </div>
    </div>
  )
}
