import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-8 text-center py-24 md:py-32 lg:py-40"
    >
      <div className="container max-w-6xl mx-auto z-10">
        <div className="space-y-8">
          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight flex flex-wrap justify-center gap-x-2">
            <span className="opacity-0 animate-fade-in">Hi, I'm</span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              Freelancer
            </span>
            <span className="text-gradient opacity-0 animate-fade-in-delay-2">
              James
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl md:max-w-4xl mx-auto opacity-0 animate-fade-in-delay-3 leading-relaxed">
            I am a passionate and detail-oriented Freelance Web Developer & UI/UX Designer with a strong focus on creating responsive, user-friendly, and visually appealing websites. I specialize in front-end development and intuitive user interface design, ensuring seamless user experiences across all devices. With a blend of creativity and technical expertise, I help businesses bring their digital ideas to life.
          </p>
        </div>
      </div>

      {/* Scroll Arrow */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};



