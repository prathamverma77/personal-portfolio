import { ImageResponse } from 'next/og';

export const alt = 'Pratham Verma — Software Engineer Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const STACK_PILLS = ['TypeScript', 'Next.js', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis'];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090b',
          color: '#fafafa',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          position: 'relative',
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(16,185,129,0.08) 0%, transparent 45%)',
        }}
      >
        {/* Top Row: Brand & Availability Pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            <span>Pratham</span>
            <span style={{ color: '#a1a1aa' }}>.</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 9999,
              border: '1px solid #27272a',
              backgroundColor: '#18181b',
              fontSize: 18,
              fontWeight: 600,
              color: '#d4d4d8',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                backgroundColor: '#10b981',
              }}
            />
            <span>Open to Software Engineering Opportunities</span>
          </div>
        </div>

        {/* Center Content: Name, Title & Tagline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
            }}
          >
            Pratham Verma
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: '#a1a1aa',
              letterSpacing: '-0.01em',
            }}
          >
            Software Engineer — Full Stack
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: '#d4d4d8',
              marginTop: 8,
            }}
          >
            Building end-to-end web applications, backend services, real-time systems, and database-driven architectures.
          </div>
        </div>

        {/* Bottom Row: Stack Pills & Domain */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: 28,
            borderTop: '1px solid #27272a',
          }}
        >
          <div style={{ display: 'flex', gap: 12 }}>
            {STACK_PILLS.map((tech) => (
              <div
                key={tech}
                style={{
                  padding: '8px 16px',
                  borderRadius: 8,
                  border: '1px solid #27272a',
                  backgroundColor: '#18181b',
                  color: '#e4e4e7',
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: 18,
              color: '#71717a',
              fontWeight: 500,
            }}
          >
            pratham-portfolio-sooty.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
