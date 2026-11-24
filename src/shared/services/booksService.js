const BASE_URL = 'https://openlibrary.org';

export async function searchBooks(query, limit = 8) {
  const params = new URLSearchParams({
    q: query,
    limit,
    fields: 'key,title,author_name,cover_i,first_publish_year',
  });

  const response = await fetch(`${BASE_URL}/search.json?${params}`);

  if (!response.ok) {
    throw new Error('No se pudieron cargar los libros');
  }

  const data = await response.json();
  return data.docs;
}

export function getCoverUrl(coverId, size = 'M') {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}
export async function searchCatalog({ query, page = 1, limit = 12 }) {
  const params = new URLSearchParams({
    q: query,
    page,
    limit,
    fields: 'key,title,author_name,cover_i,first_publish_year',
  });

  const response = await fetch(`${BASE_URL}/search.json?${params}`);

  if (!response.ok) {
    throw new Error('No se pudo buscar en el catálogo');
  }

  const data = await response.json();

  return {
    books: data.docs,
    total: data.num_found ?? data.numFound ?? 0,
  };
}