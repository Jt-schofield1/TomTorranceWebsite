import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { business, EXPERIENCE } from '../../lib/site'

// Default social / link-preview image (1200x630), rendered once at build time.
// Used as og:image and twitter:image on every page that has no image of its own.
export const dynamic = 'force-static'

export async function GET() {
  const logo = await readFile(join(process.cwd(), 'public', 'TTlogo.png'))
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, background: 'linear-gradient(135deg, #0A1F44 0%, #003E7A 100%)', color: 'white', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          <div style={{ display: 'flex', background: 'white', borderRadius: 16, padding: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img, not next/image */}
            <img src={logoSrc} width={216} height={121} alt="" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 56, fontWeight: 700 }}>{business.name}</div>
            <div style={{ display: 'flex', fontSize: 30, color: '#BFD7F5' }}>{`Family & veteran owned · ${EXPERIENCE}`}</div>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 44, fontWeight: 700, lineHeight: 1.2 }}>
          Furnaces · Air Conditioning · Ductwork · Water Heaters
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 34 }}>
          <div style={{ display: 'flex' }}>Waterford &amp; Erie County, PA</div>
          <div style={{ display: 'flex', background: '#C8102E', padding: '12px 28px', borderRadius: 12, fontWeight: 700 }}>{business.phone.display}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
