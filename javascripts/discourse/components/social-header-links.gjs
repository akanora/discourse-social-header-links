import SocialIcon from "./social-icon";

const SocialHeaderLinks = <template>
  <li class="social-header-links-item">
    <div class="social-header-links">
      {{#each @links as |link|}}
        <a
          class="social-header-link social-header-link--{{link.icon}} social-header-link--show-{{link.showOn}}"
          href={{link.url}}
          title={{link.name}}
          aria-label={{link.name}}
          target={{if link.openInNewTab "_blank"}}
          rel={{if link.openInNewTab "noopener noreferrer"}}
        >
          {{#if link.customIconUrl}}
            <img
              class="social-header-icon social-header-icon--custom"
              src={{link.customIconUrl}}
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
          {{else}}
            <SocialIcon @name={{link.icon}} />
          {{/if}}
        </a>
      {{/each}}
    </div>
  </li>
</template>;

export default SocialHeaderLinks;
