const PlaceholderPage = ({ name }) => (
  <div style={{
    minHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    paddingTop: '100px',
  }}>
    <div style={{
      fontFamily: 'Syne, sans-serif',
      fontSize: 'clamp(48px, 10vw, 96px)',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color: 'rgba(240,237,232,0.06)',
      lineHeight: 1,
    }}>
      {name}
    </div>
    <div style={{
      fontFamily: 'Syne, sans-serif',
      fontSize: '14px',
      fontWeight: 600,
      letterSpacing: '0.15em',
      textTransform: 'uppercase',
      color: 'rgba(212,168,67,0.6)',
    }}>
      Coming Soon
    </div>
  </div>
)

export const AboutPage = () => <PlaceholderPage name="About" />
export const ServicesPage = () => <PlaceholderPage name="Services" />
export const PortfolioPage = () => <PlaceholderPage name="Portfolio" />
export const ContactPage = () => <PlaceholderPage name="Contact" />
