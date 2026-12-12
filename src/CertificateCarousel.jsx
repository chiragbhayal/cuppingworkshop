import WorkshopGallery from './WorkshopGallery.jsx';
import './certificate-carousel.css';

export default function CertificateCarousel({ photos }) {
  return <WorkshopGallery photos={photos} variant="certificate" />;
}
