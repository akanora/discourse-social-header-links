import SocialIcon from "./social-icon";

const SocialHeaderLinks = <template>
  <li class="social-header-links-item">
    <div class="social-header-links">
      {{#each @links as |link|}}
        <a
          class="social-header-link social-header-link--{{link.icon}}"
          href={{link.url}}
          title={{link.name}}
          aria-label={{link.name}}
          target={{if @openInNewTab "_blank"}}
          rel={{if @openInNewTab "noopener noreferrer"}}
        >
          <SocialIcon @name={{link.icon}} />
        </a>
      {{/each}}
    </div>
  </li>
</template>;

export default SocialHeaderLinks;
