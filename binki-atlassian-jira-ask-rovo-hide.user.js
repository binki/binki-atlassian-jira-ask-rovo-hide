// ==UserScript==
// @name binki-atlassian-jira-ask-rovo-hide
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-atlassian-jira-ask-rovo-hide
// @match https://*.atlassian.net/*
// ==/UserScript==

(async () => {
  const style = document.createElement('style');
  style.textContent = `/* This is the button which appears in the top navigation. */
  span[data-testid='atlassian-navigation.ui.conversation-assistant.app-navigation-ai-mate'],
  /* This is the button which appears in rich text editors. */
  div:has(> div > div > div > div > button[data-testid='editor-toolbar__ask-rovo']) {
    display: none;
  }
  `;
  document.head.append(style);
})();
