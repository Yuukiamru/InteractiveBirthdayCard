import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { assetRoot, getLayers, sheetImage, sprites, type Layer, type Stage } from './artwork'

const message = [
  'Waktu boleh saja terus beranjak, merenggut angka demi angka dalam usiamu, semesta lebih tahu bagaimana perjuanganmu, air mata pun mengerti seberapa berat dan seberapa bahagia dirimu, engkau adalah penulis yang mahir dalam perjalanan yang tak singkat ini, tak semua orang tahu berapa kali dirimu harus merangkai ulang hatimu agar tetap utuh hingga hari ini.',
  'Selamat membuka lembaran baru. Angka usiamu memang bertambah, namun ketangguhanmu dalam melewati badai jauh lebih layak dirayakan, semoga harapanmu pada tahun ini perlahan menemukan jalannya menuju nyata, dan semesta senantiasa menghadiahkan ketenangan di setiap langkahmu.',
  'Tetap bertahan hidup demi hal-hal kecil yang menimbulkan senyum pada dirimu.',
]

const mask = (file: string) => `url("${assetRoot}${file}")`

function ArtImage({ sprite, fallback }: { sprite: Layer['sprite']; fallback?: string }) {
  const [failed, setFailed] = useState(false)
  const clipping = sprite.clip ? {
    maskImage: mask(sprite.clip),
    maskSize: '71.84% 46.83%',
    maskPosition: '50.55% 74.20%',
    maskRepeat: 'no-repeat',
  } : undefined
  const picture: CSSProperties = {
    inset: sprite.inset ?? 0,
    maskImage: sprite.mask && mask(sprite.mask),
    maskMode: 'luminance',
    maskSize: '100% 100%',
    maskRepeat: 'no-repeat',
  }

  return failed ? (fallback && <span className="absolute inset-0 grid place-items-center text-center font-serif text-[#fff0dc]">{fallback}</span>) : (
    <div className="absolute inset-0 grid place-items-center" style={clipping}>
      <div className="relative overflow-hidden" style={{
        width: sprite.innerSize ? `${sprite.innerSize[0] / 487.586 * 100}%` : '100%',
        height: sprite.innerSize ? `${sprite.innerSize[1] / 453.061 * 100}%` : '100%',
        rotate: sprite.rotation ? `${sprite.rotation}deg` : undefined,
      }}>
        <div className="absolute" style={picture}>
          <img className="block size-full max-w-none" src={`${assetRoot}${sprite.image}`} alt="" draggable={false}
            onError={() => setFailed(true)} />
        </div>
      </div>
    </div>
  )
}

const fallbacks: Record<string, string> = {
  banner: 'Happy Birthday',
  envelope: 'Birthday envelope',
  photo: 'Birthday photo',
}

function Collage({ stage }: { stage: Stage }) {
  const duration = stage === 'lift' || stage === 'return' ? '599ms' : '300ms'
  const easing = stage === 'letter' ? 'cubic-bezier(.7,-.4,.4,1.4)' :
    stage === 'envelope' ? 'ease-in-out' : 'cubic-bezier(.24,1.22,.46,1)'

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 isolate aspect-[1920/3240] overflow-clip">
      {getLayers(stage).map(({ key, sprite, box: [x, y, w, h], opacity, depth }) => (
        <div key={key} className="absolute motion-safe:transition-[left,top,width,height,opacity]"
          style={{ left: `${x / 19.2}%`, top: `${y / 32.4}%`, width: `${w / 19.2}%`, height: `${h / 32.4}%`,
            opacity, zIndex: depth, transitionDuration: duration, transitionTimingFunction: easing }}>
          <ArtImage sprite={sprite} fallback={fallbacks[key]} />
        </div>
      ))}
    </div>
  )
}

