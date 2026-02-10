import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex items-center justify-center p-4">
      {/* Hardware-themed background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-8 h-8 border-2 border-primary rotate-45"></div>
        <div className="absolute top-20 right-20 w-6 h-6 bg-accent rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-4 h-8 bg-primary"></div>
        <div className="absolute bottom-10 right-10 w-6 h-6 border-2 border-accent rotate-12"></div>
        <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-primary rounded-full"></div>
        <div className="absolute top-1/3 right-1/3 w-5 h-5 border border-accent rotate-45"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <LoginForm />
      </div>
    </div>
  )
}
