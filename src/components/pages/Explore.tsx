import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import type { Post, Comment } from "../../types/sharedTypes";
import { postComment, clearPostsError } from "../../store/PostsSlice";
import { Button } from "../atoms/Button";

const Explore = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { userId } = useSelector((state: RootState) => state.auth);
  const safeUserId = userId ?? 0;

  const { posts, commenting, error } = useSelector(
    (state: RootState) => state.posts,
  );
  const otherPosts = posts.filter((post) => post.userId !== safeUserId);

  const [expandedComments, setExpandedComments] = useState<
    Record<number, boolean>
  >({});
  const [commentInputs, setCommentInputs] = useState<Record<number, string>>(
    {},
  );
  const [commentingOnPostId, setCommentingOnPostId] = useState<number | null>(
    null,
  );

  const toggleComments = (postId: number) => {
    setExpandedComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const onCommentChange = (postId: number, value: string) => {
    setCommentInputs((prev) => ({ ...prev, [postId]: value }));
  };

  const onSubmitComment = async (
    e: React.FormEvent<HTMLFormElement>,
    postId: number,
  ) => {
    e.preventDefault();
    const comment = commentInputs[postId]?.trim();
    if (!comment) return;
    setCommentingOnPostId(postId);
    try {
      await dispatch(
        postComment({ postId, userId: safeUserId, comment }),
      ).unwrap();
      setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
      setExpandedComments((prev) => ({ ...prev, [postId]: true }));
    } catch {
      // error
    } finally {
      setCommentingOnPostId(null);
    }
  };

  return (
    <div className="p-4">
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

      <h1 className="text-2xl font-bold mb-4">Explore</h1>

      {otherPosts.length === 0 && (
        <p className="text-gray-400 text-center py-12">
          No posts from other users yet.
        </p>
      )}

      <div className="flex flex-col gap-4">
        {otherPosts.map((post: Post) => {
          const isSubmittingThis =
            commenting && commentingOnPostId === post.postId;
          return (
            <div
              key={post.postId}
              className="border border-gray-700 rounded-lg shadow-lg p-4"
            >
              {/* Post header */}
              <p className="text-xs text-gray-500 mb-1">User #{post.userId}</p>
              <h2 className="text-xl font-bold mb-1">{post.title}</h2>
              <p className="text-gray-300 mb-3">{post.body}</p>

              {/* Comments toggle */}
              {post.comments.length > 0 && (
                <button
                  className="text-sm text-blue-400 hover:underline mb-3"
                  onClick={() => toggleComments(post.postId)}
                >
                  {expandedComments[post.postId]
                    ? "Hide comments"
                    : `Show ${post.comments.length} comment(s)`}
                </button>
              )}

              {expandedComments[post.postId] && (
                <div className="flex flex-col gap-2 mb-3">
                  {post.comments.map((c: Comment) => (
                    <div
                      key={c.commentId}
                      className="bg-gray-800 rounded p-3 text-sm text-gray-300"
                    >
                      <span className="text-gray-500 text-xs mr-2">
                        User #{c.userId}:
                      </span>
                      {c.comment}
                    </div>
                  ))}
                </div>
              )}

              {/* Add comment form */}
              <form
                onSubmit={(e) => onSubmitComment(e, post.postId)}
                className="flex gap-2 items-start mt-2"
              >
                <textarea
                  className="flex-1 bg-transparent text-white border border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={2}
                  placeholder="Write a comment…"
                  value={commentInputs[post.postId] ?? ""}
                  onChange={(e) => onCommentChange(post.postId, e.target.value)}
                  disabled={isSubmittingThis}
                />
                <Button
                  type="submit"
                  text={isSubmittingThis ? "Posting…" : "Post"}
                  isLoading={isSubmittingThis}
                  disabled={
                    isSubmittingThis || !commentInputs[post.postId]?.trim()
                  }
                  className="bg-blue-500 text-white py-2 px-4 rounded-lg text-sm disabled:opacity-50"
                />
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Explore;
