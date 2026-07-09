import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

type Props = {
  className?: string;
};

export function AppStoreButtons({ className = "le-home-store-row" }: Props) {
  return (
    <div className={className}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="le-store-btn"
      >
        <img src="/images/store/app-store.png" alt="Download on the App Store" />
      </a>
      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="le-store-btn"
      >
        <img src="/images/store/google-play.png" alt="Get it on Google Play" />
      </a>
    </div>
  );
}
