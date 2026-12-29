
import React, { useState } from 'react';
import {
  Home, Search, Compass, Bell, UserRound,
  Heart, MessageCircle, Send, Bookmark, Plus,
  Image, Menu
} from 'lucide-react';

const stories = [
  { name: 'Your story', color: '#a855f7', own: true },
  { name: 'Maya', color: '#ec4899' },
  { name: 'Alex', color: '#f97316' },
  { name: 'Sara', color: '#8b5cf6' },
  { name: 'Noah', color: '#06b6d4' }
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
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  const [active, setActive] = useState('Home');

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">Z</span>
          <span>Zenvy</span>
        </div>
        <div className="top-actions">
          <button aria-label="Search"><Search /></button>
          <button aria-label="Notifications"><Bell /></button>
          <button className="create-btn" aria-label="Create"><Plus /></button>
        </div>
      </header>

      <main className="main">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR COMMUNITY</p>
            <h1>Discover your <span>moments.</span></h1>
            <p className="subtitle">Share life. Find your people.</p>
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
                <div className="story-ring" style={{'--story-color': story.color}}>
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
            <button className="feed-menu" aria-label="Feed menu"><Menu /></button>
          </div>

          {posts.map((post, index) => (
            <article className="post" key={post.username}>
              <div className="post-header">
                <div className="post-avatar">{post.name[0]}</div>
                <div className="post-user">
                  <strong>{post.name}</strong>
                  <span>{post.username} · {post.time}</span>
                </div>
                <button className="more-btn" aria-label="More options">•••</button>
              </div>

              <p className="post-text">{post.text}</p>

              <div className="post-image" style={{background: post.color}}>
                <span className="image-label">A moment worth sharing ✨</span>
              </div>

              <div className="post-actions">
                <div>
                  <button
                    className={liked[index] ? 'active-like' : ''}
                    onClick={() => setLiked({...liked, [index]: !liked[index]})}
                    aria-label="Like post"
                  >
                    <Heart fill={liked[index] ? 'currentColor' : 'none'} />
                  </button>
                  <button aria-label="Comment"><MessageCircle /></button>
                  <button aria-label="Share"><Send /></button>
                </div>
                <button
                  className={saved[index] ? 'active-save' : ''}
                  onClick={() => setSaved({...saved, [index]: !saved[index]})}
                  aria-label="Save post"
                >
                  <Bookmark fill={saved[index] ? 'currentColor' : 'none'} />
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
          {name: 'Home', icon: Home},
          {name: 'Explore', icon: Compass},
          {name: 'Create', icon: Plus},
          {name: 'Inbox', icon: MessageCircle},
          {name: 'Profile', icon: UserRound}
        ].map(({name, icon: Icon}) => (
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
