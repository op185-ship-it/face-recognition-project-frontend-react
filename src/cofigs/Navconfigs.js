// navConfig.js

import { BookOpenCheck, ClipboardClock, ClockFading, File, GraduationCap, History, Home, House, ListTodo, Presentation, SearchCheck, SquareChartGantt, Users } from "lucide-react";

export const navItems = [
  {
    name: "Home",
    path: "/students",
    icon: House,
    roles: ["student"]
  },
  {
    name: "My Classes",
    path: "/teachers",
    icon: ClipboardClock,
    roles: ["teacher"]
  },
  {
    name: "Schedules",
    path: "/students/schedules",
    icon: ListTodo,
    roles: ["student"]
  },
  {
    name: "History",
    path: "/students/attendance-history",
    icon: History,
    roles: ["student"]
  },
  {
    name: "By Subject",
    path: "/students/attendance-by-subject",
    icon: BookOpenCheck,
    roles: ["student"]
  },
  {
    name: "Sessions",
    path: "/teachers/sessions",
    icon: Presentation,
    roles: ["teacher"]
  },
  {
    name: "Reports",
    path: "/teachers/reports",
    icon: File,
    roles: ["teacher"]
  },
  {
    name: "Manage",
    path: "/admin/managements",
    icon: SquareChartGantt,
    roles: ["admin"]
  },
  {
    name: "Schedules",
    path: "/admin/schedules",
    icon: ClockFading,
    roles: ["admin"]
  },
  {
    name: "Teachers",
    path: "/admin/teachers",
    icon: Users,
    roles: ["admin"]
  },
  {
    name: "Students",
    path: "/admin/students",
    icon: GraduationCap,
    roles: ["admin"]
  }
//   {
//     name: "Routine",
//     path: "/routines",
//     roles: ["student"]
//   }
];