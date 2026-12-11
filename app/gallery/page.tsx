import Image from 'next/image';
import Link from 'next/link';
import exteriorPhoto from '../../images/optimized/galerie_außen.webp';
import exteriorLightsPhoto from '../../images/optimized/galerie_außenlicht.webp';
import interiorOnePhoto from '../../images/optimized/galerie_innen1.webp';
import interiorTwoPhoto from '../../images/optimized/galerie_innen2.webp';
import interiorLightsPhoto from '../../images/optimized/galerie_wagen_innenraum.webp';
import trailerPhoto from '../../images/optimized/galerie_titel.webp';
import washAreaPhoto from '../../images/optimized/galerie_waschbecken.webp';
import christmasPhoto from '../../images/optimized/galerie_weihnachten.webp';
import eventPhoto from '../../images/optimized/biertrailer.webp';
import mulledWinePhoto from '../../images/optimized/galerie_gluehwein_weihnachtsfeier.webp';

export const metadata = {
  title: 'Galerie',
  description: 'Einblicke in den Biertrailer, Ausschankbereich und Ausstattung bei Veranstaltungen.',
};

const photos = [
  {
    src: trailerPhoto,
    alt: 'Seitenansicht des BB’s Biertrailers',
    caption: 'Der Biertrailer von außen',
  },
  {
    src: exteriorPhoto,
    alt: 'Der Biertrailer bei einer Abendveranstaltung',
    caption: 'Der Trailer im Abendlicht',
  },
  {
    src: exteriorLightsPhoto,
    alt: 'Beleuchteter Ausschankbereich am Abend',
    caption: 'Licht an, Fest beginnt',
  },
  {
    src: interiorOnePhoto,
    alt: 'Blick auf Zapfanlage und Gläser im Ausschankwagen',
    caption: 'Ein Blick in den Ausschank',
  },
  {
    src: interiorTwoPhoto,
    alt: 'Zapfhähne, Gläser und Theke im Biertrailer',
    caption: 'Bereit für den Ausschank',
  },
  {
    src: interiorLightsPhoto,
    alt: 'Getränke und Beleuchtung im Inneren des Biertrailers',
    caption: 'Stimmung am Abend',
  },
  {
    src: washAreaPhoto,
    alt: 'Spül- und Waschbereich im Biertrailer',
    caption: 'Praktisch ausgestattet',
  },
  {
    src: eventPhoto,
    alt: 'BB’s Biertrailer bei einem Abend-Event',
    caption: 'Der mobile Treffpunkt für dein Event',
  },
  {
    src: christmasPhoto,
    alt: 'Weihnachtlich dekorierter Biertrailer bei einer Veranstaltung',
    caption: 'Auch bei besonderen Anlässen dabei',
  },
  {
    src: mulledWinePhoto,
    alt: 'Glühweinkocher bei einer Weihnachtsfeier',
    caption: 'Glühwein bei der Weihnachtsfeier',
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">Einblicke</span>
          <h1>Der Biertrailer in Aktion</h1>
          <p>Entdecke den Biertrailer von außen, den Ausschankbereich und die Ausstattung für dein Event.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {photos.map((photo, index) => (
              <figure className="gallery-card" key={photo.caption}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={index === 0}
                  quality={80}
                  sizes="(max-width: 560px) 100vw, (max-width: 980px) 50vw, 33vw"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="button-row" style={{ justifyContent: 'center', marginTop: 28 }}>
            <Link className="button button-light" href="https://www.instagram.com/bb_biertrailer" target="_blank" rel="noreferrer">
              BB&apos;s auf Instagram ansehen <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
