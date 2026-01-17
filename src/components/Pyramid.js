const Pyramid = ({ tierCount, pyramidState, setPyramidState, printRef }) => {

    const handleSelectPlayer = (tierIndex, slotIndex, player) => {
        const newState = { ...pyramidState };
        if (!newState[tierIndex]) newState[tierIndex] = {};
        newState[tierIndex][slotIndex] = player;
        setPyramidState(newState);
    };

    // Calculate all selected player IDs for filtering
    const selectedPlayerIds = React.useMemo(() => {
        const ids = new Set();
        Object.values(pyramidState).forEach(tier => {
            Object.values(tier).forEach(player => {
                if (player && player.id) ids.add(player.id);
            });
        });
        return ids;
    }, [pyramidState]);

    // Generate rows
    const rows = Array.from({ length: tierCount }, (_, i) => {
        const tierIndex = i;
        const capacity = i + 1;
        return (
            <window.TierRow
                key={tierIndex}
                tierIndex={tierIndex}
                capacity={capacity}
                players={pyramidState[tierIndex] || {}}
                selectedPlayerIds={selectedPlayerIds}
                onSelectPlayer={handleSelectPlayer}
            />
        );
    });

    return (
        <div className="w-full flex justify-center py-10" ref={printRef}>
            <div className="flex flex-col items-center gap-2">
                {/* Header for the exported image */}
                <div className="text-center mb-8 export-only-visible hidden">
                    <h1 className="text-4xl font-display font-bold text-white tracking-widest uppercase mb-2">My Magic Pyramid</h1>
                    <div className="w-24 h-1 bg-brand-gold mx-auto"></div>
                </div>

                {rows}

                <div className="mt-8 text-center export-only-visible hidden opacity-50 text-white text-sm">
                    Generated with Magic Pyramid App
                </div>
            </div>
        </div>
    );
};

window.Pyramid = Pyramid;
