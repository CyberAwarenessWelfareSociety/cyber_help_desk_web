import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { appStores } from '../data/appFeatures';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function safeHttps(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  return /^https:\/\/[^\s"'<>]+$/i.test(trimmed) ? trimmed : '';
}

function urlsOf(value) {
  if (Array.isArray(value)) return value.map(safeHttps).filter(Boolean);
  return safeHttps(value) ? [safeHttps(value)] : [];
}

function openInstalledApp(id) {
  const ua = navigator.userAgent || '';
  const android = /Android/i.test(ua);
  const ios = /iPhone|iPad|iPod/i.test(ua);
  const appUrl = `myapp://gallery/${id}`;
  if (android) {
    const fallback = encodeURIComponent(appStores.android);
    window.location.href = `intent://gallery/${id}#Intent;scheme=myapp;package=com.cybercrime;S.browser_fallback_url=${fallback};end`;
    return;
  }
  if (!ios) return;
  const timer = window.setTimeout(() => {
    window.location.href = appStores.ios;
  }, 1400);
  const cancel = () => window.clearTimeout(timer);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancel();
  });
  window.addEventListener('pagehide', cancel);
  window.location.href = appUrl;
}

export default function PostLink() {
  const { id = '' } = useParams();
  const [post, setPost] = useState(null);
  const [state, setState] = useState('loading');

  useEffect(() => {
    let cancelled = false;
    if (!UUID.test(id)) {
      setState('missing');
      return undefined;
    }
    fetch(`https://api.cyberawareness.ngo/api/gallery/${id}`)
      .then((response) => (response.ok ? response.json() : Promise.reject(response)))
      .then((body) => {
        if (cancelled) return;
        const item = body?.data;
        const published = item && item.is_deleted !== true && item.is_active !== false && (!item.status || item.status === 'published');
        if (!published) {
          setState('missing');
          return;
        }
        setPost(item);
        setState('ready');
      })
      .catch(() => {
        if (!cancelled) setState('missing');
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (state === 'loading' || !UUID.test(id)) return undefined;
    const ua = navigator.userAgent || '';
    if (!/Android|iPhone|iPad|iPod/i.test(ua)) return undefined;
    const timer = window.setTimeout(() => openInstalledApp(id), 300);
    return () => window.clearTimeout(timer);
  }, [id, state]);

  const author = post?.author?.name || 'Cyber Help Desk';
  const kind = post?.type === 'video' ? 'Video' : post?.type === 'seminar' ? 'Seminar' : 'Photo';
  const title = (post?.header || post?.title || `${kind} by ${author}`).trim();
  const media = urlsOf(post?.media_urls).length ? urlsOf(post?.media_urls) : urlsOf(post?.photo);
  const image = post?.type === 'video' ? safeHttps(post?.thumbnail_url) : (media[0] || safeHttps(post?.thumbnail_url));
  const avatar = safeHttps(post?.author?.avatar);

  useEffect(() => {
    const previous = document.title;
    document.title = state === 'ready' ? `${title} | Cyber Help Desk` : 'Cyber Help Desk';
    return () => {
      document.title = previous;
    };
  }, [state, title]);

  return (
    <main className="post-link">
      <style>{`
        .post-link { max-width: 480px; margin: 0 auto; min-height: 100vh; background: #fff; color: #0f172a; font-family: Inter, Arial, sans-serif; }
        .post-link-bar, .post-link-who { display: flex; align-items: center; gap: 10px; }
        .post-link-bar { padding: 16px; }
        .post-link-mark { width: 36px; height: 36px; border-radius: 10px; background: #1d4ed8; color: #fff; display: grid; place-items: center; font-weight: 800; }
        .post-link-brand { font-weight: 800; }
        .post-link-brand span, .post-link-kind { display: block; color: #64748b; font-size: 13px; font-weight: 600; }
        .post-link img.media { width: 100%; aspect-ratio: 1; object-fit: cover; background: #e2e8f0; display: block; }
        .post-link .video { aspect-ratio: 16/9; display: grid; place-items: center; color: #fff; background: #0f172a; font-weight: 800; }
        .post-link-copy { padding: 16px 16px 8px; }
        .post-link-avatar, .post-link-avatar img { width: 40px; height: 40px; border-radius: 20px; object-fit: cover; }
        .post-link-avatar { display: grid; place-items: center; background: #dbeafe; color: #1d4ed8; font-weight: 800; }
        .post-link-name { font-weight: 800; }
        .post-link h1 { font-size: 22px; line-height: 1.3; margin: 12px 0 8px; }
        .post-link p { margin: 0; color: #334155; line-height: 1.5; white-space: pre-wrap; }
        .post-link-actions { display: grid; gap: 10px; padding: 16px; }
        .post-link-actions a, .post-link-actions button { border: 0; border-radius: 999px; padding: 12px 16px; font-weight: 800; text-align: center; text-decoration: none; cursor: pointer; }
        .post-link-primary { background: #1d4ed8; color: #fff; }
        .post-link-secondary { background: #eff6ff; color: #1d4ed8; }
        .post-link-missing { padding: 48px 24px; text-align: center; }
      `}</style>
      <div className="post-link-bar">
        <div className="post-link-mark">C</div>
        <div className="post-link-brand">Cyber Help Desk<span>Social Media</span></div>
      </div>
      {state === 'loading' && <div className="post-link-missing"><p>Opening post…</p></div>}
      {state === 'missing' && (
        <>
          <div className="post-link-missing">
            <h1>This post is not available</h1>
            <p>It may still be waiting for review, or it was removed.</p>
          </div>
          <div className="post-link-actions">
            <a className="post-link-secondary" href={appStores.android}>Get it on Google Play</a>
            <a className="post-link-secondary" href={appStores.ios}>Download on the App Store</a>
          </div>
        </>
      )}
      {state === 'ready' && (
        <>
          {post.type === 'video' ? (
            image ? <img className="media" alt="" src={image} /> : <div className="media video">Video</div>
          ) : (
            image ? <img className="media" alt="" src={image} /> : null
          )}
          <div className="post-link-copy">
            <div className="post-link-who">
              {avatar ? <img className="post-link-avatar" alt="" src={avatar} /> : <div className="post-link-avatar">{author.trim().charAt(0).toUpperCase()}</div>}
              <div>
                <div className="post-link-name">{author}</div>
                <div className="post-link-kind">{kind}</div>
              </div>
            </div>
            <h1>{title}</h1>
            {post.description ? <p>{post.description}</p> : null}
          </div>
          <div className="post-link-actions">
            <button className="post-link-primary" type="button" onClick={() => openInstalledApp(id)}>Open in Cyber Help Desk</button>
            <a className="post-link-secondary" href={appStores.android}>Get it on Google Play</a>
            <a className="post-link-secondary" href={appStores.ios}>Download on the App Store</a>
          </div>
        </>
      )}
    </main>
  );
}
