import Snowfall from 'react-snowfall';

// Snow falling over the banner, and a ledge of snow along its bottom edge (styled in christmas.css).
// White flakes do not show on the cream page, so the falling snow stays in the banner.
export default function ChristmasSnow() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // The canvas cannot read CSS variables, so take the color from the skin's --snow token.
  const snow = getComputedStyle(document.documentElement).getPropertyValue('--snow').trim();
  return (
    <>
      {!reducedMotion && (
        <Snowfall
          color={snow}
          snowflakeCount={140}
          radius={[0.8, 3.4]}
          speed={[0.4, 1.4]}
          wind={[-0.4, 1.2]}
          opacity={[0.5, 0.95]}
        />
      )}
      <div className="christmas-banner-snow" />
    </>
  );
}
