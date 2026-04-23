import type { Post } from "../types/sharedTypes";
import { fetchWrapper } from "./fetchWrapper";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchPosts = () => {
  return fetchWrapper({ url: `${BASE_URL}/posts` });
};

export const fetchComments = (postId: number) => {
  return fetchWrapper({ url: `${BASE_URL}/posts/${postId}/comments` });
};

export const fetchPostByUserId = (userId: number) => {
  return fetchWrapper({ url: `${BASE_URL}/posts?userId=${userId}` });
};

export const createPost = (postData: Omit<Post, "postId" | "comments">) => {
  return fetchWrapper({
    url: `${BASE_URL}/posts`,
    options: {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    },
  });
};

export const updatePost = (
  postId: number,
  postData: Omit<Post, "postId" | "comments">,
) => {
  return fetchWrapper({
    url: `${BASE_URL}/posts/${postId}`,
    options: {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: postId, ...postData }),
    },
  });
};

export const deletePost = (postId: number) => {
  return fetchWrapper({
    url: `${BASE_URL}/posts/${postId}`,
    options: { method: "DELETE" },
  });
};

export const updateComment = (commentId: number, comment: string) => {
  return fetchWrapper({
    url: `${BASE_URL}/comments/${commentId}`,
    options: {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: comment }),
    },
  });
};

export const deleteComment = (commentId: number) => {
  return fetchWrapper({
    url: `${BASE_URL}/comments/${commentId}`,
    options: { method: "DELETE" },
  });
};

export const createComment = (postId: number, comment: string) => {
  return fetchWrapper({
    url: `${BASE_URL}/posts/${postId}/comments`,
    options: {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: comment }),
    },
  });
};
