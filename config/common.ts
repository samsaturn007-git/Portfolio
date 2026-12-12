import { CircleUserRound, ScrollText } from "lucide-react";

import { Blog } from "@/svgs/essentials/Blog";
import { Home } from "@/svgs/essentials/Home";
import { Project } from "@/svgs/essentials/Project";
import { Sponsor } from "@/svgs/essentials/Sponsor";

export const navItems = [
  { id: 1, name: "Home", icon: Home, value: "/" },
  { id: 2, name: "Projects", icon: Project, value: "/projects" },
  { id: 3, name: "Blog", icon: Blog, value: "/blog" },
  { id: 4, name: "Resume", icon: ScrollText, value: "/resume" },
  { id: 5, name: "Contact", icon: CircleUserRound, value: "/contact" },
  { id: 6, name: "Sponsor", icon: Sponsor, value: "/sponsor" },
];

export const setupConfig = [
  {
    title: "Gears",
    href: "/gears",
    description: "Tools, devices, and software I use to get work done.",
  },
  {
    title: "Setup",
    href: "/setup",
    description: "VS Code / Cursor configuration and extensions guide.",
  },
];

export const personalConfig = [
  {
    title: "Books",
    href: "/books",
    description: "Books that shaped my mindset and challenged my perspective.",
  },
  {
    title: "Movies",
    href: "/movies",
    description: "Movies and shows that have inspired and entertained me.",
  },
];

export const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Work", href: "/work" },
  { name: "Sponsor", href: "/sponsor" },
  { name: "Resume", href: "/resume" },
  { name: "Recognition", href: "/testimonials" },
  { name: "Skills", href: "/gears" },
  { name: "Analytics", href: "/analytics" },
  { name: "Contact", href: "/contact" },
  { name: "Side Quests", href: "/side-quests" },
  { name: "Books", href: "/books" },
  { name: "Movies", href: "/movies" },
  { name: "Games", href: "/games" },
];
