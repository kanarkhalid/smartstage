import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import FluxLines from './components/hadi_background_rir_zdtha';
import GooeyNav from './components/hadi_navbar';
import { getStages, getStageById } from './services/stageService';

export default function App() {
    const [stages, setStages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [recherche, setRecherche] = useState('');
    const [ville, setVille] = useState('');
    const [stageSelectionne, setStageSelectionne] = useState(null);

    useEffect(() => {
        async function chargerStages() {
            try {
                setStages(await getStages());
            } catch {
                setErreur('Impossible de charger les offres.');
            } finally {
                setLoading(false);
            }
        }
        chargerStages();
    }, []);

    async function voirDetails(id) {
        const stage = await getStageById(id);
        setStageSelectionne(stage);
    }

    function reinitialiserFiltres() {
        setRecherche('');
        setVille('');
        setStageSelectionne(null);
    }

    const villesDisponibles = [...new Set(stages.map((stage) => stage.ville))];

    const navItems = [
        { label: 'Toutes les villes', value: '' },
        ...villesDisponibles.map((v) => ({ label: v, value: v }))
    ];
    const activeNavIndex = Math.max(
        0,
        navItems.findIndex((item) => item.value === ville)
    );

    const stagesFiltres = stages.filter((stage) => {
        const texte = recherche.toLowerCase();
        const correspondRecherche = stage.titre.toLowerCase().includes(texte);
        const correspondVille = ville === '' || stage.ville === ville;
        return correspondRecherche && correspondVille;
    });

    const filtresActifs = recherche !== '' || ville !== '' || stageSelectionne !== null;

    return (
        <div className="relative min-h-screen">
            {/* Arrière-plan animé FluxLines */}
            <div className="fixed inset-0 z-0">
                <FluxLines
                    colors={["#93c5fd", "#60a5fa", "#cbd5e1"]}
                    glow={1.2}
                    rimWidth={0.2}
                    lineWidth={1}
                    flowDirection="down"
                    mouseInteraction
                    clickSwirl
                    speed={0.4}
                    scale={1.6}
                    turbulence={1}
                    fluidity={0.1}
                    sharpness={2.5}
                    shimmer={1.2}
                    mouseStrength={1}
                    mouseRadius={0.35}
                    opacity={0.45}
                    intro
                    lightMode={true}
                />
            </div>

            {/* Contenu principal au-dessus du canvas */}
            <div className="relative z-10">
                <Header />

                {/* Barre de navigation fluide GooeyNav */}
                <div className="mx-auto mt-6 flex max-w-6xl justify-center px-4">
                    <GooeyNav
                        items={navItems}
                        activeIndex={activeNavIndex}
                        theme="light"
                        color="#2563eb"
                        colors={["#60a5fa", "#3b82f6", "#93c5fd"]}
                        size="md"
                        frame
                        particleCount={15}
                        spread={56}
                        animationTime={600}
                        timeVariance={300}
                        gooeyness={0.5}
                        wobble={0.5}
                        hoverEffect
                        onChange={(_, item) => setVille(item.value)}
                    />
                </div>

                <main className="mx-auto max-w-6xl px-4 py-8">
                    <h2 className="mb-5 text-2xl font-bold text-slate-900">
                        Offres de stage
                    </h2>
                    <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                        <input
                            value={recherche}
                            onChange={(e) => setRecherche(e.target.value)}
                            placeholder="Rechercher par titre"
                            className="rounded-lg border border-slate-300 bg-white/90 px-4 py-2 backdrop-blur-sm"
                        />
                        <select
                            value={ville}
                            onChange={(e) => setVille(e.target.value)}
                            className="rounded-lg border border-slate-300 bg-white/90 px-4 py-2 backdrop-blur-sm"
                        >
                            <option value="">Toutes les villes</option>
                            {villesDisponibles.map((v) => (
                                <option key={v} value={v}>
                                    {v}
                                </option>
                            ))}
                        </select>
                        <button
                            type="button"
                            onClick={reinitialiserFiltres}
                            disabled={!filtresActifs}
                            className="rounded-lg border border-slate-300 bg-white/90 px-4 py-2 font-medium text-slate-700 backdrop-blur-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Réinitialiser
                        </button>
                    </div>
                    {loading && <p>Chargement des offres...</p>}
                    {erreur && <p className="text-red-700">{erreur}</p>}
                    {!loading && !erreur && (
                        <>
                            <p className="mb-4 text-sm text-slate-600">
                                {stagesFiltres.length} offre(s) trouvée(s)
                            </p>
                            {stagesFiltres.length === 0 && <p>Aucune offre trouvée.</p>}
                            <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                {stagesFiltres.map((stage) => (
                                    <StageCard
                                        key={stage.id}
                                        stage={stage}
                                        onVoirDetails={voirDetails}
                                    />
                                ))}
                            </section>
                        </>
                    )}
                    {stageSelectionne && (
                        <aside className="mt-8 rounded-xl border border-blue-200 bg-blue-50/95 p-5 backdrop-blur-sm">
                            <h3 className="text-xl font-bold">{stageSelectionne.titre}</h3>
                            <p className="mt-2">{stageSelectionne.description}</p>
                            <button
                                onClick={() => setStageSelectionne(null)}
                                className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-white"
                            >
                                Fermer
                            </button>
                        </aside>
                    )}
                </main>
            </div>
        </div>
    );
}
