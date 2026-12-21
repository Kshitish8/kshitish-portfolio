import { PROFILE } from "../data";

export default function ProfilePhoto() {
  return (
    <figure className="photo">
      <div className="photo__frame">
        <img
          src="/images/profile.webp"
          alt={PROFILE.alt}
          width="800"
          height="1000"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="note note--photo" aria-hidden="true">
        {PROFILE.photoNote}
      </figcaption>
    </figure>
  );
}
