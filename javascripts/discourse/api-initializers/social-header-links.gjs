import { apiInitializer } from "discourse/lib/api";
import SocialHeaderLinks from "../components/social-header-links";
import { normalizeSocialLinks } from "../lib/social-links";

export default apiInitializer("1.8.0", (api) => {
  if (!api.headerIcons?.add) {
    return;
  }

  const links = normalizeSocialLinks(settings.social_links);
  if (links.length === 0) {
    return;
  }

  const openInNewTab = Boolean(settings.open_in_new_tab);
  const placement =
    settings.position === "after_search"
      ? { after: "search" }
      : { before: "search" };

  api.headerIcons.add(
    "social-header-links",
    <template>
      <SocialHeaderLinks @links={{links}} @openInNewTab={{openInNewTab}} />
    </template>,
    placement
  );
});
