import { siteConfig } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-500">
      <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
    </footer>
  );
}
