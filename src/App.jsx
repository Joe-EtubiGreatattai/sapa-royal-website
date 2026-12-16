import { useEffect, useState } from 'react'
import { DOWNLOADS, directLink } from './downloads.js'

const WHATSAPP_LINK = 'https://wa.me/2348146139334?text=' + encodeURIComponent('Hi! I played Sapa Royal. My review: ')

const PLATFORMS = {
  windows: { name: 'Windows', note: 'Windows 10 and 11, 64-bit', file: 'SapaRoyal-Windows.zip' },
  mac: { name: 'Mac', note: 'Intel and Apple Silicon Macs', file: 'SapaRoyal-Mac.zip' },
  android: { name: 'Android', note: 'Android 8 and newer', file: 'SapaRoyal.apk' },
}

const STEPS = {
  windows: [
    'Download SapaRoyal-Windows.zip.',
    'Right-click the zip and choose Extract All.',
    'Open the new folder and double-click SapaRoyal.exe.',
    'If Windows says "Windows protected your PC", click More info, then Run anyway.',
  ],
  mac: [
    'Download SapaRoyal-Mac.zip and double-click it to unzip.',
    'Drag Sapa Royal into your Applications folder.',
    'The first time, right-click Sapa Royal and choose Open, then Open again.',
    'Still blocked? Go to System Settings, Privacy & Security, and click Open Anyway.',
  ],
  android: [
    'Download SapaRoyal.apk on your phone.',
    'Tap the file in your downloads or File Manager.',
    'Allow "Install unknown apps" for your browser or File Manager when asked.',
    'Tap Install, then Open.',
  ],
}

// The bills that make up Lord Sapa's army, as bank alerts.
const ALERTS = [
  { kind: 'debit', from: 'MONTH END', amount: '-₦18,500', note: 'Rent top-up' },
  { kind: 'debit', from: 'DETTY DECEMBER BILL', amount: '-₦42,000', note: 'Owambe aso-ebi' },
  { kind: 'debit', from: '81ST OF JANUARY', amount: '-₦9,800', note: 'Data + transport' },
  { kind: 'debit', from: 'BORROW ME', amount: '-₦5,000', note: 'Your guy, again' },
  { kind: 'credit', from: 'SAPA ROYAL', amount: '+₦400', note: 'You escaped sapa' },
]

const BILLS = ['MONTH END', 'LOW BALANCE', 'DEBIT ALERT', 'EMPTY WALLET', '81ST OF JANUARY', 'DETTY DECEMBER BILL', 'BORROW ME']

const SCREENS = [
  { src: '/screens/play.jpg', alt: 'Your character dropping into the town with an assault rifle', caption: 'Drop into the district with 9 other players.' },
  { src: '/screens/boss.jpg', alt: 'Lord Sapa and his Bills attacking near the town centre', caption: 'Lord Sapa wakes up mid-match and sends his Bills after you.' },
  { src: '/screens/shop.jpg', alt: 'The shop showing guns priced in naira', caption: 'Spend your naira on guns, outfits, gun paint and boosts.' },
  { src: '/screens/win.jpg', alt: 'The "You escaped sapa" victory screen', caption: 'Last one standing and Sapa down: you escaped.' },
]

function detectPlatform() {
  const ua = navigator.userAgent || ''
  if (/android/i.test(ua)) return 'android'
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios'
  if (/mac/i.test(ua)) return 'mac'
  if (/win/i.test(ua)) return 'windows'
  return 'windows'
}

function DownloadButton({ id, big = false }) {
  const d = DOWNLOADS[id]
  const href = directLink(d.link)
  const label = `Download for ${PLATFORMS[id].name}`
  if (!href) {
    return (
      <span className={`btn btn--soon ${big ? 'btn--big' : ''}`} aria-disabled="true">
        {PLATFORMS[id].name}: coming soon
      </span>
    )
  }
  return (
    <a className={`btn ${big ? 'btn--big' : ''}`} href={href} rel="noopener">
      {label}
      {d.size && <small>{d.size}</small>}
    </a>
  )
}

function AlertStack() {
  return (
    <ol className="alerts" aria-label="Bank alerts">
      {ALERTS.map((a, i) => (
        <li key={a.from} className={`alert alert--${a.kind}`} style={{ '--i': i }}>
          <span className="alert__bank">{a.kind === 'credit' ? 'Credit alert' : 'Debit alert'}</span>
          <span className="alert__from">{a.from}</span>
          <span className="alert__amount">{a.amount}</span>
          <span className="alert__note">{a.note}</span>
        </li>
      ))}
    </ol>
  )
}

