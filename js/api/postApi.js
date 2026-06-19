const url = 'https://jsonplaceholder.typicode.com/posts';

export const postApi = {
  getAll() {
    return fetch(url).then((response) => response.json());
  },
  
  getById(id) {
    return fetch(`${url}/${id}`).then((response) => response.json());
  },
  
  add(data) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((response) => response.json());
  },

  update(data) {
    return fetch(`${url}/${data.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then((response) => response.json());
  },

  remove(id) {
    return fetch(`${url}/${id}`, { method: 'DELETE' }).then((response) => response.json());
  },
  getAllWithPagination(start, limit) {
    return fetch(`https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${limit}`)
      .then((response) => response.json());
  }
};