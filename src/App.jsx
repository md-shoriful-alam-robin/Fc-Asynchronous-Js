import { useState, useEffect } from 'react';
import './styles/App.css';

// ── Tab names ──────────────────────────────
const TABS = ['🚀 Live Demo', '📖 Code Explained', '🧠 How It Works'];

// ── Code explanation steps ─────────────────
const CODE_STEPS = [
  {
    id: 1,
    title: 'Step 1 — HTML Elements ধরো',
    color: '#5b5ef4',
    code: `const authorContainer = document.getElementById('author-container');
const loadMoreBtn     = document.getElementById('load-more-btn');`,
    bangla: `🇧🇩 সহজ কথায়:
HTML এ দুটো element আছে:
  1. authorContainer → যেখানে author cards দেখাবো
  2. loadMoreBtn     → "Load More" বাটন

getElementById() দিয়ে সেগুলো JavaScript এ নিয়ে আসছি।
এটা না করলে JavaScript HTML কে চিনবে না!`,
    analogy: '🏠 উপমা: এটা যেন তুমি ঘরে ঢুকে আলো আর ফ্যানের switch খুঁজে বের করলে!'
  },
  {
    id: 2,
    title: 'Step 2 — Counter Variables',
    color: '#10b981',
    code: `let startingIndex = 0;
let endingIndex   = 8;
let authorDataArr = [];`,
    bangla: `🇧🇩 সহজ কথায়:
  startingIndex = 0  → প্রথমে 0 থেকে শুরু
  endingIndex   = 8  → প্রথমে 8 পর্যন্ত দেখাবো
  authorDataArr = [] → সব authors রাখার জায়গা (খালি)

প্রথমে 8টা author দেখাবো।
Load More চাপলে আরো 8টা দেখাবো।`,
    analogy: '📚 উপমা: যেন বইয়ের পাতা। প্রথমে page 1-8, তারপর 9-16...'
  },
  {
    id: 3,
    title: 'Step 3 — Fetch API (Data নিয়ে আসো)',
    color: '#06b6d4',
    code: `fetch('https://cdn.freecodecamp.org/.../authors.json')
  .then((res) => res.json())
  .then((data) => {
    authorDataArr = data;
    displayAuthors(authorDataArr.slice(0, 8));
  })
  .catch((err) => {
    authorContainer.innerHTML = '<p>Error loading!</p>';
  });`,
    bangla: `🇧🇩 সহজ কথায়:
fetch() → Internet থেকে data আনো
  .then(res => res.json()) → Data কে JSON এ রূপান্তর করো
  .then(data => {...})     → Data পেলে cards দেখাও
  .catch(err => {...})     → Error হলে message দেখাও

এটা Promise ব্যবহার করে।
মানে: "data আনো, পেলে দেখাও, না পেলে error দেখাও"`,
    analogy: '🛒 উপমা: Online order দিলে → পেলে ব্যবহার করো, না পেলে complaint করো!'
  },
  {
    id: 4,
    title: 'Step 4 — slice() দিয়ে ভাগ করো',
    color: '#f59e0b',
    code: `authorDataArr.slice(startingIndex, endingIndex)
// প্রথমবার: slice(0, 8)  → index 0 থেকে 7 (৮টা)
// দ্বিতীয়বার: slice(8, 16) → index 8 থেকে 15 (৮টা)
// তৃতীয়বার: slice(16, 24) → index 16 থেকে 23 (৮টা)`,
    bangla: `🇧🇩 সহজ কথায়:
slice(শুরু, শেষ) → array এর একটা অংশ নাও

মনে করো 50টা author আছে।
একসাথে 50টা দেখালে page slow হবে।
তাই 8টা 8টা করে দেখাচ্ছি।

slice(0, 8)   → 1-8 নম্বর authors
slice(8, 16)  → 9-16 নম্বর authors
slice(16, 24) → 17-24 নম্বর authors`,
    analogy: '🍕 উপমা: বড় পিৎজা একবারে খাওয়া যায় না। তাই slice করে slice করে খাও!'
  },
  {
    id: 5,
    title: 'Step 5 — Load More Function',
    color: '#ff6b9d',
    code: `const fetchMoreAuthors = () => {
  startingIndex += 8;  // 0 → 8 → 16 → 24
  endingIndex   += 8;  // 8 → 16 → 24 → 32

  displayAuthors(authorDataArr.slice(startingIndex, endingIndex));

  if (authorDataArr.length <= endingIndex) {
    loadMoreBtn.disabled    = true;
    loadMoreBtn.textContent = 'No more data to load';
    loadMoreBtn.style.cursor = 'not-allowed';
  }
};`,
    bangla: `🇧🇩 সহজ কথায়:
Load More বাটনে click করলে:
  1. startingIndex 8 বাড়াও
  2. endingIndex   8 বাড়াও
  3. নতুন 8টা author দেখাও
  4. সব দেখা হয়ে গেলে বাটন disable করো

Check: মোট author ≤ endingIndex?
   হ্যাঁ → বাটন বন্ধ করো (সব দেখা হয়েছে)
   না  → বাটন চালু রাখো`,
    analogy: '📜 উপমা: Instagram scroll! নিচে গেলে আরো posts load হয়, শেষ হলে "No more posts"!'
  },
  {
    id: 6,
    title: 'Step 6 — Display Function',
    color: '#8b5cf6',
    code: `const displayAuthors = (authors) => {
  authors.forEach(({ author, image, url, bio }) => {
    authorContainer.innerHTML += \`
      <div class="user-card">
        <h2>\${author}</h2>
        <img src="\${image}" alt="\${author}">
        <p>\${bio.length > 50 
          ? bio.slice(0, 50) + '...' 
          : bio}
        </p>
        <a href="\${url}">\${author} page</a>
      </div>
    \`;
  });
};`,
    bangla: `🇧🇩 সহজ কথায়:
forEach() → প্রতিটা author এর জন্য কাজ করো
Destructuring → { author, image, url, bio }
  এটা shortcut! আলাদা আলাদা না লিখে একসাথে নাও

Template Literal (\`...\`) → HTML string তৈরি
  \${...} এর মধ্যে JavaScript লেখো

Bio check:
  bio.length > 50 → 50 এর বেশি?
    হ্যাঁ → প্রথম 50 অক্ষর + "..."
    না  → পুরো bio দেখাও`,
    analogy: '🏭 উপমা: Factory! প্রতিটা author এর জন্য একটা করে card তৈরি করে দেয়!'
  },
];

