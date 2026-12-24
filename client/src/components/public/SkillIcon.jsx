import { useState } from "react";
import { Cloud, Code2, MonitorSmartphone, Network, ShieldCheck, Braces } from "lucide-react";

/* Technology logo for a skill name, from the Simple Icons CDN.
   Skills without a brand logo get a small generic Lucide icon instead,
   and a failed logo load falls back to that generic icon too. */

const slugBySkill = {
  "react.js": "react",
  react: "react",
  typescript: "typescript",
  javascript: "javascript",
  html5: "html5",
  html: "html5",
  css3: "css",
  css: "css",
  "tailwind css": "tailwindcss",
  tailwindcss: "tailwindcss",
  bootstrap: "bootstrap",
  jquery: "jquery",
  "node.js": "nodedotjs",
  nodejs: "nodedotjs",
  "core php": "php",
  php: "php",
  laravel: "laravel",
  codeigniter: "codeigniter",
  wordpress: "wordpress",
  mysql: "mysql",
  postgresql: "postgresql",
  "prisma orm": "prisma",
  prisma: "prisma",
  docker: "docker",
  git: "git",
  github: "github",
  nginx: "nginx",
  postman: "postman",
  composer: "composer",
  "jwt authentication": "jsonwebtokens",
  jwt: "jsonwebtokens",
};

const genericIcon = (name, size) => {
  const n = name.toLowerCase();
  const cls = "shrink-0 text-teal-300";
  if (n.includes("aws") || n.includes("amazon")) return <Cloud size={size} className={cls} />;
  if (n.includes("responsive")) return <MonitorSmartphone size={size} className={cls} />;
  if (n.includes("rest") || n.includes("api")) return <Network size={size} className={cls} />;
  if (n.includes("jwt") || n.includes("auth")) return <ShieldCheck size={size} className={cls} />;
  if (n.includes("ajax")) return <Braces size={size} className={cls} />;
  return <Code2 size={size} className={cls} />;
};

export function SkillIcon({ name, size = 16 }) {
  const [failed, setFailed] = useState(false);
  const slug = slugBySkill[(name || "").trim().toLowerCase()];

  if (!slug || failed) return genericIcon(name || "", size);

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}`}
      alt={`${name} logo`}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      className="shrink-0"
      style={{ width: size, height: size }}
    />
  );
}
