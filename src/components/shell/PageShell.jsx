import { cn } from '../../lib/cn.js'

/**
 * Route-level loading shell, shown while a page's code chunk downloads during
 * client-side navigation. It mirrors the page's layout (hero, heading, cards) so
 * nothing jumps when the real page arrives, and fades in after 150 ms so quick
 * loads never flash it. Built with Tailwind utilities on the design tokens.
 */
function Bone({ className, dark = false }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-md',
        dark ? 'bg-white/12' : 'bg-shell',
        'before:absolute before:inset-0 before:animate-shimmer before:bg-linear-to-r before:from-transparent before:to-transparent',
        dark ? 'before:via-white/10' : 'before:via-white/60',
        className,
      )}
    />
  )
}

function HeroShell({ tall }) {
  return (
    <div
      className={cn(
        'relative bg-navy',
        tall ? 'h-svh min-h-[750px]' : 'h-[min(78svh,760px)] min-h-[600px] max-[760px]:min-h-[610px]',
      )}
    >
      <div className="absolute inset-x-[4.7%] bottom-[58px] flex flex-col gap-5 max-[760px]:inset-x-[6%] max-[760px]:bottom-[46px]">
        <Bone dark className="h-3 w-36" />
        <Bone dark className="h-[clamp(40px,5vw,72px)] w-[min(720px,85%)]" />
        <Bone dark className="h-[clamp(40px,5vw,72px)] w-[min(520px,65%)]" />
        <Bone dark className="mt-4 h-12 w-56" />
      </div>
    </div>
  )
}

function SectionShell() {
  return (
    <div className="px-[4.7%] py-[clamp(72px,7vw,104px)] max-[760px]:px-[6%]">
      <Bone className="mb-6 h-3 w-40" />
      <Bone className="mb-3 h-[clamp(36px,4vw,56px)] w-[min(560px,85%)]" />
      <Bone className="h-[clamp(36px,4vw,56px)] w-[min(400px,65%)]" />
      <div className="mt-12 grid gap-6 min-[761px]:grid-cols-2 min-[1001px]:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-4">
            <Bone className="h-[300px] rounded-xl" />
            <Bone className="h-7 w-3/4" />
            <Bone className="h-4 w-full" />
            <Bone className="h-4 w-5/6" />
          </div>
        ))}
      </div>
    </div>
  )
}

function LegalShell() {
  return (
    <div className="min-h-[70svh] px-[4.7%] pt-[190px] pb-[110px] max-[760px]:px-[6%]">
      <div className="flex max-w-[800px] flex-col gap-5">
        <Bone className="h-3 w-24" />
        <Bone className="h-[clamp(36px,4.1vw,62px)] w-[min(520px,90%)]" />
        <Bone className="h-4 w-full" />
        <Bone className="h-4 w-11/12" />
        <Bone className="h-4 w-2/3" />
        <Bone className="mt-4 h-12 w-60" />
      </div>
    </div>
  )
}

export function PageShell({ variant = 'subpage' }) {
  return (
    <div className="animate-shell-in" role="status" aria-busy="true" aria-label="Loading page">
      {variant === 'legal' ? (
        <LegalShell />
      ) : (
        <>
          <HeroShell tall={variant === 'home'} />
          <SectionShell />
        </>
      )}
    </div>
  )
}
