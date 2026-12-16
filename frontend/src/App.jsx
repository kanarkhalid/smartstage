import { useEffect, useState } from 'react';
import Header from './components/Header';
import StageCard from './components/StageCard';
import FluxLines from './components/hadi_background_rir_zdtha';
import GooeyNav from './components/hadi_navbar';
import {
    getStages,
    getStageById,
    createStage,
    updateStage,
    deleteStage,
} from './services/stageService';

const FORM_INITIAL = {
    titre: '',
    entreprise: '',
    ville: '',
    domaine: '',
    duree: '',
    description: '',
};

export default function App() {
    const [stages, setStages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState('');
    const [recherche, setRecherche] = useState('');
    const [ville, setVille] = useState('');
    const [stageSelectionne, setStageSelectionne] = useState(null);

    const [formOuvert, setFormOuvert] = useState(false);
    const [stageEnEdition, setStageEnEdition] = useState(null);
    const [formData, setFormData] = useState(FORM_INITIAL);
    const [soumission, setSoumission] = useState(false);

    async function chargerStages() {
        try {
            const data = await getStages();
            setErreur('');
            setStages(data);
        } catch {
            setErreur('Impossible de charger les offres.');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        let actif = true;
        getStages()
            .then((data) => {
                if (!actif) return;
                setStages(data);
            })
            .catch(() => {
                if (!actif) return;
                setErreur('Impossible de charger les offres.');
            })
            .finally(() => {
                if (!actif) return;
                setLoading(false);
            });
        return () => {
            actif = false;
        };
    }, []);

    async function voirDetails(id) {
        try {
            setErreur('');
            const stage = await getStageById(id);
            if (!stage) {
                setErreur('Cette offre est introuvable.');
                return;
            }
            setStageSelectionne(stage);
        } catch {
            setErreur('Impossible de charger les détails du stage.');
        }
    }

    function ouvrirAjout() {
        setStageEnEdition(null);
        setFormData(FORM_INITIAL);
        setFormOuvert(true);
        setErreur('');
    }

    function ouvrirModification(stage) {
        setStageEnEdition(stage);
        setFormData({
            titre: stage.titre,
            entreprise: stage.entreprise,
            ville: stage.ville,
            domaine: stage.domaine,
            duree: stage.duree,
            description: stage.description,
        });
        setFormOuvert(true);
        setErreur('');
    }

    function fermerFormulaire() {
        setFormOuvert(false);
        setStageEnEdition(null);
        setFormData(FORM_INITIAL);
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSoumission(true);
        setErreur('');

        try {
            if (stageEnEdition) {
                const modifie = await updateStage(stageEnEdition.id, formData);
                if (stageSelectionne?.id === modifie.id) {
                    setStageSelectionne(modifie);
                }
            } else {
                await createStage(formData);
            }
            await chargerStages();
            fermerFormulaire();
        } catch (err) {
            setErreur(err.message || "Erreur lors de l'enregistrement.");
        } finally {
            setSoumission(false);
        }
    }

    async function handleSupprimer(stage) {
        const confirme = window.confirm(
            `Voulez-vous vraiment supprimer l'offre "${stage.titre}" ?`
        );
        if (!confirme) return;

        setErreur('');
        try {
            await deleteStage(stage.id);
            if (stageSelectionne?.id === stage.id) {
                setStageSelectionne(null);
            }
            await chargerStages();
        } catch (err) {
            setErreur(err.message || 'Erreur lors de la suppression.');
        }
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

            <div className="relative z-10">
                <Header />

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
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-2xl font-bold text-slate-900">
                            Offres de stage
                        </h2>
                        <button
                            type="button"
                            onClick={ouvrirAjout}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
                        >
                            + Ajouter une offre
                        </button>
                    </div>

                    {formOuvert && (
                        <form
                            onSubmit={handleSubmit}
                            className="mb-8 rounded-xl border border-slate-200 bg-white/95 p-6 shadow-sm backdrop-blur-sm"
                        >
                            <h3 className="mb-4 text-lg font-semibold text-slate-900">
                                {stageEnEdition
                                    ? "Modifier l'offre de stage"
                                    : 'Nouvelle offre de stage'}
                            </h3>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                        Titre
                                    </label>
                                    <input
                                        name="titre"
                                        value={formData.titre}
                                        onChange={handleChange}
                                        maxLength={150}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                        Entreprise
                                    </label>
                                    <input
                                        name="entreprise"
                                        value={formData.entreprise}
                                        onChange={handleChange}
                                        maxLength={100}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                        Ville
                                    </label>
                                    <input
                                        name="ville"
                                        value={formData.ville}
                                        onChange={handleChange}
                                        maxLength={100}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                        Domaine
                                    </label>
                                    <input
                                        name="domaine"
                                        value={formData.domaine}
                                        onChange={handleChange}
                                        maxLength={100}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                        Durée
                                    </label>
                                    <input
                                        name="duree"
                                        value={formData.duree}
                                        onChange={handleChange}
                                        maxLength={50}
                                        required
                                        placeholder="Ex: 3 mois"
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-slate-700">
                                        Description
                                    </label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows={3}
                                        required
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>
                            <div className="mt-4 flex gap-3">
                                <button
                                    type="submit"
                                    disabled={soumission}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {soumission
                                        ? 'Enregistrement...'
                                        : stageEnEdition
                                          ? 'Enregistrer les modifications'
                                          : 'Ajouter'}
                                </button>
                                <button
                                    type="button"
                                    onClick={fermerFormulaire}
                                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                                >
                                    Annuler
                                </button>
                            </div>
                        </form>
                    )}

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
                    {erreur && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{erreur}</p>}
                    {!loading && (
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
                                        onModifier={ouvrirModification}
                                        onSupprimer={handleSupprimer}
                                    />
                                ))}
                            </section>
                        </>
                    )}
                    {stageSelectionne && (
                        <aside className="mt-8 rounded-xl border border-blue-200 bg-blue-50/95 p-5 backdrop-blur-sm">
                            <h3 className="text-xl font-bold">{stageSelectionne.titre}</h3>
                            <p className="mt-1 text-sm text-slate-600">
                                {stageSelectionne.entreprise} — {stageSelectionne.ville} | {stageSelectionne.domaine} ({stageSelectionne.duree})
                            </p>
                            <p className="mt-3 text-slate-800">{stageSelectionne.description}</p>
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
