import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Post, Comment } from "../types/sharedTypes";
import {
  createPost,
  updatePost as updatePostApi,
  deletePost as deletePostApi,
  updateComment as updateCommentApi,
  deleteComment as deleteCommentApi,
  createComment as createCommentApi,
} from "../utils/postModals";

interface PostsState {
  posts: Post[];
  creating: boolean;
  updating: boolean;
  deleting: boolean;
  commenting: boolean;
  error: string | null;
}

const initialState: PostsState = {
  posts: [],
  creating: false,
  updating: false,
  deleting: false,
  commenting: false,
  error: null,
};

export const addPost = createAsyncThunk(
  "posts/addPost",
  async (postData: Omit<Post, "postId" | "comments">) => {
    const [data, error] = await createPost(postData);
    if (error !== null) throw new Error(error);
    return data as { id: number; title: string; body: string; userId: number };
  },
);

export const editPost = createAsyncThunk(
  "posts/editPost",
  async ({
    postId,
    postData,
  }: {
    postId: number;
    postData: Omit<Post, "postId" | "comments">;
  }) => {
    const [data, error] = await updatePostApi(postId, postData);
    if (error !== null) throw new Error(error);
    return {
      postId,
      ...(data as { title: string; body: string; userId: number }),
    };
  },
);

export const removePost = createAsyncThunk(
  "posts/removePost",
  async (postId: number) => {
    const [, error] = await deletePostApi(postId);
    if (error !== null) throw new Error(error);
    return postId;
  },
);

export const editComment = createAsyncThunk(
  "posts/editComment",
  async ({
    postId,
    commentId,
    comment,
  }: {
    postId: number;
    commentId: number;
    comment: string;
  }) => {
    const [, error] = await updateCommentApi(commentId, comment);
    if (error !== null) throw new Error(error);
    return { postId, commentId, comment };
  },
);

export const postComment = createAsyncThunk(
  "posts/postComment",
  async ({
    postId,
    userId,
    comment,
  }: {
    postId: number;
    userId: number;
    comment: string;
  }) => {
    const [data, error] = await createCommentApi(postId, comment);
    if (error !== null) throw new Error(error);
    const res = data as { id: number };
    return {
      postId,
      comment: { commentId: res.id, userId, comment } as Comment,
    };
  },
);

export const removeComment = createAsyncThunk(
  "posts/removeComment",
  async ({ postId, commentId }: { postId: number; commentId: number }) => {
    const [, error] = await deleteCommentApi(commentId);
    if (error !== null) throw new Error(error);
    return { postId, commentId };
  },
);

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addComment: (
      state,
      action: PayloadAction<{ postId: number; comment: Comment }>,
    ) => {
      const post = state.posts.find((p) => p.postId === action.payload.postId);
      if (post) post.comments.push(action.payload.comment);
    },
    clearPostsError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addPost.pending, (state) => {
        state.creating = true;
        state.error = null;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.creating = false;
        state.posts.push({
          postId: state.posts.length + 1,
          title: action.payload.title,
          body: action.payload.body,
          userId: action.payload.userId,
          comments: [],
        });
      })
      .addCase(addPost.rejected, (state, action) => {
        state.creating = false;
        state.error = action.error.message ?? "Failed to create post";
      });

    builder
      .addCase(editPost.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(editPost.fulfilled, (state, action) => {
        state.updating = false;
        const post = state.posts.find(
          (p) => p.postId === action.payload.postId,
        );
        if (post) {
          post.title = action.payload.title;
          post.body = action.payload.body;
        }
      })
      .addCase(editPost.rejected, (state, action) => {
        state.updating = false;
        state.error = action.error.message ?? "Failed to update post";
      });

    builder
      .addCase(removePost.pending, (state) => {
        state.deleting = true;
        state.error = null;
      })
      .addCase(removePost.fulfilled, (state, action) => {
        state.deleting = false;
        state.posts = state.posts.filter((p) => p.postId !== action.payload);
      })
      .addCase(removePost.rejected, (state, action) => {
        state.deleting = false;
        state.error = action.error.message ?? "Failed to delete post";
      });

    builder
      .addCase(editComment.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(editComment.fulfilled, (state, action) => {
        state.updating = false;
        const post = state.posts.find(
          (p) => p.postId === action.payload.postId,
        );
        if (post) {
          const c = post.comments.find(
            (c) => c.commentId === action.payload.commentId,
          );
          if (c) c.comment = action.payload.comment;
        }
      })
      .addCase(editComment.rejected, (state, action) => {
        state.updating = false;
        state.error = action.error.message ?? "Failed to update comment";
      });

    builder
      .addCase(postComment.pending, (state) => {
        state.commenting = true;
        state.error = null;
      })
      .addCase(postComment.fulfilled, (state, action) => {
        state.commenting = false;
        const post = state.posts.find(
          (p) => p.postId === action.payload.postId,
        );
        if (post) post.comments.push(action.payload.comment);
      })
      .addCase(postComment.rejected, (state, action) => {
        state.commenting = false;
        state.error = action.error.message ?? "Failed to post comment";
      });

    builder
      .addCase(removeComment.pending, (state) => {
        state.deleting = true;
        state.error = null;
      })
      .addCase(removeComment.fulfilled, (state, action) => {
        state.deleting = false;
        const post = state.posts.find(
          (p) => p.postId === action.payload.postId,
        );
        if (post) {
          post.comments = post.comments.filter(
            (c) => c.commentId !== action.payload.commentId,
          );
        }
      })
      .addCase(removeComment.rejected, (state, action) => {
        state.deleting = false;
        state.error = action.error.message ?? "Failed to delete comment";
      });
  },
});

export const { addComment, clearPostsError } = postSlice.actions;
export default postSlice.reducer;