export default function App() {
  const [platform, setPlatform] = useState('windows')
  const [tab, setTab] = useState('windows')

  useEffect(() => {
    const p = detectPlatform()
    setPlatform(p)
    if (p !== 'ios') setTab(p)
  }, [])

  return (
    <>
      <header className="top">
        <a className="top__brand" href="#top">
          <img src="/badge.webp" alt="" width="40" height="40" />
          Sapa Royal
        </a>
        <nav className="top__nav" aria-label="Sections">
          <a href="#download">Download</a>
          <a href="#sapa">Lord Sapa</a>
          <a href="#controls">Controls</a>
          <a href="#help">Help</a>
          <a href="#review">Review</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__copy">
            <h1 className="hero__title">Sapa is coming for your wallet.</h1>
            <p className="hero__lede">
              Sapa Royal is a free battle royale set in a Nigerian district. Drop in with nine other players,
              collect naira, and be the last one standing. Then take down Lord Sapa himself.
            </p>
            <div className="hero__cta">
              <div className="hero__btns">
                <DownloadButton id="windows" big />
                <DownloadButton id="mac" big />
              </div>
              {platform === 'ios' && <p className="hero__hint">Not on iPhone yet. Grab it on a computer.</p>}
              <a className="link" href="#download">Android and install help</a>
            </div>
          </div>
          <div className="hero__art">
            <img className="hero__badge" src="/badge.webp" alt="Sapa Royal badge: a crowned helmet over the game's name" width="420" height="420" />
            <AlertStack />
          </div>
        </section>

        <section className="band band--download" id="download">
          <h2>Get the game</h2>
          <p className="band__lede">Free, no account, no ads. Pick your device and follow the steps.</p>
          <div className="tabs" role="tablist" aria-label="Choose your device">
            {Object.keys(PLATFORMS).map((id) => (
              <button
                key={id}
                role="tab"
                id={`tab-${id}`}
                aria-selected={tab === id}
                aria-controls={`panel-${id}`}
                className="tabs__tab"
                onClick={() => setTab(id)}
              >
                {PLATFORMS[id].name}
              </button>
            ))}
          </div>
          {Object.keys(PLATFORMS).map((id) => (
            <div
              key={id}
              role="tabpanel"
              id={`panel-${id}`}
              aria-labelledby={`tab-${id}`}
              hidden={tab !== id}
              className="panel"
            >
              <div className="panel__head">
                <div>
                  <h3>{PLATFORMS[id].name}</h3>
                  <p>{PLATFORMS[id].note}{DOWNLOADS[id].version && `, version ${DOWNLOADS[id].version}`}</p>
                </div>
                <DownloadButton id={id} />
              </div>
              <ol className="steps">
                {STEPS[id].map((s) => <li key={s}>{s}</li>)}
              </ol>
              {id !== 'android' && (
                <p className="panel__why">
                  The warning on first launch shows up because the game isn't registered with Apple or Microsoft,
                  which costs money. It's safe to open.
                </p>
              )}
            </div>
          ))}
        </section>

        <section className="band band--screens" aria-label="Screenshots">
          <h2>What you're dropping into</h2>
          <div className="shots">
            {SCREENS.map((s) => (
              <figure key={s.src} className="shot">
                <img src={s.src} alt={s.alt} loading="lazy" width="1280" height="720" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="band band--sapa" id="sapa">
          <div className="sapa__text">
            <h2>Meet Lord Sapa</h2>
            <p>
              In Nigeria, sapa is what happens when your money runs out before the month does. In this game it's a
              giant, armoured boss who wakes up mid-match and hunts whoever has the fattest wallet.
            </p>
            <p>
              Shoot the glowing core on his back for extra damage. Beat him and he drops the Credit Alert, the best gun
              in the game. Nobody wins until he's down.
            </p>
          </div>
          <div className="sapa__bills">
            <h3>His Bills</h3>
            <ul>
              {BILLS.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        </section>

        <section className="band band--controls" id="controls">
          <h2>Controls</h2>
          <div className="controls">
            <table>
              <caption>Keyboard and mouse</caption>
              <tbody>
                <tr><th scope="row">Move</th><td>W A S D</td></tr>
                <tr><th scope="row">Aim and shoot</th><td>Right click, left click</td></tr>
                <tr><th scope="row">Sprint</th><td>Shift</td></tr>
                <tr><th scope="row">Jump, slide</th><td>Space, Ctrl</td></tr>
                <tr><th scope="row">Reload</th><td>R</td></tr>
                <tr><th scope="row">Build walls</th><td>Q</td></tr>
                <tr><th scope="row">Pause</th><td>Esc or P</td></tr>
              </tbody>
            </table>
            <table>
              <caption>PlayStation controller</caption>
              <tbody>
                <tr><th scope="row">Move, look</th><td>Left stick, right stick</td></tr>
                <tr><th scope="row">Aim and shoot</th><td>L2, R2</td></tr>
                <tr><th scope="row">Sprint on and off</th><td>Click R3</td></tr>
                <tr><th scope="row">Jump, slide</th><td>Cross, Circle</td></tr>
                <tr><th scope="row">Reload</th><td>Square</td></tr>
                <tr><th scope="row">Build walls</th><td>R1</td></tr>
                <tr><th scope="row">Pause</th><td>Options</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="band band--help" id="help">
          <h2>Help</h2>
          <details>
            <summary>Google Drive says it can't scan the file for viruses</summary>
            <p>Drive shows this for any file over 100 MB. Click Download anyway.</p>
          </details>
          <details>
            <summary>Windows says "Windows protected your PC"</summary>
            <p>Click More info, then Run anyway. This only happens the first time.</p>
          </details>
          <details>
            <summary>My Mac says the app can't be opened</summary>
            <p>Right-click Sapa Royal, choose Open, then Open again. If that doesn't show, go to System Settings, Privacy &amp; Security, and click Open Anyway.</p>
          </details>
          <details>
            <summary>The game runs slowly</summary>
            <p>Pause with Esc or P and set Graphics to Low or Lowest. The game also lowers it by itself and remembers what works on your computer.</p>
          </details>
          <details>
            <summary>Is my progress saved?</summary>
            <p>Yes. Your naira, purchases and settings are saved on your device after every change.</p>
          </details>
        </section>

        <section className="review" id="review">
          <h2>Played it? Tell us.</h2>
          <p>Drop a review, report a bug or share an idea on WhatsApp. Every message gets read.</p>
          <a className="wa" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
          <p className="wa-num">+234 814 613 9334</p>
        </section>
      </main>

      <footer className="foot">
        <img src="/badge.webp" alt="" width="56" height="56" />
        <p>Sapa Royal. Free to play.</p>
      </footer>
    </>
  )
}
