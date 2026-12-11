import Image, { type StaticImageData } from "next/image"

type AuthShellProps = {
  image: StaticImageData
  imageAlt: string
  title: string
  description: string
  children: React.ReactNode
}

export function AuthShell({
  image,
  imageAlt,
  title,
  description,
  children,
}: AuthShellProps) {
  return (
    <section className="relative isolate overflow-hidden lg:grid lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-2">
      <div className="absolute inset-0 lg:relative lg:inset-auto lg:h-full">
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-black/85 via-black/60 to-black/55 lg:bg-linear-to-t lg:from-black/85 lg:via-black/35 lg:to-black/15"
          aria-hidden="true"
        />

        <div className="relative z-10 hidden h-full flex-col justify-end p-10 lg:flex xl:p-14">
          <p className="text-[10px] font-semibold tracking-[0.24em] text-white/75 uppercase">
            Beardoo
          </p>
          <h2 className="mt-2 max-w-76 font-display text-[32px] leading-[1.15] font-semibold tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-2.5 max-w-88 text-sm leading-relaxed text-white/75">
            {description}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex min-h-[calc(100svh-4rem)] items-center justify-center px-4 py-8 sm:px-6 sm:py-10 lg:min-h-0 lg:py-6">
        <div className="auth-form-on-image w-full max-w-110">{children}</div>
      </div>
    </section>
  )
}
