import React, { FC } from "react";
import Link from "next/link";
import styles from "./navbar.module.css";
// Updated Lucide icons to match your legal tech workflow
import {
  Briefcase, // For Cases
  CalendarCheck, // For Assignments/Tasks
  MessageSquare, // For Chat
  Users, // For Team (Admin)
  Waypoints,
} from "lucide-react";
import {
  Tooltip,
  TooltipProvider,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import useElementSize from "@/hooks/useElementSize";

// 1. Updated the type to reflect our lean 4-tab structure (plus config/settings)
export interface LeftNavbarProps {
  current: "cases" | "assignments" | "chat" | "team" | "none";
}

// 2. Mapped the NAV_ITEMS exactly to your new architecture
const NAV_ITEMS = [
  {
    id: "cases",
    label: "Cases",
    href: "/cases",
    icon: Briefcase,
    position: "top",
    showInBottomNav: true,
  },
  {
    id: "assignments",
    label: "Assignments",
    href: "/assignments",
    icon: CalendarCheck,
    position: "top",
    showInBottomNav: true,
  },
  {
    id: "chat",
    label: "Chat",
    href: "/chat",
    icon: MessageSquare,
    position: "top",
    showInBottomNav: true,
  },
  {
    id: "team",
    label: "Team",
    href: "/team",
    icon: Users,
    position: "top",
    // Hide from bottom nav for regular users/clients (assuming mobile is mostly client/lawyer, not admin)
    // You can handle auth-based conditional rendering here later
    showInBottomNav: false,
    showInLeftNav: () => true, // Update this later to check user permissions (e.g., if isJefeDespacho)
  },
  // {
  //   id: "config",
  //   label: "Settings",
  //   href: "/config",
  //   icon: Settings,
  //   position: "bottom",
  //   showInBottomNav: true,
  // },
  {
    id: "taxonomy",
    label: "Taxonomía",
    href: "/taxonomy",
    icon: Waypoints,
    position: "top",
    showInBottomNav: true,
    showInLeftNav: () => true,
  },
] as const;

export const LeftNavbar: React.FC<LeftNavbarProps> = ({ current }) => {
  return (
    <aside
      style={{
        height: "100%",
        paddingTop: 45,
        padding: "45px 1rem",
        backgroundColor: "var(--sidebar)",
        color: "var(--sidebar-foreground)",
        borderRight: "solid 1px var(--sidebar-border)",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          fontSize: 14,
          fontWeight: "600",
        }}
      >
        <div className="grid">
          <div className={styles.item}></div>
          {NAV_ITEMS.filter((item) => item.position === "top").map((item) => {
            // Updated to handle optional showInLeftNav safely
            if (item.showInLeftNav && !item.showInLeftNav(current)) return null;

            const Icon = item.icon;
            return (
              <TooltipProvider key={item.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link href={item.href} className={styles.item}>
                      <Icon
                        size={24}
                        color={
                          current === item.id
                            ? "var(--foreground)"
                            : "var(--muted-foreground)"
                        }
                      />
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            );
          })}
        </div>

        <div className="grid">
          {NAV_ITEMS.filter((item) => item.position === "bottom").map(
            (item) => {
              const Icon = item.icon;
              return (
                <TooltipProvider key={item.id}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link href={item.href} className={styles.item}>
                        <Icon
                          size={24}
                          color={
                            current === item.id
                              ? "var(--foreground)"
                              : "var(--muted-foreground)"
                          }
                        />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                      <p>{item.label}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              );
            },
          )}
        </div>
      </div>
    </aside>
  );
};

export const useBottomNavbarSize = () => {
  return useElementSize("footer");
};

export const BottomNavbar: FC<LeftNavbarProps> = ({ current }) => {
  return (
    <footer
      id="footer"
      style={{
        position: "relative",
        width: "100%",
        backgroundColor: "var(--background)",
        borderTop: "1px solid var(--border)",
        padding: "1.75rem 0",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-evenly" }}>
        {NAV_ITEMS.filter((item) => item.showInBottomNav).map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.id} href={item.href} className={styles.item}>
              <Icon
                size={24}
                color={
                  current === item.id
                    ? "var(--foreground)"
                    : "var(--muted-foreground)"
                }
              />
            </Link>
          );
        })}
      </div>
    </footer>
  );
};
