import { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Menu, X, ChevronDown, User, Lock, LogOut } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  children: { label: string; path: string }[];
}

const navItems: NavItem[] = [
  {
    label: "Home",
    children: [
      { label: "Dashboard", path: "/" },
      { label: "Alerts", path: "/alerts" },
      { label: "Payment Requests", path: "/payment-requests" },
      { label: "Update Contact Info", path: "/update-contact" },
      { label: "Reports", path: "/home-reports" },
    ],
  },
  {
    label: "Student",
    children: [
      { label: "My Profile", path: "/my-profile" },
      { label: "Course / Semester Exam Registration", path: "/exam-registration" },
      { label: "My Fees", path: "/my-fees" },
      { label: "My Certificates", path: "/my-certificates" },
    ],
  },
  {
    label: "Exam",
    children: [
      { label: "Examinations", path: "/examinations" },
      { label: "Eligibility", path: "/eligibility" },
      { label: "Project Work", path: "/project-work" },
      { label: "First Chance Certificate Request", path: "/first-chance-certificate" },
      { label: "Reports", path: "/exam-reports" },
    ],
  },
  {
    label: "Result",
    children: [
      { label: "Semester Grade Card", path: "/semester-grade-card" },
      { label: "Pending Results", path: "/pending-results" },
      { label: "Exam Grade Change Request", path: "/grade-change-request" },
      { label: "Request Low Pass Grade", path: "/low-pass-grade" },
      { label: "Reports", path: "/result-reports" },
    ],
  },
  {
    label: "Grievance Redressal Tickets",
    children: [
      { label: "My Tickets", path: "/my-tickets" },
      { label: "Create New Grievance Ticket", path: "/create-ticket" },
      { label: "Reports", path: "/grievance-reports" },
    ],
  },
  {
    label: "Forms",
    children: [
      { label: "List Forms", path: "/list-forms" },
      { label: "Reports", path: "/forms-reports" },
    ],
  },
  {
    label: "Suraksha",
    children: [
      { label: "Suraksha Profile", path: "/suraksha-profile" },
      { label: "Claims", path: "/suraksha-claims" },
      { label: "Reports", path: "/suraksha-reports" },
    ],
  },
];

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();

  const isActive = item.children.some((c) => c.path === location.pathname);

  const enter = () => {
    clearTimeout(timeout.current);
    setOpen(true);
  };
  const leave = () => {
    timeout.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        className={cn(
          "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
          isActive
            ? "text-accent bg-accent/10"
            : "text-foreground/80 hover:text-foreground hover:bg-secondary"
        )}
      >
        {item.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-1 z-50 animate-fade-in">
          <div className="bg-popover border border-border rounded-xl shadow-lg py-2 min-w-[220px]">
            {item.children.map((child) => (
              <Link
                key={child.path}
                to={child.path}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-2.5 text-sm transition-colors",
                  location.pathname === child.path
                    ? "text-accent bg-accent/5 font-medium"
                    : "text-popover-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const location = useLocation();

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <div
        className="absolute right-0 top-0 h-full w-[300px] bg-popover border-l border-border shadow-xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-heading font-semibold text-lg">Menu</span>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-secondary">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="py-2">
          {navItems.map((item) => (
            <div key={item.label}>
              <button
                onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium hover:bg-secondary"
              >
                {item.label}
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    expanded === item.label && "rotate-180"
                  )}
                />
              </button>
              {expanded === item.label && (
                <div className="bg-muted/50 animate-fade-in">
                  {item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      onClick={onClose}
                      className={cn(
                        "block px-8 py-2.5 text-sm transition-colors",
                        location.pathname === child.path
                          ? "text-accent font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="border-t border-border p-4 space-y-1">
          <button className="flex items-center gap-3 w-full px-3 py-2.5 text-sm rounded-lg hover:bg-secondary">
            <Lock className="h-4 w-4" /> Change Password
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 text-sm rounded-lg hover:bg-secondary text-destructive">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const isMobile = useIsMobile();
  const userTimeout = useRef<ReturnType<typeof setTimeout>>();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-xl border-b border-white/30">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-semibold text-lg hidden sm:block">
            University Portal
          </span>
        </Link>

        {/* Desktop nav */}
        {!isMobile && (
          <nav className="flex items-center gap-0.5">
            {navItems.map((item) => (
              <DesktopDropdown key={item.label} item={item} />
            ))}
          </nav>
        )}

        {/* Right side */}
        <div className="flex items-center gap-2">
          {!isMobile && (
            <div
              className="relative"
              onMouseEnter={() => {
                clearTimeout(userTimeout.current);
                setUserOpen(true);
              }}
              onMouseLeave={() => {
                userTimeout.current = setTimeout(() => setUserOpen(false), 150);
              }}
            >
              <button className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center hover:ring-2 hover:ring-accent/30 transition-all">
                <User className="h-4 w-4 text-muted-foreground" />
              </button>
              {userOpen && (
                <div className="absolute right-0 top-full pt-1 z-50 animate-fade-in">
                  <div className="bg-popover border border-border rounded-xl shadow-lg py-2 min-w-[180px]">
                    <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-secondary">
                      <Lock className="h-4 w-4" /> Change Password
                    </button>
                    <button className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-secondary text-destructive">
                      <LogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          {isMobile && (
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded-lg hover:bg-secondary"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </header>
  );
}
