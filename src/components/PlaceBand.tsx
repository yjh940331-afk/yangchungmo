import { place } from '../data/siteContent'

/** 남원 풍경 밴드 — 전면 사진 + 캡션 */
export default function PlaceBand() {
  return (
    <figure className="place-band">
      <img src={place.image} alt={place.alt} loading="lazy" />
      <figcaption className="place-caption">
        <div className="container">
          <strong>{place.caption}</strong>
          <span>{place.description}</span>
        </div>
      </figcaption>
    </figure>
  )
}
