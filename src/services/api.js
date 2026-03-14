const BASE_URL = 'https://jsonplaceholder.typicode.com';

const fetchJson = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return { data };
};

export const postsApi = {
  getAll: () => fetchJson(`${BASE_URL}/posts`),
  getById: (id) => fetchJson(`${BASE_URL}/posts/${id}`),
  create: (post) => fetchJson(`${BASE_URL}/posts`, {
    method: 'POST',
    body: JSON.stringify(post),
  }),
  update: (id, data) => fetchJson(`${BASE_URL}/posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id) => fetch(`${BASE_URL}/posts/${id}`, { method: 'DELETE' }),
};

export const commentsApi = {
  getByPostId: (postId) => fetchJson(`${BASE_URL}/comments?postId=${postId}`),
};
