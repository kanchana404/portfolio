import Image from "next/image";
import ink from "./ink-motion.module.css";

// Shared by the eight decorative covers. Keep the definitions outside any
// hidden card so that patterns and filters stay available when the grid changes.
export function ProjectArtDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute overflow-hidden text-foreground">
      <defs>
        <pattern id="project-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(31)">
          <path d="M0 0V7" stroke="currentColor" strokeWidth="2.1"/>
        </pattern>
        <pattern id="project-scribble" width="13" height="13" patternUnits="userSpaceOnUse">
          <path d="M-1 6 L6 -1 M1 13L13 1 M7 14L14 7" stroke="currentColor" strokeWidth="1.8" fill="none"/>
        </pattern>
        <pattern id="project-half" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.35" fill="currentColor"/><circle cx="6.5" cy="6.5" r="1.35" fill="currentColor"/>
        </pattern>
        <filter id="project-pencil" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".048" numOctaves="2" seed="54" result="roughen"/>
          <feDisplacementMap in="SourceGraphic" in2="roughen" scale="2.7" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <path id="project-star" d="M0 -17 5 -6 17 -5 8 4 10 16 0 10 -11 16 -8 4 -17 -5 -5 -6Z"/>
        <path id="project-flash" d="M0 -26Q3 -4 19 0Q3 2 0 25Q-3 3 -19 0Q-3 -4 0 -26Z"/>
        <path id="project-swipe" d="M0 6 34 3 139 4 162 1 223 3 343 1 340 9 346 10 336 35 339 38 332 50 250 52 178 48 63 53 9 50 4 53 6 39 1 42 6 27 2 24 8 12Z"/>
        <path id="project-hood-outline" d="M121 70Q112 49 124 28Q138 6 169 4Q201 2 215 21Q231 43 220 68L272 91Q287 98 291 115L324 225Q329 239 320 251L326 265 283 279 275 258Q262 250 256 226L246 188 250 256 245 264 245 292Q172 303 97 292L97 265 89 253 95 186 79 241Q76 250 66 256L58 278 15 264 21 248Q12 238 16 225L49 113Q54 96 70 90Z"/>
        <g id="project-tailoring" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M119 66Q131 85 171 96 203 87 222 65M121 63Q100 106 97 147 95 157 96 185M220 65Q246 108 244 148L246 188M21 249L64 257M276 258L320 251M97 265Q156 276 245 264"/>
          <path d="M118 239 116 215Q135 206 138 185Q170 188 203 185 207 202 226 215L224 239Q173 244 118 239Z"/>
          <path d="M121 217Q136 208 141 191M220 218Q204 208 200 190M123 234Q170 238 219 234M68 96Q91 114 97 147M270 93Q250 105 244 148" strokeWidth="1.4"/>
          <path d="m78 136 15 35-9-6m-29 72 18-22m195-82-22 39 12-6m11 52 13 20M93 240l11 12 39 5m96-11-13 8-29 4"/>
        </g>
      </defs>
    </svg>
  );
}

