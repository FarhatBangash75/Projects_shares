import { useState } from "react";

function ShareDot({ icon, label, color }) {
  return (
    <button
      className="bc-dot-btn"
      title={label}
      style={{ "--dot-color": color }}
      onClick={(e) => e.stopPropagation()}
    >
      {icon}
    </button>
  );
}

export default function BlogCard({ post }) {
  const [hovered, setHovered] = useState(false);

  const {
    day, month, image, categories,
    title, author, authorAvatar,
    excerpt, slug,
  } = post;

  return (
    <article
      className={`bc-root${hovered ? " bc-hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/*image poortion*/}
      <div className="bc-img-wrap">
        {/* datee badge */}
        <div className="bc-date-badge">
          <span className="bc-date-day">{String(day).padStart(2, "0")}</span>
          <span className="bc-date-month">{month}</span>
        </div>

        {/* Image */}
        <img src={image} alt={title} className="bc-img" loading="lazy"
          onError={(e) => e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'}
        />
        <div className={`bc-dots-panel${hovered ? " bc-dots-visible" : ""}`}>
          <ShareDot
            label="Like"
            color="#c41e3a"
            icon={
              <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            }
          />
          <ShareDot
            label="Comment"
            color="#3b82f6"
            icon={
              <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            }
          />
          <ShareDot
            label="Share"
            color="#10b981"
            icon={
              <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
            }
          />
        </div>

        {/* bottom image */}
        <div className="bc-cats">
          {categories.map((cat) => (
            <span key={cat} className="bc-cat-pill">{cat}</span>
          ))}
        </div>
      </div>

      {/* text areas */}
      <div className="bc-body">
        <h2 className="bc-title">{title}</h2>

        {/* author row */}
        <div className="bc-author-row">
          <span className="bc-by">By</span>
          <img src={authorAvatar} alt={author} className="bc-avatar"
            onError={(e) => e.target.src = 'https://via.placeholder.com/32x32?text=User'}
          />
          <span className="bc-author">{author}</span>
          <div className="bc-meta-icons">
            <span className="bc-meta-icon">
              <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <span>0</span>
            </span>
            <span className="bc-meta-icon">
              <svg viewBox="0 0 24 24" width={13} height={13} fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
            </span>
          </div>
        </div>

        {/* Excerpt */}
        <p className="bc-excerpt">{excerpt}</p>

        {/* read more */}
        <a href={`/blog/${slug}`} className="bc-read-more">CONTINUE READING</a>
      </div>

      <style>{`
        /*  Card shell */
        .bc-root {
          background: #fff;
          border: 1px solid #ebebeb;
          overflow: hidden;
          transition: box-shadow 0.25s, transform 0.25s;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }
        .bc-hovered {
          box-shadow: 0 16px 40px rgba(0,0,0,0.12);
          transform: translateY(-4px);
        }

        /* Image wrap*/
        .bc-img-wrap {
          position: relative;
          overflow: hidden;
        }
        .bc-img {
          display: block;
          width: 100%;
          aspect-ratio: 4/3;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .bc-hovered .bc-img { transform: scale(1.06); }

        /* Date badge */
        .bc-date-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 3;
          background: #fff;
          min-width: 50px;
          text-align: center;
          padding: 7px 10px 6px;
          line-height: 1;
          box-shadow: 0 2px 8px rgba(0,0,0,0.12);
        }
        .bc-date-day {
          display: block;
          font-size: 18px;
          font-weight: 700;
          color: #111;
          font-family: Arial, Helvetica, sans-serif;
        }
        .bc-date-month {
          display: block;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: #888;
          text-transform: uppercase;
          margin-top: 2px;
          font-family: Arial, Helvetica, sans-serif;
        }

        /* 3-dot action panel */
        .bc-dots-panel {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%) translateX(-100%);
          z-index: 5;
          display: flex;
          flex-direction: column;
          gap: 0;
          opacity: 0;
          transition: transform 0.35s cubic-bezier(0.34,1.28,0.64,1), opacity 0.25s ease;
        }
        .bc-dots-visible {
          transform: translateY(-50%) translateX(0);
          opacity: 1;
        }
        .bc-dot-btn {
          width: 38px;
          height: 38px;
          background: #fff;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #555;
          transition: background 0.18s, color 0.18s;
          box-shadow: 2px 0 8px rgba(0,0,0,0.1);
          font-family: Arial, Helvetica, sans-serif;
        }
        /* stagger delay on each dot */
        .bc-dot-btn:nth-child(1) { transition-delay: 0s; }
        .bc-dot-btn:nth-child(2) { transition-delay: 0.04s; }
        .bc-dot-btn:nth-child(3) { transition-delay: 0.08s; }
        .bc-dot-btn:hover {
          background: var(--dot-color, #c41e3a);
          color: #fff;
        }

        /*  Category pills  */
        .bc-cats {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          z-index: 3;
          display: flex;
          gap: 4px;
          white-space: nowrap;
        }
        .bc-cat-pill {
          background: #c41e3a;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 10px;
          font-family: Arial, Helvetica, sans-serif;
        }

        /* Card body  */
        .bc-body {
          padding: 22px 20px 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 1;
        }

        .bc-title {
          font-size: 15.5px;
          font-weight: 700;
          color: #111;
          margin: 0 0 10px;
          line-height: 1.45;
          font-family: Arial, Helvetica, sans-serif;
          transition: color 0.15s;
        }
        .bc-hovered .bc-title { color: #c41e3a; }

        /* Author row */
        .bc-author-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 12px;
          color: #888;
          margin-bottom: 12px;
          font-family: Arial, Helvetica, sans-serif;
        }
        .bc-by { color: #aaa; }
        .bc-avatar {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid #ddd;
        }
        .bc-author { color: #555; font-weight: 500; }
        .bc-meta-icons {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-left: 4px;
        }
        .bc-meta-icon {
          display: flex;
          align-items: center;
          gap: 3px;
          color: #bbb;
          font-size: 11px;
        }

        /* Excerpt */
        .bc-excerpt {
          font-size: 13px;
          color: #777;
          line-height: 1.7;
          margin: 0 0 14px;
          font-family: Arial, Helvetica, sans-serif;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Continue reading */
        .bc-read-more {
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #c41e3a;
          text-decoration: none;
          text-transform: uppercase;
          font-family: Arial, Helvetica, sans-serif;
          margin-top: auto;
          transition: opacity 0.15s;
          padding-bottom: 1px;
          border-bottom: 1px solid transparent;
        }
        .bc-read-more:hover {
          opacity: 0.75;
          border-bottom-color: #c41e3a;
        }
      `}</style>
    </article>
  );
}
