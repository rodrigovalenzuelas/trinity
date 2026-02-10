// Testimonials Section
import { GlassCard } from "@/components/ui";

const testimonials = [
    {
        name: "Sofia Martinez",
        role: "Life Coach",
        avatar: "S",
        color: "bg-pink-500",
        quote: "Trinity helped me understand my clients on a deeper level. The accuracy of the Life Path readings is remarkable.",
        rating: 5,
    },
    {
        name: "James Chen",
        role: "Entrepreneur",
        avatar: "J",
        color: "bg-[var(--accent-cyan)]",
        quote: "The Trinity Score gave me insights into my best career timing. I launched my startup during my 'Power Year' and it took off!",
        rating: 5,
    },
    {
        name: "Alex Thompson",
        role: "Yoga Instructor",
        avatar: "A",
        color: "bg-[var(--accent-gold)]",
        quote: "I was skeptical at first, but the compatibility analysis was spot-on. It helped me understand my relationships better.",
        rating: 5,
    },
];

const stats = [
    { value: "50K+", label: "Charts Analyzed" },
    { value: "97%", label: "Accuracy Rate" },
    { value: "4.9", label: "User Rating" },
    { value: "25+", label: "Cosmic Factors" },
];

export function TestimonialsSection() {
    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-[1200px] mx-auto">
                {/* Stats Bar */}
                <div className="glass-card rounded-2xl p-8 mb-20">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat) => (
                            <div key={stat.label} className="text-center">
                                <p className="text-3xl md:text-4xl font-bold text-gradient-gold mb-1">
                                    {stat.value}
                                </p>
                                <p className="text-gray-400 text-sm">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-[var(--accent-gold)] text-sm uppercase tracking-widest mb-4 block">
                        Cosmic Community
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                        What Our Users Say
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Join thousands of people who have discovered their cosmic potential with Trinity.
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial) => (
                        <GlassCard key={testimonial.name} className="relative">
                            {/* Quote Icon */}
                            <span className="absolute top-4 right-6 text-6xl text-white/5 font-serif">
                                &ldquo;
                            </span>

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <span key={i} className="text-[var(--accent-gold)] text-lg">★</span>
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-gray-300 mb-6 relative z-10 leading-relaxed">
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold`}>
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <p className="font-medium text-white">{testimonial.name}</p>
                                    <p className="text-xs text-gray-400">{testimonial.role}</p>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
