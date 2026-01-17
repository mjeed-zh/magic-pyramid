const TierRow = ({ tierIndex, capacity, players, selectedPlayerIds, onSelectPlayer }) => {
    // defined slots based on capacity
    const slots = Array.from({ length: capacity }, (_, i) => i);

    return (
        <div className="flex flex-col items-center py-4 relative">
            {/* Tier Label */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden lg:block opacity-20 text-4xl font-display font-bold text-white select-none">
                T-{tierIndex + 1}
            </div>

            <div className="flex gap-4 md:gap-6 lg:gap-8 justify-center flex-wrap">
                {slots.map(slotIndex => (
                    <window.PlayerSlot
                        key={slotIndex}
                        tierIndex={tierIndex}
                        slotIndex={slotIndex}
                        player={players[slotIndex] || null}
                        selectedPlayerIds={selectedPlayerIds}
                        onSelectPlayer={onSelectPlayer}
                    />
                ))}
            </div>
        </div>
    );
};

window.TierRow = TierRow;
