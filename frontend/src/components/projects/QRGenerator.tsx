import { useState, useEffect, useRef } from 'react'

// qrcode is imported as a type-safe ESM module
// Using dynamic canvas rendering

export function QRGenerator() {
  const [text, setText]         = useState('https://github.com')
  const [error, setError]       = useState<string | null>(null)
  const canvasRef               = useRef<HTMLCanvasElement>(null)
  const [qrLib, setQrLib]       = useState<typeof import('qrcode') | null>(null)

  // Lazy-load qrcode library
  useEffect(() => {
    import('qrcode').then(mod => setQrLib(mod)).catch(() => {
      setError('QR library failed to load.')
    })
  }, [])

  useEffect(() => {
    if (!qrLib || !canvasRef.current || !text.trim()) return
    setError(null)
    qrLib.toCanvas(canvasRef.current, text.trim(), {
      width: 180,
      margin: 2,
      color: {
        dark:  '#080C10',
        light: '#F5F7FA',
      },
    }).catch(() => {
      setError('Could not generate QR code for this input.')
    })
  }, [text, qrLib])

  function downloadPNG() {
    if (!canvasRef.current) return
    const url = canvasRef.current.toDataURL('image/png')
    const a   = document.createElement('a')
    a.href = url
    a.download = 'qr-code.png'
    a.click()
  }

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <input
        id="qr-input"
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter URL or text…"
        maxLength={500}
        className="form-input text-sm"
        aria-label="Text to encode as QR code"
      />

      <div
        className="rounded overflow-hidden border dark:border-white/8 border-lattice/50"
        style={{ width: 180, height: 180 }}
      >
        <canvas
          ref={canvasRef}
          aria-label={`QR code for: ${text}`}
        />
      </div>

      {error && (
        <p className="font-mono text-xs text-red-400" role="alert">{error}</p>
      )}

      <button
        id="qr-download"
        onClick={downloadPNG}
        disabled={!!error || !text.trim()}
        className="font-mono text-xs dark:text-white/35 text-text-dark/40 hover:dark:text-signal hover:text-signal-dark transition-colors tracking-wide disabled:opacity-20"
        aria-label="Download QR code as PNG"
      >
        download PNG
      </button>
    </div>
  )
}
