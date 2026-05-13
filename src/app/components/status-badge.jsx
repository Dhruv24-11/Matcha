export default function StatusBadge({ status }) {
  const styles = {
    LIVE: {
      bg: '#f0fdf4',
      text: '#3d6b45',
      border: '#bbf7d0',
    },
    DRAFT: {
      bg: '#fafafa',
      text: '#6b7280',
      border: '#e5e7eb',
    },
    CLOSED: {
      bg: '#1c1c1e',
      text: '#9ca3af',
      border: '#2a2d38',
    },
    active: {
      bg: '#f0fdf4',
      text: '#3d6b45',
      border: '#bbf7d0',
    },
  };

  const style = styles[status] || styles.DRAFT;

  return (
    <span
      className="px-3 py-1 rounded uppercase"
      style={{
        backgroundColor: style.bg,
        color: style.text,
        border: `1px solid ${style.border}`,
        fontFamily: 'DM Mono, monospace',
        fontSize: '0.625rem',
        letterSpacing: '0.1em',
        fontWeight: 500,
      }}
    >
      {status}
    </span>
  );
}
