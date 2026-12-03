"use client";

import { useEffect } from "react";
import { analytics } from "@/lib/analytics";

/**
 * Reports chat_open when the GoHighLevel widget is opened.
 *
 * The widget is a third-party custom element we don't control and it fires
 * no event we can bind to, so this watches the DOM for its panel appearing
 * and reports the first time per page view. Nothing is read out of the
 * conversation — only that it was opened.
 *
 * ⚠️ A2P: this observes, it never touches the widget. The chat must keep
 * working exactly as LeadConnector ships it.
 */
export default function ChatWidgetEvents() {
  useEffect(() => {
    let reported = false;
    const seen = () => {
      if (reported) return;
      reported = true;
      analytics.chatOpen();
    };

    // The widget renders into a custom element; its open panel is the only
    // thing that appears after a click, so a cheap attribute/child watch
    // is enough and costs nothing while the page sits idle.
    const observer = new MutationObserver(() => {
      const host = document.querySelector("chat-widget");
      if (!host) return;
      const open =
        host.getAttribute("is-open") === "true" ||
        host.shadowRoot?.querySelector(".chat-window, .lc_text-widget--window");
      if (open) seen();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["is-open", "class"],
    });
    return () => observer.disconnect();
  }, []);

  return null;
}
