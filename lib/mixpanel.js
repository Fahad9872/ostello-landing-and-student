import mixpanel from "mixpanel-browser";

const isProd = process.env.NODE_ENV === "production";

mixpanel.init("a97dfbe46c5d3b6e25b81bbd70425626", {
  debug: !isProd,
  track_pageview: false,
  persistence: "localStorage",

  // ========================================================
  // MIXPANEL SESSION REPLAY & HEATMAP CONFIGURATION
  // ========================================================

  // 1. Enable Recording (100 = 100% of all user sessions)
  // For production, you can lower this (e.g., 10 for 10%) to balance volume
  record_sessions_percent: 100,

  // 2. Enable Heatmaps, Rage Clicks ($mp_rage_click), and Dead Clicks ($mp_dead_click)
  // Note: These tracking interactions are exempt from your plan data allowance limit!
  record_heatmap_data: true,

  // 3. Privacy Masking Controls
  // By default, Mixpanel masks ALL text on screen to protect user PII (shows as ****).
  // If you want to see standard UI text but protect raw password/number input fields,
  // change 'record_mask_all_text' to false. Sensitive field types remain forced-masked.
  record_mask_all_text: false,
  record_mask_all_inputs: true,

  // 4. Capture browser console logs/errors chronologically alongside playback
  record_console: true,
  // ========================================================
});

export const Mixpanel = {
  identify: (id) => {
    mixpanel.identify(id);
  },
  track: (name, props) => {
    mixpanel.track(name, props);
  },
  people: {
    set: (props) => {
      mixpanel.people.set(props);
    },
    track_charge: (amount) => {
      // Note: people.track_charge is deprecated in newer SDK layers.
      // Mixpanel now prefers revenue fields sent as normal event properties inside .track()
      mixpanel.people.track_charge(amount);
    },
  },
};
