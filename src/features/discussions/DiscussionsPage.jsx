import { useEffect, useMemo, useState } from 'react';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../../lib/firebase';
import './discussions.css';

const categories = ['General', 'Road Safety', 'Vehicle Maintenance', 'Routes & Travel', 'Driving Tips', 'Help & Questions'];

export default function DiscussionsPage() {
  const [items, setItems] = useState([]);
  const [kind, setKind] = useState('discussion');
  const [category, setCategory] = useState('All');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!db) return;
    const sources = [
      ['discussion', collection(db, 'discussions')],
      ['update', collection(db, 'communityUpdates')],
    ];
    const unsubs = sources.map(([type, ref]) => onSnapshot(query(ref, orderBy('createdAt', 'desc')), snap => {
      const rows = snap.docs.map(doc => ({ id: doc.id, type, ...doc.data() }));
      setItems(prev => [...prev.filter(x => x.type !== type), ...rows].sort((a,b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0)));
    }, () => setError('Could not load community content. Check Firestore configuration and security rules.')));
    return () => unsubs.forEach(unsub => unsub());
  }, []);

  const visible = useMemo(() => items.filter(item => category === 'All' || item.category === category), [items, category]);

  async function publish(event) {
    event.preventDefault();
    setError(''); setNotice('');
    if (!title.trim() || !body.trim()) { setError('Please enter both a title and details.'); return; }
    if (!isFirebaseConfigured || !db) { setError('Firebase is not configured yet. Add the VITE_FIREBASE_* values to .env.local.'); return; }
    if (!auth?.currentUser) { setError('Please sign in before publishing. Authentication will be available through the Driver Network module.'); return; }
    setBusy(true);
    try {
      const target = kind === 'discussion' ? 'discussions' : 'communityUpdates';
      await addDoc(collection(db, target), {
        title: title.trim(), body: body.trim(), category: selectedCategory,
        authorId: auth.currentUser.uid,
        authorName: auth.currentUser.displayName || auth.currentUser.email || 'Driver',
        createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
        ...(kind === 'discussion' ? { status: 'open' } : {}),
      });
      setTitle(''); setBody(''); setNotice(kind === 'discussion' ? 'Your question was published.' : 'Your community update was published.');
    } catch { setError('Publishing failed. Check your Firestore rules and try again.'); }
    finally { setBusy(false); }
  }

  return <section className="discussion-page">
    <p className="eyebrow">DRIVER COMMUNITY</p>
    <h1>Community Discussion & Updates</h1>
    <p className="muted">Ask questions, share driving knowledge, take part in discussions and publish community updates.</p>
    <div className="discussion-layout">
      <div className="panel">
        <h2>Share with the community</h2>
        <form onSubmit={publish} className="discussion-form">
          <div className="toggle-row">
            <button type="button" className={kind === 'discussion' ? 'choice selected' : 'choice'} onClick={() => setKind('discussion')}>Ask a question</button>
            <button type="button" className={kind === 'update' ? 'choice selected' : 'choice'} onClick={() => setKind('update')}>Community update</button>
          </div>
          <label>Title<input value={title} onChange={e => setTitle(e.target.value)} maxLength={120} placeholder="What would you like to share?" /></label>
          <label>Category<select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
          <label>Details<textarea value={body} onChange={e => setBody(e.target.value)} rows={5} maxLength={5000} placeholder="Write your question or useful driving information..." /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          {notice && <p className="form-success" role="status">{notice}</p>}
          <button className="primary" disabled={busy}>{busy ? 'Publishing…' : 'Publish'}</button>
        </form>
      </div>
      <div className="content-column">
        <div className="filter-bar"><h2>Community activity</h2><select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{categories.map(c => <option key={c}>{c}</option>)}</select></div>
        {!isFirebaseConfigured && <div className="panel"><p className="muted">Connect Firebase to load and publish community discussions and updates.</p></div>}
        {isFirebaseConfigured && visible.length === 0 && <div className="panel"><p className="muted">No community content yet. Be the first to start a discussion or publish an update.</p></div>}
        {visible.map(item => <article className="panel post" key={item.type + item.id}>
          <div className="post-meta"><span className="post-type">{item.type === 'discussion' ? 'DISCUSSION' : 'COMMUNITY UPDATE'}</span><span>{item.category}</span></div>
          <h2>{item.title}</h2><p>{item.body}</p>
          <div className="post-author">Posted by {item.authorName || 'Driver'}</div>
          {item.type === 'discussion' && <ReplyBox discussionId={item.id} />}
        </article>)}
      </div>
    </div>
  </section>;
}

function ReplyBox({ discussionId }) {
  const [reply, setReply] = useState('');
  const [replies, setReplies] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!db) return undefined;
    const repliesQuery = query(
      collection(db, 'discussions', discussionId, 'replies'),
      orderBy('createdAt', 'asc'),
    );
    return onSnapshot(repliesQuery, snapshot => {
      setReplies(snapshot.docs.map(item => ({ id: item.id, ...item.data() })));
    }, () => setMessage('Could not load answers. Check Firestore rules.'));
  }, [discussionId]);

  async function submit(event) {
    event.preventDefault();
    setMessage('');
    if (!reply.trim()) return;
    if (!db || !auth?.currentUser) { setMessage('Sign in and connect Firebase to answer.'); return; }
    try {
      await addDoc(collection(db, 'discussions', discussionId, 'replies'), {
        body: reply.trim(), authorId: auth.currentUser.uid,
        authorName: auth.currentUser.displayName || auth.currentUser.email || 'Driver',
        createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
      });
      setReply('');
      setMessage('Answer added.');
    } catch { setMessage('Could not add your answer. Check Firestore rules.'); }
  }

  return <div className="discussion-replies">
    {replies.map(item => <div className="discussion-reply" key={item.id}>
      <strong>{item.authorName || 'Driver'}</strong>
      <p>{item.body}</p>
    </div>)}
    <form className="reply-form" onSubmit={submit}>
      <input aria-label="Your answer" value={reply} onChange={e => setReply(e.target.value)} placeholder="Write an answer..." />
      <button type="submit">Answer</button>
      {message && <small role="status">{message}</small>}
    </form>
  </div>;
}
