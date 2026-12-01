import { Chapter, Comment } from "@/types";
import { useContext, useMemo, useState } from "react";
import DateConverter from "./DateConverter";
import useSWR from "swr";
import CommentService from "@/services/CommentService";
import { AuthContext } from "../context/AuthContext";

type Props = {
  chapter: Chapter;
};

const buildCommentTree = (comments: Comment[]) => {
  const commentMap = new Map<number, Comment & { replies: Comment[] }>();

  comments.forEach((comment) => {
    if (comment.id === undefined) {
      return;
    }

    commentMap.set(comment.id, {
      ...comment,
      replies: [],
    });
  });

  const roots: Comment[] = [];

  comments.forEach((comment) => {
    if (comment.id === undefined) {
      return;
    }

    const node = commentMap.get(comment.id);

    if (!node) {
      return;
    }

    const parentId = comment.parentComment?.id;

    if (parentId !== undefined && commentMap.has(parentId)) {
      commentMap.get(parentId)?.replies.push(node);
      return;
    }

    roots.push(node);
  });

  const sortByDate = (left: Comment, right: Comment) =>
    new Date(left.createdAt ?? 0).getTime() - new Date(right.createdAt ?? 0).getTime();

  const sortTree = (nodes: Comment[]): Comment[] =>
    [...nodes]
      .sort(sortByDate)
      .map((node) => ({
        ...node,
        replies: node.replies ? sortTree(node.replies) : [],
      }));

  return sortTree(roots);
};

const flattenReplies = (comments: Comment[]): Comment[] => {
  const flattened: Comment[] = [];

  const visit = (nodes: Comment[]) => {
    nodes.forEach((node) => {
      flattened.push(node);

      if (node.replies?.length) {
        visit(node.replies);
      }
    });
  };

  visit(comments);

  return flattened;
};

