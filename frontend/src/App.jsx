import { useState } from 'react'

const API = 'http://127.0.0.1:8000'

export default function App() {
  const [artist, setArtist] = useState('')
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState('')

  const recommend = async () => {
    if (!artist.trim()) return alert('enter an artist or song! 🎵')
    setLoading(true)
    setSongs([])
    try {
      const res = await fetch(`${API}/recommend`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ song_or_artist: artist })
      })
      const data = await res.json()
      setSongs(data.songs)
      setSearched(artist)
    } catch (e) {
      alert('Error connecting to backend!')
    }
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e8f4ff 0%, #ffe8f8 50%, #e8f4ff 100%)',
      fontFamily: '"Courier New", monospace',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* Background decorations */}
      <div style={{ position: 'fixed', top: 20, left: 20, fontSize: 40, opacity: 0.3 }}>⭐</div>
      <div style={{ position: 'fixed', top: 80, right: 40, fontSize: 30, opacity: 0.3 }}>💗</div>
      <div style={{ position: 'fixed', bottom: 100, left: 60, fontSize: 35, opacity: 0.3 }}>✦</div>
      <div style={{ position: 'fixed', bottom: 40, right: 80, fontSize: 40, opacity: 0.3 }}>⚡</div>
      <div style={{ position: 'fixed', top: 200, left: 10, fontSize: 25, opacity: 0.2 }}>🌸</div>
      <div style={{ position: 'fixed', top: 300, right: 20, fontSize: 25, opacity: 0.2 }}>💜</div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 40, paddingTop: 20 }}>

        {/* Online badge */}
        <div style={{
          display: 'inline-block',
          background: '#00ff88',
          color: '#000',
          fontSize: 10,
          padding: '3px 10px',
          borderRadius: 20,
          marginBottom: 16,
          letterSpacing: '0.1em',
          fontWeight: 700,
          border: '1px solid #000'
        }}>
          ● ONLINE
        </div>

        {/* Title */}
        <div style={{
          fontSize: 52,
          fontWeight: 900,
          color: '#ff2d9b',
          textShadow: '3px 3px 0px #9b59ff, 6px 6px 0px #00d4ff',
          letterSpacing: '0.05em',
          lineHeight: 1,
          marginBottom: 8,
          textTransform: 'uppercase'
        }}>
          MUSIC.EXE
        </div>

        <div style={{
          fontSize: 12,
          color: '#9b59ff',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          marginBottom: 6
        }}>
          ★ underground sound finder ★
        </div>

        <div style={{
          display: 'inline-block',
          background: '#ff2d9b',
          color: '#fff',
          fontSize: 10,
          padding: '2px 12px',
          letterSpacing: '0.2em',
          border: '2px solid #000',
          boxShadow: '2px 2px 0px #000'
        }}>
          PRESS PLAY TO START
        </div>
      </div>

      {/* Search box */}
      <div style={{
        maxWidth: 500,
        margin: '0 auto 40px auto',
        background: '#fff',
        border: '3px solid #000',
        boxShadow: '5px 5px 0px #ff2d9b',
        padding: 24,
        position: 'relative'
      }}>

        {/* Box title */}
        <div style={{
          position: 'absolute',
          top: -12,
          left: 16,
          background: '#00d4ff',
          color: '#000',
          fontSize: 10,
          padding: '2px 10px',
          border: '2px solid #000',
          fontWeight: 700,
          letterSpacing: '0.1em'
        }}>
          INPUT.exe
        </div>

        <div style={{ fontSize: 12, color: '#9b59ff', marginBottom: 10, letterSpacing: '0.1em' }}>
          &gt; enter artist or song name_
        </div>

        <input
          value={artist}
          onChange={e => setArtist(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && recommend()}
          placeholder="e.g. Tame Impala, Lana Del Rey..."
          style={{
            width: '100%',
            padding: '12px 16px',
            border: '2px solid #000',
            background: '#f0f8ff',
            fontSize: 14,
            fontFamily: '"Courier New", monospace',
            outline: 'none',
            boxSizing: 'border-box',
            marginBottom: 16,
            boxShadow: 'inset 2px 2px 0px #ccc'
          }}
        />

        <button
          onClick={recommend}
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            background: loading ? '#ccc' : '#ff2d9b',
            color: '#fff',
            border: '3px solid #000',
            fontSize: 14,
            fontFamily: '"Courier New", monospace',
            fontWeight: 900,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: loading ? 'none' : '4px 4px 0px #000',
            transition: 'all 0.1s'
          }}
        >
          {loading ? '⏳ LOADING...' : '▶ START DISCOVERY'}
        </button>
      </div>

      {/* Results */}
      {searched && songs.length > 0 && (
        <div style={{ maxWidth: 700, margin: '0 auto' }}>

          {/* Results header */}
          <div style={{
            textAlign: 'center',
            marginBottom: 24,
            background: '#9b59ff',
            color: '#fff',
            padding: '10px 20px',
            border: '3px solid #000',
            boxShadow: '4px 4px 0px #000',
            fontSize: 13,
            letterSpacing: '0.2em',
            textTransform: 'uppercase'
          }}>
            ★ RESULTS FOR: {searched.toUpperCase()} ★
          </div>

          {songs.map((song, i) => (
            <div key={i} style={{
              background: i % 2 === 0 ? '#fff' : '#fff0f8',
              border: '3px solid #000',
              boxShadow: '4px 4px 0px #ff2d9b',
              padding: '20px 24px',
              marginBottom: 16,
              position: 'relative'
            }}>

              {/* Track number */}
              <div style={{
                position: 'absolute',
                top: -12,
                left: 16,
                background: '#00d4ff',
                color: '#000',
                fontSize: 11,
                padding: '2px 10px',
                border: '2px solid #000',
                fontWeight: 900
              }}>
                TRACK {String(i + 1).padStart(2, '0')}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, marginTop: 8 }}>
                <div>
                  <div style={{
                    fontSize: 18,
                    fontWeight: 900,
                    color: '#ff2d9b',
                    textShadow: '1px 1px 0px #9b59ff',
                    marginBottom: 4
                  }}>
                    {song.song_name}
                  </div>
                  <div style={{ fontSize: 13, color: '#333', fontWeight: 700 }}>
                    by {song.artist}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    background: '#9b59ff',
                    color: '#fff',
                    fontSize: 10,
                    padding: '3px 10px',
                    border: '2px solid #000',
                    marginBottom: 4,
                    fontWeight: 700,
                    letterSpacing: '0.1em'
                  }}>
                    {song.genre?.toUpperCase()}
                  </div>
                  <div style={{
                    background: '#ff2d9b',
                    color: '#fff',
                    fontSize: 10,
                    padding: '3px 10px',
                    border: '2px solid #000',
                    fontWeight: 700
                  }}>
                    {song.mood?.toUpperCase()}
                  </div>
                </div>
              </div>

              <div style={{
                fontSize: 13,
                color: '#444',
                lineHeight: 1.7,
                marginBottom: 10,
                padding: '10px 14px',
                background: '#f0f8ff',
                border: '2px solid #00d4ff',
                fontStyle: 'italic'
              }}>
                💗 {song.why_youll_love_it}
              </div>

              <div style={{
                fontSize: 11,
                color: '#9b59ff',
                letterSpacing: '0.05em',
                fontWeight: 700
              }}>
                ⭐ UNDERRATED BECAUSE: {song.why_underrated}
              </div>
            </div>
          ))}

          {/* Footer */}
          <div style={{
            textAlign: 'center',
            marginTop: 20,
            fontSize: 11,
            color: '#ff2d9b',
            letterSpacing: '0.2em'
          }}>
            ★ END OF RESULTS ★ PRESS PLAY AGAIN ★
          </div>
        </div>
      )}

      {/* Bottom bar */}
      <div style={{
        textAlign: 'center',
        marginTop: 60,
        fontSize: 10,
        color: '#ccc',
        letterSpacing: '0.2em'
      }}>
        MUSIC.EXE v1.0 ★ MADE WITH 💗
      </div>
    </div>
  )
}