function Letter({ headingRef, onNext }: { headingRef: React.Ref<HTMLHeadingElement>; onNext: () => void }) {
  return (
    <article id="birthday-letter" aria-labelledby="letter-title"
      className="relative z-10 mx-auto grid w-[max(42.5%,min(15rem,90%))] gap-3 bg-[#eee0c6] bg-center bg-no-repeat px-[clamp(12px,2.7cqw,20px)] pt-2 pb-3 text-[#301719] motion-safe:animate-[appear_300ms_ease-in-out]"
      style={{ backgroundImage: mask(sheetImage), backgroundSize: '136% 132%' }}>
      <div className="text-center">
        <h2 ref={headingRef} tabIndex={-1} id="letter-title"
          className="font-['Bodoni_Moda',Georgia,serif] text-[clamp(23px,5.1cqw,38px)] leading-none whitespace-nowrap italic focus-visible:outline-2 focus-visible:outline-offset-4">
          Happiness Day
        </h2>
        <img alt="" className="mx-auto -mt-1 block w-[63%]" src={`${assetRoot}c898231645c5eb44.svg`}
          onError={(event) => { event.currentTarget.hidden = true }} />
      </div>
      <div lang="id" className="grid gap-2.5 font-['Outfit',sans-serif] text-sm leading-snug font-normal">
        {message.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p>-Ucup</p>
      </div>
      <button type="button" onClick={onNext}
        className="mx-auto min-h-11 min-w-24 cursor-pointer rounded-full border border-[#6b423d] bg-[#fff9ee] px-6 font-['Outfit',sans-serif] text-sm font-bold transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(.7,-.4,.4,1.4)] hover:bg-white hover:shadow-[0_0_18px_#fff9ee] motion-safe:hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4">
        Next
      </button>
    </article>
  )
}

function ThankYou({ headingRef, onReplay }: { headingRef: React.Ref<HTMLHeadingElement>; onReplay: () => void }) {
  return (
    <section aria-labelledby="thank-you-title" className="relative grid min-h-dvh place-items-center overflow-clip motion-safe:animate-[appear_300ms_ease-in-out]">
      <h1 ref={headingRef} tabIndex={-1} id="thank-you-title" className="sr-only">Thank you!</h1>
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 aspect-video w-[min(max(640px,100vw),177.78svh)] max-w-[1920px] -translate-1/2">
        <div className="absolute inset-[11.02%_29.51%_11.1%_29.48%]">
          <ArtImage sprite={sprites.thanks} fallback="Thank you!" />
        </div>
        <div className="absolute top-[67.87%] bottom-[.37%] left-[-18.18%] w-[18.23%] motion-safe:animate-[cross_10s_linear_800ms_forwards]">
          <ArtImage sprite={sprites.crossing} />
        </div>
      </div>
      <button type="button" onClick={onReplay}
        className="absolute bottom-[8%] z-10 min-h-11 rounded-full border border-[#fff0dc]/60 px-6 font-['Outfit',sans-serif] text-sm tracking-wide transition-colors hover:bg-[#fff0dc]/10 focus-visible:outline-2 focus-visible:outline-offset-4">
        Replay
      </button>
    </section>
  )
}

export default function App() {
  const [stage, setStage] = useState<Stage | 'thanks'>('envelope')
  const letterHeading = useRef<HTMLHeadingElement>(null)
  const thankYouHeading = useRef<HTMLHeadingElement>(null)
  const envelopeButton = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    if (stage === 'lift' || stage === 'return') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const timer = window.setTimeout(() => setStage(stage === 'lift' ? 'letter' : 'envelope'), reduced ? 0 : 899)
      return () => window.clearTimeout(timer)
    }
    if (stage === 'letter') letterHeading.current?.focus({ preventScroll: true })
    if (stage === 'thanks') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      thankYouHeading.current?.focus({ preventScroll: true })
    }
    if (stage === 'envelope' && restoreFocus.current) {
      restoreFocus.current = false
      envelopeButton.current?.focus({ preventScroll: true })
    }
  }, [stage])

  return (
    <main className="min-h-dvh overflow-x-clip bg-[#301719] text-[#fff0dc]">
      {stage === 'thanks' ? <ThankYou headingRef={thankYouHeading} onReplay={() => setStage('envelope')} /> : (
        <section aria-labelledby="birthday-title"
          className="relative mx-auto min-h-[max(100svh,118vw)] w-full overflow-clip sm:min-h-dvh sm:max-w-[min(720px,74svh)] [container-type:inline-size]">
          <h1 id="birthday-title" className="sr-only">Happy Birthday</h1>
          <Collage stage={stage} />
          {(stage === 'envelope' || stage === 'lift') && (
            <button ref={envelopeButton} type="button" disabled={stage === 'lift'} aria-label="Open the birthday envelope"
              onClick={() => setStage('lift')}
              className="absolute inset-x-[27%] top-[59.1cqw] z-10 flex h-[57cqw] min-h-11 cursor-pointer items-end justify-center rounded-lg pb-1 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-default">
              <span className={stage === 'envelope' ? "font-['Outfit',sans-serif] text-sm tracking-[.13em]" : 'invisible'}>Tap to open</span>
            </button>
          )}
          {stage === 'letter' && (
            <>
              <button type="button" aria-label="Put the letter back in the envelope" onClick={() => {
                restoreFocus.current = true
                setStage('return')
                window.scrollTo({ top: 0, behavior: 'instant' })
              }} className="absolute top-[59.1cqw] right-[27%] left-[27%] z-10 h-[48cqw] min-h-11 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4" />
              <div className="pt-[125cqw] pb-10">
                <Letter headingRef={letterHeading} onNext={() => setStage('thanks')} />
              </div>
            </>
          )}
        </section>
      )}
    </main>
  )
}
