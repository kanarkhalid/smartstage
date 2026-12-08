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