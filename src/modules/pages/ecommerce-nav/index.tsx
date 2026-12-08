import EcommerceNav from '@/shared/components/ecommerce-nav';
import {
  ecommercePagePath,
  libraryAccountHref,
  libraryBreadcrumbs,
  libraryCartHref,
  libraryCategories,
  libraryHelpHref,
} from '@/shared/components/ecommerce-nav/libraryContent';

export default function EcommerceNavPage() {
  return (
    <div className="min-h-screen bg-[#ebedf3]">
      <EcommerceNav
        brandHref={ecommercePagePath}
        categories={libraryCategories}
        breadcrumbs={libraryBreadcrumbs}
        accountHref={libraryAccountHref}
        helpHref={libraryHelpHref}
        cartHref={libraryCartHref}
      />
    </div>
  );
}
