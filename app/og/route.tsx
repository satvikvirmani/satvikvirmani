import { ImageResponse } from 'next/og'

export function GET(request: Request) {
  const url = new URL(request.url)
  const title = url.searchParams.get('title') || 'Satvik Virmani'

  return new ImageResponse(
    (
      <div tw="flex flex-col w-full h-full justify-between p-16" style={{ background: '#F2EDE4', color: '#0A0A0A' }}>
        <div tw="flex text-2xl" style={{ fontFamily: 'monospace' }}>⚡ SATVIK VIRMANI</div>
        <div
          tw="flex text-7xl font-bold p-10"
          style={{ border: '8px solid #0A0A0A', boxShadow: '16px 16px 0 #0A0A0A', background: '#D4FF3A', lineHeight: 1.05 }}
        >
          {title}
        </div>
        <div tw="flex text-2xl" style={{ fontFamily: 'monospace' }}>Mostly engineer. Sometimes writer. Always curious.</div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
