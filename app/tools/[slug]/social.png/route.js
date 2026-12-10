import { ImageResponse } from 'next/og'
import { toolMap, tools } from '../../toolData.mjs'
import { toolSocialTitleSize, toolTypeLabel } from '../../toolSocial.mjs'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }))
}

export async function GET(_request, { params }) {
  const { slug } = await params
  const tool = toolMap[slug]
  if (!tool) return new Response('Not found', { status: 404 })

  const response = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#050507',
          color: '#F2F4F8',
          padding: 64,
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
            minWidth: 0,
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ color: '#FFD60A', fontSize: 34, fontWeight: 900, letterSpacing: 2 }}>SURPASS</div>
            <div style={{ width: 48, height: 2, background: '#2A2E38' }} />
            <div style={{ color: '#808A99', fontSize: 22, fontWeight: 700, letterSpacing: 1.2 }}>
              {toolTypeLabel(tool.type)}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div
              style={{
                fontSize: toolSocialTitleSize(tool.name),
                lineHeight: 0.98,
                fontWeight: 900,
                letterSpacing: -2.5,
                maxWidth: 720,
                overflowWrap: 'break-word',
              }}
            >
              {tool.name}
            </div>
            <div style={{ color: '#A8B3C2', fontSize: 27, lineHeight: 1.3, maxWidth: 680 }}>
              {tool.promise}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, fontSize: 22, fontWeight: 800 }}>
            <div style={{ color: '#050507', background: '#FFD60A', borderRadius: 10, padding: '12px 18px' }}>
              Free web tool
            </div>
            <div style={{ color: '#F2F4F8', background: '#12141A', border: '1px solid #2A2E38', borderRadius: 10, padding: '11px 18px' }}>
              No account required
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignSelf: 'center',
            marginLeft: 36,
            width: 260,
            flexShrink: 0,
            border: '1px solid #2A2E38',
            borderRadius: 22,
            background: '#12141A',
            padding: 28,
            gap: 18,
          }}
        >
          <div style={{ color: '#FFD60A', fontSize: 18, fontWeight: 800, letterSpacing: 1.2 }}>QUICK RESULT</div>
          {['Enter the set', 'See the target', 'Share the tool'].map((label, index) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38,
                  height: 38,
                  borderRadius: 38,
                  color: index === 2 ? '#050507' : '#FFD60A',
                  background: index === 2 ? '#FFD60A' : '#1A1D24',
                  fontSize: 19,
                  fontWeight: 900,
                }}
              >
                {index + 1}
              </div>
              <div style={{ color: '#F2F4F8', fontSize: 21, fontWeight: 700 }}>{label}</div>
            </div>
          ))}
          <div style={{ height: 1, background: '#2A2E38', marginTop: 4 }} />
          <div style={{ color: '#808A99', fontSize: 18 }}>jacked.coach/tools</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )

  response.headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800')
  return response
}
