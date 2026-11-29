import { useId } from 'react'

const petalAngles = [0, 45, 90, 135, 180, 225, 270, 315]

export default function LumitudyFlower() {
  const id = useId()
  const petal = id + '-petal'
  const seaglass = id + '-seaglass'
  const shine = id + '-shine'
  const ring = id + '-ring'
  const gold = id + '-gold'

  // The adjacent wordmark provides the accessible brand name.
  return <svg className="lumitudy-flower" viewBox="82 82 236 236" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id={seaglass} cx=".40" cy=".06" r=".97">
        <stop stopColor="#DEF1A5" />
        <stop offset=".33" stopColor="#C5E984" />
        <stop offset=".72" stopColor="#A7D769" />
        <stop offset="1" stopColor="#80B85C" />
      </radialGradient>
      <linearGradient id={shine} x1="0" y1="0" x2=".4" y2="1">
        <stop stopColor="#FFFFF0" stopOpacity=".77" />
        <stop offset="1" stopColor="#FFFFF0" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={ring} x1=".1" y1="0" x2=".9" y2="1">
        <stop stopColor="#67AFA0" />
        <stop offset=".63" stopColor="#32897E" />
        <stop offset="1" stopColor="#28766E" />
      </linearGradient>
      <radialGradient id={gold} cx=".34" cy=".19" r=".91">
        <stop stopColor="#FFF2B8" />
        <stop offset=".42" stopColor="#F9D883" />
        <stop offset="1" stopColor="#E8B65D" />
      </radialGradient>
      <g id={petal}>
        <path className="lumitudy-flower-petal" d="M190 173 C188 168 185.2 164 182.6 158 C180 152 174.5 140 174.5 125 V121 A25.5 25.5 0 0 1 225.5 121 V125 C225.5 140 220 152 217.4 158 C214.8 164 212 168 210 173 Z" fill={`url(#${seaglass})`} strokeWidth="5.65" strokeLinejoin="round" />
        <path className="lumitudy-flower-highlight" d="M181 120 C183 109 190 102 200 102 C210 102 217 109 219 120 C213 113 207 110 200 110 C193 110 187 113 181 120 Z" fill={`url(#${shine})`} />
      </g>
    </defs>
    {petalAngles.map(angle => <use key={angle} href={`#${petal}`} transform={`rotate(${angle} 200 200)`} />)}
    <circle className="lumitudy-flower-hub" cx="200" cy="200" r="42" fill={`url(#${ring})`} />
    <circle className="lumitudy-flower-center" cx="200" cy="200" r="28.6" fill={`url(#${gold})`} stroke="#205F59" strokeWidth="5.2" />
    <path className="lumitudy-flower-highlight" d="M182 193c5-11 19-16 30-9 1 1 1 3-1 3-12-2-20 1-26 7-1 1-3 1-3-1Z" fill="#FFF3BF" opacity=".62" />
  </svg>
}
