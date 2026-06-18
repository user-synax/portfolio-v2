import { stackItems } from "@/lib/data";
import StackBadge from "@/components/ui/StackBadge";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Stack() {
    return (
        <section id="stack" className="py-16 md:py-24 scroll-mt-14">
            <div className="max-w-5xl mx-auto px-6">
                <FadeIn delay={0}>
                    <div className="max-w-3xl">
                        <p className="text-xs font-mono tracking-[0.3em] uppercase text-[#e9c46a] mb-3">
                            Stack
                        </p>
                        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#f0f0f0] mb-4">
                            What I Build With
                        </h2>
                        <p className="text-base md:text-lg text-[#8b9ab0] leading-relaxed">
                            Tools and technologies I use to design, build, and
                            deploy modern web applications.
                        </p>
                    </div>
                </FadeIn>

                <div className="mt-10 md:mt-14 space-y-8 md:space-y-10">
                    {stackItems.map((category, index) => (
                        <FadeIn key={index} delay={index * 60}>
                            <div className="border-t border-white/10 pt-6">
                                <p className="mb-5 text-xs font-mono uppercase tracking-[0.3em] text-[#8b9ab0]">
                                    {category.category}
                                </p>
                                <div className="flex flex-wrap gap-3 md:gap-4">
                                    {category.items.map((item, itemIndex) => (
                                        <StackBadge
                                            key={itemIndex}
                                            name={item}
                                        />
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
}
