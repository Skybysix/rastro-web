import { Link, useParams } from "react-router";
import { useGetListingQuery } from "../../app/api";
import { CATEGORY_LABELS, formatPrice } from "../../app/labels";
import { Loading } from "../../components/ui/Loading";
import { OfferList } from "../offers/OfferList";
import { StatusBadge } from "./StatusBadge";
import styles from "./ListingDetailPage.module.css";

export function ListingDetailPage() {
  const { id = "" } = useParams(); // en /listings/listing-1, id vale "listing-1"
  const { data: listing, isLoading, isError } = useGetListingQuery(id);

  if (isLoading) {
    return <Loading text="Cargando anuncio..." />;
  }

  // json-server da 404 si no existe
  if (isError || !listing) {
    return (
      <>
        <p className="error">Ese anuncio no existe.</p>
        <Link to="/">Volver a los anuncios</Link>
      </>
    );
  }

  return (
    <>
      <Link to="/">← Volver a los anuncios</Link>

      <div className={styles.layout}>
        <article className={styles.main}>
          <h1>{listing.title}</h1>
          <StatusBadge status={listing.status} />
          <span className={styles.price}>{formatPrice(listing.price)}</span>
          <p>{listing.description}</p>

          <dl className={styles.facts}>
            <div>
              <dt>Categoría</dt>
              <dd>{CATEGORY_LABELS[listing.category]}</dd>
            </div>
            <div>
              <dt>Ciudad</dt>
              <dd>{listing.city}</dd>
            </div>
            <div>
              <dt>Vendedor</dt>
              <dd>{listing.seller.name}</dd>
            </div>
            <div>
              <dt>Visitas</dt>
              <dd>{listing.views}</dd>
            </div>
          </dl>
        </article>

        <aside className={styles.side}>
          {/* OfferList pide sus propios datos (GET /offers?listingId=...) */}
          <OfferList listingId={listing.id} />
        </aside>
      </div>
    </>
  );
}