// ── How It Works steps ─────────────────────
const FLOW_STEPS = [
  { icon: '🌐', title: 'Page Load হয়', desc: 'Browser HTML load করে, JavaScript চালু হয়', color: '#5b5ef4' },
  { icon: '🔍', title: 'Elements খোঁজে', desc: 'getElementById দিয়ে container আর button খুঁজে নেয়', color: '#06b6d4' },
  { icon: '📡', title: 'Fetch করে', desc: 'Internet থেকে authors.json file download করে', color: '#10b981' },
  { icon: '💾', title: 'Data রাখে', desc: 'সব authors authorDataArr তে save করে', color: '#f59e0b' },
  { icon: '✂️', title: 'Slice করে', desc: 'প্রথম 8টা author নেয় (0 থেকে 7)', color: '#ff6b9d' },
  { icon: '🃏', title: 'Cards বানায়', desc: 'প্রতিটা author এর জন্য HTML card তৈরি করে', color: '#8b5cf6' },
  { icon: '👆', title: 'Load More', desc: 'বাটনে click → index বাড়ায় → আরো 8টা দেখায়', color: '#ef4444' },
  { icon: '🚫', title: 'শেষ হলে', desc: 'সব দেখা হলে বাটন disable হয়ে যায়', color: '#94a3b8' },
];

