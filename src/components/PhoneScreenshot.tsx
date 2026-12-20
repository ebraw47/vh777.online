import Image from "next/image";

type PhoneScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  caption?: boolean;
};

export default function PhoneScreenshot({
  src,
  alt,
  title,
  width,
  height,
  priority = false,
  className = "",
  caption = false,
}: PhoneScreenshotProps) {
  return (
    <figure className={`mx-auto w-full max-w-[200px] sm:max-w-[220px] ${className}`}>
      <div className="phone-frame">
        <div aria-hidden="true" className="phone-frame__notch" />
        <div className="phone-frame__screen">
          <Image
            src={src}
            alt={alt}
            title={title}
            width={width}
            height={height}
            className="h-auto w-full object-cover object-top"
            priority={priority}
            sizes="(max-width: 640px) 200px, 220px"
          />
        </div>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm font-semibold text-ink">
          {title}
        </figcaption>
      ) : (
        <figcaption className="sr-only">{title}</figcaption>
      )}
    </figure>
  );
}
