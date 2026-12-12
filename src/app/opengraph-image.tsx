import { ImageResponse } from 'next/og';

export const alt = 'MindLarp — Larp 1 & Larp 1 Coder';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#000000',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 30, letterSpacing: 8, color: '#9a9a9a' }}>
          MINDLARP
        </div>
        <div style={{ display: 'flex', fontSize: 88, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>
          Larp 1 & Larp 1 Coder
        </div>
        <div style={{ display: 'flex', fontSize: 34, color: '#d8f36a', marginTop: 32 }}>
          Frontier reasoning and repository-scale engineering — in chat and via API.
        </div>
      </div>
    ),
    size,
  );
}
