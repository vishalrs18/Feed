import React, { useState } from "react";
import { Button } from "../atoms/Button";
import { createPortal } from "react-dom";
import Form from "../molecules/Form";
import FormInput from "../molecules/FormInput";
import { useDispatch, useSelector } from "react-redux";
import {
  addPost,
  editPost,
  removePost,
  editComment,
  removeComment,
  clearPostsError,
} from "../../store/PostsSlice";
import Label from "../atoms/Label";
import type { Post, Comment } from "../../types/sharedTypes";
import type { RootState } from "../../store/store";
import type { AppDispatch } from "../../store/store";

type PostFormData = { title: string; body: string };
type PostFormState =
  | { mode: "create" }
  | { mode: "edit"; postId: number; data: PostFormData }
  | null;
type CommentEditState = {
  postId: number;
  commentId: number;
  comment: string;
} | null;

const MyPosts = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { userId } = useSelector((state: RootState) => state.auth);
  const safeUserId = userId ?? 0;

  const { posts, creating, updating, deleting, error } = useSelector(
    (state: RootState) => state.posts,
  );
  const myPosts = posts.filter((post) => post.userId === safeUserId);

  const [postForm, setPostForm] = useState<PostFormState>(null);
  const [postFormData, setPostFormData] = useState<PostFormData>({
    title: "",
    body: "",
  });
  const [postFormErrors, setPostFormErrors] = useState<Record<string, string>>(
    {},
  );
  const [commentEdit, setCommentEdit] = useState<CommentEditState>(null);
  const [expandedComments, setExpandedComments] = useState<
    Record<number, boolean>
  >({});

  const validatePostForm = () => {
    const errs: Record<string, string> = {};
    if (!postFormData.title.trim()) errs.title = "Title is required";
    if (!postFormData.body.trim()) errs.body = "Body is required";
    setPostFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const openCreateModal = () => {
    setPostFormData({ title: "", body: "" });
    setPostFormErrors({});
    setPostForm({ mode: "create" });
  };

  const openEditModal = (post: Post) => {
    setPostFormData({ title: post.title, body: post.body });
    setPostFormErrors({});
    setPostForm({
      mode: "edit",
      postId: post.postId,
      data: { title: post.title, body: post.body },
    });
  };

  const closePostModal = () => setPostForm(null);

  const onPostFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validatePostForm()) return;
    if (postForm?.mode === "create") {
      await dispatch(
        addPost({
          title: postFormData.title,
          body: postFormData.body,
          userId: safeUserId,
        }),
      ).unwrap();
    } else if (postForm?.mode === "edit") {
      await dispatch(
        editPost({
          postId: postForm.postId,
          postData: {
            title: postFormData.title,
            body: postFormData.body,
            userId: safeUserId,
          },
        }),
      ).unwrap();
    }
    closePostModal();
  };

  const onDeletePost = (postId: number) => {
    dispatch(removePost(postId));
  };

  const onSaveComment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!commentEdit || !commentEdit.comment.trim()) return;
    await dispatch(editComment(commentEdit)).unwrap();
    setCommentEdit(null);
  };

  const onDeleteComment = (postId: number, commentId: number) => {
    dispatch(removeComment({ postId, commentId }));
  };

  const toggleComments = (postId: number) => {
    setExpandedComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const isBusy = creating || updating || deleting;

  return (
    <>
      <div className="p-4">
        {/* Error banner */}
        {error && (
          <div className="flex justify-between items-center bg-red-900/50 border border-red-500 text-red-300 px-4 py-2 rounded mb-4">
            <span>{error}</span>
            <button
              onClick={() => dispatch(clearPostsError())}
              className="ml-4 text-red-300 hover:text-white font-bold"
            >
              ✕
            </button>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">My Posts</h1>
          <Button text="Add post" onClick={openCreateModal} disabled={isBusy} />
        </div>

        {/* Posts list */}
        <div className="flex flex-col gap-4">
          {myPosts.length === 0 && (
            <p className="text-gray-400 text-center py-8">
              No posts yet. Create your first post!
            </p>
          )}
          {myPosts.map((post: Post) => (
            <div
              key={post.postId}
              className="border rounded-lg shadow-lg p-4 border-gray-700"
            >
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold">{post.title}</h2>
                <div className="flex gap-2 shrink-0 ml-4">
                  <Button
                    text="Edit"
                    onClick={() => openEditModal(post)}
                    disabled={isBusy}
                    className="bg-yellow-600 text-white py-1 rounded px-3 disabled:opacity-50 text-sm"
                  />
                  <Button
                    text={deleting ? "Deleting…" : "Delete"}
                    onClick={() => onDeletePost(post.postId)}
                    disabled={isBusy}
                    isLoading={deleting}
                    className="bg-red-600 text-white py-1 rounded px-3 disabled:opacity-50 text-sm"
                  />
                </div>
              </div>
              <p className="text-gray-300 mb-3">{post.body}</p>

              {/* Comments section */}
              {post.comments.length > 0 && (
                <div>
                  <button
                    className="text-sm text-blue-400 hover:underline mb-2"
                    onClick={() => toggleComments(post.postId)}
                  >
                    {expandedComments[post.postId]
                      ? "Hide comments"
                      : `Show ${post.comments.length} comment(s)`}
                  </button>
                  {expandedComments[post.postId] && (
                    <div className="flex flex-col gap-2 mt-2">
                      {post.comments.map((c: Comment) => (
                        <div
                          key={c.commentId}
                          className="bg-gray-800 rounded p-3 flex justify-between items-start gap-2"
                        >
                          <p className="text-sm text-gray-300">{c.comment}</p>
                          <div className="flex gap-2 shrink-0">
                            <button
                              className="text-xs text-yellow-400 hover:underline disabled:opacity-50"
                              disabled={isBusy}
                              onClick={() =>
                                setCommentEdit({
                                  postId: post.postId,
                                  commentId: c.commentId,
                                  comment: c.comment,
                                })
                              }
                            >
                              Edit
                            </button>
                            <button
                              className="text-xs text-red-400 hover:underline disabled:opacity-50"
                              disabled={isBusy}
                              onClick={() =>
                                onDeleteComment(post.postId, c.commentId)
                              }
                            >
                              {deleting ? "…" : "Delete"}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Create / Edit Post Modal */}
      {postForm !== null &&
        createPortal(
          <div
            className="fixed inset-0 bg-gray-900/80 flex items-center justify-center z-50"
            onClick={closePostModal}
          >
            <div
              className="bg-gray-700 p-6 rounded-lg w-1/2"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold mb-4 text-white">
                {postForm.mode === "create" ? "Create Post" : "Edit Post"}
              </h2>
              <Form submitHandler={onPostFormSubmit}>
                <FormInput
                  id="title"
                  label="Title"
                  value={postFormData.title}
                  onChange={(e) =>
                    setPostFormData((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                />
                {postFormErrors.title && (
                  <p className="text-red-400 text-sm mb-2">
                    {postFormErrors.title}
                  </p>
                )}
                <Label htmlFor="body" label="Body" />
                <textarea
                  id="body"
                  className="bg-transparent text-white border border-gray-400 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 mb-1"
                  rows={4}
                  value={postFormData.body}
                  onChange={(e) =>
                    setPostFormData((prev) => ({
                      ...prev,
                      body: e.target.value,
                    }))
                  }
                />
                {postFormErrors.body && (
                  <p className="text-red-400 text-sm mb-2">
                    {postFormErrors.body}
                  </p>
                )}
                <div className="flex justify-end gap-2 mt-4">
                  <Button
                    type="submit"
                    text={
                      postForm.mode === "create"
                        ? creating
                          ? "Creating…"
                          : "Create"
                        : updating
                          ? "Saving…"
                          : "Save"
                    }
                    disabled={creating || updating}
                    isLoading={creating || updating}
                  />
                  <Button
                    text="Cancel"
                    onClick={closePostModal}
                    disabled={creating || updating}
                    className="bg-gray-500 text-white py-2 rounded-lg px-4 disabled:opacity-50"
                  />
                </div>
              </Form>
            </div>
          </div>,
          document.body,
        )}

      {/* Edit Comment Modal */}
      {commentEdit !== null &&
        createPortal(
          <div
            className="fixed inset-0 bg-gray-900/80 flex items-center justify-center z-50"
            onClick={() => setCommentEdit(null)}
          >
            <div
              className="bg-gray-700 p-6 rounded-lg w-1/3"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold mb-4 text-white">
                Edit Comment
              </h2>
              <Form submitHandler={onSaveComment}>
                <Label htmlFor="comment" label="Comment" />
                <textarea
                  id="comment"
                  className="bg-transparent text-white border border-gray-400 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 mb-1"
                  rows={3}
                  value={commentEdit.comment}
                  onChange={(e) =>
                    setCommentEdit((prev) =>
                      prev ? { ...prev, comment: e.target.value } : prev,
                    )
                  }
                />
                <div className="flex justify-end gap-2 mt-4">
                  <Button
                    type="submit"
                    text={updating ? "Saving…" : "Save"}
                    disabled={updating}
                    isLoading={updating}
                  />
                  <Button
                    text="Cancel"
                    onClick={() => setCommentEdit(null)}
                    disabled={updating}
                    className="bg-gray-500 text-white py-2 rounded-lg px-4 disabled:opacity-50"
                  />
                </div>
              </Form>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

export default MyPosts;
