const API_URL = process.env.API_URL ?? "http://backend:8000";

export async function getCollections() {
  const response = await fetch(`${API_URL}/collection-signature/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les collections");
  }

  return response.json();
}

export async function getCollection(slug: string) {
  const response = await fetch(`${API_URL}/collection-signature/${slug}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Impossible de récupérer cette collection");
  }

  return response.json();
}
