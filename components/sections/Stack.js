import { stackItems } from "@/lib/data";
import StackBadge from "@/components/ui/StackBadge";
import { FadeIn } from "@/components/ui/FadeIn";

export default function Stack() {
    return (
        <section id="stack" className="py-12 scroll-mt-14">
            <FadeIn delay={0}>
                <p className="text-xs font-mono tracking-widest uppercase text-[#e9c46a] mb-2">
                    Stack
                </p>
                <h2 className="font-display text-3xl font-bold text-[#f0f0f0] mb-8">
                    What I Build With
                </h2>
            </FadeIn>
            <div className="flex flex-col gap-8">
                {stackItems.map((category, index) => (
                    <FadeIn key={index} delay={index * 60}>
                        <div>
                            <p className="text-xs text-[#8b9ab0] uppercase tracking-widest font-mono mb-3">
                                {category.category}
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {category.items.map((item, itemIndex) => (
                                    <StackBadge key={itemIndex} name={item} />
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}
