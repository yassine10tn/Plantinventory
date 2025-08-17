import { ArrowDownRight, Star, Leaf } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface Hero3Props {
  heading?: string;
  description?: string;
  buttons?: {
    primary?: {
      text: string;
      url: string;
    };
    secondary?: {
      text: string;
      url: string;
    };
  };
  reviews?: {
    count: number;
    avatars: {
      src: string;
      alt: string;
    }[];
    rating?: number;
  };
}

const Hero12 = ({
  heading = "Grow Your Plant Collection with Ease",
  description = "Effortlessly track, organize, and nurture your plants with our intuitive app. Designed for gardeners and plant lovers to keep their green spaces thriving.",
  buttons = {
    primary: {
      text: "Start Tracking Now",
      url: "/plants",
    },
    secondary: {
      text: "Explore Features",
      url: "/about",
    },
  },
  reviews = {
    count: 150,
    rating: 4.8,
    avatars: [
      {
        src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        alt: "Gardener 1",
      },
      {
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        alt: "Gardener 2",
      },
      {
        src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        alt: "Gardener 3",
      },
      {
        src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        alt: "Gardener 4",
      },
      {
        src: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        alt: "Gardener 5",
      },
    ],
  },
}: Hero3Props) => {
  return (
    <section className="relative bg-gradient-to-b from-green-50 to-white py-16 overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <Leaf className="w-64 h-64 text-green-200 absolute -top-10 -left-10 transform rotate-45" />
        <Leaf className="w-64 h-64 text-green-200 absolute -bottom-10 -right-10 transform -rotate-45" />
      </div>
      <div className="container mx-auto grid items-center gap-12 lg:grid-cols-2 px-6 lg:px-12 lg:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-green-800 tracking-tight mb-6">
            {heading}
          </h1>
          <p className="text-gray-600 text-base sm:text-lg lg:text-xl max-w-xl mb-8 leading-relaxed">
            {description}
          </p>
          <div className="mb-10 flex flex-col sm:flex-row items-center gap-6">
            <span className="inline-flex items-center -space-x-3">
              {reviews.avatars.map((avatar, index) => (
                <Avatar
                  key={index}
                  className="size-12 border-2 border-white shadow-sm transform transition-transform hover:scale-110"
                >
                  <AvatarImage src={avatar.src} alt={avatar.alt} />
                </Avatar>
              ))}
            </span>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    className={`size-5 ${index < Math.round(reviews.rating || 0) ? 'fill-green-500 text-green-500' : 'text-gray-300'}`}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 font-semibold text-green-800">
                  {reviews.rating?.toFixed(1)}
                </span>
              </div>
              <p className="text-gray-500 text-sm font-medium">
                from {reviews.count}+ happy gardeners
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
            {buttons.primary && (
              <Button
                asChild
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg"
                aria-label="Start tracking your plants"
              >
                <a href={buttons.primary.url}>{buttons.primary.text}</a>
              </Button>
            )}
            {buttons.secondary && (
              <Button
                asChild
                variant="outline"
                className="w-full sm:w-auto border-green-600 text-green-600 hover:bg-green-100 hover:text-green-700 font-semibold py-3 px-6 rounded-lg transition-all duration-300"
                aria-label="Learn more about the plant inventory app"
              >
                <a href={buttons.secondary.url} className="flex items-center gap-2">
                  {buttons.secondary.text}
                  <ArrowDownRight className="size-5" />
                </a>
              </Button>
            )}
          </div>
        </div>
        <div className="flex justify-center">
          <img
            src="https://i.pinimg.com/originals/f9/fa/b0/f9fab0de701cfca3b047a30a0edc048f.png"
            alt="Plant inventory dashboard"
            className="w-full max-h-[500px] sm:max-h-[600px] lg:max-h-[700px] rounded-xl object-fit shadow-lg transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export { Hero12 };