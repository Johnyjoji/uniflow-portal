import { GlassCard } from "@/components/GlassCard";
import { Bell, CreditCard, Shield, User } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-heading text-3xl font-semibold mb-6">Dashboard</h1>
      <div className="columns-1 md:columns-2 gap-6 space-y-6">
        {/* Welcome */}
        <GlassCard className="p-6 break-inside-avoid">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <User className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold mb-1">Welcome back, Student</h2>
              <p className="text-muted-foreground text-sm">
                Here's a quick overview of your academic portal. Stay updated with your fees, alerts, and insurance status.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Fee Details */}
        <GlassCard className="p-6 break-inside-avoid">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-warning" />
            </div>
            <h2 className="font-heading text-lg font-semibold">Fee Details</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tuition Fee</span>
              <span className="font-medium">₹1,20,000</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Hostel Fee</span>
              <span className="font-medium">₹45,000</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Exam Fee</span>
              <span className="font-medium">₹5,000</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between text-sm font-semibold">
              <span>Total Due</span>
              <span className="text-warning">₹1,70,000</span>
            </div>
          </div>
        </GlassCard>

        {/* Suraksha */}
        <GlassCard className="p-6 break-inside-avoid">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-success" />
            </div>
            <h2 className="font-heading text-lg font-semibold">Suraksha Status</h2>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Policy Status</span>
              <span className="inline-flex items-center gap-1.5 text-success font-medium">
                <span className="h-2 w-2 rounded-full bg-success" /> Active
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Valid Until</span>
              <span className="font-medium">31 Mar 2027</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Claims</span>
              <span className="font-medium">0</span>
            </div>
          </div>
        </GlassCard>

        {/* Alerts */}
        <GlassCard className="p-6 break-inside-avoid">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Bell className="h-5 w-5 text-destructive" />
            </div>
            <h2 className="font-heading text-lg font-semibold">Recent Alerts</h2>
          </div>
          <ul className="space-y-3">
            {[
              { text: "Exam registration deadline: 15 Feb 2026", type: "warning" as const },
              { text: "Fee payment reminder — ₹1,70,000 pending", type: "destructive" as const },
              { text: "Semester grade card published", type: "success" as const },
            ].map((alert, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span
                  className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                    alert.type === "warning"
                      ? "bg-warning"
                      : alert.type === "destructive"
                      ? "bg-destructive"
                      : "bg-success"
                  }`}
                />
                <span className="text-muted-foreground">{alert.text}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
