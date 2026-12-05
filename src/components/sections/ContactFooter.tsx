import { Mail, FileText, ExternalLink } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";

export const ContactFooter = () => {
  const contactLinks = [
    {
      id: "email",
      label: "email",
      href: "mailto:suryaanshguleria@gmail.com",
      icon: <Mail className="w-5 h-5 text-[#4FA8E0]" />,
    },
    {
      id: "github",
      label: "github",
      href: "https://github.com/suryaansh132004",
      target: "_blank",
      icon: (
        <svg
          className="w-5 h-5 fill-[#4FA8E0]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      id: "linkedin",
      label: "linkedin",
      href: "https://www.linkedin.com/in/suryaanshguleria/",
      target: "_blank",
      icon: (
        <svg
          className="w-5 h-5 fill-[#4FA8E0]"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.77a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z" />
        </svg>
      ),
    },
    {
      id: "instagram",
      label: "instagram",
      href: "https://www.instagram.com/suryaanshg_/",
      target: "_blank",
      icon: <InstagramIcon className="w-5 h-5 text-[#4FA8E0]" />,
    },
    {
      id: "resume",
      label: "resume",
      href: "/CV.pdf",
      target: "_blank",
      icon: <FileText className="w-5 h-5 text-[#F2B705]" />,
    },
  ];

  return (
    <footer id="contact" className="pt-4 pb-6 border-t border-[#232323]">
      <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955] mb-4">
        <span>{"// contact.js"}</span>
      </div>

      <a
        href="mailto:suryaanshguleria@gmail.com?subject=Let%27s%20work%20together"
        className="focus-ring group mb-6 inline-flex items-center gap-2 rounded border border-[#F2B705] bg-[#F2B705] px-4 py-2.5 font-mono text-sm font-bold text-black transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(242,183,5,0.4)] motion-reduce:transition-none"
      >
        <span aria-hidden="true">$</span>
        <span>sudo hire suryaansh</span>
        <span aria-hidden="true" className="animate-blink">▌</span>
      </a>

      <div className="flex flex-col gap-3 font-mono">
        {contactLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target={link.target}
            rel={link.target ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-3 text-sm sm:text-base font-medium text-[#CBD3CC] hover:text-[#4FA8E0] transition-all hover:translate-x-1.5 w-fit"
          >
            <div className="p-1.5 rounded bg-[#141414] border border-[#232323] group-hover:border-[#4FA8E0]/40 transition-colors">
              {link.icon}
            </div>
            <span className="capitalize">{link.label}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#4FA8E0]" />
          </a>
        ))}
      </div>
    </footer>
  );
};
