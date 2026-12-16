export default function StageCard({ stage, onVoirDetails, onModifier, onSupprimer }) {
    return (
        <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white/95 p-5 shadow-sm backdrop-blur-sm">
            <div>
                <h3 className="text-lg font-semibold text-slate-900">
                    {stage.titre}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                    {stage.entreprise} — {stage.ville}
                </p>
                <p className="mt-2 text-sm text-slate-700">{stage.domaine}</p>
                <p className="mt-1 text-sm text-slate-700">Durée : {stage.duree}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={() => onVoirDetails(stage.id)}
                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                    Voir les détails
                </button>
                {onModifier && (
                    <button
                        type="button"
                        onClick={() => onModifier(stage)}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                        Modifier
                    </button>
                )}
                {onSupprimer && (
                    <button
                        type="button"
                        onClick={() => onSupprimer(stage)}
                        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                    >
                        Supprimer
                    </button>
                )}
            </div>
        </article>
    );
}
