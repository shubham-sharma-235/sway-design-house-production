/** SWAY Atelier centered navbar logo */
export default function Logo() {
  const file = process.env.LOGO_FILE;

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '70px',
        zIndex: 10,
      }}
    >
      <img
        src={file || '/assets/nav-logo-white.png'}
        alt="SWAY Atelier"
        style={{
          display: 'block',
          width: '66px',
          height: 'auto',
          maxHeight: '48px',
          objectFit: 'contain',
          filter: 'brightness(0)',
        }}
      />
    </div>
  );
}