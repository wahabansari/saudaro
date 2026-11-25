import { PageLoader } from '@/components/ui/PageLoader';

/** Shown while a route loads. The wrapper fades it in after 300ms so quick navigations never flash it. */
export default function Loading() {
  return (
    <div className="sa-route-loader">
      <PageLoader label="Loading" />
    </div>
  );
}
