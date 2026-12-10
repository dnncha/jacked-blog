import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export function GET() {
  const response = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'stretch',
          background: '#050507',
          color: '#F2F4F8',
          padding: 64,
          gap: 48,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 610,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ color: '#FFD60A', fontSize: 32, fontWeight: 900, letterSpacing: 2 }}>
              SURPASS
            </div>
            <div style={{ color: '#808A99', fontSize: 22, fontWeight: 600 }}>
              Adaptive Hypertrophy Tracker
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ fontSize: 78, lineHeight: 0.96, fontWeight: 900, letterSpacing: -2.5 }}>
              Get stronger. Every session.
            </div>
            <div style={{ color: '#A8B3C2', fontSize: 28, lineHeight: 1.32 }}>
              The fast gym log that tells you the exact weight to beat — and why.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 14, fontSize: 22, fontWeight: 700 }}>
            <div
              style={{
                background: '#FFD60A',
                color: '#050507',
                borderRadius: 10,
                padding: '14px 22px',
              }}
            >
              Adaptive targets
            </div>
            <div
              style={{
                background: '#12141A',
                color: '#F2F4F8',
                border: '1px solid #2A2E38',
                borderRadius: 10,
                padding: '14px 22px',
              }}
            >
              5-app CSV import
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: 414,
            background: '#12141A',
            border: '1px solid #2A2E38',
            borderRadius: 24,
            padding: 32,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ color: '#FFD60A', fontSize: 18, fontWeight: 700 }}>SET 2 OF 4</div>
              <div
                style={{
                  color: '#00FF87',
                  background: '#1A1D24',
                  border: '1px solid #2A2E38',
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                RIR 2.5
              </div>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: -0.5 }}>
              Barbell Bench Press
            </div>
            <div style={{ color: '#A8B3C2', fontSize: 19 }}>
              Hit 10 reps to beat PR
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              background: '#1A1D24',
              border: '1px solid #2A2E38',
              borderRadius: 16,
              padding: 20,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#808A99', fontSize: 17 }}>
              <div>Last set</div>
              <div>195 lb × 10</div>
            </div>
            <div style={{ height: 1, background: '#2A2E38' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ color: '#FFD60A', fontSize: 19, fontWeight: 700 }}>Target</div>
              <div style={{ color: '#F2F4F8', fontSize: 38, fontWeight: 900 }}>200 × 9</div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: '#808A99',
              fontSize: 18,
              borderTop: '1px solid #2A2E38',
              paddingTop: 18,
            }}
          >
            <div>45 + 25 + 5 + 2.5 / side</div>
            <div style={{ color: '#FFD60A', fontWeight: 700 }}>jacked.coach</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )

  response.headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800')
  return response
}
