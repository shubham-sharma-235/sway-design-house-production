const shades = [
  ['#f4a63a', 'Turmeric', 'Loud in the sun, soft by evening.'],
  ['#b5461d', 'Brick dust', 'Goes with everything you own.'],
  ['#e08a93', 'Gulmohar', 'A pink that has been outdoors.'],
  ['#6d3a74', 'Jamun', 'Stains fingers, flatters everyone.'],
  ['#2b1431', 'Late night', 'Nearly black, until you look.'],
];

/** Strips of colour that open when hovered or focused. */
export default function Shades() {
  return (
    <ul className="shades" data-reveal="up">
      {shades.map(([hex, name, text], i) => (
        <li key={name} tabIndex={0} style={{ background: hex, color: i === 0 || i === 2 ? '#2b1431' : '#fff' }}><b>{name}</b><span>{text}</span></li>
      ))}
    </ul>
  );
}
