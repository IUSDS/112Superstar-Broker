import { useState } from 'react'
import { ClosingCta } from '../components/sections/ClosingCta.jsx'
import { SubHero } from '../components/sections/Hero.jsx'
import { Picture } from '../components/media/Picture.jsx'
import { Arrow } from '../components/ui/Arrow.jsx'
import { Dialog } from '../components/ui/Dialog.jsx'
import { SectionHead } from '../components/ui/SectionHead.jsx'
import { SIZES } from '../data/images.js'
import { GALLERY_GROUPS, GALLERY_PHOTOS } from '../data/gallery.js'
import { cn } from '../lib/cn.js'

const PAGE_SIZE = 12

const matches = (photo, filter) =>
  filter === 'all' || (filter.startsWith('room:') ? photo.room === filter.slice(5) : photo.category === filter)

/** The interior room filters show when "Interior" or one of its rooms is selected. */
const activeGroup = (filter) => {
  const interior = GALLERY_GROUPS.find((group) => group.category === 'interior')
  const inInterior = filter === 'interior' || interior.rooms.some((room) => filter === `room:${room.id}`)
  return inInterior ? 'interior' : 'exterior'
}

/** Room buttons only appear for rooms that have at least one photograph. */
const hasPhotos = (roomId) => GALLERY_PHOTOS.some((photo) => photo.room === roomId)

function FilterButton({ value, current, onSelect, children }) {
  return (
    <button type="button" aria-pressed={current === value} onClick={() => onSelect(value)}>
      {children}
    </button>
  )
}

export default function GalleryPage() {
  const [filter, setFilter] = useState('exterior')
  const [shown, setShown] = useState(PAGE_SIZE)
  const [viewing, setViewing] = useState(null)

  const select = (value) => {
    setFilter(value)
    setShown(PAGE_SIZE)
  }

  const matching = GALLERY_PHOTOS.filter((photo) => matches(photo, filter))
  const visible = new Set(matching.slice(0, shown))
  const group = activeGroup(filter)

  return (
    <>
      <SubHero
        alt="Aerial view on turquoise water with guests on the bow"
        eyebrow="GALLERY"
        title={
          <>
            Every angle
            <br />
            of Superstar.
          </>
        }
        lead="Exterior and interior photography of M/Y Superstar, organized by deck area and room. "
        action={
          <a className="button" href="#photo-gallery">
            Explore photography
            <Arrow />
          </a>
        }
      />

      <section className="section" id="photo-gallery">
        <SectionHead
          eyebrow="ABOARD M/Y SUPERSTAR"
          title={
            <>
              Every space.
              <br />
              In perspective.
            </>
          }
        />
        <div className="gallery-filter-row">
          <div className="filters" role="group" aria-label="Filter yacht photographs">
            {GALLERY_GROUPS.map(({ category, label }) => (
              <FilterButton key={category} value={category} current={filter} onSelect={select}>
                {label}
              </FilterButton>
            ))}
          </div>
          {GALLERY_GROUPS.map(({ category, heading, groupLabel, rooms }) => (
            <div key={category} hidden={group !== category}>
              <div className="filter-heading">{heading}</div>
              <div className="filters room-filters" role="group" aria-label={groupLabel}>
                {rooms.filter((room) => hasPhotos(room.id)).map((room) => (
                  <FilterButton key={room.id} value={`room:${room.id}`} current={filter} onSelect={select}>
                    {room.label}
                  </FilterButton>
                ))}
              </div>
            </div>
          ))}
          <p id="photo-count" aria-live="polite">
            Showing {Math.min(shown, matching.length)} of {matching.length} photos
          </p>
        </div>

        <div className="photo-grid">
          {GALLERY_PHOTOS.map((photo) => (
            <button
              key={photo.image}
              type="button"
              className={cn('grid-photo', photo.kingLayout && 'king-layout')}
              hidden={!visible.has(photo)}
              aria-label={`Enlarge: ${photo.caption}`}
              onClick={() => setViewing(photo)}
            >
              <Picture image={photo.image} alt={photo.alt} sizes={SIZES.galleryGrid} />
              <span className="gallery-caption">{photo.caption}</span>
            </button>
          ))}
        </div>

        <div className="load-more-wrap">
          <button
            className="button"
            id="load-photos"
            type="button"
            hidden={matching.length <= shown}
            onClick={() => setShown((count) => count + PAGE_SIZE)}
          >
            Load more photographs
            <Arrow />
          </button>
        </div>
      </section>

      <ClosingCta image="yacht-f117c2d954f6" alt="Aerial view on turquoise water with guests on the bow" />

      <Dialog
        id="lightbox"
        className={cn('lightbox', viewing?.kingLayout && 'king-layout')}
        label="Yacht photo viewer"
        closeLabel="Close photo"
        open={viewing !== null}
        onClose={() => setViewing(null)}
      >
        {viewing && <Picture image={viewing.image} alt={viewing.alt} sizes={SIZES.lightbox} eager />}
        <p>{viewing ? (viewing.lightboxCaption ?? viewing.caption) : ''}</p>
      </Dialog>
    </>
  )
}