// ── App Component ──────────────────────────
export default function App() {
  const [activeTab,   setActiveTab]   = useState(0);
  const [activeStep,  setActiveStep]  = useState(null);

  return (
    <div className="app">

      {/* ── Header ── */}
      <header className="header fade-up">
        <div className="header-inner">
          <div className="header-left">
            <div className="header-badge">JAVASCRIPT TUTORIAL</div>
            <h1 className="header-title">
              Fetch API & <span className="accent">Author Cards</span>
            </h1>
            <p className="header-sub">
              Beginner দের জন্য সহজ বাংলায় — Fetch, Promise, Slice, forEach সব বুঝবে!
            </p>
          </div>
          <div className="header-tags">
            <span className="tag tag--js">JavaScript</span>
            <span className="tag tag--api">Fetch API</span>
            <span className="tag tag--dom">DOM</span>
            <span className="tag tag--async">Async</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {TABS.map((tab, i) => (
            <button
              key={i}
              className={`tab ${activeTab === i ? 'tab--active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="main">

        {/* ── Tab 0: Live Demo ── */}
        {activeTab === 0 && <LiveDemo />}

        {/* ── Tab 1: Code Explained ── */}
        {activeTab === 1 && (
          <div className="explained-page fade-up">
            <div className="explained-intro">
              <h2 className="section-heading">📖 Code ভেঙে বোঝো</h2>
              <p className="section-sub">প্রতিটা step এ click করো বিস্তারিত দেখতে</p>
            </div>
            <div className="steps-grid">
              {CODE_STEPS.map(step => (
                <div
                  key={step.id}
                  className={`step-card ${activeStep === step.id ? 'step-card--open' : ''}`}
                  onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                  style={{ '--step-color': step.color }}
                >
                  <div className="step-card-header">
                    <div className="step-num" style={{ background: step.color }}>{step.id}</div>
                    <h3 className="step-title">{step.title}</h3>
                    <span className="step-arrow">{activeStep === step.id ? '▲' : '▼'}</span>
                  </div>

                  {activeStep === step.id && (
                    <div className="step-body slide-in">
                      {/* Code */}
                      <div className="code-block">
                        <div className="code-label">💻 Code</div>
                        <pre className="code-pre">{step.code}</pre>
                      </div>

                      {/* Bangla explanation */}
                      <div className="bangla-block" style={{ borderColor: step.color }}>
                        <div className="bangla-label" style={{ color: step.color }}>📝 বাংলায় ব্যাখ্যা</div>
                        <pre className="bangla-pre">{step.bangla}</pre>
                      </div>

                      {/* Analogy */}
                      <div className="analogy-block">
                        <p className="analogy-text">{step.analogy}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Tab 2: How It Works ── */}
        {activeTab === 2 && (
          <div className="flow-page fade-up">
            <div className="explained-intro">
              <h2 className="section-heading">🧠 পুরো Flow বোঝো</h2>
              <p className="section-sub">Page load থেকে শুরু করে Load More পর্যন্ত</p>
            </div>

            <div className="flow-container">
              {FLOW_STEPS.map((step, i) => (
                <div key={i} className="flow-item fade-up" style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className="flow-icon-wrap" style={{ background: step.color + '22', border: `2px solid ${step.color}` }}>
                    <span className="flow-icon">{step.icon}</span>
                  </div>
                  {i < FLOW_STEPS.length - 1 && (
                    <div className="flow-arrow">↓</div>
                  )}
                  <div className="flow-content">
                    <h3 className="flow-title" style={{ color: step.color }}>{step.title}</h3>
                    <p className="flow-desc">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="summary-box fade-up">
              <h3 className="summary-title">🎯 মনে রাখার সহজ উপায়</h3>
              <div className="summary-items">
                <SummaryItem icon="📡" term="fetch()" def="Internet থেকে data আনো" color="#06b6d4" />
                <SummaryItem icon="⛓️"  term=".then()" def="Data পেলে কী করবে" color="#10b981" />
                <SummaryItem icon="⚠️"  term=".catch()" def="Error হলে কী করবে" color="#ef4444" />
                <SummaryItem icon="✂️"  term=".slice()" def="Array এর অংশ নাও" color="#f59e0b" />
                <SummaryItem icon="🔄" term="forEach()" def="প্রতিটার জন্য কাজ করো" color="#8b5cf6" />
                <SummaryItem icon="🏗️" term="innerHTML +=" def="HTML যোগ করো" color="#ff6b9d" />
                <SummaryItem icon="💥" term="Destructuring" def="Object থেকে সহজে নাও" color="#5b5ef4" />
                <SummaryItem icon="📝" term="Template Literal" def="String এ variable বসাও" color="#f59e0b" />
              </div>
            </div>

          </div>
        )}

      </main>

      <footer className="footer">
        <span>Fetch API Visualizer</span>
        <span style={{color:'var(--text2)'}}>Built by MD Shoriful Alam Robin</span>
        <span style={{color:'var(--accent)'}}>JavaScript</span>
      </footer>
    </div>
  );
}

// ── Live Demo Component ────────────────────
function LiveDemo() {
  const [authors,      setAuthors]      = useState([]);
  const [allAuthors,   setAllAuthors]   = useState([]);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState('');
  const [startIdx,     setStartIdx]     = useState(0);
  const [noMore,       setNoMore]       = useState(false);
  const [fetchLog,     setFetchLog]     = useState([]);

  const addLog = (msg, type = 'info') => {
    setFetchLog(prev => [...prev, { msg, type, time: new Date().toLocaleTimeString() }]);
  };

  useEffect(() => {
    setLoading(true);
    addLog('🌐 fetch() শুরু হলো — Internet থেকে data আনছি...', 'info');

    fetch('https://cdn.freecodecamp.org/curriculum/news-author-page/authors.json')
      .then(res => {
        addLog('✅ Response পেয়েছি! JSON এ convert করছি...', 'success');
        return res.json();
      })
      .then(data => {
        setAllAuthors(data);
        setAuthors(data.slice(0, 8));
        setStartIdx(8);
        setLoading(false);
        addLog(`💾 ${data.length}টা author পেয়েছি! প্রথম 8টা দেখাচ্ছি।`, 'success');
      })
      .catch(err => {
        setError('Data load করতে সমস্যা হয়েছে!');
        setLoading(false);
        addLog('❌ Error! Data আনা সম্ভব হয়নি।', 'error');
      });
  }, []);

  const loadMore = () => {
    const newEnd = startIdx + 8;
    const newAuthors = allAuthors.slice(startIdx, newEnd);
    setAuthors(prev => [...prev, ...newAuthors]);
    addLog(`👆 Load More! Index ${startIdx} থেকে ${newEnd - 1} পর্যন্ত আরো ${newAuthors.length}টা author যোগ হলো`, 'info');
    setStartIdx(newEnd);
    if (allAuthors.length <= newEnd) {
      setNoMore(true);
      addLog('🚫 সব author দেখা হয়ে গেছে! Button disable হলো।', 'warning');
    }
  };

  return (
    <div className="demo-page fade-up">
      <div className="demo-layout">

        {/* Left — Cards */}
        <div className="demo-left">
          <div className="demo-header">
            <h2 className="section-heading">🚀 Live Demo</h2>
            <div className="demo-stats">
              <span className="stat-pill">দেখাচ্ছি: <strong>{authors.length}</strong></span>
              <span className="stat-pill">মোট: <strong>{allAuthors.length || '...'}</strong></span>
            </div>
          </div>

          {/* Slice indicator */}
          {allAuthors.length > 0 && (
            <div className="slice-indicator">
              <div className="slice-label">slice(0, {authors.length}) — এতগুলো দেখাচ্ছি</div>
              <div className="slice-bar">
                <div
                  className="slice-fill"
                  style={{ width: `${(authors.length / allAuthors.length) * 100}%` }}
                />
              </div>
              <div className="slice-nums">
                <span>0</span>
                <span>{authors.length} / {allAuthors.length}</span>
              </div>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="loading-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="error-box">⚠️ {error}</div>
          )}

          {/* Author Grid */}
          {!loading && !error && (
            <div className="author-grid">
              {authors.map((author, idx) => (
                <AuthorCard key={idx} author={author} index={idx} />
              ))}
            </div>
          )}

          {/* Load More */}
          {!loading && !error && (
            <div className="load-more-wrap">
              <button
                className={`btn-load-more ${noMore ? 'btn-load-more--disabled' : ''}`}
                onClick={loadMore}
                disabled={noMore}
              >
                {noMore
                  ? '🚫 No more data to load'
                  : `▼ Load More (${Math.min(8, allAuthors.length - startIdx)}টা)`
                }
              </button>
              {!noMore && (
                <p className="load-hint">
                  index: {startIdx} → {startIdx + 8} পর্যন্ত load হবে
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right — Console */}
        <div className="demo-right">
          <div className="console-header">
            <h3 className="console-title">🖥️ Console Log</h3>
            <span className="console-sub">কী হচ্ছে দেখো</span>
          </div>
          <div className="console-box">
            {fetchLog.length === 0 && (
              <div className="console-empty">Waiting...</div>
            )}
            {fetchLog.map((log, i) => (
              <div key={i} className={`console-line console-line--${log.type} fade-in`}>
                <span className="console-time">{log.time}</span>
                <span className="console-msg">{log.msg}</span>
              </div>
            ))}
          </div>

          {/* Index tracker */}
          <div className="index-tracker">
            <h4 className="tracker-title">📊 Variable Tracker</h4>
            <div className="tracker-items">
              <TrackerItem label="startingIndex" value={Math.max(0, startIdx - 8)} color="#5b5ef4" />
              <TrackerItem label="endingIndex"   value={startIdx} color="#10b981" />
              <TrackerItem label="authors shown" value={authors.length} color="#f59e0b" />
              <TrackerItem label="total authors" value={allAuthors.length || '?'} color="#06b6d4" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ── Author Card ────────────────────────────
function AuthorCard({ author, index }) {
  const colors = ['#5b5ef4','#10b981','#f59e0b','#ff6b9d','#06b6d4','#8b5cf6','#ef4444','#84cc16'];
  const color  = colors[index % colors.length];

  return (
    <div className="author-card fade-up" style={{ animationDelay: `${index * 0.05}s` }}>
      <div className="author-card-top" style={{ background: color + '22' }}>
        <img
          src={author.image}
          alt={author.author}
          className="author-img"
          onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${author.author}&background=${color.slice(1)}&color=fff`; }}
        />
        <div className="author-index-badge" style={{ background: color }}>#{index + 1}</div>
      </div>
      <div className="author-card-body">
        <h3 className="author-name">{author.author}</h3>
        <div className="purple-divider" style={{ background: color }} />
        <p className="author-bio">
          {author.bio && author.bio.length > 60
            ? author.bio.slice(0, 60) + '...'
            : author.bio || 'No bio available'}
        </p>
        <a className="author-link" href={author.url} target="_blank" rel="noreferrer"
          style={{ color: color, borderColor: color + '44' }}>
          View Author Page →
        </a>
      </div>
    </div>
  );
}

// ── Helper Components ──────────────────────
function TrackerItem({ label, value, color }) {
  return (
    <div className="tracker-item">
      <span className="tracker-label">{label}</span>
      <span className="tracker-value" style={{ color }}>{value}</span>
    </div>
  );
}

function SummaryItem({ icon, term, def, color }) {
  return (
    <div className="summary-item" style={{ borderColor: color + '44' }}>
      <span className="summary-icon">{icon}</span>
      <div>
        <code className="summary-term" style={{ color }}>{term}</code>
        <p className="summary-def">{def}</p>
      </div>
    </div>
  );
}
