'use client';

import { useRef, useState } from 'react';
import { Artwork, Drawing, type Caption } from './artwork';
import { saveMeme } from './save-meme';

const captions: Caption[] = [
  { left: ['he knows.'], right: ['but he is', 'just dog.'] },
  { left: ['i can keep', 'a secret.'], right: ['my tail', 'can’t.'] },
  { left: ['i have', 'receipts.'], right: ['i chewed', 'them.'] },
  { left: ['i heard', 'a rumor.'], right: ['it was a', 'wrapper.'] },
  { left: ['good boy?'], right: ['allegedly.'] },
  { left: ['source?'], right: ['the other', 'dog.'] },
];

function Paw() {
  return (
    <svg viewBox="0 0 50 48" aria-hidden="true" width="42" height="40" fill="currentColor">
      <ellipse cx="7" cy="21" rx="5.6" ry="8.2" transform="rotate(-24 7 21)"/>
      <ellipse cx="18" cy="10" rx="6.2" ry="8.8" transform="rotate(-10 18 10)"/>
      <ellipse cx="33" cy="10" rx="6.1" ry="8.6" transform="rotate(13 33 10)"/>
      <ellipse cx="43" cy="22" rx="5.7" ry="8.2" transform="rotate(26 43 22)"/>
      <path d="M12 31C17 25 18 21 25 21C32 21 34 27 39 33C46 42 37 48 31 46Q25 43 18 46C8 49 4 39 12 31Z"/>
    </svg>
  );
}

export default function Home() {
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);
  const about = useRef<HTMLDialogElement>(null);
  const caption = captions[index];

  function next() {
    setError(false);
    setIndex(current => (current + 1) % captions.length);
  }

  async function download() {
    if (saving) return;
    setSaving(true);
    setError(false);
    try {
      await saveMeme(index);
    } catch {
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main>
      <Artwork caption={caption} />
      <header>
        <div className="brand"><Paw />$IMAO</div>
        <nav aria-label="IMAO">
          <button className="about" onClick={() => about.current?.showModal()}>About</button>
          <button type="button" className="pill save" aria-disabled={saving} onClick={download}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 15v3q0 3 3 3h10q3 0 3-3v-3" />
            </svg>
            {saving ? 'Saving…' : 'Save meme'}
          </button>
        </nav>
      </header>
      <h1 className="sr-only">IMAO — In My Alpha Opinion</h1>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{[...caption.left, ...caption.right].join(' ')}</p>
      <div className="weather" aria-hidden="true">
        <Drawing name="cloud" className="cloud wisp-left" />
        <Drawing name="cloud" className="cloud wisp-right" />
        <Drawing name="bank-left" />
        <Drawing name="bank-right" />
      </div>
      <div className="scene">
        <Drawing name="wordmark" />
        <Drawing name="spark" className="spark one" />
        <Drawing name="spark" className="spark two" />
        <Drawing name="spark" className="spark three" />
        <Drawing name="spark" className="spark four" />
        <div className="joke" key={index}>
          <Drawing name="left" />
          <Drawing name="loop" />
          <Drawing name="right" />
        </div>
        <button tabIndex={-1} className="puppy" onClick={next} aria-label="Giggling puppy with a paw over its mouth. Next meme">
          <Drawing name="flourish" className="flourish left-ear" />
          <Drawing name="flourish" className="flourish right-ear" />
          <Drawing name="pup" key={index} />
        </button>
        <button className="pill next" onClick={next}>
          <svg key={index} width="27" height="27" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
            <rect x="2" y="2" width="24" height="24" rx="6" />
            <g fill="var(--yellow)">
              <circle cx="8.7" cy="8.7" r="2.15" /><circle cx="19.3" cy="8.7" r="2.15" /><circle cx="14" cy="14" r="2.15" />
              <circle cx="8.7" cy="19.3" r="2.15" /><circle cx="19.3" cy="19.3" r="2.15" />
            </g>
          </svg>
          Next meme
        </button>
      </div>
      {error && <p role="alert" className="error">Couldn’t save this one. Try again.</p>}
      <dialog aria-labelledby="about-title" ref={about} onClick={event => {
        if (event.target === event.currentTarget) about.current?.close();
      }}>
        <article>
          <button className="close" aria-label="Close" onClick={() => about.current?.close()}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5"/></svg>
          </button>
          <Paw />
          <h2 id="about-title">In My Alpha Opinion</h2>
          <p>$IMAO is a puppy meme for Robinhood Chain. He knows something. He’s trying very hard to keep it to himself.</p>
          <p className="signature">definitely just dog.</p>
          <small>Not affiliated with Robinhood Markets, Inc.</small>
        </article>
      </dialog>
    </main>
  );
}
