
import React, { useEffect, useState } from 'react';
import {
  Home, Search, Compass, Bell, UserRound,
  Heart, MessageCircle, Send, Bookmark, Plus,
  Menu, LogOut
} from 'lucide-react';
import { supabase } from './supabase';
import Auth from './Auth';

const stories = [
  { name: 'Your story', own: true },
  { name: 'Maya' },
  { name: 'Alex' },
  { name: 'Sara' },
  { name: 'Noah' }
];

const posts = [
  {
    name: 'Maya Rose',
    username: '@maya',
    time: '2 hours ago',
    text: 'Little moments, big memories. ✨',
    color: 'linear-gradient(135deg,#7c3aed,#ec4899,#f97316)',
    likes: 128
  },
  {
    name: 'Alex Morgan',
    username: '@alex',
    time: '4 hours ago',
    text: 'Enjoying the beauty of today. 🌅',
    color: 'linear-gradient(135deg,#0f766e,#0891b2,#6366f1)',
    likes: 86
  }
];

export default function App() {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  const [active, setActive] = useState('Home');

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error(error.message);
      }

      setSession(data?.session ?? null);
      setChecking(false);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
    }
  }

  if (checking) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-logo">Z</div>
          <h1>Loading Zenvy...</h1>
          <p>Please wait.</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Z</span>
          <span>Zenvy</span>
        </div>

        <div className="top-actions">
          <button aria-label="Search">
            <Search />
          </button>

          <button aria-label="Notifications">
            <Bell />
          </button>

          <button className="create-btn" aria-label="Create">
            <Plus />
          </button>

          <button onClick={handleLogout} aria-label="Logout">
            <LogOut />
          </button>
        </div>
      </header>

      <main className="main">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR COMMUNITY</p>
            <h1>Discover your <span>moments.</span></h1>
            <p className="subtitle">
              Share life. Find your people.
            </p>
          </div>
        </section>

        <section className="stories-section">
          <div className="section-heading">
            <h2>Stories</h2>
            <span>View all</span>
          </div>

          <div className="stories">
            {stories.map((story) => (
              <button className="story" key={story.name}>
                <div className="story-ring">
                  <div className="story-avatar">
                    {story.own ? <Plus /> : story.name[0]}
                  </div>
                </div>
                <span>{story.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="feed-section">
          <div className="section-heading">
            <h2>Your Feed</h2>
            <button className="feed-menu" aria-label="Feed menu">
              <Menu />
            </button>
          </div>

          {posts.map((post, index) => (
            <article className="post" key={post.username}>
              <div className="post-header">
                <div className="post-avatar">
                  {post.name[0]}
                </div>

                <div className="post-user">
                  <strong>{post.name}</strong>
                  <span>{post.username} · {post.time}</span>
                </div>

                <button className="more-btn">•••</button>
              </div>

              <p className="post-text">{post.text}</p>

              <div
                className="post-image"
                style={{ background: post.color }}
              >
                <span className="image-label">
                  A moment worth sharing ✨
                </span>
              </div>

              <div className="post-actions">
                <div>
                  <button
                    className={liked[index] ? 'active-like' : ''}
                    onClick={() =>
                      setLiked({
                        ...liked,
                        [index]: !liked[index]
                      })
                    }
                  >
                    <Heart
                      fill={liked[index] ? 'currentColor' : 'none'}
                    />
                  </button>

                  <button>
                    <MessageCircle />
                  </button>

                  <button>
                    <Send />
                  </button>
                </div>

                <button
                  className={saved[index] ? 'active-save' : ''}
                  onClick={() =>
                    setSaved({
                      ...saved,
                      [index]: !saved[index]
                    })
                  }
                >
                  <Bookmark
                    fill={saved[index] ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <p className="likes-count">
                {post.likes + (liked[index] ? 1 : 0)} likes
              </p>
            </article>
          ))}
        </section>
      </main>

      <nav className="bottom-nav">
        {[
          { name: 'Home', icon: Home },
          { name: 'Explore', icon: Compass },
          { name: 'Create', icon: Plus },
          { name: 'Inbox', icon: MessageCircle },
          { name: 'Profile', icon: UserRound }
        ].map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={active === name ? 'nav-active' : ''}
            onClick={() => setActive(name)}
          >
            <Icon />
            <span>{name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
