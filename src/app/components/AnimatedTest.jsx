import { AnimatedTestimonials } from "./ui/animated-testimonials";

export function AnimatedTestimonialsDemo() {
    const testimonials = [
        {
            quote:
                "The flight booking process was incredibly smooth. I found the best deals for my trip to the mountains in just a few clicks. Highly recommend for any traveler!",
            name: "Sarah Chen",
            rating: 5,
            src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
            quote:
                "Setting up my cross-country train journey was a breeze. The interface is intuitive, and the support team helped me with my ticket changes instantly.",
            name: "Michael Rodriguez",
            rating: 5,
            src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
            quote:
                "I've used many travel platforms, but this one stands out for its transparency and real-time updates. My bus trip across Europe was perfectly organized.",
            name: "Emily Watson",
            rating: 4,
            src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
            quote:
                "Premium service from start to finish. The car rental integration was flawless, and the reviews accurately reflected the quality of the vehicles.",
            name: "James Kim",
            rating: 5,
            src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        {
            quote:
                "A game-changer for frequent flyers. The rewards system and easy tracking make it my go-to choice for all personal and business travel bookings.",
            name: "Lisa Thompson",
            rating: 5,
            src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
    ];
    return <>
        <h1 className="text-2xl font-bold text-black dark:text-white justify-center items-center flex mt-4">Our Clients Reviews</h1>
        <AnimatedTestimonials testimonials={testimonials}
            autoplay={true}
        />
    </>;
}
