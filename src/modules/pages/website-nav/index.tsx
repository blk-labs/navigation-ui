import WebsiteNav from '@/shared/components/website-nav';
import {
  libraryWebsiteItems,
  libraryWebsiteLogin,
  libraryWebsiteSignup,
  websitePagePath,
} from '@/shared/components/website-nav/libraryContent';

export default function WebsiteNavPage() {
  return (
    <div className="min-h-screen bg-white">
      <WebsiteNav
        items={libraryWebsiteItems}
        brandHref={websitePagePath}
        login={libraryWebsiteLogin}
        signup={libraryWebsiteSignup}
      />
    </div>
  );
}
