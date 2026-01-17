const PlayerSelector = ({ onSelect, onClose, selectedPlayerIds }) => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [filteredPlayers, setFilteredPlayers] = React.useState([]);
    const inputRef = React.useRef(null);

    React.useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    React.useEffect(() => {
        const lower = searchTerm.toLowerCase();
        setFilteredPlayers(
            window.players.filter(p => {
                const matchesSearch = p.name.toLowerCase().includes(lower);
                const isAlreadySelected = selectedPlayerIds && selectedPlayerIds.has(p.id);
                return matchesSearch && !isAlreadySelected;
            })
        );
    }, [searchTerm, selectedPlayerIds]);

    return (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden selector-ui">
            <div className="p-2 border-b border-slate-700">
                <input
                    ref={inputRef}
                    type="text"
                    className="w-full bg-slate-800 text-white px-3 py-2 rounded border border-slate-600 focus:border-brand-accent outline-none text-sm"
                    placeholder="Search player..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="max-h-60 overflow-y-auto">
                {filteredPlayers.map(player => (
                    <div
                        key={player.id}
                        className="flex items-center gap-3 p-2 hover:bg-slate-800 cursor-pointer transition-colors"
                        onClick={() => onSelect(player)}
                    >
                        <img
                            src={window.getPlayerImageUrl(player.id)}
                            alt={player.name}
                            className="w-8 h-8 rounded-full object-cover bg-slate-700"
                            loading="lazy"
                        />
                        <div className="text-sm">
                            <div className="font-medium text-white">{player.name}</div>
                            <div className="text-xs text-slate-400">{player.team}</div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-2 border-t border-slate-700 bg-slate-900">
                <button
                    onClick={onClose}
                    className="w-full py-1 text-xs text-slate-400 hover:text-white"
                >
                    Close
                </button>
            </div>
        </div>
    );
};

window.PlayerSelector = PlayerSelector;
