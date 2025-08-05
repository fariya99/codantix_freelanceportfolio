import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitch,
  Twitter,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "I'll get back to you shortly.",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="bg-secondary/30 py-24 px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">
          Let’s <span className="text-primary">Connect</span>
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
          Whether you have a project in mind or just want to say hello — I’d love to hear from you.
        </p>
      </div>

      {/* Contact Form */}
      <div className="max-w-xl mx-auto bg-card rounded-xl p-8 shadow-md mb-16">
        <h3 className="text-2xl font-semibold mb-6 text-center">Send a Message</h3>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <InputField id="name" label="Your Name" type="text" placeholder="John Doe" />
          <InputField id="email" label="Your Email" type="email" placeholder="john@example.com" />
          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              required
              className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Hello, I’d like to..."
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className={cn("cosmic-button w-full flex items-center justify-center gap-2")}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
            <Send size={16} />
          </button>
        </form>
      </div>

      {/* Contact Info in one row */}
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-col md:flex-row justify-center gap-8 flex-wrap text-center">
          <ContactCard
            icon={<Mail className="h-5 w-5 text-primary mx-auto" />}
            title="Email"
            value="hello@gmail.com"
            href="mailto:hello@gmail.com"
          />
          <ContactCard
            icon={<Phone className="h-5 w-5 text-primary mx-auto" />}
            title="Phone"
            value="+1 (123) 456-7890"
            href="tel:+11234567890"
          />
          <ContactCard
            icon={<MapPin className="h-5 w-5 text-primary mx-auto" />}
            title="Location"
            value="Islamabd, Pakistan"
          />
        </div>

        {/* Social Icons */}
        <div className="pt-4 text-center">
          <h4 className="text-lg font-medium mb-3">Follow Me</h4>
          <div className="flex justify-center gap-4">
            <SocialIcon icon={<Linkedin />} />
            <SocialIcon icon={<Twitter />} />
            <SocialIcon icon={<Instagram />} />
            <SocialIcon icon={<Twitch />} />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Reusable Components ---

const ContactCard = ({ icon, title, value, href }) => (
  <div className="flex flex-col items-center gap-2">
    <div className="p-3 rounded-full bg-primary/10">{icon}</div>
    <div>
      <h4 className="font-medium text-sm mb-1">{title}</h4>
      {href ? (
        <a
          href={href}
          className="text-muted-foreground hover:text-primary transition"
        >
          {value}
        </a>
      ) : (
        <p className="text-muted-foreground">{value}</p>
      )}
    </div>
  </div>
);

const SocialIcon = ({ icon }) => (
  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition"
  >
    {icon}
  </a>
);

const InputField = ({ id, label, type, placeholder }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium mb-2">
      {label}
    </label>
    <input
      type={type}
      id={id}
      name={id}
      required
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
    />
  </div>
);





