import { profile } from "@/lib/portfolio";
import { Github } from "@/svgs/socials/Github";
import { LinkedIn } from "@/svgs/socials/LinkedIn";
import { Mail } from "@/svgs/socials/Mail";
export const heroConfig = {
  name: profile.name,
  professions: ["Mobile Developer", "Interface Builder", "Creative Head"],
  socialLinks: [
    { id: 1, name: "GitHub", icon: Github, value: profile.github },
    { id: 2, name: "LinkedIn", icon: LinkedIn, value: profile.linkedin },
    { id: 3, name: "Email", icon: Mail, value: "mailto:" + profile.email },
  ],
};
