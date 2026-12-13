import { BRAND_SHORT, DOWNLOAD_URL } from "@/content/home";

type DownloadButtonProps = {
  className?: string;
  label?: string;
  meta?: string;
  variant?: "download" | "play";
};

export default function DownloadButton({
  className = "",
  label,
  meta,
  variant = "download",
}: DownloadButtonProps) {
  const isPlay = variant === "play";
  const title = label ?? (isPlay ? "Play Now" : "Download APK");
  const subtitle = meta ?? (isPlay ? `Open ${BRAND_SHORT}` : "Android · Free");

  return (
    <a
      href={DOWNLOAD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${
        isPlay ? "betaa-play-btn" : "betaa-download-btn"
      } group text-base md:text-lg ${className}`}
    >
      <span className="betaa-download-btn__label">
        <span className="betaa-download-btn__title">{title}</span>
        <span className="betaa-download-btn__meta">{subtitle}</span>
      </span>
      <span className="download-icon" aria-hidden="true">
        {isPlay ? (
          <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5.14v13.72L19 12 8 5.14z" />
          </svg>
        ) : (
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.4"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
        )}
      </span>
    </a>
  );
}
