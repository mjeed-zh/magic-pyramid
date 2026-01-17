const PlayerSlot = ({ tierIndex, slotIndex, player, selectedPlayerIds, onSelectPlayer }) => {
    const [isSelectorOpen, setIsSelectorOpen] = React.useState(false);

    const handleSelect = (selectedPlayer) => {
        onSelectPlayer(tierIndex, slotIndex, selectedPlayer);
        setIsSelectorOpen(false);
    };

    return (
        <div className="relative group">
            {/* Slot UI */}
            <div
                className={`
                    message-slot relative w-24 h-32 md:w-32 md:h-40 rounded-xl border-2 cursor-pointer transition-all duration-300
                    flex flex-col items-center justify-center overflow-hidden
                    ${player
                        ? 'border-brand-gold bg-slate-900 shadow-[0_0_15px_rgba(201,8,42,0.3)]'
                        : 'border-slate-700 bg-slate-900/50 hover:border-slate-500 hover:bg-slate-800/50 dashed-border'
                    }
                `}
                onClick={() => setIsSelectorOpen(!isSelectorOpen)}
            >
                {player ? (
                    <React.Fragment>
                        <img
                            src={window.getPlayerImageUrl(player.id)}
                            alt={player.name}
                            crossOrigin="anonymous"
                            className="w-full h-full object-cover absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/90 to-transparent p-2 pt-6 text-center">
                            <span className="text-xs font-bold text-white block truncate shadow-black drop-shadow-md">
                                {player.name}
                            </span>
                        </div>
                        {/* Remove button */}
                        <button
                            className="absolute top-1 right-1 bg-black/60 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-all remove-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                onSelectPlayer(tierIndex, slotIndex, null);
                            }}
                        >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </React.Fragment>
                ) : (
                    <div className="text-slate-600 flex flex-col items-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mb-2">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        <span className="text-xs font-medium">Select</span>
                    </div>
                )}
            </div>

            {/* Selector Dropdown */}
            {isSelectorOpen && (
                <window.PlayerSelector
                    onSelect={handleSelect}
                    onClose={() => setIsSelectorOpen(false)}
                    selectedPlayerIds={selectedPlayerIds}
                />
            )}
        </div>
    );
};

window.PlayerSlot = PlayerSlot;
