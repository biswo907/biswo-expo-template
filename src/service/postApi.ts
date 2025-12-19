import api from "../api/axiox";

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

// --- READ ---

export const getPostsApi = async () => {
  const res = await api.get<Post[]>("/posts");
  return res.data;
};

export const getPostDetailsApi = async (id: number) => {
  const res = await api.get<Post>(`/posts/${id}`);
  return res.data;
};

export const getPostCommentsApi = async (id: number) => {
  const res = await api.get<Comment[]>(`/posts/${id}/comments`);
  return res.data;
};

// --- CREATE ---

export const createPostApi = async (payload: {
  title: string;
  body: string;
  userId: number;
}) => {
  const res = await api.post<Post>("/posts", payload);
  return res.data;
};

// --- UPDATE ---

// PUT: Replaces the entire resource
export const updatePostPutApi = async (id: number, payload: Post) => {
  const res = await api.put<Post>(`/posts/${id}`, payload);
  return res.data;
};

// PATCH: Updates partial fields
export const updatePostPatchApi = async (
  id: number,
  payload: Partial<Post>
) => {
  const res = await api.patch<Post>(`/posts/${id}`, payload);
  return res.data;
};

// --- DELETE ---

export const deletePostApi = async (id: number) => {
  const res = await api.delete(`/posts/${id}`);
  return res.data;
};
