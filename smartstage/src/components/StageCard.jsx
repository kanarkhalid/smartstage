export default function StageCard({ stage, onVoirDetails }) {
    return (
         <article className="rounded-xl border border-slate-200
                             bg-white p-5 shadow-sm">
           <h3 className="text-lg font-semibold text-slate-900">
             {stage.titre}
           </h3>
           <p className="mt-2 text-sm text-slate-600">
             {stage.entreprise} — {stage.ville}
           </p>
           <p className="mt-2 text-sm">{stage.domaine}</p>
           <p className="mt-1 text-sm">Durée : {stage.duree}</p>
           <button onClick={() => onVoirDetails(stage.id)}
             className="mt-4 rounded-lg bg-red-700 px-4 py-2
                       text-sm font-small text-white hover:bg-green-800">
             Voir les détails
           </button>
         </article>
    );
}