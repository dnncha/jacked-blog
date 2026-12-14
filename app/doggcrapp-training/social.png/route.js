import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export async function GET() {
  const response = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#0a0b0d',
          color: '#f4f6f9',
          padding: 60,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 720,
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ color: '#ffd60a', fontSize: 30, fontWeight: 900, letterSpacing: 2 }}>
              SURPASS
            </div>
            <div style={{ width: 42, height: 2, background: '#2e3340' }} />
            <div style={{ color: '#9da6b5', fontSize: 20, fontWeight: 700, letterSpacing: 1.4 }}>
              TRAINING MANUAL
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div
              style={{
                fontSize: 64,
                lineHeight: 0.98,
                fontWeight: 900,
                letterSpacing: -2.4,
                color: '#f4f6f9',
              }}
            >
              Doggcrapp (DC) Training
            </div>
            <div style={{ color: '#c2cad6', fontSize: 26, lineHeight: 1.32, maxWidth: 670 }}>
              Complete 2-way &amp; 3-way splits, rest-pause rules, 20-rep Widowmakers, extreme
              stretching, and peer-reviewed evidence.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, fontSize: 20, fontWeight: 800 }}>
            <div
              style={{
                color: '#0a0b0d',
                background: '#ffd60a',
                borderRadius: 10,
                padding: '12px 18px',
              }}
            >
              Free CSV Logbook
            </div>
            <div
              style={{
                color: '#f4f6f9',
                background: '#111318',
                border: '1px solid #2e3340',
                borderRadius: 10,
                padding: '11px 18px',
              }}
            >
              4 Interactive Tools
            </div>
            <div
              style={{
                color: '#2dd4a0',
                background: '#111318',
                border: '1px solid #2e3340',
                borderRadius: 10,
                padding: '11px 18px',
              }}
            >
              9 PubMed Studies
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignSelf: 'center',
            marginLeft: 40,
            width: 316,
            flexShrink: 0,
            border: '1px solid #2e3340',
            borderRadius: 20,
            background: '#111318',
            padding: 28,
            gap: 16,
          }}
        >
          <div style={{ color: '#ffd60a', fontSize: 16, fontWeight: 800, letterSpacing: 1.4 }}>
            BLAST SPECIFICATION
          </div>
          {[
            ['SPLIT', '2-Way A/B · 3x/wk'],
            ['VOLUME', '1 all-out set / slot'],
            ['ROTATION', '3 lifts / 14-day cycle'],
            ['QUADS', 'Heavy + 20-rep WM'],
            ['CYCLE', '6-10 wk Blast / 2 wk Cruise'],
          ].map(([k, v]) => (
            <div
              key={k}
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderTop: '1px solid #20242e',
                paddingTop: 10,
                gap: 2,
              }}
            >
              <div style={{ color: '#6e7787', fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>
                {k}
              </div>
              <div style={{ color: '#f4f6f9', fontSize: 19, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
          <div style={{ color: '#9da6b5', fontSize: 16, marginTop: 4 }}>
            jacked.coach/doggcrapp-training
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )

  response.headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800')
  return response
}
