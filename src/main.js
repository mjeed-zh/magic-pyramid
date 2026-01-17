const App = () => {
    const [tierCount, setTierCount] = React.useState(5);
    const [pyramidState, setPyramidState] = React.useState({});
    const pyramidRef = React.useRef(null);

    return (
        <div className="min-h-screen flex flex-col items-center py-10 px-4">

            <header className="mb-10 text-center space-y-2">
                <h1 className="text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                    Magic <span className="text-brand-gold">Pyramid</span>
                </h1>
                <p className="text-slate-400 max-w-lg mx-auto">
                    Create your ultimate NBA player hierarchy. Select tiers, fill slots, and export.
                </p>
            </header>

            {/* Controls */}
            <div className="glass-panel p-6 rounded-2xl mb-10 w-full max-w-lg flex flex-col md:flex-row gap-6 items-center justify-between z-10 relative">
                <div className="flex flex-col gap-2 w-full md:w-auto">
                    <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">Tier Count</label>
                    <div className="flex items-center gap-3">
                        <input
                            type="range"
                            min="3"
                            max="7"
                            value={tierCount}
                            onChange={(e) => setTierCount(parseInt(e.target.value))}
                            className="w-full accent-brand-gold h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-2xl font-bold font-display w-8 text-center">{tierCount}</span>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => window.downloadPyramid(pyramidRef, 'png')}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors border border-slate-700 hover:border-slate-500"
                    >
                        Export PNG
                    </button>
                    <button
                        onClick={() => window.downloadPyramid(pyramidRef, 'svg')}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors border border-slate-700 hover:border-brand-gold"
                    >
                        Export SVG
                    </button>
                </div>
            </div>

            {/* Pyramid Canvas */}
            <window.Pyramid
                tierCount={tierCount}
                pyramidState={pyramidState}
                setPyramidState={setPyramidState}
                printRef={pyramidRef}
            />

            <footer className="mt-20 text-slate-600 text-sm">
                Built with React • No-Build Setup
            </footer>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
