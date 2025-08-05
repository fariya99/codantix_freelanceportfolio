import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8 px-6 md:px-12 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground text-center md:text-left">
          &copy; {new Date().getFullYear()} freelancer Portfolio. All rights reserved.
        </p>

        <a
          href="#hero"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition"
        >
          <ArrowUp size={16} />
          <span className="text-sm font-medium hidden sm:inline">Back to Top</span>
        </a>
      </div>
    </footer>
  );
};