const sketches = {
  shop: (
    <>
      <use href="#project-swipe" transform="translate(73 144) rotate(-9) scale(1.38 2.99)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="translate(157 45) rotate(-7 165 130) scale(.91)">
        <use href="#project-hood-outline" transform="translate(10 10)" fill="url(#project-scribble)" stroke="none"/>
        <use href="#project-hood-outline" fill="hsl(var(--muted))" strokeWidth="6"/>
        <path d="M122 65Q145 -25 220 65Q208 84 171 94 134 85 122 65Z" fill="currentColor"/>
        <path d="M139 68Q172 61 196 67L173 93Z" fill="hsl(var(--marker))"/>
        <path d="M93 178 76 240 60 256 89 146M245 172 264 234 289 253 259 137M98 252 134 269 101 267M242 235 199 266 242 260" fill="url(#project-hatch)" stroke="none"/>
        <path d="M98 266Q171 276 244 265V291Q174 302 98 291ZM20 249 65 258 57 277 16 264M277 259 320 251 326 264 284 278Z" fill="url(#project-hatch)" stroke="none"/>
        <use href="#project-tailoring" strokeWidth="4.4"/>
        <path d="M152 94Q139 145 148 158M188 95Q206 115 185 150M127 63Q141 57 169 90M207 57Q184 66 171 89" fill="none"/>
        <circle cx="148" cy="159" r="4"/><circle cx="185" cy="149" r="4"/>
      </g>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="translate(425 124) rotate(-23)">
        <path d="M-39 -40Q13 -69 29 13" fill="none" strokeWidth="4"/>
        <g className={ink.tag}>
          <path d="M0 26 24 0 49 10 57 86 0 88Z" fill="hsl(var(--marker))"/>
          <circle cx="26" cy="17" r="4" fill="currentColor"/>
          <path d="M14 67 41 43M29 68 40 58" strokeWidth="4"/>
        </g>
      </g>
      <path filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="m165 96-14-24m32 14-4-26m-30 55-28-6M475 253l21 14m-29-2 11 23" fill="none"/>
    </>
  ),
  gsap: (
    <>
      <use href="#project-swipe" transform="translate(99 154) rotate(-7) scale(1.28 2.65)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="322" cy="305" rx="141" ry="15" fill="url(#project-scribble)" stroke="none"/>
        <path d="M256 112 270 289Q313 320 371 297L393 113Z" fill="hsl(var(--muted))"/>
        <path d="m264 151 14 130Q323 303 364 282L382 148Z" stroke="none" fill="url(#project-half)"/>
        <path d="m261 150q36-11 59-2t67-1M272 279q52 23 99 0" strokeWidth="4" fill="none"/>
        <path d="M302 213 352 36 410 24" fill="none" strokeWidth="11"/>
        <path d="M302 213 352 36 410 24" fill="none" stroke="hsl(var(--muted))" strokeWidth="3"/>
        <path d="M311 125Q235 126 215 54Q293 49 311 125Z" fill="currentColor"/>
        <path d="M313 124Q270 57 298 24Q347 80 313 124Z" fill="hsl(var(--muted))"/>
        <path d="m310 120-13-62" strokeWidth="3.8"/>
        <path d="m296 112-62-48m40 32-18 1m5-14-1-12" stroke="hsl(var(--muted))" strokeWidth="3.4"/>
        <ellipse cx="324" cy="114" rx="69" ry="11" fill="none"/>
        <g transform="translate(391 123)">
          <circle r="53" fill="hsl(var(--marker))"/><circle r="43" fill="hsl(var(--marker))" strokeWidth="3"/>
          <path className={ink.citrus} d="M0 0 9-42M0 0 -21-37M0 0 -42-7M0 0 -33 27M0 0 0 43M0 0 32 27M0 0 42 -4M0 0 33-27" strokeWidth="3"/>
          <circle r="5" fill="currentColor"/>
        </g>
        <path d="m272 163 30-10 11 32-32 10Zm54 47 12-35 31 15-12 33Z" fill="hsl(var(--muted))" strokeWidth="4"/>
        <path d="M287 252Q282 219 327 218 327 247 287 252Z" fill="currentColor"/>
        <path d="M341 274Q299 262 303 237 336 238 341 274Z" fill="hsl(var(--muted))"/>
        <path d="m334 266-19-16M361 242l-2 25m-10-10v12" strokeWidth="3"/>
        <use href="#project-flash" transform="translate(188 172) scale(.78)" fill="hsl(var(--muted))"/>
        <use href="#project-flash" transform="translate(448 234) scale(.62)" fill="currentColor"/>
        <path d="M184 113 161 97m39-6-7-21M450 61l13-20m4 35 23-10" fill="none"/>
      </g>
    </>
  ),
  reviews: (
    <>
      <use href="#project-swipe" transform="translate(87 131) rotate(6) scale(1.37 2.7)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(7 377 225)">
          <path d="M300 153H465Q490 153 490 177V249Q490 269 469 269H456L462 308 410 269H292Q271 269 271 245V178Q271 153 300 153Z" fill="url(#project-hatch)" transform="translate(8 10)" stroke="none"/>
          <path d="M300 153H465Q490 153 490 177V249Q490 269 469 269H456L462 308 410 269H292Q271 269 271 245V178Q271 153 300 153Z" fill="hsl(var(--muted))"/>
          <path d="M311 207h148m-148 25 105-1" strokeWidth="6"/>
        </g>
        <g transform="rotate(-7 263 146)">
          <path d="M153 64H356Q388 64 388 95V164Q388 194 357 194H220L165 241 172 194H151Q128 194 128 163V97Q128 64 153 64Z" fill="currentColor" transform="translate(6 9)"/>
          <path d="M153 64H356Q388 64 388 95V164Q388 194 357 194H220L165 241 172 194H151Q128 194 128 163V97Q128 64 153 64Z" fill="hsl(var(--muted))"/>
          <g className={ink.stars} transform="translate(169 127) scale(1.11)" fill="hsl(var(--marker))" strokeWidth="3.4">
            <use href="#project-star"/><use href="#project-star" x="40"/><use href="#project-star" x="80"/><use href="#project-star" x="120"/><use href="#project-star" x="160"/>
          </g>
        </g>
        <path d="m424 100 31-18m-43 0 11-29m15 69 30-1m-340 99-27 10m28 13-18 21" fill="none"/>
        <path d="M311 293Q237 316 218 249M204 269 217 246 241 258" fill="none" strokeWidth="4.5"/>
      </g>
    </>
  ),
  hiring: (
    <>
      <use href="#project-swipe" transform="translate(80 148) rotate(-7) scale(1.35 2.68)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(-9 265 175)">
          <rect x="193" y="59" width="199" height="246" rx="13" fill="url(#project-scribble)" stroke="none"/>
          <rect x="177" y="43" width="199" height="246" rx="12" fill="hsl(var(--muted))"/>
          <circle cx="232" cy="111" r="34" fill="hsl(var(--marker))" strokeWidth="4"/>
          <circle cx="231" cy="100" r="12" fill="currentColor"/>
          <path d="M207 131Q223 101 255 129 231 154 207 131Z" fill="currentColor" strokeWidth="4"/>
          <path d="M287 97h61m-61 22 41 1M203 171l141 1m-140 23 138 1m-137 23h76m-74 24h108" strokeWidth="5"/>
          <path d="M292 220h46" strokeDasharray="4 7" strokeWidth="4"/>
        </g>
        <g transform="translate(380 192) rotate(-6)">
          <path d="M43 49 97 116Q106 124 118 115T118 95L60 39Z" fill="currentColor"/>
          <path d="m64 60 39 42" strokeWidth="3" stroke="hsl(var(--muted))"/>
          <circle r="78" fill="hsl(var(--marker))" strokeWidth="6"/>
          <circle r="64" fill="hsl(var(--muted))" strokeWidth="4"/>
          <path d="M-46-20Q-38-44-14-49M17 46Q39 37 46 13" fill="none" strokeWidth="3.5"/>
          <path className={ink.trace} pathLength="1" d="m-33 -2 23 23 43-46" strokeWidth="14" fill="none"/>
        </g>
        <path d="m418 87 11-31m16 49 25-17m-307 125-31 8m44 14-20 22" fill="none"/>
      </g>
    </>
  ),
  documents: (
    <>
      <use href="#project-swipe" transform="translate(90 118) rotate(-5) scale(1.38 3.2)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <g transform="rotate(-9 244 174)">
          <path d="M181 62H328V288H181Z" stroke="none" fill="url(#project-scribble)" transform="translate(-15 9)"/>
          <path d="M177 51H294L332 89V280H177Z" fill="hsl(var(--muted))"/>
          <path d="M294 51V90H332Z" fill="hsl(var(--marker))"/>
          <path d="M202 94h55m-55 29 102 1m-103 25h99m-99 27h77m-76 27h93m-93 27h56" fill="none"/>
        </g>
        <g transform="rotate(8 390 210)">
          <rect x="313" y="156" width="166" height="121" rx="14" fill="currentColor" transform="translate(6 8)"/>
          <rect x="313" y="156" width="166" height="121" rx="14" fill="hsl(var(--muted))"/>
          <path className={ink.trace} pathLength="1" d="M335 186H428" stroke="hsl(var(--marker))" strokeWidth="19"/>
          <path d="M338 183H425M338 215H453M338 239H414" fill="none"/>
        </g>
        <path d="M366 87Q415 64 432 117L414 109M432 117 443 95" fill="none"/>
        <use href="#project-flash" fill="currentColor" transform="translate(472 82) scale(.85)"/>
        <path d="M135 125 113 113m23-9-14-28m15 147-17 11"/>
      </g>
    </>
  ),
  agent: (
    <>
      <use href="#project-swipe" transform="translate(80 142) rotate(-6) scale(1.37 2.94)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M197 111C292 111 245 182 323 182M197 254C292 254 245 182 323 182M341 182H412" fill="none"/>
        <g transform="rotate(-6 179 116)">
          <rect x="125" y="54" width="108" height="106" rx="19" fill="currentColor" transform="translate(6 6)"/>
          <rect x="125" y="54" width="108" height="106" rx="19" fill="hsl(var(--muted))"/>
          <path d="M157 77H187L202 93V136H157ZM187 77V94H202M169 106H191M169 120H188" fill="none" strokeWidth="4"/>
        </g>
        <g transform="rotate(7 174 249)">
          <rect x="125" y="203" width="108" height="101" rx="20" fill="url(#project-hatch)" stroke="none" transform="translate(7 8)"/>
          <rect x="125" y="203" width="108" height="101" rx="20" fill="hsl(var(--muted))"/>
          <path d="M153 235V273C153 287 204 287 204 273V235M153 253C153 268 204 268 204 253" fill="none" strokeWidth="4"/>
          <ellipse cx="178" cy="235" rx="25" ry="10" fill="hsl(var(--marker))" strokeWidth="4"/>
        </g>
        <circle cx="322" cy="181" r="39" fill="hsl(var(--muted))"/>
        <g transform="translate(322 181)">
          <use className={ink.spark} href="#project-flash" fill="currentColor"/>
        </g>
        <path d="M411 123H517Q535 123 535 142V202Q535 220 517 220H489L451 251 454 220H411Q393 220 393 202V142Q393 123 411 123Z" fill="hsl(var(--muted))"/>
        <path d="M415 157H507M415 181H484M430 96 425 71M450 93 459 61M472 101 497 83" fill="none"/>
      </g>
    </>
  ),
  travel: (
    <>
      <use href="#project-swipe" transform="translate(75 173) rotate(-12) scale(1.39 2.39)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-21 320 180)">
        <ellipse cx="320" cy="178" rx="218" ry="103" fill="none"/>
        <ellipse cx="320" cy="178" rx="145" ry="65" fill="none"/>
        <circle cx="328" cy="188" r="73" fill="url(#project-hatch)" stroke="none"/>
        <circle cx="320" cy="178" r="73" fill="hsl(var(--marker))"/>
        <path d="M268 173Q269 142 306 127M332 230Q380 219 376 183" fill="none" strokeWidth="4"/>
        <circle cx="182" cy="154" r="21" fill="currentColor"/>
        <circle className={ink.planet} cx="462" cy="103" r="26" fill="hsl(var(--muted))"/>
        <circle cx="483" cy="246" r="42" fill="hsl(var(--muted))"/>
        <path d="M440 245Q390 267 483 260T525 241" fill="none"/>
        <path d="M475 218Q498 216 507 237" fill="none" strokeWidth="4"/>
        <use href="#project-flash" transform="translate(244 50) scale(.8)" fill="hsl(var(--muted))"/>
        <use href="#project-flash" transform="translate(381 294) scale(.65)" fill="currentColor"/>
      </g>
    </>
  ),
  editor: (
    <>
      <use href="#project-swipe" transform="translate(89 125) rotate(-4) scale(1.35 2.95)" fill="hsl(var(--marker))"/>
      <g filter="url(#project-pencil)" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-5 320 180)">
        <rect x="166" y="88" width="327" height="207" rx="16" fill="url(#project-hatch)" stroke="none"/>
        <rect x="153" y="75" width="327" height="207" rx="16" fill="hsl(var(--muted))"/>
        <path d="M176 97H453V254H176Z" fill="none" strokeWidth="4"/>
        <path d="M176 230 242 161 289 207 367 133 453 220V254H176Z" fill="hsl(var(--marker))"/>
        <path d="M176 230 242 161 289 207 318 182V254H176Z" fill="url(#project-half)" strokeWidth="2"/>
        <circle cx="213" cy="133" r="16" fill="currentColor"/>
        <path d="M318 51V309"/>
        <circle cx="318" cy="179" r="31" fill="hsl(var(--muted))"/>
        <path d="m310 168-10 11 10 11m16-22 10 11-10 11" strokeWidth="4" fill="none"/>
        <g transform="translate(464 86) scale(1.39)">
          <use className={ink.spark} href="#project-flash" fill="hsl(var(--marker))"/>
        </g>
        <path d="m495 62 17-17m-6 45 25 1M144 249l-25 11M149 270l-17 20" fill="none"/>
      </g>
    </>
  ),
};

export type Artwork = keyof typeof sketches;

export function ProjectArt({ artwork }: { artwork: Artwork }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 360"
      className="block size-full bg-muted text-foreground motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03] motion-safe:group-focus-visible:scale-[1.03]"
    >
      {sketches[artwork]}
    </svg>
  );
}

export const previews: Partial<Record<Artwork, string>> = {
  shop: "/projects/kaidenz-detail.svg",
  gsap: "/projects/velvet-pour-detail.svg",
  reviews: "/projects/reviews-detail.svg",
  hiring: "/projects/fit-for-hire-detail.svg",
};

export function ProjectPreview({ artwork }: { artwork: Artwork }) {
  const src = previews[artwork];
  if (!src) return null;
  return <Image src={src} alt="" width={640} height={360} unoptimized className="block size-full object-cover" />;
}
