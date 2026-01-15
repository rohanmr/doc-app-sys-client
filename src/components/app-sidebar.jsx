import {
  Home,
  Users,
  Settings,
  CalendarPlus,
  ClipboardPenLine,
  Stethoscope,
  ClipboardList,
  Component,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { userContext } from "@/context/userProvider";

const items = [
  {
    title: "Home",
    url: "/dashboard/home",
    icon: Home,
    roles: ["User", "Doctor", "Admin"],
  },
  {
    title: "Create Appointment",
    url: "/dashboard/create-appoint",
    icon: CalendarPlus,
    roles: ["Admin", "User"],
  },
  {
    title: "Your Appointments",
    url: "/dashboard/your-appoints",
    icon: ClipboardList,
    roles: ["User", "Admin"],
  },
  {
    title: "Apply for Doctor",
    url: "/dashboard/apply-doc",
    icon: Stethoscope,
    roles: ["User"],
  },
  {
    title: "Doctor Applicants",
    url: "/dashboard/applicants",
    icon: ClipboardPenLine,
    roles: ["Admin"],
  },

  {
    title: "Doctor List",
    url: "/dashboard/doctor-list",
    icon: Stethoscope,
    roles: ["Admin"],
  },
  {
    title: "All Users",
    url: "/dashboard/users",
    icon: Users,
    roles: ["Admin"],
  },
  {
    title: "Show Appointments",
    url: "/dashboard/show-appoints",
    icon: ClipboardList,
    roles: ["Doctor"],
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
    roles: ["User", "Doctor", "Admin"],
  },
];

export function AppSidebar() {
  const { user } = useContext(userContext);
  if (!user || !user.role) return null;
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="gap-2">
            <Component size={32} />
            <span className="text-sm font-semibold"> Doc Appoint Software</span>
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-2 mt-4">
            <SidebarMenu>
              {items
                .filter((item) => item.roles.includes(user.role))
                .map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link to={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
