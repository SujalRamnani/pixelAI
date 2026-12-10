import api from './api';

export async function uploadImageToCloud(file, onProgress) {
  const formData = new FormData();
  formData.append('image', file);

  const res = await api.post('/images/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (event.total && onProgress) {
        onProgress(Math.round((event.loaded * 100) / event.total));
      }
    },
  });

  return res.data.image;
}

export async function fetchImageHistory(page = 1, limit = 12) {
  const res = await api.get('/images', { params: { page, limit } });
  return res.data;
}

export async function deleteImageById(id) {
  const res = await api.delete(`/images/${id}`);
  return res.data;
}

export async function removeBackgroundApi(file, imageUrl) {
  const formData = new FormData();
  formData.append('image', file);
  if (imageUrl) {
    formData.append('imageUrl', imageUrl);
  }

  const res = await api.post('/tools/background-remover', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}
