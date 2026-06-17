export default function StackBadge({ name }) {
    return (
        <span className="inline-block bg-[#264653]/40 border border-[rgba(38,70,83,0.5)] rounded-md px-4 py-2 text-sm font-medium text-[#f0f0f0] hover:border-[#2a9d8f] hover:text-[#2a9d8f] transition-all duration-150 border-l-2 border-l-transparent hover:border-l-[#2a9d8f]">
            {name}
        </span>
    );
}
