import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, GraduationCap } from "lucide-react";
import ktuLogo from "@/assets/ktu-logo.png";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(215,28%,17%)] via-[hsl(220,25%,22%)] to-[hsl(215,28%,17%)] flex flex-col">
      {/* Left accent bar - decorative */}
      <div className="fixed left-0 top-0 bottom-0 w-16 bg-[hsl(215,28%,14%)] hidden lg:flex flex-col items-center py-6 gap-6 z-10">
        <div className="h-10 w-10 rounded-full overflow-hidden">
          <img src={ktuLogo} alt="KTU Logo" className="h-10 w-10 object-contain" />
        </div>
        <nav className="flex flex-col items-center gap-1 mt-4">
          {["Home", "Research", "FAQ", "Contact Us"].map((item) => (
            <span
              key={item}
              className="text-[10px] text-white/60 hover:text-white/90 cursor-pointer py-2 transition-colors"
            >
              {item}
            </span>
          ))}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 lg:pl-20">
        <div className="w-full max-w-5xl">
          {/* Heading */}
          <div className="mb-10 text-center lg:text-left">
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Welcome back to the
              <br />
              <span className="text-white">KTU e-Governance Portal</span>
            </h1>
          </div>

          {/* Cards row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {/* Institutions card */}
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-white/40 p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-16 w-16 rounded-2xl bg-[hsl(var(--secondary))] flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <Building2 className="h-8 w-8 text-[hsl(var(--primary))]" />
              </div>
              <h2 className="font-heading text-xl font-semibold text-[hsl(var(--primary))] mb-3">
                Institutions
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Access institutional management, reports, and administrative tools.
              </p>
            </div>

            {/* Students card */}
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-white/40 p-8 flex flex-col items-center text-center hover:shadow-xl transition-shadow cursor-pointer group">
              <div className="h-16 w-16 rounded-2xl bg-[hsl(var(--secondary))] flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <GraduationCap className="h-8 w-8 text-[hsl(var(--primary))]" />
              </div>
              <h2 className="font-heading text-xl font-semibold text-[hsl(var(--primary))] mb-3">
                Students
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                View results, register for exams, and manage your academic profile.
              </p>
            </div>

            {/* Sign In card */}
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl border border-white/40 p-8">
              <h2 className="font-heading text-xl font-semibold text-[hsl(var(--primary))] mb-6">
                Sign In
              </h2>
              <form onSubmit={handleSignIn} className="space-y-4">
                <Input
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-white border-border"
                />
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white border-border"
                />
                <Button
                  type="submit"
                  className="w-full bg-[hsl(215,28%,17%)] hover:bg-[hsl(215,28%,22%)] text-white"
                >
                  Sign In
                </Button>
              </form>
              <button className="mt-4 text-sm text-accent hover:underline w-full text-center">
                Forgot password?
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