const ChapterCommentSection: React.FC<Props> = ({ chapter }: Props) => {
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<number, string>>({});
  const [visibleRepliesByThread, setVisibleRepliesByThread] = useState<Record<number, number>>({});

  const context = useContext(AuthContext);

  const commentsKey = `comments-${chapter.chapterType}-${chapter.chapterNumber}`;

  const {
    data: comments,
    isLoading,
    error,
    mutate,
  } = useSWR<Comment[]>(commentsKey, () =>
    CommentService.getChapterComments(chapter.chapterNumber, chapter.chapterType)
  );

  const commentTree = useMemo(() => buildCommentTree(comments ?? []), [comments]);

  const getVisibleReplyCount = (threadId: number) => visibleRepliesByThread[threadId] ?? 2;

  const showMoreReplies = (threadId: number) => {
    setVisibleRepliesByThread((current) => ({
      ...current,
      [threadId]: (current[threadId] ?? 2) + 5,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newComment.trim()) return;

    try {
      await CommentService.createComment(
        newComment,
        null,
        chapter.chapterNumber,
        chapter.chapterType
      );
      setNewComment("");
      mutate(); // revalidate from server so nesting/ordering stays correct
    } catch (error) {
      console.error("Error creating comment: " + error);
    }
  };

  const handleReplySubmit = async (
    event: React.FormEvent<HTMLFormElement>,
    parentId: number
  ) => {
    event.preventDefault();

    const replyContent = replyDrafts[parentId] ?? "";

    if (!replyContent.trim()) return;

    try {
      await CommentService.createComment(
        replyContent,
        parentId,
        chapter.chapterNumber,
        chapter.chapterType
      );
      setReplyDrafts((current) => {
        const next = { ...current };
        delete next[parentId];
        return next;
      });
      setReplyingTo(null);
      mutate();
    } catch (error) {
      console.error("Error creating reply: " + error);
    }
  };

  const toggleReply = (id: number, username: string | null) => {
    setReplyingTo((current) => (current === id ? null : id));

    setReplyDrafts((current) => ({
      ...current,
      [id]: current[id] ?? `${username ? `@${username} ` : ""}`,
    }));
  };

  const updateReplyDraft = (parentId: number, value: string) => {
    setReplyDrafts((current) => ({
      ...current,
      [parentId]: value,
    }));
  };

  const renderReplyForm = (parentId: number) => (
    <form
      className="flex flex-col gap-2 mt-3"
      onSubmit={(e) => handleReplySubmit(e, parentId)}
    >
      <textarea
        className="field resize-none text-sm"
        rows={2}
        placeholder="Write a reply..."
        value={replyDrafts[parentId] ?? ""}
        onChange={(e) => updateReplyDraft(parentId, e.target.value)}
        autoFocus
      />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          className="px-3 py-1 text-xs font-semibold uppercase tracking-widest text-neutral-400 transition-colors hover:text-white"
          onClick={() => {
            setReplyingTo((current) => (current === parentId ? null : current));
          }}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary !px-3 !py-1 !text-xs"
        >
          Reply
        </button>
      </div>
    </form>
  );

  const renderComment = (comment: Comment) => {
    const replies = flattenReplies(comment.replies ?? []);
    const visibleReplyCount = getVisibleReplyCount(comment.id ?? 0);
    const visibleReplies = replies.slice(0, visibleReplyCount);
    const hasMoreReplies = replies.length > visibleReplyCount;

    return (
      <li key={comment.id ?? comment.content} className="flex items-start gap-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-white text-sm font-bold text-black">
          {comment.user?.username?.charAt(0).toUpperCase() || "?"}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-bold text-white">
              {comment.user?.username}
            </span>
            <span className="text-xs text-neutral-400">
              {comment.createdAt && <DateConverter date={comment.createdAt} />}
            </span>
          </div>
          <p className="break-words text-base text-neutral-200 mb-2">{comment.content}</p>

          {comment.id !== undefined && (
            <div className="flex items-center gap-4 text-xs text-neutral-400">
              <button
                type="button"
                className="font-semibold uppercase tracking-widest transition-colors hover:text-white"
                onClick={() => toggleReply(comment.id as number, comment.user?.username ?? null)}
              >
                Reply
              </button>
            </div>
          )}

          {comment.id !== undefined && replyingTo === comment.id && renderReplyForm(comment.id)}

          {replies.length > 0 && (
            <div className="mt-4 border-l border-neutral-700 pl-6 max-lg:pl-4">
              <ul className="space-y-4">
                {visibleReplies.map((reply) => (
                  <li key={reply.id ?? reply.content} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center bg-white text-xs font-bold text-black">
                      {reply.user?.username?.charAt(0).toUpperCase() || "?"}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-sm font-bold text-white">
                          {reply.user?.username}
                        </span>
                        <span className="text-xs text-neutral-400">
                          {reply.createdAt && <DateConverter date={reply.createdAt} />}
                        </span>
                        {reply.parentComment?.user?.username && (
                          <span className="text-xs text-neutral-500">
                            replying to @{reply.parentComment.user.username}
                          </span>
                        )}
                      </div>
                      <p className="break-words text-base text-neutral-200 mb-2">{reply.content}</p>
                      <div className="flex items-center gap-4 text-xs text-neutral-400">
                        <button
                          type="button"
                          className="font-semibold uppercase tracking-widest transition-colors hover:text-white"
                          onClick={() => toggleReply(reply.id as number, reply.user?.username ?? null)}
                        >
                          Reply
                        </button>
                      </div>

                      {replyingTo === reply.id && renderReplyForm(reply.id as number)}
                    </div>
                  </li>
                ))}
              </ul>

              {hasMoreReplies && (
                <button
                  type="button"
                  className="mt-4 text-xs font-semibold uppercase tracking-widest text-blue-400 transition-colors hover:text-white"
                  onClick={() => showMoreReplies(comment.id as number)}
                >
                  Show more replies ({replies.length - visibleReplyCount} more)
                </button>
              )}
            </div>
          )}
        </div>
      </li>
    );
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <h3 className="section-title !text-2xl mb-6">Comments</h3>

      {/* New Comment Form */}
      <form className="flex flex-col gap-4 mb-8" onSubmit={handleSubmit}>
        <textarea
          className="field resize-none text-sm"
          rows={3}
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="btn-primary"
          >
            Comment
          </button>
        </div>
      </form>

      {error && (
        <p className="text-center text-red-400 mb-4">Failed to load comments</p>
      )}
      {isLoading && (
        <p className="text-center text-neutral-400 mb-4">Loading comments...</p>
      )}

      {/* Comments List */}
      {context?.user ? (
        <ul className="space-y-6">
            {commentTree.length > 0 ? (
            commentTree.map((comment) => renderComment(comment))
            ) : !isLoading ? (
            <li>
                <p className="text-neutral-400 italic">Be the first to comment!</p>
            </li>
            ) : null}
        </ul>
        ) : (
        <p className="text-center text-neutral-400 mb-4">
            Please log in to view and post comments.
        </p>
      )}
    </div>
  );
};

export default ChapterCommentSection;