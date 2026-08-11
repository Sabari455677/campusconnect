import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function DiscussionDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [thread, setThread] = useState(null);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);

  const load = () => api.get(`/discussions/${id}`).then((res) => setThread(res.data));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!thread) return <p className="px-5 py-10 text-center text-slate-soft">Loading discussion...</p>;

  const hasUpvoted = thread.upvotes?.includes(user?._id);

  const upvote = async () => {
    await api.post(`/discussions/${id}/upvote`);
    load();
  };

  const submitReply = async (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setSending(true);
    try {
      await api.post(`/discussions/${id}/replies`, { content: reply });
      setReply("");
      load();
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-5 py-8">
      <div className="rounded-2xl border border-ink/10 bg-white p-6">
        <span className="font-mono text-[11px] uppercase tracking-wide text-gold-dark">{thread.tag}</span>
        <h1 className="mt-1 font-display text-2xl">{thread.title}</h1>
        <p className="mt-1 text-xs text-slate-soft">by {thread.author?.name}</p>
        {thread.body && <p className="mt-3 text-ink/80">{thread.body}</p>}
        <button
          onClick={upvote}
          disabled={!user}
          className={`mt-4 flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition ${
            hasUpvoted ? "border-green bg-green-light text-green-dark" : "border-ink/15 hover:border-green"
          }`}
        >
          ▲ {thread.upvotes?.length || 0}
        </button>
      </div>

      <h2 className="mt-8 font-display text-xl">{thread.replies?.length || 0} replies</h2>
      <div className="mt-3 space-y-3">
        {thread.replies?.map((r) => (
          <div key={r._id} className="rounded-xl border border-ink/10 bg-white p-4">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-light font-display text-sm text-green-dark">
                {r.author?.name?.[0]}
              </span>
              <p className="text-sm font-medium">{r.author?.name}</p>
            </div>
            <p className="mt-2 text-sm text-ink/80">{r.content}</p>
          </div>
        ))}
      </div>

      {user ? (
        <form onSubmit={submitReply} className="mt-5 flex gap-2">
          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Write a reply..."
            className="flex-1 rounded-full border border-ink/15 px-4 py-2 text-sm outline-none focus:border-green"
          />
          <button
            disabled={sending}
            className="rounded-full bg-green px-4 py-2 text-sm font-medium text-white hover:bg-green-dark disabled:opacity-60"
          >
            Reply
          </button>
        </form>
      ) : (
        <p className="mt-5 text-sm text-slate-soft">Log in to join the discussion.</p>
      )}
    </div>
  );
}
