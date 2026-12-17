import { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  addDoc, arrayRemove, arrayUnion, collection, deleteDoc, doc,
  onSnapshot, orderBy, query, serverTimestamp, updateDoc,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { ImagePlus, MessageCircle, Pencil, Send, ThumbsUp, Trash2, X } from 'lucide-react';
import { auth, db, isFirebaseConfigured, storage } from '../../lib/firebase';
import './feed.css';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

function displayDate(value) {
  if (!value?.toDate) return 'Just now';
  return value.toDate().toLocaleString();
}

async function uploadImage(file, userId) {
  if (!storage) throw new Error('Firebase Storage is not configured.');
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
  if (file.size > MAX_IMAGE_SIZE) throw new Error('Image must be 5 MB or smaller.');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const imageRef = ref(storage, `community-posts/${userId}/${Date.now()}-${safeName}`);
  await uploadBytes(imageRef, file, { contentType: file.type });
  return getDownloadURL(imageRef);
}

export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(auth?.currentUser || null);
  const formRef = useRef(null);
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editImage, setEditImage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, setCurrentUser);
  }, []);

  useEffect(() => {
    if (!db) return undefined;
    const feedQuery = query(collection(db, 'communityPosts'), orderBy('createdAt', 'desc'));
    return onSnapshot(feedQuery, snapshot => {
      setPosts(snapshot.docs.map(item => ({ id: item.id, ...item.data() })));
      setError('');
    }, () => setError('Could not load posts. Check Firestore configuration and security rules.'));
  }, []);

  async function createPost(event) {
    event.preventDefault();
    setError(''); setNotice('');
    if (!text.trim() && !image) { setError('Write something or choose an image before posting.'); return; }
    if (!currentUser || !db) { setError('Please sign in first. Sign-in is provided by the Driver Network module.'); return; }
    setBusy(true);
    try {
      const imageUrl = image ? await uploadImage(image, currentUser.uid) : '';
      await addDoc(collection(db, 'communityPosts'), {
        text: text.trim(),
        imageUrl,
        authorId: currentUser.uid,
        authorName: currentUser.displayName || currentUser.email || 'Driver',
        authorPhoto: currentUser.photoURL || '',
        likes: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setText(''); setImage(null);
      formRef.current?.reset();
      setNotice('Your post has been shared with the community.');
    } catch (err) {
      setError(err.message || 'Could not publish your post. Please try again.');
    } finally { setBusy(false); }
  }

  async function saveEdit(post) {
    setError('');
    if (!editText.trim() && !editImage && !post.imageUrl) { setError('A post must contain text or an image.'); return; }
    setBusy(true);
    try {
      let imageUrl = post.imageUrl || '';
      if (editImage) imageUrl = await uploadImage(editImage, currentUser.uid);
      await updateDoc(doc(db, 'communityPosts', post.id), {
        text: editText.trim(), imageUrl, updatedAt: serverTimestamp(),
      });
      setEditingId(null); setEditImage(null); setNotice('Post updated.');
    } catch (err) { setError(err.message || 'Could not update this post.'); }
    finally { setBusy(false); }
  }

  async function removePost(post) {
    if (!window.confirm('Delete this post? This cannot be undone.')) return;
    setError('');
    try {
      await deleteDoc(doc(db, 'communityPosts', post.id));
      if (post.imageUrl && storage) {
        try { await deleteObject(ref(storage, post.imageUrl)); } catch { /* The post is already deleted. */ }
      }
      setNotice('Post deleted.');
    } catch (err) { setError(err.message || 'Could not delete this post.'); }
  }

  async function toggleLike(post) {
    if (!currentUser) { setError('Please sign in to like a post.'); return; }
    const liked = (post.likes || []).includes(currentUser.uid);
    try {
      await updateDoc(doc(db, 'communityPosts', post.id), {
        likes: liked ? arrayRemove(currentUser.uid) : arrayUnion(currentUser.uid),
      });
    } catch (err) { setError(err.message || 'Could not update your like.'); }
  }

  return <section className="feed-page">
    <p className="eyebrow">DRIVER COMMUNITY</p>
    <h1>Driver Community Feed</h1>
    <p className="muted">Share road experiences, helpful tips and moments from your driving journey.</p>

    <form ref={formRef} className="feed-composer panel" onSubmit={createPost}>
      <div className="composer-heading"><span className="composer-avatar">{(currentUser?.displayName || 'D').slice(0, 1).toUpperCase()}</span><strong>Share with the community</strong></div>
      <textarea aria-label="Post text" value={text} onChange={e => setText(e.target.value)} maxLength={3000} rows={4} placeholder="What's happening on the road? Share an experience or useful driving tip..." />
      {image && <div className="selected-image"><span>{image.name}</span><button type="button" onClick={() => setImage(null)} aria-label="Remove selected image"><X size={16}/></button></div>}
      <div className="composer-actions">
        <label className="image-pick"><ImagePlus size={18}/> Add image<input type="file" accept="image/*" onChange={e => setImage(e.target.files?.[0] || null)} /></label>
        <span className="char-count">{text.length}/3000</span>
        <button className="feed-primary" disabled={busy}><Send size={16}/>{busy ? 'Sharing…' : 'Share post'}</button>
      </div>
      {error && <p className="feed-error" role="alert">{error}</p>}
      {notice && <p className="feed-success" role="status">{notice}</p>}
    </form>

    {!isFirebaseConfigured && <div className="panel feed-state"><h2>Firebase setup required</h2><p className="muted">Connect the project's Firebase configuration to load, publish and interact with community posts.</p></div>}
    {isFirebaseConfigured && error && <p className="feed-error" role="alert">{error}</p>}
    {isFirebaseConfigured && posts.length === 0 && !error && <div className="panel feed-state"><h2>No posts yet</h2><p className="muted">Be the first driver to share something useful with the community.</p></div>}

    <div className="feed-list">
      {posts.map(post => <article className="panel feed-post" key={post.id}>
        <div className="feed-post-head">
          <span className="post-avatar">{(post.authorName || 'D').slice(0, 1).toUpperCase()}</span>
          <div className="post-author"><strong>{post.authorName || 'Driver'}</strong><small>{displayDate(post.createdAt)}{post.updatedAt && post.createdAt && post.updatedAt.seconds !== post.createdAt.seconds ? ' · edited' : ''}</small></div>
          {currentUser?.uid === post.authorId && <div className="post-tools">
            <button type="button" title="Edit post" onClick={() => { setEditingId(post.id); setEditText(post.text || ''); setEditImage(null); }}><Pencil size={16}/></button>
            <button type="button" title="Delete post" onClick={() => removePost(post)}><Trash2 size={16}/></button>
          </div>}
        </div>
        {editingId === post.id ? <div className="edit-post">
          <textarea value={editText} onChange={e => setEditText(e.target.value)} rows={4} maxLength={3000}/>
          <label className="image-pick"><ImagePlus size={17}/> Replace/add image<input type="file" accept="image/*" onChange={e => setEditImage(e.target.files?.[0] || null)}/></label>
          {editImage && <small>{editImage.name}</small>}
          <div className="edit-actions"><button type="button" onClick={() => setEditingId(null)} className="feed-secondary">Cancel</button><button type="button" disabled={busy} onClick={() => saveEdit(post)} className="feed-primary">Save changes</button></div>
        </div> : <>
          {post.text && <p className="post-text">{post.text}</p>}
          {post.imageUrl && <img className="post-image" src={post.imageUrl} alt="Image shared in a community post" loading="lazy"/>}
        </>}
        <div className="post-interactions">
          <button type="button" className={(post.likes || []).includes(currentUser?.uid) ? 'interaction liked' : 'interaction'} onClick={() => toggleLike(post)}><ThumbsUp size={17}/>{(post.likes || []).length} Like</button>
          <span className="interaction-count"><MessageCircle size={17}/> Comments</span>
        </div>
        <CommentsSection postId={post.id}/>
      </article>)}
    </div>
  </section>;
}

function CommentsSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [currentUser, setCurrentUser] = useState(auth?.currentUser || null);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, setCurrentUser);
  }, []);
  useEffect(() => {
    if (!db) return undefined;
    const commentsQuery = query(collection(db, 'communityPosts', postId, 'comments'), orderBy('createdAt', 'asc'));
    return onSnapshot(commentsQuery, snapshot => setComments(snapshot.docs.map(item => ({ id: item.id, ...item.data() }))), () => setError('Comments could not be loaded.'));
  }, [postId]);

  async function submit(event) {
    event.preventDefault();
    if (!comment.trim()) return;
    if (!currentUser) { setError('Please sign in to comment.'); return; }
    try {
      await addDoc(collection(db, 'communityPosts', postId, 'comments'), {
        text: comment.trim(), authorId: currentUser.uid,
        authorName: currentUser.displayName || currentUser.email || 'Driver',
        createdAt: serverTimestamp(),
      });
      setComment(''); setError('');
    } catch (err) { setError(err.message || 'Could not add your comment.'); }
  }

  return <div className="comments-area">
    {comments.map(item => <div className="comment-item" key={item.id}><span className="comment-avatar">{(item.authorName || 'D').slice(0,1).toUpperCase()}</span><p><strong>{item.authorName || 'Driver'}</strong><span>{item.text}</span></p></div>)}
    <form className="comment-form" onSubmit={submit}><input aria-label="Write a comment" value={comment} onChange={e => setComment(e.target.value)} maxLength={1000} placeholder="Write a comment…"/><button type="submit" aria-label="Send comment"><Send size={17}/></button></form>
    {error && <small className="feed-error">{error}</small>}
  </div>;
}
