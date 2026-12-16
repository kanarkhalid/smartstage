const API_URL = 'http://localhost:3000/stages';

export async function getStages() {
  const response = await fetch(API_URL);

  if (!response.ok) throw new Error('Erreur de chargement');

  return response.json();
}

export async function getStageById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (response.status === 404) return null;

  if (!response.ok) throw new Error('Erreur de chargement');

  return response.json();
}

export async function getStagesByVille(ville) {
  const response = await fetch(`${API_URL}/ville/${encodeURIComponent(ville)}`);

  if (!response.ok) throw new Error('Erreur de filtrage par ville');

  return response.json();
}

export async function createStage(data) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error("Impossible d'ajouter l'offre");

  return response.json();
}

export async function updateStage(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (response.status === 404) throw new Error('Offre introuvable');
  if (!response.ok) throw new Error("Impossible de modifier l'offre");

  return response.json();
}

export async function deleteStage(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (response.status === 404) throw new Error('Offre introuvable');
  if (!response.ok) throw new Error("Impossible de supprimer l'offre");

  return response.json();
}
