/// <reference types="@cloudflare/workers-types" />

import { legalKind, renderLegalPage } from "./legal.ts";
import { HCG1_SHIPPING_CENTS } from "./purchase/map.ts";
import { handleIwsLabelWebhook } from "./purchase/iws-label.ts";
import { handleStripeWebhook } from "./purchase/webhook.ts";
import { handleQuizApi } from "./quiz/api.ts";
import { renderQuizPage } from "./quiz/page.ts";
import { AMAZON_EXCERPTS, AMAZON_LISTING_URL, AMAZON_RATING, AMAZON_RATING_COUNT, AMAZON_SNAPSHOT_LABEL, NAMED_REVIEWS } from "./proof.ts";
import { BUSINESS_ADDRESS, FAQ_PRICE_ANSWER, FAQ_PRICE_QUESTION, FAQ_SUPPORT_ANSWER, GOB_SALE_TERMS, HOLIDAY_TOPLINE, HOME_META_DESCRIPTION, OFFER_PRICE, ORG_HOME_CHECKOUT_URL, REGULAR_PRICE_LABEL, SHOP_CTA_LABEL, SHOPIFY_PRODUCT_URL, CONTACT_EMAIL, shopifyCheckoutRedirect, trackedShopifyUrl } from "./sale.ts";

const MEDIA_SOURCES: Record<string, string> = {
  "product-hero": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/product-hero",
  "product-angle": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/product-angle",
  "product-comfort": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/product-comfort",
  "product-controls": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/product-controls",
  "campaign-gaming": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/campaign-gaming",
  "campaign-studio": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/campaign-studio",
  "campaign-party": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/campaign-party",
  "campaign-beach": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/campaign-beach",
  "campaign-streamer": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/campaign-streamer",
  "campaign-esports": "https://imagedelivery.net/br_zPISWrxm4a9uyt0OSzw/campaign-esports"
};

const SITE_URL = "https://hcgamerlife.org";
const APEX_HOST = "hcgamerlife.org";
const SEO_IMAGE_URL = `${SITE_URL}/brand/og.jpg`;
type Env = {
  STRIPE_SECRET_KEY?: string;
  STRIPE_PUBLISHABLE_KEY?: string;
  STRIPE_PRICE_ID?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  GHL_PIT?: string;
  HCGL_GHL_PIT?: string;
  GHL_LOCATION_ID?: string;
  ERP_URL?: string;
  ERP_API_KEY?: string;
  ERP_API_SECRET?: string;
  ERP_COMPANY?: string;
  ERP_CUSTOMER_GROUP?: string;
  ERP_TERRITORY?: string;
  ERP_ITEM_CODE?: string;
  ERP_ITEM_RATE?: string;
  ERP_DRY_RUN?: string;
  PURCHASE_DRY_RUN?: string;
  SHOPIFY_ADMIN_TOKEN?: string;
  SHOPIFY_WEBHOOK_SECRET?: string;
  IWS_GMAIL_SCRIPT_URL?: string;
  IWS_GMAIL_SCRIPT_SECRET?: string;
  ASSETS: Fetcher;
};

type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  kicker: string;
};

const GALLERY_CATALOG: GalleryItem[] = [
  { src: "/assets/gallery/catalog-hero.jpg", kicker: "Catalog", caption: "Hero 3/4 with cable", alt: "HCG1 Pro Gaming Headset at a three-quarter angle with detachable microphone, cable, and inline controller" },
  { src: "/assets/gallery/catalog-front.jpg", kicker: "Catalog", caption: "Front", alt: "Front view of the black and red HCG1 Pro Gaming Headset" },
  { src: "/assets/gallery/catalog-inner.jpg", kicker: "Catalog", caption: "Inner cups", alt: "HCG1 inner ear cushions with red gamepad plates and red stitching" },
  { src: "/assets/gallery/catalog-inner-alt.jpg", kicker: "Catalog", caption: "Inner cups, other side", alt: "Opposite three-quarter view of the HCG1 inner ear cushions" },
  { src: "/assets/gallery/catalog-inline.jpg", kicker: "Catalog", caption: "Inline + adapter", alt: "HCG1 inline volume controller and PC adapter on a white background" },
  { src: "/assets/gallery/catalog-controller.jpg", kicker: "Catalog", caption: "Inline controller", alt: "Close-up of the HCG1 inline mute and volume controller" }
];

const GALLERY_STUDIO: GalleryItem[] = [
  { src: "/assets/gallery/studio-table.jpg", kicker: "Studio", caption: "On the table", alt: "HCG1 Pro Gaming Headset resting on a table at a three-quarter angle" },
  { src: "/assets/gallery/studio-side.jpg", kicker: "Studio", caption: "Side, in hand", alt: "Hands holding the HCG1 in true side profile, showing palm-scale ear cups" },
  { src: "/assets/gallery/studio-rear.jpg", kicker: "Studio", caption: "Rear headband", alt: "Rear view of the HCG1 headband with HC GAMERLIFE lettering" },
  { src: "/assets/gallery/studio-front-held.jpg", kicker: "Studio", caption: "Front, held", alt: "Two hands holding the HCG1 from the front" },
  { src: "/assets/gallery/studio-inner-held.jpg", kicker: "Studio", caption: "Inner, held", alt: "Hands holding the HCG1 to show inner pads and mesh cups" },
  { src: "/assets/gallery/studio-front-mic.jpg", kicker: "Studio", caption: "Front with mic", alt: "HCG1 held from the front with the detachable boom microphone attached" },
  { src: "/assets/gallery/detail-badge.jpg", kicker: "Detail", caption: "Nameplate", alt: "Close-up of the horizontal HC GAMERLIFE nameplate on the HCG1 ear cup" },
  { src: "/assets/gallery/detail-inner-pad.jpg", kicker: "Detail", caption: "Inner pad", alt: "Close-up of the HCG1 red inner ear pad with white gamepad icon" }
];

const GALLERY_UGC: GalleryItem[] = [
  { src: "/assets/gallery/ugc-pc.jpg", kicker: "PC", caption: "On the jack that still exists", alt: "College gamer wearing the HCG1 at a PC desk with the 3.5mm cable running to the computer" },
  { src: "/assets/gallery/ugc-dualsense.jpg", kicker: "PlayStation", caption: "Jack on the pad", alt: "Ranked player wearing the HCG1 with a DualSense controller, 3.5mm plugged into the controller" },
  { src: "/assets/gallery/ugc-creator.jpg", kicker: "Creator", caption: "One-hand hold", alt: "Creator at a streaming desk holding the HCG1 toward the camera" },
  { src: "/assets/gallery/ugc-xbox.jpg", kicker: "Xbox", caption: "In the lap", alt: "Parent sitting on the floor with the HCG1 in his lap and an Xbox controller on the table" },
  { src: "/assets/gallery/ugc-playstation.jpg", kicker: "PlayStation", caption: "Putting it on", alt: "Couch gamer putting on the HCG1 in front of a TV with a controller on the floor" }
];

const ALL_GALLERY_ITEMS = [...GALLERY_CATALOG, ...GALLERY_STUDIO, ...GALLERY_UGC];

type GalleryVideo = {
  src: string;
  poster: string;
  caption: string;
  kicker: string;
  alt: string;
  orientation: "landscape" | "portrait";
};

const GALLERY_VIDEOS: GalleryVideo[] = [
  { src: "/assets/gallery/video/we-dont-teabag.mp4", poster: "/assets/gallery/video/we-dont-teabag.jpg", kicker: "30s", caption: "We don't teabag", alt: "HCG1 lifestyle spot: We don't teabag", orientation: "landscape" },
  { src: "/assets/gallery/video/desk-spin.mp4", poster: "/assets/gallery/video/desk-spin.jpg", kicker: "15s", caption: "On the desk", alt: "HCG1 product clip rotating on a gaming desk", orientation: "portrait" },
  { src: "/assets/gallery/video/lock-in.mp4", poster: "/assets/gallery/video/lock-in.jpg", kicker: "15s", caption: "Lock in", alt: "Player putting on the HCG1 Pro Gaming Headset", orientation: "landscape" },
  { src: "/assets/gallery/video/you-heard-that.mp4", poster: "/assets/gallery/video/you-heard-that.jpg", kicker: "15s", caption: "You heard that?", alt: "HCG1 commercial: You heard that? They didn't.", orientation: "portrait" }
];
const BENEFITS = [
  { feature: "53mm drivers", title: "Hear more of the match.", body: "Full-size 53mm drivers keep game audio, footsteps, and team comms clear when the session gets intense.", quote: "No sound distortion!!", author: "Spencer H., Amazon review" },
  { feature: "Detachable mic", title: "Be heard without shouting.", body: "Keep the boom on for squad chat. Pull it off for solo play, music, or travel.", quote: AMAZON_EXCERPTS.mic, author: "Amazon review" },
  { feature: "Inline mute and volume", title: "Control the moment.", body: "Mute fast when someone walks in, and adjust volume on the cord without opening a menu.", quote: AMAZON_EXCERPTS.partyChat, author: "Amazon review" },
  { feature: "Wired 3.5mm", title: "Ready when you are.", body: "Plug in and play. No charging, no pairing, no battery warning before game night.", quote: AMAZON_EXCERPTS.allAround, author: "Amazon review" },
  { feature: "Metal frame and padding", title: "Comfort you notice after the first hour.", body: "A spring-steel frame and soft cushions give a solid feel without clamping down through a long session.", quote: AMAZON_EXCERPTS.comfort, author: "Amazon review" },
  { feature: "Built, not disposable", title: "Feels like it should.", body: "Reviewers compare the build to headphones that cost more, not to the plastic headsets they replaced.", quote: "These headsets are almost all metal.", author: "Craig B., Amazon review" }
];
const safeJsonLd = (value: unknown): string => JSON.stringify(value).replace(/</g, "\\u003c");
const HOME_JSON_LD = safeJsonLd({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "HC GamerLife",
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      description: "Practical gaming gear, setup advice, and long-session guides for everyday players.",
      email: "dennis@hcgamerlife.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1037 NE 65th St #80853",
        addressLocality: "Seattle",
        addressRegion: "WA",
        postalCode: "98115",
        addressCountry: "US"
      }
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "HC GamerLife",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
      description: "Gaming headset guides, setup help, and game-night ideas for players who stay for one more match."
    },
    {
      "@type": "Product",
      name: "HCG1 Pro Gaming Headset",
      image: [SEO_IMAGE_URL],
      description: `A wired over-ear gaming headset with 53mm stereo drivers, a detachable microphone, inline controls, and broad device compatibility. The HCG1 and the HCG1 Pro are the same headset. ${GOB_SALE_TERMS}`,
      brand: { "@type": "Brand", name: "HC GamerLife" },
      category: "Gaming headset",
      offers: {
        "@type": "Offer",
        price: OFFER_PRICE,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: SHOPIFY_PRODUCT_URL,
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value: (HCG1_SHIPPING_CENTS / 100).toFixed(2),
            currency: "USD"
          },
          shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" }
        }
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Connection", value: "Wired 3.5mm" },
        { "@type": "PropertyValue", name: "Microphone", value: "Detachable boom" },
        { "@type": "PropertyValue", name: "Drivers", value: "53mm stereo" }
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "Is the microphone removable?", acceptedAnswer: { "@type": "Answer", text: "Yes. Remove the boom microphone for solo play or listening on the go." } },
        { "@type": "Question", name: "Does it work across consoles?", acceptedAnswer: { "@type": "Answer", text: "The wired 3.5mm connection works with PC, PlayStation, Xbox, Nintendo Switch, and compatible mobile devices." } },
        { "@type": "Question", name: "Does it use active noise cancellation?", acceptedAnswer: { "@type": "Answer", text: "No. The closed-back design provides passive isolation without a battery or software." } },
        { "@type": "Question", name: FAQ_PRICE_QUESTION, acceptedAnswer: { "@type": "Answer", text: FAQ_PRICE_ANSWER } },
        { "@type": "Question", name: "How is it supported?", acceptedAnswer: { "@type": "Answer", text: FAQ_SUPPORT_ANSWER } }
      ]
    }
  ]
});

type Article = {
  slug: string;
  section: string;
  title: string;
  excerpt: string;
  body: string;
};

const ARTICLES: Article[] = [
  {
    slug: "wired-vs-wireless-gaming-headsets",
    section: "Buyer's guide",
    title: "Wired vs. wireless gaming headsets: choose your play style",
    excerpt: "The right connection comes down to how you play, where you play, and how much setup you want between you and the next match.",
    body: `<p>There is no universal winner between wired and wireless audio. The better choice is the one that fits the way your sessions actually happen. A desk player who wants a simple, always-ready setup has different priorities from someone who moves between a console, a couch, and a phone.</p><h2>Choose wired when you want simple reliability</h2><p>A wired headset starts working as soon as it is plugged in. There is no battery to charge, pairing menu to troubleshoot, or wireless mode to remember. A good 3.5mm connection also makes it easy to move between compatible devices.</p><p>The tradeoff is the cable. Route it behind the desk, leave a little slack near the controller, and keep the inline controls where your hand can find them without looking.</p><h2>Choose wireless when movement matters most</h2><p>Wireless is a great fit for players who stand up often, play from a couch, or want a clean desk. Keep an eye on battery habits and make sure the headset supports the devices you use. A fast charging routine is as important as the headset itself.</p><h2>The practical answer</h2><p>If you value a low-friction setup and broad compatibility, wired is still a strong choice. If freedom of movement is the feature you notice every session, wireless may be worth the extra charging step. Start with the habit you want to improve, then choose the connection that supports it.</p>`
  },
  {
    slug: "long-session-headset-comfort",
    section: "Setup",
    title: "What makes a gaming headset comfortable for a long session?",
    excerpt: "Comfort is more than soft padding. Fit, weight, heat, and small adjustments decide whether a headset disappears into the moment.",
    body: `<p>A headset can sound excellent and still end a session early if the fit keeps asking for attention. Long-session comfort comes from a few small details working together: even pressure, breathable contact points, a headband that stays put, and controls that do not force you to reach.</p><h2>Look for even pressure</h2><p>The earcups should sit around your ears instead of pressing directly on them. The headband should feel supportive without creating a hot spot at the top of your head. If you are constantly shifting the headset, the fit is giving you useful information.</p><h2>Give heat somewhere to go</h2><p>Over-ear cushions create a quiet seal, but they also hold warmth. Take a short break between matches, keep hair and glasses frames clear of the cushion edge, and store the headset somewhere dry rather than inside a closed bag.</p><h2>Make the setup do less</h2><p>Place the volume control where your hand naturally rests. Keep the cable or wireless receiver out of the path of your chair. The best comfort upgrade is often removing the tiny interruptions that make you notice your gear.</p>`
  },
  {
    slug: "fix-party-chat-echo",
    section: "Setup",
    title: "How to fix party-chat echo without guesswork",
    excerpt: "Echo usually has a small number of causes. This quick checklist helps you isolate the problem before you change everything.",
    body: `<p>When a teammate hears their own voice, start with the simplest possibility: sound from your headset or TV is leaking back into the microphone. Lower the game and chat volume for a moment, then ask whether the echo changes.</p><h2>Check the microphone path</h2><p>Move the microphone slightly to the side of your mouth, about a finger-width away. Make sure the microphone opening is not pointed directly at the earcup. If your setup has a mute switch, toggle it once to confirm the input is being recognized.</p><h2>Check the output device</h2><p>Confirm that chat audio is going to the headset rather than the television or monitor. On a computer, open the sound settings and make sure the headset is selected for both input and output.</p><h2>Test one change at a time</h2><p>Echo is much easier to solve when you change one setting, test, and keep the result. If the issue follows one controller or one app, the headset may be fine and the problem may be in that device's chat routing.</p>`
  },
  {
    slug: "balance-game-and-chat-audio",
    section: "Setup",
    title: "How to balance game audio and chat audio",
    excerpt: "Your squad should be clear without turning the game into background noise. Start with a repeatable mix instead of chasing one perfect number.",
    body: `<p>Good audio balance lets you understand a callout and still feel what is happening in the game. Begin with both channels at a comfortable middle level. Then ask one question: can you understand a teammate without losing the important game cues?</p><h2>Use voices as the reference</h2><p>Set chat so a normal speaking voice is easy to follow. If voices are sharp or tiring, lower the overall volume before you change equalizer settings. Clear is more useful than loud.</p><h2>Protect the cues you rely on</h2><p>Footsteps, movement, reloads, and objective sounds should sit apart from music and effects. If the game offers separate sliders, lower music first and then adjust effects until the important cues return.</p><h2>Save a second profile</h2><p>Keep one balanced profile for multiplayer and another for story games or music. A small amount of preparation means you can switch modes without rebuilding your mix every night.</p>`
  },
  {
    slug: "detachable-microphone-guide",
    section: "Buyer’s guide",
    title: "What a detachable microphone is actually useful for",
    excerpt: "A removable boom mic gives one headset more than one job, especially when gaming, listening, and travel share the same gear.",
    body: `<p>A detachable microphone is a small design choice with a practical effect. Keep it attached for team play and calls, then remove it when you want a cleaner profile for music, travel, or solo play.</p><h2>It keeps the mic where it belongs</h2><p>A boom microphone sits closer to your mouth than a built-in laptop or controller mic. That usually means clearer speech and less room noise, provided the boom is placed just off the corner of your mouth.</p><h2>It makes the headset easier to live with</h2><p>Removable hardware is easier to pack and less likely to snag on a bag. Store the microphone in a small pocket rather than leaving it attached while the headset is compressed.</p><h2>It is also a backup plan</h2><p>If you switch from multiplayer to music, removing the mic changes the feel immediately. The headset can move with you instead of staying tied to one kind of session.</p>`
  },
  {
    slug: "console-and-pc-headset-setup",
    section: "Setup",
    title: "A simple console and PC headset setup guide",
    excerpt: "Get the connection right first, then tune the details that make voice chat and game audio feel natural.",
    body: `<p>Start by identifying the device that should receive both game audio and your microphone. On consoles, that is often the controller or a console headset port. On a PC, it may be a combined jack, a splitter, or a small USB adapter.</p><h2>Connect before changing settings</h2><p>Plug in the headset, then open the device sound menu. Select the headset as both the output and input device. Speak once and watch for the input meter to move before you enter a party.</p><h2>Set a comfortable baseline</h2><p>Keep the main volume below the point where voices feel sharp. Test the microphone with a friend or a private recording. If the voice is quiet, move the mic closer before raising every other level.</p><h2>Save the physical details</h2><p>Leave enough cable slack to turn your chair or move the controller. A two-minute cable tidy now prevents the sudden tug that ends a good match later.</p>`
  },
  {
    slug: "hear-footsteps-and-directional-cues",
    section: "Game audio",
    title: "How to hear footsteps and directional cues more clearly",
    excerpt: "Better positional awareness starts with a clean mix and a quiet setup, not simply turning everything up.",
    body: `<p>Directional audio works best when the signal has room to breathe. Start by lowering music and unnecessary effects. The goal is not maximum loudness; it is enough separation to notice a sound before it becomes urgent.</p><h2>Keep both sides of the headset sealed</h2><p>A loose earcup or uneven fit can make one direction seem farther away. Adjust the headband and check that glasses arms or hair are not breaking the seal.</p><h2>Use a familiar test</h2><p>Choose a safe area in a game and move in a circle around a fixed sound source. Listen for whether the sound follows your movement smoothly. If it jumps, check the game mix and platform settings before blaming the headset.</p><h2>Take care of your ears</h2><p>Fatigue makes subtle cues harder to hear. Short breaks and a moderate listening level will help more than pushing the volume higher.</p>`
  },
  {
    slug: "gaming-with-glasses",
    section: "Comfort",
    title: "How to choose and wear a headset with glasses",
    excerpt: "The right fit keeps the earcup comfortable around your frames without giving up a stable seal.",
    body: `<p>Glasses and headsets can work well together when the contact points are managed. The frame arm should sit in the cushion groove rather than being pressed sharply against the side of your head.</p><h2>Start with the frame</h2><p>Thinner, straighter arms are usually easier to accommodate, but the most important detail is where they cross the cushion. Adjust the headset slightly forward or back until the pressure feels even.</p><h2>Set the headband once</h2><p>Raise or lower the headband so the earcups sit centered around your ears. If you keep widening the headset to make room, you may be trading short-term relief for a loose fit.</p><h2>Make comfort a repeatable check</h2><p>After ten minutes, ask whether the frames are creating one hot spot. If they are, make a small adjustment before the next match rather than waiting for discomfort to build.</p>`
  },
  {
    slug: "clean-gaming-headset",
    section: "Care",
    title: "How to clean your gaming headset safely",
    excerpt: "A gentle routine keeps cushions, headbands, and controls comfortable without soaking the parts that carry the signal.",
    body: `<p>Unplug the headset before cleaning. Use a dry, soft cloth for the headband and hard surfaces, then a barely damp cloth for marks that need more help. Keep liquid away from the microphone opening, inline control, and connector.</p><h2>Care for the cushions</h2><p>Wipe the cushion surface lightly and let it dry fully before wearing the headset. If the cushions are removable, follow the manufacturer instructions rather than pulling at the seam.</p><h2>Keep the microphone clear</h2><p>Use a dry cotton swab around the microphone grille, never inside it. Store a detachable microphone separately when the headset is in a bag.</p><h2>Finish with the cable</h2><p>Coil the cable loosely instead of wrapping it tightly around the earcups. Tight bends are harder on the cable than a relaxed loop.</p>`
  },
  {
    slug: "reduce-gaming-desk-cable-clutter",
    section: "Setup",
    title: "How to reduce cable clutter at a gaming desk",
    excerpt: "A cleaner cable path makes the setup easier to use and protects the connection from sudden pulls.",
    body: `<p>Start by deciding where the headset should rest when it is not on your head. A hook or the side of the desk keeps the cable from collecting under a chair wheel.</p><h2>Give the cable one route</h2><p>Run the cable along the back edge of the desk, leaving one relaxed loop near the controller or keyboard. Use soft ties rather than tight knots so the cable can still move.</p><h2>Keep controls within reach</h2><p>Place the inline volume control where you can find it without looking. If the control disappears behind the desk, you will end up reaching for system menus during the match.</p><h2>Leave room to move</h2><p>Sit down and turn your chair before you finalize the route. The right setup has enough slack for normal movement and no slack dangling near wheels.</p>`
  },
  {
    slug: "plan-a-low-pressure-squad-night",
    section: "Game night",
    title: "How to plan a low-pressure squad night",
    excerpt: "The best group sessions leave room for changing games, late arrivals, and the friend who only has twenty minutes.",
    body: `<p>Pick a loose start time and one anchor activity, then let the night move. A simple plan keeps the group from spending the first hour asking what everyone wants to play.</p><h2>Offer three lanes</h2><p>Have one competitive option, one co-op option, and one low-stakes option ready. People can move between them without making the whole group restart.</p><h2>Make joining easy</h2><p>Share the game, platform, and voice-chat plan in one message. If a friend arrives late, give them a clear way to join rather than asking them to reconstruct the evening.</p><h2>End while it is still fun</h2><p>A good squad night does not have to run until everyone is exhausted. Stop after a strong final round and leave the group wanting another session.</p>`
  },
  {
    slug: "first-gaming-headset-gift-guide",
    section: "Buyer’s guide",
    title: "A first gaming headset guide for gift buyers",
    excerpt: "When you do not know every detail of someone’s setup, choose the features that create the fewest compatibility surprises.",
    body: `<p>A first headset should be comfortable, easy to connect, and useful across more than one device. Ask what platform the player uses most, then look for a connection that matches that setup.</p><h2>Prioritize fit and microphone quality</h2><p>Players notice an uncomfortable headset immediately. A removable or adjustable microphone also makes the gift more flexible for music, travel, and solo games.</p><h2>Do not overbuy features</h2><p>Extra modes and software can be useful, but they also add setup. For a first headset, reliable stereo audio and simple controls are often better value.</p><h2>Make the gift easy to use</h2><p>Include a short setup note with the connection type and the first three steps. The best gift is one that can be used the same day it is opened.</p>`
  },
  {
    slug: "weekend-squad-night",
    section: "Game night",
    title: "The weekend squad-night playbook",
    excerpt: "A flexible mix of games, food, and audio habits keeps a group together even when everyone has a different energy level.",
    body: `<p>Start with a familiar game for the first round. It gives everyone time to arrive, catch up, and settle into the voice chat before you ask the group to learn something new.</p><h2>Build in a reset</h2><p>After two or three rounds, take five minutes to stretch, refill a drink, and check the headset fit. A small reset keeps the night from turning into a test of endurance.</p><h2>Keep the playlist in the background</h2><p>Music should support the room rather than compete with the conversation. Let the person who is not playing choose the next track, then lower it when a match begins.</p><h2>Save a highlight</h2><p>Write down the funniest moment or closest finish before everyone signs off. A tiny record gives the next squad night a natural opening.</p>`
  }
];

const ARTICLE_MEDIA_KEYS = [
  "campaign-gaming", "campaign-studio", "campaign-party", "campaign-beach",
  "campaign-streamer", "campaign-esports", "product-angle", "product-comfort",
  "product-controls", "campaign-party", "campaign-streamer", "campaign-gaming"
];

const articleMediaKey = (article: Article): string => ARTICLE_MEDIA_KEYS[Math.max(0, ARTICLES.indexOf(article))] ?? "campaign-gaming";

const JOURNAL_CARDS = ARTICLES.map((article) => `<a class="journal-card" href="/journal/${article.slug}"><div class="journal-card-image"><img src="/media/image?key=${articleMediaKey(article)}&amp;variant=card&amp;v=3" alt="${article.title}" width="900" height="700" loading="lazy" decoding="async" /></div><div class="journal-card-copy"><span class="journal-kicker">${article.section}</span><h3>${article.title}</h3><p>${article.excerpt}</p><span class="journal-link">Read the guide ↗</span></div></a>`).join("");

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#ff4f5e"/><text x="32" y="40" text-anchor="middle" font-family="Arial,sans-serif" font-size="24" font-weight="800" fill="#19090e">HC</text></svg>`;
const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc></url><url><loc>${SITE_URL}/quiz</loc></url><url><loc>${SITE_URL}/gallery</loc></url><url><loc>${SITE_URL}/terms</loc></url><url><loc>${SITE_URL}/privacy-policy</loc></url>${ARTICLES.map((article) => `<url><loc>${SITE_URL}/journal/${article.slug}</loc></url>`).join("")}</urlset>`;
const MANIFEST_JSON = JSON.stringify({ name: "HC GamerLife", short_name: "HC GamerLife", start_url: "/", display: "standalone", background_color: "#0a0e16", theme_color: "#0a0e16", icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }] });

const PAGE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0a0e16" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <meta name="description" content="${HOME_META_DESCRIPTION}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="author" content="HC GamerLife" />
    <link rel="canonical" href="${SITE_URL}/" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="HC GamerLife" />
    <meta property="og:url" content="${SITE_URL}/" />
    <meta property="og:title" content="HC GamerLife | Lock in. Play longer." />
    <meta property="og:description" content="${HOME_META_DESCRIPTION}" />
    <meta property="og:image" content="${SEO_IMAGE_URL}" />
    <meta property="og:image:alt" content="HCG1 Pro Gaming Headset" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="HC GamerLife | Lock in. Play longer." />
    <meta name="twitter:description" content="${HOME_META_DESCRIPTION}" />
    <meta name="twitter:image" content="${SEO_IMAGE_URL}" />
    <link rel="manifest" href="/site.webmanifest" />
    <script type="application/ld+json">${HOME_JSON_LD}</script>
    <title>HC GamerLife | Lock in. Play longer.</title>
    <style>
      :root {
        color-scheme: dark;
        --ink: #f5f7fb;
        --muted: #a8b1c4;
        --line: rgba(181, 196, 224, .16);
        --bg: #0a0e16;
        --panel: #101722;
        --panel-2: #131d2b;
        --red: #ff4f5e;
        --red-deep: #c92f4c;
        --secondary: #6bc9ff;
        --max: 1160px;
      }

      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body {
        margin: 0;
        background: var(--bg);
        color: var(--ink);
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        line-height: 1.5;
      }
      a { color: inherit; text-decoration: none; }
      img { display: block; max-width: 100%; }
      .shell { width: min(var(--max), calc(100% - 40px)); margin: 0 auto; }
      .eyebrow {
        color: var(--secondary);
        font-size: .73rem;
        font-weight: 800;
        letter-spacing: .18em;
        text-transform: uppercase;
      }
      .topline {
        border-bottom: 1px solid var(--line);
        color: var(--muted);
        font-size: .77rem;
        letter-spacing: .08em;
        padding: 11px 0;
        text-align: center;
        text-transform: uppercase;
      }
      .topline strong { color: var(--ink); }
      header {
        align-items: center;
        display: flex;
        justify-content: space-between;
        padding: 25px 0;
      }
      .brand { align-items: center; display: inline-flex; gap: 11px; font-weight: 850; letter-spacing: -.04em; }
      .brand-mark {
        align-items: center;
        background: var(--red);
        border-radius: 10px;
        color: #19090e;
        display: inline-flex;
        font-size: .8rem;
        height: 33px;
        justify-content: center;
        letter-spacing: -.08em;
        width: 38px;
      }
      nav { display: flex; gap: 27px; }
      nav a { color: var(--muted); font-size: .88rem; }
      nav a:hover, nav a:focus-visible { color: var(--ink); }
      .nav-cta { border: 1px solid var(--line); border-radius: 999px; color: var(--ink); padding: 9px 15px; }
      .hero {
        align-items: center;
        display: grid;
        gap: 55px;
        grid-template-columns: 1.02fr .98fr;
        min-height: 615px;
        padding: 55px 0 76px;
      }
      h1, h2, h3, p { margin-top: 0; }
      h1 { font-size: clamp(3.35rem, 8vw, 6.6rem); letter-spacing: -.085em; line-height: .92; margin-bottom: 25px; max-width: 720px; }
      h1 span { color: var(--red); }
      .hero-copy > p { color: var(--muted); font-size: clamp(1.05rem, 1.7vw, 1.22rem); max-width: 510px; }
      .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 33px; }
      .button { border-radius: 999px; display: inline-flex; font-size: .9rem; font-weight: 800; padding: 14px 20px; transition: transform .2s, background .2s; }
      .button:hover, .button:focus-visible { transform: translateY(-2px); }
      .button-primary { background: var(--red); color: #210a10; }
      .button-primary:hover, .button-primary:focus-visible { background: #ff6673; }
      .button-quiet { border: 1px solid var(--line); color: var(--ink); }
      .button-quiet:hover, .button-quiet:focus-visible { background: var(--panel-2); }
      .purchase-panel { align-items: center; background: linear-gradient(135deg, rgba(255,79,94,.11), rgba(107,201,255,.08)); border: 1px solid var(--line); border-radius: 18px; display: flex; gap: 24px; justify-content: space-between; margin-top: 24px; padding: 24px; }
      .purchase-panel h3 { font-size: 1.25rem; margin: 8px 0 5px; }
      .purchase-panel p { color: var(--muted); font-size: .88rem; margin: 0; max-width: 510px; }
      .purchase-panel form { align-items: end; display: flex; flex: 0 0 auto; gap: 10px; }
      .purchase-panel.embedded-open { display: block; }
      .purchase-panel.embedded-open form { display: none; }
      .embedded-checkout { background: #fff; border-radius: 16px; margin-top: 22px; min-height: 600px; overflow: hidden; }
      .embedded-checkout[hidden] { display: none; }
      .checkout-message { color: var(--muted); font-size: .88rem; margin: 13px 0 0; }
      .checkout-message.error { color: #ff9fa8; }
      .quantity-label { color: var(--muted); display: grid; font-size: .72rem; gap: 5px; letter-spacing: .08em; text-transform: uppercase; }
      .quantity-label select { background: var(--panel-2); border: 1px solid var(--line); border-radius: 9px; color: var(--ink); font: inherit; padding: 12px 13px; }
      .microproof { color: #768197; font-size: .78rem; margin: 18px 0 0; }
      .hero-art { position: relative; }
      .hero-art::before {
        background: radial-gradient(circle, rgba(255, 79, 94, .3), transparent 65%);
        content: "";
        inset: 8% -9% -10% 4%;
        position: absolute;
        filter: blur(18px);
      }
      .product-stage {
        background: linear-gradient(145deg, #192437, #0c121c 68%);
        border: 1px solid var(--line);
        border-radius: 26px;
        min-height: 480px;
        overflow: hidden;
        padding: 29px;
        position: relative;
      }
      .product-stage::after {
        background-image: linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
        background-size: 34px 34px;
        content: "";
        inset: 0;
        mask-image: linear-gradient(to bottom, black, transparent 85%);
        opacity: .5;
        position: absolute;
      }
      .stage-label { color: var(--muted); font-size: .76rem; letter-spacing: .12em; position: relative; text-transform: uppercase; z-index: 1; }
      .stage-label strong { color: var(--ink); }
      .headset {
        display: block;
        height: auto;
        margin: 29px auto 8px;
        max-width: 92%;
        position: relative;
        transform: rotate(-7deg);
        z-index: 1;
      }
      .product-photo {
        aspect-ratio: 1 / 1;
        border-radius: 18px;
        filter: drop-shadow(0 26px 28px rgba(0, 0, 0, .38));
        height: 330px;
        margin: 22px auto 18px;
        object-fit: contain;
        position: relative;
        width: 100%;
        z-index: 1;
      }
      .photo-credit { color: #768197; font-size: .7rem; margin: 4px 0 0; position: relative; z-index: 1; }
      .stage-note { align-items: end; display: flex; justify-content: space-between; position: relative; z-index: 1; }
      .price-note { color: var(--muted); font-size: .84rem; }
      .price-note strong { color: var(--ink); display: block; font-size: 1.18rem; }
      .signal { display: flex; gap: 5px; }
      .signal i { background: var(--secondary); border-radius: 3px; display: block; height: 7px; width: 7px; }
      .signal i:nth-child(2) { opacity: .7; }
      .signal i:nth-child(3) { opacity: .45; }
      .stats { border-bottom: 1px solid var(--line); border-top: 1px solid var(--line); display: grid; grid-template-columns: repeat(3, 1fr); }
      .stat { padding: 23px 0; }
      .stat + .stat { border-left: 1px solid var(--line); padding-left: 28px; }
      .stat strong { display: block; font-size: 1.03rem; }
      .stat span { color: var(--muted); display: block; font-size: .83rem; margin-top: 3px; }
      section { padding: 116px 0; }
      .section-head { align-items: end; display: flex; gap: 30px; justify-content: space-between; margin-bottom: 45px; }
      h2 { font-size: clamp(2.25rem, 5vw, 4.4rem); letter-spacing: -.075em; line-height: .95; margin-bottom: 0; max-width: 650px; }
      .section-head p { color: var(--muted); margin-bottom: 0; max-width: 365px; }
      .feature-grid { display: grid; gap: 15px; grid-template-columns: repeat(3, 1fr); }
      .feature-card { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; padding: 27px; }
      .feature-card:nth-child(2) { background: linear-gradient(145deg, rgba(107,201,255,.1), var(--panel) 60%); }
      .feature-card:nth-child(3) { background: linear-gradient(145deg, rgba(255,79,94,.13), var(--panel) 60%); }
      .feature-icon { align-items: center; background: var(--panel-2); border: 1px solid var(--line); border-radius: 11px; display: flex; height: 44px; justify-content: center; margin-bottom: 28px; width: 44px; }
      .feature-icon svg { height: 21px; width: 21px; }
      h3 { font-size: 1.16rem; letter-spacing: -.035em; margin-bottom: 9px; }
      .feature-card p { color: var(--muted); font-size: .92rem; margin-bottom: 0; }
      .visual-product { align-items: stretch; display: grid; gap: 26px; grid-template-columns: 1.15fr .85fr; }
      .visual-main, .visual-card { background: var(--panel); border: 1px solid var(--line); border-radius: 20px; overflow: hidden; position: relative; }
      .visual-main { min-height: 420px; }
      .visual-main img { height: 100%; min-height: 420px; object-fit: cover; object-position: center; width: 100%; }
      .visual-main::after { background: linear-gradient(0deg, rgba(5,8,13,.8), transparent 60%); content: ""; inset: 0; pointer-events: none; position: absolute; }
      .visual-caption { bottom: 25px; left: 27px; max-width: 420px; position: absolute; right: 27px; z-index: 1; }
      .visual-caption h3 { font-size: 1.5rem; margin-bottom: 6px; }
      .visual-caption p { color: #c4ccdb; font-size: .9rem; margin: 0; }
      .visual-stack { display: grid; gap: 26px; grid-template-rows: 1fr 1fr; }
      .visual-card img { height: 100%; min-height: 197px; object-fit: cover; width: 100%; }
      .visual-card span { background: rgba(10,14,22,.82); bottom: 13px; color: var(--ink); font-size: .75rem; left: 13px; padding: 7px 10px; position: absolute; }
      .spec-callout { align-items: center; background: linear-gradient(135deg, rgba(107,201,255,.1), rgba(255,79,94,.08)); border: 1px solid var(--line); border-radius: 16px; display: flex; gap: 15px; margin-top: 24px; padding: 18px; }
      .spec-callout strong { display: block; font-size: 1.03rem; }
      .spec-callout span { color: var(--muted); display: block; font-size: .82rem; margin-top: 2px; }
      .spec-pip { align-items: center; background: var(--secondary); border-radius: 50%; color: #06201f; display: inline-flex; flex: 0 0 auto; font-size: .8rem; font-weight: 900; height: 34px; justify-content: center; width: 34px; }
      .campaign-grid { display: grid; gap: 14px; grid-template-columns: repeat(3, 1fr); }
      .campaign-card { background: var(--panel); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; position: relative; }
      .campaign-card img { background: #182334; display: block; height: 220px; object-fit: cover; object-position: center; transition: transform .35s ease; width: 100%; }
      .campaign-card:hover img { transform: scale(1.04); }
      .campaign-card figcaption { background: var(--panel); color: var(--ink); font-size: .78rem; padding: 12px 15px 14px; }
      .campaign-card figcaption span { color: var(--secondary); display: block; font-size: .66rem; font-weight: 800; letter-spacing: .11em; margin-bottom: 3px; text-transform: uppercase; }
      .journal-grid { display: grid; gap: 14px; grid-template-columns: repeat(3, 1fr); }
      .journal-card { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; display: flex; flex-direction: column; overflow: hidden; transition: border-color .2s, transform .2s; }
      .journal-card:hover, .journal-card:focus-visible { border-color: rgba(107,201,255,.65); transform: translateY(-3px); }
      .journal-card-image { aspect-ratio: 1.45 / 1; background: #182334; overflow: hidden; }
      .journal-card-image img { height: 100%; object-fit: cover; transition: transform .35s ease; width: 100%; }
      .journal-card:hover .journal-card-image img { transform: scale(1.045); }
      .journal-card-copy { display: flex; flex: 1; flex-direction: column; padding: 21px 21px 23px; }
      .journal-card h3 { font-size: 1.18rem; line-height: 1.08; margin: 7px 0 10px; }
      .journal-card p { color: var(--muted); font-size: .88rem; margin-bottom: 18px; }
      .journal-kicker { color: var(--secondary); font-size: .66rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
      .journal-link { color: var(--ink); font-size: .78rem; font-weight: 800; margin-top: auto; }
      .editorial-grid { display: grid; gap: 14px; grid-template-columns: repeat(4, 1fr); }
      .editorial-card { background: linear-gradient(145deg, rgba(107,201,255,.08), var(--panel) 58%); border: 1px solid var(--line); border-radius: 18px; padding: 24px; }
      .editorial-card:nth-child(2) { background: linear-gradient(145deg, rgba(255,79,94,.11), var(--panel) 58%); }
      .editorial-card:nth-child(3) { background: linear-gradient(145deg, rgba(143,117,255,.1), var(--panel) 58%); }
      .editorial-card:nth-child(4) { background: linear-gradient(145deg, rgba(255,190,92,.1), var(--panel) 58%); }
      .editorial-card .eyebrow { margin-bottom: 26px; }
      .editorial-card h3 { font-size: 1.28rem; line-height: 1.08; }
      .editorial-card p { color: var(--muted); font-size: .9rem; margin: 0 0 18px; }
      .editorial-card a { color: var(--secondary); font-size: .78rem; font-weight: 800; }
      .featured-guide { align-items: stretch; background: var(--panel); border: 1px solid var(--line); border-radius: 22px; display: grid; gap: 0; grid-template-columns: 1.02fr .98fr; overflow: hidden; }
      .featured-guide-media { min-height: 410px; position: relative; }
      .featured-guide-media::after { background: linear-gradient(90deg, transparent 40%, rgba(16,23,34,.35)); content: ""; inset: 0; pointer-events: none; position: absolute; }
      .featured-guide-media img { display: block; height: 100%; object-fit: cover; width: 100%; }
      .featured-guide-copy { display: flex; flex-direction: column; justify-content: center; padding: 42px; }
      .featured-guide-copy h2 { font-size: clamp(2.1rem, 4vw, 3.7rem); margin: 10px 0 18px; }
      .featured-guide-copy p { color: var(--muted); font-size: .98rem; max-width: 470px; }
      .featured-guide-copy p + p { margin-top: 0; }
      .featured-guide-copy .text-link, .section-head .text-link { color: var(--secondary); font-size: .84rem; font-weight: 800; }
      .method-grid { display: grid; gap: 14px; grid-template-columns: repeat(4, 1fr); }
      .method-card { border-top: 2px solid var(--secondary); padding: 19px 4px 0; }
      .method-card:nth-child(2) { border-color: var(--red); }
      .method-card:nth-child(3) { border-color: #a78bfa; }
      .method-card:nth-child(4) { border-color: #ffbe5c; }
      .method-card h3 { font-size: 1.05rem; }
      .method-card p { color: var(--muted); font-size: .88rem; margin: 0; }
      .manifesto { background: var(--red); color: #250b12; overflow: hidden; padding: 95px 0; position: relative; }
      .manifesto::after { border: 1px solid rgba(37,11,18,.22); border-radius: 50%; content: ""; height: 560px; position: absolute; right: -80px; top: -210px; width: 560px; }
      .manifesto .shell { position: relative; z-index: 1; }
      .manifesto .eyebrow { color: #651c28; }
      .manifesto h2 { max-width: 800px; }
      .manifesto p { font-size: 1.06rem; margin: 25px 0 0; max-width: 560px; }
      .details { display: grid; gap: 60px; grid-template-columns: .8fr 1.2fr; }
      .details-copy p { color: var(--muted); max-width: 430px; }
      .details-copy p.sale-terms { max-width: 38rem; }
      .specs { border-top: 1px solid var(--line); }
      .spec-row { align-items: baseline; border-bottom: 1px solid var(--line); display: flex; gap: 20px; justify-content: space-between; padding: 17px 0; }
      .spec-row span { color: var(--muted); font-size: .85rem; }
      .spec-row strong { font-size: .94rem; text-align: right; }
      .faq { display: grid; gap: 10px; grid-template-columns: repeat(2, 1fr); }
      details { background: var(--panel); border: 1px solid var(--line); border-radius: 13px; padding: 17px 18px; }
      summary { cursor: pointer; font-size: .92rem; font-weight: 750; list-style: none; }
      summary::-webkit-details-marker { display: none; }
      summary::after { color: var(--secondary); content: "+"; float: right; font-size: 1.25rem; font-weight: 400; line-height: 1; }
      details[open] summary::after { content: "–"; }
      details p { color: var(--muted); font-size: .86rem; margin: 13px 18px 2px 0; }
      .closing { background: var(--panel); border: 1px solid var(--line); border-radius: 22px; overflow: hidden; padding: 45px; position: relative; }
      .closing::before { background: var(--red); border-radius: 50%; content: ""; filter: blur(1px); height: 220px; opacity: .8; position: absolute; right: -75px; top: -105px; width: 220px; }
      .closing h2 { font-size: clamp(2.25rem, 5vw, 4rem); max-width: 640px; position: relative; }
      .closing p { color: var(--muted); max-width: 500px; position: relative; }
      footer { border-top: 1px solid var(--line); color: var(--muted); font-size: .8rem; padding: 25px 0 35px; }
      .footer-row { align-items: center; display: flex; justify-content: space-between; }
      .footer-row .brand { color: var(--ink); }
      .footer-legal { line-height: 1.5; margin: 14px 0 0; max-width: 46rem; }
      footer a { text-decoration: underline; text-underline-offset: .16em; }
      :focus-visible { outline: 2px solid var(--secondary); outline-offset: 4px; }
      @media (max-width: 820px) {
        .shell { width: min(var(--max), calc(100% - 28px)); }
        nav { display: none; }
        header { padding: 18px 0; }
        .hero { gap: 34px; grid-template-columns: 1fr; padding: 50px 0 55px; }
        .product-stage { min-height: 385px; }
        section { padding: 78px 0; }
        .section-head, .details { display: block; }
        .section-head p { margin-top: 18px; }
        .details-copy { margin-bottom: 40px; }
        .visual-product { grid-template-columns: 1fr; }
        .visual-main, .visual-main img { min-height: 350px; }
        .campaign-grid { grid-template-columns: repeat(2, 1fr); }
        .journal-grid { grid-template-columns: repeat(2, 1fr); }
        .editorial-grid, .method-grid { grid-template-columns: repeat(2, 1fr); }
        .featured-guide { grid-template-columns: 1fr; }
        .featured-guide-media { min-height: 330px; }
        .purchase-panel { align-items: start; flex-direction: column; }
        .purchase-panel form { width: 100%; }
      }
      @media (max-width: 580px) {
        h1 { font-size: clamp(3.05rem, 18vw, 5rem); }
        .topline { font-size: .65rem; }
        .stats { gap: 8px; grid-template-columns: 1fr; padding: 12px 0; }
        .stat { padding: 10px 0; }
        .stat + .stat { border-left: 0; padding-left: 0; }
        .feature-grid, .faq { grid-template-columns: 1fr; }
        .visual-stack { grid-template-rows: 1fr 1fr; }
        .visual-main, .visual-main img { min-height: 285px; }
        .campaign-grid { grid-template-columns: 1fr; }
        .campaign-card img { height: 185px; }
        .journal-grid { grid-template-columns: 1fr; }
        .editorial-grid, .method-grid { grid-template-columns: 1fr; }
        .featured-guide-copy { padding: 30px 24px 34px; }
        .featured-guide-media { min-height: 250px; }
        .purchase-panel form { align-items: stretch; flex-direction: column; }
        .quantity-label select { width: 100%; }
        .closing { padding: 30px 24px; }
        .footer-row { align-items: start; flex-direction: column; gap: 12px; }
      }

      /* Signal Noir / editorial arcade visual system */
      :root {
        --bg: #14110f;
        --bg-deep: #0d0b0a;
        --ink: #f5efe4;
        --muted: #b4ac9f;
        --line: rgba(245, 239, 228, .16);
        --panel: #201b18;
        --panel-2: #29221d;
        --secondary: #6bc9ff;
        --coral: #ff765c;
        --lavender: #c4b4ff;
        --max: 1180px;
      }
      html { background: var(--bg-deep); overflow-x: clip; scroll-behavior: smooth; }
      body {
        background:
          radial-gradient(circle at 9% 5%, rgba(107,201,255,.13), transparent 22rem),
          radial-gradient(circle at 91% 19%, rgba(255,118,92,.12), transparent 26rem),
          var(--bg);
        color: var(--ink);
        font-family: "Avenir Next", "Century Gothic", "Trebuchet MS", sans-serif;
        letter-spacing: .005em;
        overflow-x: clip;
      }
      body::before {
        background-image: linear-gradient(rgba(245,239,228,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(245,239,228,.035) 1px, transparent 1px);
        background-size: 44px 44px;
        content: "";
        inset: 0;
        mask-image: linear-gradient(to bottom, black, transparent 70%);
        pointer-events: none;
        position: fixed;
        z-index: 0;
      }
      .shell, .topline, footer { position: relative; z-index: 1; }
      a { text-decoration-thickness: .08em; text-underline-offset: .18em; }
      h1, h2, h3, .closing h2, .featured-guide h2, .purchase-panel h3 {
        font-family: "Bodoni 72", Didot, "Iowan Old Style", Baskerville, Georgia, serif;
        font-weight: 500;
      }
      h1 { font-size: clamp(4.5rem, 11vw, 9.4rem); letter-spacing: -.085em; line-height: .78; max-width: 850px; }
      h1 span { color: var(--secondary); font-style: italic; }
      h2 { font-size: clamp(2.8rem, 6vw, 5.4rem); letter-spacing: -.07em; line-height: .9; }
      h3 { letter-spacing: -.045em; }
      .topline {
        background: var(--secondary);
        color: #17150e;
        font-family: "IBM Plex Mono", "Courier New", monospace;
        font-size: .68rem;
        letter-spacing: .15em;
        line-height: 1.45;
        overflow: hidden;
        padding: 10px 20px;
        text-transform: uppercase;
      }
      .topline strong { margin-right: 26px; }
      .shell { max-width: var(--max); }
      header { border-bottom: 1px solid var(--line); padding: 28px 0 25px; }
      .brand { font-family: "IBM Plex Mono", "Courier New", monospace; font-size: .78rem; letter-spacing: .16em; }
      .brand-mark { background: var(--secondary); border-radius: 3px; color: #16140f; height: 34px; width: 40px; }
      nav a { color: var(--muted); font-family: "IBM Plex Mono", "Courier New", monospace; font-size: .66rem; letter-spacing: .12em; text-transform: uppercase; }
      nav a:hover { color: var(--secondary); }
      .nav-cta, .button { border-radius: 3px; font-family: "IBM Plex Mono", "Courier New", monospace; font-size: .68rem; letter-spacing: .1em; text-transform: uppercase; }
      .nav-cta { background: var(--coral); color: #1d100d; padding: 12px 16px; }
      .hero { gap: clamp(40px, 6vw, 96px); min-height: 690px; padding: 96px 0 84px; }
      .hero-copy { align-self: center; position: relative; z-index: 2; }
      .eyebrow, .section-kicker, .journal-kicker, .stage-label, .photo-credit, .microproof, .stat-label, .method-label, .purchase-panel .eyebrow {
        color: var(--secondary); font-family: "IBM Plex Mono", "Courier New", monospace; font-size: .65rem; letter-spacing: .16em; text-transform: uppercase;
      }
      .hero-copy > * { animation: signal-reveal .8s cubic-bezier(.2,.75,.25,1) both; }
      .hero-copy > *:nth-child(1) { animation-delay: .08s; }
      .hero-copy > *:nth-child(2) { animation-delay: .16s; }
      .hero-copy > *:nth-child(3) { animation-delay: .24s; }
      .hero-copy > *:nth-child(4) { animation-delay: .32s; }
      .hero-copy > *:nth-child(5) { animation-delay: .4s; }
      .hero-copy p { color: var(--muted); max-width: 530px; }
      .microproof { color: var(--muted); font-size: .62rem; }
      .actions { gap: 12px; }
      .button { align-items: center; border: 1px solid var(--line); padding: 15px 19px; transition: transform .25s ease, background .25s ease, color .25s ease; }
      .button:hover { transform: translateY(-3px) rotate(-1deg); }
      .button-primary { background: var(--secondary); color: #16140f; }
      .button-primary:hover { background: #b7e7ff; }
      .button-ghost { color: var(--ink); }
      .button-ghost:hover { background: var(--lavender); color: #1b1428; }
      .hero-art { isolation: isolate; }
      .hero-art::before { background: var(--coral); border-radius: 50%; content: ""; filter: blur(3px); height: 240px; opacity: .7; position: absolute; right: 2%; top: 12%; transform: rotate(23deg); width: 240px; z-index: -1; }
      .product-stage {
        background: radial-gradient(circle at 70% 30%, rgba(107,201,255,.2), transparent 20rem), linear-gradient(145deg, #2b241e, #171310 70%);
        border: 1px solid rgba(107,201,255,.55);
        border-radius: 6px 58px 6px 58px;
        box-shadow: 18px 18px 0 rgba(255,118,92,.16), 0 24px 90px rgba(0,0,0,.3);
        min-height: 610px;
        overflow: hidden;
        transform: rotate(2deg);
      }
      .product-stage::after { background: repeating-linear-gradient(0deg, transparent 0 5px, rgba(245,239,228,.05) 6px 7px); content: ""; inset: 0; opacity: .28; pointer-events: none; position: absolute; }
      .stage-label { color: var(--secondary); left: 28px; position: absolute; top: 26px; z-index: 2; }
      .stage-label strong { color: var(--ink); font-size: .85rem; }
      .product-photo { filter: drop-shadow(0 24px 35px rgba(0,0,0,.5)); mix-blend-mode: screen; transform: rotate(-7deg) scale(1.06); animation: product-float 6s ease-in-out infinite; }
      .stage-note { bottom: 29px; color: var(--ink); font-family: "Bodoni 72", Didot, Georgia, serif; font-size: clamp(1.5rem, 3vw, 2.2rem); left: 28px; line-height: .95; max-width: 260px; position: absolute; z-index: 2; }
      .photo-credit { bottom: 18px; color: var(--muted); font-size: .53rem; left: auto; right: 24px; }
      .stats { background: var(--panel); border-bottom: 1px solid var(--line); border-top: 1px solid var(--line); margin: 0 calc(50% - 50vw); padding-left: max(24px, calc((100vw - var(--max))/2)); padding-right: max(24px, calc((100vw - var(--max))/2)); }
      .stats { margin-left: 0; margin-right: 0; padding-left: 0; padding-right: 0; width: 100%; }
      .stat { padding: 25px 0; }
      .stat-number { color: var(--secondary); font-family: "Bodoni 72", Didot, Georgia, serif; font-size: 2.9rem; }
      section { position: relative; }
      .section-head { align-items: end; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between; padding-bottom: 24px; }
      .section-head h2 { margin-bottom: 0; }
      .feature-card, .journal-card, .editorial-card, .campaign-card, .visual-main, .visual-card, .featured-guide, .purchase-panel, details {
        background: rgba(32,27,24,.82); border: 1px solid var(--line); border-radius: 4px; box-shadow: 0 15px 40px rgba(0,0,0,.12); overflow: hidden;
      }
      .feature-card:hover, .journal-card:hover, .campaign-card:hover { border-color: rgba(107,201,255,.58); transform: translateY(-5px) rotate(-.4deg); }
      .feature-card, .journal-card, .campaign-card { transition: border-color .25s ease, transform .25s ease; }
      .feature-card h3, .journal-card h3, .campaign-card h3 { color: var(--ink); }
      .feature-card p, .journal-card p, .campaign-card p, .editorial-card p, .method-grid p, .purchase-panel p { color: var(--muted); }
      .visual-main, .visual-card { border-radius: 4px 28px 4px 28px; }
      .visual-main img, .visual-card img, .campaign-card img, .journal-card-image img { filter: saturate(.86) contrast(1.06); transition: transform .6s cubic-bezier(.2,.75,.25,1), filter .6s ease; }
      .visual-main:hover img, .visual-card:hover img, .campaign-card:hover img, .journal-card:hover img { filter: saturate(1.1) contrast(1.08); transform: scale(1.04); }
      .campaign-card:nth-child(2n) { transform: translateY(26px); }
      .campaign-card:nth-child(2n):hover { transform: translateY(20px) rotate(.4deg); }
      .campaign-card:nth-child(3n) { border-color: rgba(196,180,255,.32); }
      .campaign-card:nth-child(3n) .campaign-kicker { color: var(--lavender); }
      .journal-grid { align-items: stretch; }
      .journal-card-copy { padding: 22px; }
      .journal-card h3 { font-size: clamp(1.55rem, 2.3vw, 2rem); line-height: .98; }
      .journal-link { color: var(--secondary); font-family: "IBM Plex Mono", "Courier New", monospace; font-size: .64rem; letter-spacing: .1em; text-transform: uppercase; }
      .manifesto, .closing { background: var(--secondary); border-radius: 4px 48px 4px 48px; color: #19170e; overflow: hidden; position: relative; }
      .manifesto::after, .closing::after { border: 1px solid rgba(25,23,14,.25); content: ""; inset: 18px; pointer-events: none; position: absolute; transform: rotate(-2deg); }
      .manifesto h2, .closing h2 { color: #19170e; max-width: 740px; }
      .manifesto p, .closing p { color: rgba(25,23,14,.72); }
      .featured-guide { background: linear-gradient(130deg, rgba(255,118,92,.18), rgba(32,27,24,.9) 55%); }
      .featured-guide h2 { font-size: clamp(2.4rem, 5vw, 4.7rem); }
      .method-label { color: var(--coral); }
      .method-grid { border-top: 1px solid var(--line); }
      .method-grid > div { border-right: 1px solid var(--line); }
      .method-grid > div:last-child { border-right: 0; }
      .purchase-panel { background: linear-gradient(135deg, rgba(107,201,255,.14), rgba(255,118,92,.13)); border-color: rgba(107,201,255,.42); border-radius: 4px 42px 4px 42px; }
      .purchase-panel h3 { font-size: clamp(2.2rem, 4vw, 3.8rem); }
      .quantity-label select { background: var(--panel); border: 1px solid var(--line); border-radius: 3px; color: var(--ink); }
      .embedded-checkout { background: #fff; border-radius: 3px; }
      details { border-radius: 3px; }
      summary { color: var(--ink); font-family: "IBM Plex Mono", "Courier New", monospace; font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; }
      footer { border-top: 1px solid var(--line); }
      @keyframes signal-reveal { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes product-float { 0%,100% { transform: rotate(-7deg) scale(1.06) translateY(0); } 50% { transform: rotate(-5deg) scale(1.06) translateY(-10px); } }
      @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; } }
      @media (max-width: 760px) {
        h1 { font-size: clamp(4rem, 18vw, 6.8rem); }
        .hero { min-height: auto; padding: 68px 0 58px; }
        .hero-art { margin-top: 14px; }
        .product-stage { min-height: 440px; transform: none; }
        .product-photo { transform: rotate(-5deg) scale(1.02); }
        .campaign-card:nth-child(2n) { transform: none; }
        .campaign-card:nth-child(2n):hover { transform: translateY(-5px) rotate(.4deg); }
        .method-grid > div { border-bottom: 1px solid var(--line); border-right: 0; }
        .method-grid > div:last-child { border-bottom: 0; }
      }

      /* Legibility pass: keep the editorial scale distinctive without making utility copy whisper. */
      .topline { font-size: .75rem; line-height: 1.35; }
      .brand { font-size: .82rem; }
      nav a { font-size: .74rem; line-height: 1.35; }
      .nav-cta { font-size: .74rem; }
      .eyebrow, .section-kicker, .journal-kicker, .stage-label, .photo-credit, .microproof, .stat-label, .method-label, .purchase-panel .eyebrow {
        font-size: .72rem;
        line-height: 1.4;
      }
      .hero-copy > p { line-height: 1.58; }
      .microproof { font-size: .7rem; }
      .button { font-size: .76rem; line-height: 1.3; }
      .photo-credit { font-size: .64rem; }
      .stat span { font-size: .92rem; line-height: 1.45; }
      .feature-card p, .journal-card p, .editorial-card p, .method-card p, .purchase-panel p, .section-head p {
        font-size: 1rem;
        line-height: 1.55;
      }
      .campaign-card figcaption { font-size: .86rem; line-height: 1.4; }
      .campaign-card figcaption span { font-size: .72rem; line-height: 1.35; }
      .journal-card h3 { line-height: 1.06; }
      .journal-link, .editorial-card a { font-size: .74rem; line-height: 1.4; }
      .spec-callout span, .price-note { font-size: .92rem; line-height: 1.45; }
      .spec-row span { font-size: .92rem; }
      .spec-row strong { font-size: 1rem; }
      summary { font-size: .8rem; line-height: 1.45; }
      details p { font-size: .96rem; line-height: 1.55; }
      footer { font-size: .88rem; }
      @media (max-width: 580px) {
        .topline { font-size: .7rem; }
        nav a { font-size: .72rem; }
        .photo-credit { font-size: .6rem; }
        .stat span, .feature-card p, .journal-card p, .editorial-card p, .method-card p, .purchase-panel p, .section-head p { font-size: .98rem; }
      }

      /* Brand red anchors the identity; electric blue is the secondary action color. */
      :root { --brand-red: #ff4f5e; }
      .brand-mark { background: var(--brand-red); color: #210a10; }
      .nav-cta { background: var(--brand-red); color: #210a10; }
      .nav-cta:hover, .nav-cta:focus-visible { background: #ff7380; }

      /* Final alignment and contrast pass: red for brand text, blue for surfaces/actions. */
      h1 span,
      .eyebrow, .section-kicker, .journal-kicker, .stage-label, .photo-credit,
      .stat-label, .method-label, .purchase-panel .eyebrow,
      .kicker, .journal-link, .more a, .campaign-card figcaption span,
      .editorial-card a, .featured-guide-copy .text-link { color: var(--brand-red); }
      nav a:hover { color: var(--brand-red); }
      .stat-number { color: var(--brand-red); }
      .campaign-card:nth-child(2n), .campaign-card:nth-child(2n):hover { transform: none; }
      .campaign-card { display: flex; flex-direction: column; }
      .campaign-card img { aspect-ratio: 4 / 3; height: auto; min-height: 0; object-fit: cover; object-position: center; }
      .campaign-card figcaption { flex: 1; min-height: 86px; }
      .visual-main img { height: clamp(330px, 38vw, 470px); min-height: 0; object-fit: cover; object-position: center; }
      .visual-card img { height: 220px; min-height: 0; object-fit: cover; object-position: center; }
      .topline { font-size: .78rem; }
      nav a, .nav-cta { font-size: .8rem; }
      .hero { min-height: 0; padding: 42px 0 28px; }
      .hero h1 { font-size: clamp(3.15rem, 6.2vw, 6.15rem); line-height: .88; margin-bottom: 14px; }
      .hero .actions { margin-top: 18px; }
      header { gap: 16px; }
      nav { flex-wrap: wrap; gap: 12px 18px; justify-content: flex-end; }
      .header-buy { flex: 0 0 auto; white-space: nowrap; }
      .sale-facts { display: grid; gap: 10px 18px; grid-template-columns: 1fr 1fr; list-style: none; margin: 6px 0 0; max-width: 460px; padding: 0; }
      .sale-facts li { border-top: 1px solid var(--line); padding-top: 8px; }
      .sale-facts strong { color: var(--ink); display: block; font-size: 1.02rem; letter-spacing: -.02em; }
      .sale-facts span { color: var(--muted); display: block; font-size: .88rem; line-height: 1.35; }
      .hero-terms { font-size: .84rem; line-height: 1.45; margin: 14px 0 0; max-width: 36rem; }
      .buy-proof { display: grid; gap: 18px; grid-template-columns: 1fr 1fr; margin: 34px 0 22px; }
      .buy-box, .proof-box { background: var(--panel); border: 1px solid var(--line); border-radius: 4px 28px 4px 28px; padding: 26px; }
      .buy-box { background: linear-gradient(135deg, rgba(107,201,255,.14), rgba(255,118,92,.12)); border-color: rgba(107,201,255,.42); }
      .buy-price { font-size: 1.15rem; margin: 10px 0 6px; }
      .buy-price strong { color: var(--ink); display: block; font-family: "Bodoni 72", Didot, Georgia, serif; font-size: clamp(2.4rem, 5vw, 3.6rem); font-weight: 500; letter-spacing: -.05em; line-height: 1; }
      .buy-sub { color: var(--muted); margin: 0 0 18px; }
      .rating { color: var(--muted); margin: 0 0 12px; }
      .rating strong { color: var(--ink); }
      .proof-box blockquote, .benefit-grid blockquote, .review-card blockquote { border-left: 2px solid var(--secondary); color: var(--ink); font-size: 1.02rem; margin: 0 0 12px; padding-left: 12px; }
      .proof-box cite, .benefit-grid cite, .review-card cite { color: var(--muted); display: block; font-size: .82rem; font-style: normal; margin-top: 4px; }
      .proof-note { color: var(--muted); font-size: .92rem; margin: 6px 0 0; }
      .benefit-grid .feature-card p { margin-bottom: 14px; }
      .benefit-grid blockquote { font-size: .92rem; }
      .benefit-feature { color: var(--secondary); font-size: .74rem; font-weight: 800; letter-spacing: .14em; margin-bottom: 8px; text-transform: uppercase; }
      .compare-wrap { overflow-x: auto; }
      .compare { border-collapse: collapse; min-width: 620px; width: 100%; }
      .compare th, .compare td { border-bottom: 1px solid var(--line); padding: 14px 12px; text-align: left; vertical-align: top; }
      .compare thead th { color: var(--muted); font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; }
      .compare thead th:nth-child(2), .compare td:nth-child(2) { background: rgba(107,201,255,.08); color: var(--ink); font-weight: 700; }
      .compare tbody th { color: var(--muted); font-weight: 600; }
      .compare-note { color: var(--muted); font-size: .92rem; margin: 18px 0 0; max-width: 62rem; }
      .review-grid { display: grid; gap: 15px; grid-template-columns: repeat(3, 1fr); }
      .review-card { background: var(--panel); border: 1px solid var(--line); border-radius: 4px 22px 4px 22px; margin: 0; padding: 22px; }
      .review-card figcaption { margin-bottom: 10px; }
      .squad-title { font-size: clamp(2rem, 4vw, 3rem); margin: 0 0 12px; }
      #squads { padding-top: 0; }
      .review-cta { align-items: center; display: flex; flex-wrap: wrap; gap: 20px; margin-top: 26px; }
      @media (max-width: 820px) {
        .buy-proof, .review-grid { grid-template-columns: 1fr; }
        .section-head { display: block; }
        .section-head p { margin-top: 14px; }
      }
      @media (max-width: 820px) {
        .header-buy { margin-left: auto; }
        .hero { padding: 26px 0 12px; }
        .hero h1 { font-size: clamp(2.8rem, 12vw, 3.8rem); }
      }
      @media (max-width: 580px) {
        .sale-facts { gap: 8px 12px; }
        .hero-terms { font-size: .8rem; }
      }
      .eyebrow, .section-kicker, .journal-kicker, .stage-label, .method-label, .purchase-panel .eyebrow { font-size: .78rem; }
      .microproof, .photo-credit { font-size: .76rem; }
      .button { font-size: .82rem; }
      .section-head p, .feature-card p, .journal-card p, .editorial-card p, .method-card p, .purchase-panel p { font-size: 1.04rem; line-height: 1.58; }
      .journal-link, .editorial-card a, .featured-guide-copy .text-link { font-size: .8rem; }
      .spec-callout span, .price-note, .spec-row span, .spec-row strong, details p { font-size: 1rem; }
      @media (max-width: 760px) {
        .campaign-card img { height: auto; }
        .visual-main img { height: 330px; }
        .visual-card img { height: 200px; }
      }
    </style>
  </head>
  <body>
    <div class="topline">${HOLIDAY_TOPLINE}</div>
    <div class="shell">
      <header>
        <a class="brand" href="#top" aria-label="HC GamerLife home"><span class="brand-mark">HC</span> GAMERLIFE</a>
        <nav aria-label="Main navigation">
          <a href="#product">The headset</a>
          <a href="/gallery">Gallery</a>
          <a href="#journal">Journal</a>
          <a href="#setup">Your setup</a>
          <a href="#faq">FAQ</a>
          <a href="/quiz">Take the quiz</a>
        </nav>
        <a class="nav-cta header-buy" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL}</a>
      </header>
    </div>

    <main id="top">
      <div class="shell">
        <section class="hero">
          <div class="hero-copy">
            <div class="eyebrow">Final stock · in stock now</div>
            <h1>Now is the<br /><span>best time.</span></h1>
            <p>The HCG1 Pro is here while this stock lasts. It is the same wired headset — 53mm drivers, a detachable mic, and comfort for the long session. Regular price ${REGULAR_PRICE_LABEL}. This is final stock. We are not restocking. Checkout is on hcgamerlife.com. This site has no cart.</p>
            <ul class="sale-facts" aria-label="Price and stock">
              <li><strong>${REGULAR_PRICE_LABEL}</strong><span>Regular price</span></li>
              <li><strong>Free shipping</strong><span>Continental US</span></li>
              <li><strong>Final stock</strong><span>We are not restocking</span></li>
            </ul>
            <div class="actions">
              <a class="button button-primary" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL} <span aria-hidden="true">↗</span></a>
              <a class="button button-quiet" href="/quiz">Take the quiz</a>
            </div>
            <p class="hero-terms">Sold without warranty. 30-day returns (you pay return shipping unless the unit is defective). Defective units replaced within 90 days.</p>
          </div>
          <div class="hero-art" aria-label="HCG1 Pro Gaming Headset product photography" role="img">
            <div class="product-stage">
              <div class="stage-label"><strong>HCG1 PRO</strong> / FINAL STOCK</div>
              <img class="product-photo" src="/media/image?key=product-hero&amp;variant=product&amp;v=2" alt="Black and red HCG1 Pro Gaming Headset with detachable microphone" width="1000" height="1000" decoding="async" fetchpriority="high" />
              <div class="stage-note"><div class="price-note"><strong>${REGULAR_PRICE_LABEL}</strong> regular price · final stock · no restock.</div><div class="signal" aria-label="Three signal bars"><i></i><i></i><i></i></div></div>
              <div class="photo-credit">Official HCG1 product photography · 53mm drivers · wired 3.5mm</div>
            </div>
          </div>
        </section>

        <div class="stats" aria-label="Product highlights">
          <div class="stat"><strong>53mm drivers</strong><span>Hear footsteps, movement, and music in detail.</span></div>
          <div class="stat"><strong>Detachable mic</strong><span>Clear callouts when the match gets loud.</span></div>
          <div class="stat"><strong>${REGULAR_PRICE_LABEL}</strong><span>Regular price. Final stock. We are not restocking.</span></div>
        </div>

        <section id="gallery">
          <div class="section-head"><div><div class="eyebrow">See the HCG1</div><h2>Built to look as sharp as it sounds.</h2></div><p>Official catalog photography, in-hand stills, and product videos. <a class="text-link" href="/gallery">Open the full gallery ↗</a></p></div>
          <div class="visual-product">
            <article class="visual-main"><img src="/assets/gallery/catalog-hero.jpg" alt="HCG1 Pro Gaming Headset at a three-quarter angle with detachable microphone, cable, and inline controller" width="1500" height="1500" loading="lazy" decoding="async" /><div class="visual-caption"><h3>Focus on the play.</h3><p>The closed-back over-ear fit keeps the room out while the 53mm drivers keep the action clear.</p></div></article>
            <div class="visual-stack">
              <article class="visual-card"><img src="/assets/gallery/catalog-inner.jpg" alt="HCG1 inner ear cushions with red gamepad plates and red stitching" width="1500" height="1500" loading="lazy" decoding="async" /><span>All-weekend comfort</span></article>
              <article class="visual-card"><img src="/assets/gallery/catalog-inline.jpg" alt="HCG1 inline volume controller and PC adapter" width="1500" height="1500" loading="lazy" decoding="async" /><span>Clear comms, simple controls</span></article>
            </div>
          </div>
          <div class="spec-callout"><span class="spec-pip">53</span><div><strong>53mm stereo drivers</strong><span>20Hz–20kHz response, 32 ohms impedance, and an inline volume controller.</span></div></div>
        </section>

        <section id="scenes">
          <div class="section-head"><div><div class="eyebrow">HCG1 in session</div><h2>One jack. The devices that still have one.</h2></div><p>PC, DualSense, Xbox, PlayStation. The 3.5mm cable goes where the jack still lives. <a class="text-link" href="/gallery">See every still ↗</a></p></div>
          <div class="campaign-grid">
            <figure class="campaign-card"><img src="/assets/gallery/ugc-pc.jpg" alt="College gamer wearing the HCG1 at a PC desk" width="864" height="1152" decoding="async" /><figcaption><span>PC desk</span>Cable to the tower.</figcaption></figure>
            <figure class="campaign-card"><img src="/assets/gallery/ugc-dualsense.jpg" alt="Ranked player wearing the HCG1 with a DualSense controller" width="864" height="1152" decoding="async" /><figcaption><span>DualSense</span>The jack is on the pad.</figcaption></figure>
            <figure class="campaign-card"><img src="/assets/gallery/ugc-creator.jpg" alt="Creator holding the HCG1 at a streaming desk" width="864" height="1152" decoding="async" /><figcaption><span>Creator desk</span>One-hand hold.</figcaption></figure>
            <figure class="campaign-card"><img src="/assets/gallery/ugc-xbox.jpg" alt="Parent with the HCG1 in his lap and an Xbox controller" width="864" height="1152" decoding="async" /><figcaption><span>Xbox night</span>In the lap, pad on the table.</figcaption></figure>
            <figure class="campaign-card"><img src="/assets/gallery/ugc-playstation.jpg" alt="Couch gamer putting on the HCG1 in front of a TV" width="864" height="1152" decoding="async" /><figcaption><span>PlayStation</span>Putting it on.</figcaption></figure>
            <figure class="campaign-card"><img src="/assets/gallery/studio-table.jpg" alt="HCG1 Pro Gaming Headset on a table" width="1600" height="900" decoding="async" /><figcaption><span>Studio</span>The real headset, still.</figcaption></figure>
          </div>
        </section>

        <section id="quiz-invite">
          <div class="featured-guide">
            <div class="featured-guide-media"><img src="/assets/gallery/ugc-dualsense.jpg" alt="Ranked player wearing the HCG1 with a DualSense controller" width="864" height="1152" loading="lazy" decoding="async" /></div>
            <div class="featured-guide-copy"><div class="eyebrow">Gamer Audio Profile</div><h2>Four taps. Your band. Then the HCG1 Pro.</h2><p>Platform, play style, session length, and the pain that ends a night early. Unlock Immersed, Climbing, or Ready for Pro — then a straight path to the wired headset. Regular price ${REGULAR_PRICE_LABEL}. Final stock. We are not restocking.</p><a class="text-link" href="/quiz">Take the quiz ↗</a></div>
          </div>
        </section>

        <section id="journal">
          <div class="section-head"><div><div class="eyebrow">The HC GamerLife journal</div><h2>Play smarter. Set up better. Stay for the next round.</h2></div><p>Practical guides, honest game-night advice, and buyer’s notes for people who want their gear to disappear into the moment.</p></div>
          <div class="journal-grid">${JOURNAL_CARDS}</div>
        </section>

        <section id="field-notes">
          <div class="section-head"><div><div class="eyebrow">Start where you are</div><h2>A better session has more than one setting.</h2></div><p>Use the journal like a toolkit. Pick the problem in front of you, make one useful change, and come back when the next part of the setup needs attention.</p></div>
          <div class="editorial-grid">
            <article class="editorial-card"><div class="eyebrow">01 · Choose</div><h3>Find the right fit for your play style.</h3><p>Compare wired and wireless habits, comfort details, microphone choices, and the compatibility questions that matter before you buy.</p><a href="/journal/wired-vs-wireless-gaming-headsets">Open the buyer’s guide ↗</a></article>
            <article class="editorial-card"><div class="eyebrow">02 · Tune</div><h3>Make the room work harder for you.</h3><p>Fix echo, balance game and chat audio, clean up the cable path, and protect the directional cues that help you react sooner.</p><a href="/journal/fix-party-chat-echo">Start with the setup fixes ↗</a></article>
            <article class="editorial-card"><div class="eyebrow">03 · Play</div><h3>Give game night a little shape.</h3><p>Plan a low-pressure squad night, keep late arrivals included, and build a flexible rhythm that works for competitive and casual players.</p><a href="/journal/plan-a-low-pressure-squad-night">Plan the next session ↗</a></article>
            <article class="editorial-card"><div class="eyebrow">04 · Keep</div><h3>Stay comfortable for the long haul.</h3><p>Small fit checks, short resets, and simple care habits help your headset and your ears feel ready for the next round.</p><a href="/journal/long-session-headset-comfort">Read the comfort notes ↗</a></article>
          </div>
        </section>

        <section id="featured-guide">
          <div class="featured-guide">
            <div class="featured-guide-media"><img src="/assets/gallery/ugc-pc.jpg" alt="Player wearing the HCG1 at a PC desk" width="864" height="1152" loading="lazy" decoding="async" /></div>
            <div class="featured-guide-copy"><div class="eyebrow">Featured guide · Make the setup disappear</div><h2>Start with the habit, then choose the hardware.</h2><p>The best headset decision is rarely about the longest feature list. It is about the little friction you want to remove from every session: pairing menus, a microphone that sits too far away, a cable that catches on the chair, or cushions that make you quit early.</p><p>Our wired-versus-wireless guide turns those tradeoffs into a simple checklist. Read it before you shop, share it with a friend who is upgrading, or use it to tune the gear you already own.</p><a class="text-link" href="/journal/wired-vs-wireless-gaming-headsets">Read the featured guide ↗</a></div>
          </div>
        </section>

        <section id="method">
          <div class="section-head"><div><div class="eyebrow">Our editorial lens</div><h2>What we look for when gear meets real life.</h2></div><p>Every recommendation starts with the same question: does this make an actual session clearer, easier, or more comfortable?</p></div>
          <div class="method-grid">
            <article class="method-card"><h3>Clarity</h3><p>Can you follow voices, footsteps, movement, and music without turning the volume into a guessing game?</p></article>
            <article class="method-card"><h3>Communication</h3><p>Does the microphone keep your callouts understandable when the room and the match both get loud?</p></article>
            <article class="method-card"><h3>Comfort</h3><p>Does the fit stay easy through a full session, including glasses, breaks, and the inevitable “one more”?</p></article>
            <article class="method-card"><h3>Friction</h3><p>Can you connect, adjust, clean, and move the setup without needing a manual open beside you?</p></article>
          </div>
        </section>

        <section id="product">
          <div class="section-head"><div><div class="eyebrow">HCG1 Pro Wired Gaming Headset</div><h2>The complete wired headset for serious game time.</h2></div><p>Hear the action. Stay clear in comms. Plug in and play — no battery, no separate mic, and no complicated setup.</p></div>
          <div class="buy-proof">
            <div class="buy-box">
              <div class="eyebrow">Final stock</div>
              <p class="buy-price"><strong>${REGULAR_PRICE_LABEL}</strong></p>
              <p class="buy-sub">Regular price. Final stock. We are not restocking. Free shipping, continental US. Checkout is on hcgamerlife.com.</p>
              <a class="button button-primary" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL} <span aria-hidden="true">↗</span></a>
            </div>
            <div class="proof-box">
              <p class="rating"><strong>${AMAZON_RATING} out of 5</strong> from ${AMAZON_RATING_COUNT} Amazon ratings</p>
              <blockquote>“Almost all metal.”<cite>— Craig B., Amazon review</cite></blockquote>
              <blockquote>“No sound distortion!!”<cite>— Spencer H., Amazon review</cite></blockquote>
              <blockquote>“Played for 10 hours straight some days and it didn't hurt my head.”<cite>— Amazon review</cite></blockquote>
              <p class="proof-note">Reviewers also call out long-session comfort, a solid build, and clearer party chat.</p>
            </div>
          </div>
          <div class="feature-grid benefit-grid">
            ${BENEFITS.map((benefit) => `<article class="feature-card"><div class="benefit-feature">${benefit.feature}</div><h3>${benefit.title}</h3><p>${benefit.body}</p><blockquote>“${benefit.quote}”<cite>— ${benefit.author}</cite></blockquote></article>`).join("")}
          </div>
          <div class="purchase-panel" id="purchase-panel"><div><div class="eyebrow">Final stock</div><h3>Now is the best time to buy</h3><p>${GOB_SALE_TERMS} The HCG1 and the HCG1 Pro are the same headset. Checkout is on hcgamerlife.com. This site has no cart.</p></div><a class="button button-primary" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL} <span aria-hidden="true">↗</span></a></div>
        </section>
      </div>

      <div class="shell">
        <section id="compare">
          <div class="section-head"><div><div class="eyebrow">How it compares</div><h2>More than a budget headset. Less hassle than a full setup.</h2></div><p>Some entry-level headsets cost less. Some headphones are built for listening, not lobbies. HCG1 sits in the useful middle: 53mm drivers, a detachable mic, and inline controls in one wired headset.</p></div>
          <div class="compare-wrap"><table class="compare">
            <thead><tr><th scope="col"></th><th scope="col">HCG1 Pro</th><th scope="col">HyperX Cloud III (wired)</th><th scope="col">Turtle Beach Recon 70</th></tr></thead>
            <tbody>
              <tr><th scope="row">Drivers</th><td>53mm</td><td>53mm</td><td>40mm</td></tr>
              <tr><th scope="row">Microphone</th><td>Detachable boom</td><td>Detachable</td><td>Fixed, flip-to-mute</td></tr>
              <tr><th scope="row">Connection</th><td>Wired 3.5mm, adapter included</td><td>USB-C, USB-A, 3.5mm</td><td>Wired 3.5mm</td></tr>
              <tr><th scope="row">Battery to charge</th><td>None</td><td>None</td><td>None</td></tr>
            </tbody>
          </table></div>
          <p class="compare-note">HyperX includes more connection options and has a larger review base. Recon 70 usually costs less. Choose HCG1 when you want full-size drivers, a mic you can take off, and controls on the cord without paying for features you will not use. Comparing with a listening headphone like the Sennheiser HD 518? It is open-back with no built-in mic or controls. HCG1 includes both. Competitor specs from their Amazon product pages, ${AMAZON_SNAPSHOT_LABEL}.</p>
        </section>

        <section id="squads">
          <div class="buy-proof">
            <div class="buy-box">
              <div class="eyebrow">Esports clubs · LAN nights · the whole squad</div>
              <p class="buy-price"><strong>${REGULAR_PRICE_LABEL}</strong> each</p>
              <p class="buy-sub">Regular price. Final stock. We are not restocking. Free shipping, continental US. Checkout is on hcgamerlife.com.</p>
              <a class="button button-primary" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL} <span aria-hidden="true">↗</span></a>
            </div>
            <div class="proof-box">
              <h2 class="squad-title">Gear up the whole team.</h2>
              <p class="proof-note">One wired headset for every seat: 53mm drivers, a detachable mic for comms, and inline mute. No batteries to charge before practice. Ordering for a school team, club, or youth group and need more than our cart allows, or an invoice? Email <a class="text-link" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
            </div>
          </div>
        </section>

        <section id="reviews">
          <div class="section-head"><div><div class="eyebrow">Amazon reviews</div><h2>What reviewers noticed first.</h2></div><p><strong>${AMAZON_RATING} out of 5</strong> from ${AMAZON_RATING_COUNT} ratings on Amazon as of ${AMAZON_SNAPSHOT_LABEL}. Metal build, long-session comfort, clear voice chat, and no distracting distortion.</p></div>
          <div class="review-grid">
            ${NAMED_REVIEWS.map((review) => `<figure class="review-card"><figcaption><strong>${review.title}</strong></figcaption><blockquote>“${review.quote}”</blockquote><cite>— ${review.author}, Amazon review</cite></figure>`).join("")}
            <figure class="review-card"><blockquote>“${AMAZON_EXCERPTS.allAround}”</blockquote><cite>— Amazon review</cite></figure>
            <figure class="review-card"><blockquote>“${AMAZON_EXCERPTS.partyChat}”</blockquote><cite>— Amazon review</cite></figure>
            <figure class="review-card"><blockquote>“${AMAZON_EXCERPTS.build}”</blockquote><cite>— Amazon review</cite></figure>
          </div>
          <div class="review-cta"><a class="button button-primary" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL} <span aria-hidden="true">↗</span></a><a class="text-link" href="${AMAZON_LISTING_URL}" rel="noopener">Read every review on Amazon ↗</a></div>
        </section>
      </div>

      <section class="manifesto"><div class="shell"><div class="eyebrow">The player mindset</div><h2>Bring your whole self to the session.</h2><p>For the players who chase a cleaner callout, a closer finish, and the kind of comfort that lets the night unfold. HC GamerLife is gear for showing up again tomorrow.</p></div></section>

      <div class="shell">
        <section id="setup"><div class="details"><div class="details-copy"><div class="eyebrow">Your setup</div><h2>One jack. Every lobby.</h2><p>Use the included 3.5mm connection with the devices you already play on. The HCG1 is designed to move with you from desk to couch to wherever the next match starts.</p><p class="sale-terms">${GOB_SALE_TERMS}</p></div><div class="specs" aria-label="HCG1 specifications"><div class="spec-row"><span>Connection</span><strong>Wired 3.5mm · inline controls</strong></div><div class="spec-row"><span>Microphone</span><strong>Detachable boom · inline mute</strong></div><div class="spec-row"><span>Fit</span><strong>Closed-back over-ear</strong></div><div class="spec-row"><span>Compatibility</span><strong>PC · PlayStation · Xbox · Switch · mobile</strong></div><div class="spec-row"><span>Regular price</span><strong>${REGULAR_PRICE_LABEL}</strong></div><div class="spec-row"><span>Stock</span><strong>Final stock · no restock</strong></div><div class="spec-row"><span>Shipping</span><strong>Free · continental US</strong></div><div class="spec-row"><span>Coverage</span><strong>No warranty · 30-day returns</strong></div></div></div></section>
        <section id="faq"><div class="section-head"><div><div class="eyebrow">Quick answers</div><h2>Before you queue up.</h2></div><p>Keep the setup moving. Here are the details players ask about most.</p></div><div class="faq"><details><summary>Is the microphone removable?</summary><p>Yes. Remove the boom mic when you are playing solo or listening on the go.</p></details><details><summary>Does it work across consoles?</summary><p>Yes. The wired 3.5mm connection works with PC, PlayStation, Xbox, Nintendo Switch, and compatible mobile devices. Some setups may need the included adapter.</p></details><details><summary>Does it use active noise cancellation?</summary><p>No. The closed-back design offers passive isolation so you can stay focused without a battery or software.</p></details><details><summary>${FAQ_PRICE_QUESTION}</summary><p>${FAQ_PRICE_ANSWER}</p></details><details><summary>How is it supported?</summary><p>${FAQ_SUPPORT_ANSWER}</p></details></div></section>
        <section id="drop"><div class="closing"><div class="eyebrow">Your next main character arc</div><h2>Hear the play. Call the play. Own the moment.</h2><p>Checkout is on hcgamerlife.com. This site has no cart.</p><a class="button button-primary" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL} <span aria-hidden="true">↗</span></a></div></section>
      </div>
    </main>

    <div class="shell"><footer><div class="footer-row"><a class="brand" href="#top"><span class="brand-mark">HC</span> GAMERLIFE</a><span><a href="/terms">Terms</a> · <a href="/privacy-policy">Privacy</a> · <a href="/quiz">Take the quiz</a> · <a href="https://chromecave.com/shop/" target="_blank" rel="noopener noreferrer">ChromeCave Garage &amp; Desk Gear</a></span></div><p class="footer-legal">HC GamerLife · ${BUSINESS_ADDRESS}</p></footer></div>
  </body>
</html>`;

const HEADERS = {
  "content-type": "text/html; charset=UTF-8",
  "cache-control": "public, max-age=0, must-revalidate",
  "content-security-policy": "default-src 'self'; style-src 'unsafe-inline'; img-src 'self' https://www.hcgamerlife.com https://hcgamerlife.com https://raw.githubusercontent.com data:; media-src 'self'; script-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), fullscreen=(self)",
  "strict-transport-security": "max-age=31536000"
};

const galleryFigures = (items: GalleryItem[]): string => items.map((item) =>
  `<figure class="shot" data-full="${item.src}"><button type="button" aria-label="Open ${item.caption}"><img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" /></button><figcaption><span>${item.kicker}</span>${item.caption}</figcaption></figure>`
).join("");

const galleryVideos = (items: GalleryVideo[]): string => items.map((item) =>
  `<figure class="clip ${item.orientation}"><video controls playsinline preload="metadata" poster="${item.poster}" aria-label="${item.alt}"><source src="${item.src}" type="video/mp4" /></video><figcaption><span>${item.kicker}</span>${item.caption}</figcaption></figure>`
).join("");

function renderGallery(): Response {
  const galleryUrl = `${SITE_URL}/gallery`;
  const jsonLd = safeJsonLd({
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "HCG1 Pro Gaming Headset gallery",
    url: galleryUrl,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@type": "Product", name: "HCG1 Pro Gaming Headset", brand: { "@type": "Brand", name: "HC GamerLife" } },
    image: ALL_GALLERY_ITEMS.map((item) => `${SITE_URL}${item.src}`),
    video: GALLERY_VIDEOS.map((item) => ({
      "@type": "VideoObject",
      name: item.caption,
      description: item.alt,
      thumbnailUrl: `${SITE_URL}${item.poster}`,
      contentUrl: `${SITE_URL}${item.src}`,
      uploadDate: "2026-09-06"
    }))
  });
  const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0a0e16" />
    <meta name="description" content="Official HCG1 Pro Gaming Headset photography, in-session stills, and product videos: catalog angles, in-hand scale, PC, DualSense, Xbox, and PlayStation." />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${galleryUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="HC GamerLife" />
    <meta property="og:url" content="${galleryUrl}" />
    <meta property="og:title" content="HCG1 gallery | HC GamerLife" />
    <meta property="og:description" content="The real HCG1: catalog stills, in-session photos, and product videos." />
    <meta property="og:image" content="${SEO_IMAGE_URL}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="HCG1 gallery | HC GamerLife" />
    <meta name="twitter:description" content="Official stills, in-session photos, and product videos of the HCG1 Pro Gaming Headset." />
    <meta name="twitter:image" content="${SEO_IMAGE_URL}" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <script type="application/ld+json">${jsonLd}</script>
    <title>HCG1 gallery | HC GamerLife</title>
    <style>
      :root { color-scheme: dark; --ink:#f5f7fb; --muted:#a8b1c4; --line:rgba(181,196,224,.16); --bg:#0a0e16; --panel:#101722; --red:#ff4f5e; --secondary:#6bc9ff; --max:1160px; }
      * { box-sizing: border-box; }
      body { margin:0; background:radial-gradient(circle at 12% -10%, rgba(255,79,94,.16), transparent 28rem), var(--bg); color:var(--ink); font-family:Inter, ui-sans-serif, system-ui, sans-serif; line-height:1.5; }
      a { color:inherit; text-decoration:none; }
      img { display:block; max-width:100%; }
      .shell { width:min(var(--max), calc(100% - 40px)); margin:0 auto; }
      header { align-items:center; display:flex; justify-content:space-between; padding:25px 0; }
      .brand { align-items:center; display:inline-flex; font-weight:850; gap:11px; letter-spacing:-.04em; }
      .brand-mark { align-items:center; background:var(--red); border-radius:10px; color:#19090e; display:inline-flex; font-size:.8rem; height:33px; justify-content:center; width:38px; }
      nav { display:flex; gap:22px; }
      nav a { color:var(--muted); font-size:.88rem; }
      nav a:hover, nav a:focus-visible { color:var(--ink); }
      .nav-cta { background:var(--red); border-radius:999px; color:#210a10; font-size:.8rem; font-weight:800; padding:9px 15px; white-space:nowrap; }
      .hero { padding:36px 0 20px; }
      .eyebrow { color:var(--secondary); font-size:.73rem; font-weight:800; letter-spacing:.18em; text-transform:uppercase; }
      h1 { font-size:clamp(2.6rem, 7vw, 5.4rem); letter-spacing:-.08em; line-height:.92; margin:10px 0 16px; max-width:16ch; }
      h1 span { color:var(--red); }
      .lede { color:var(--muted); font-size:1.05rem; max-width:38rem; }
      h2 { font-size:clamp(1.6rem, 3vw, 2.4rem); letter-spacing:-.05em; margin:0 0 18px; }
      section { padding:42px 0 10px; }
      .grid { display:grid; gap:14px; grid-template-columns:repeat(3, 1fr); }
      .grid.dense { grid-template-columns:repeat(4, 1fr); }
      .shot { background:var(--panel); border:1px solid var(--line); border-radius:16px; margin:0; overflow:hidden; }
      .shot button { background:#111; border:0; cursor:zoom-in; display:block; padding:0; width:100%; }
      .shot img { height:240px; object-fit:cover; width:100%; }
      .shot figcaption { font-size:.8rem; padding:12px 14px 14px; }
      .shot figcaption span, .clip figcaption span { color:var(--secondary); display:block; font-size:.66rem; font-weight:800; letter-spacing:.12em; margin-bottom:3px; text-transform:uppercase; }
      .clips { display:grid; gap:14px; grid-template-columns:1.2fr .8fr; }
      .clip { background:var(--panel); border:1px solid var(--line); border-radius:16px; margin:0; overflow:hidden; }
      .clip video { background:#111; display:block; width:100%; height:auto; }
      .clip.landscape video { aspect-ratio:16/9; object-fit:cover; }
      .clip.portrait { grid-row: span 2; }
      .clip.portrait video { aspect-ratio:9/16; max-height:640px; object-fit:cover; margin:0 auto; }
      .clip figcaption { font-size:.8rem; padding:12px 14px 14px; }
      footer { border-top:1px solid var(--line); color:var(--muted); font-size:.8rem; margin-top:48px; padding:24px 0 36px; }
      dialog { background:#0a0e16; border:1px solid var(--line); border-radius:18px; color:var(--ink); max-width:min(920px, 94vw); padding:16px; }
      dialog::backdrop { background:rgba(5,8,13,.78); }
      dialog img { max-height:78vh; object-fit:contain; width:100%; }
      dialog form { margin-top:12px; text-align:right; }
      dialog button { background:transparent; border:1px solid var(--line); border-radius:999px; color:var(--ink); cursor:pointer; padding:8px 14px; }
      :focus-visible { outline:2px solid var(--secondary); outline-offset:3px; }
      @media (max-width: 820px) {
        nav { display:none; }
        .grid, .grid.dense, .clips { grid-template-columns:repeat(2, 1fr); }
        .clip.portrait { grid-row: auto; }
      }
      @media (max-width: 560px) {
        .grid, .grid.dense, .clips { grid-template-columns:1fr; }
        .shot img { height:280px; }
        .clip.portrait video { max-height:none; }
      }
    </style>
  </head>
  <body>
    <div class="shell">
      <header>
        <a class="brand" href="/"><span class="brand-mark">HC</span> GAMERLIFE</a>
        <nav aria-label="Main navigation">
          <a href="/#product">The headset</a>
          <a href="/gallery" aria-current="page">Gallery</a>
          <a href="/#journal">Journal</a>
          <a href="/quiz">Take the quiz</a>
        </nav>
        <a class="nav-cta header-buy" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL}</a>
      </header>
      <main>
        <section class="hero">
          <div class="eyebrow">HCG1 photography</div>
          <h1>The headset.<br /><span>As it is.</span></h1>
          <p class="lede">Official catalog plates, in-hand stills, session photos, and the HCG1 videos. No generic stand-in. No phone jack.</p>
        </section>
        <section>
          <h2>Video</h2>
          <div class="clips">${galleryVideos(GALLERY_VIDEOS)}</div>
        </section>
        <section>
          <h2>Catalog</h2>
          <div class="grid">${galleryFigures(GALLERY_CATALOG)}</div>
        </section>
        <section>
          <h2>In hand</h2>
          <div class="grid dense">${galleryFigures(GALLERY_STUDIO)}</div>
        </section>
        <section>
          <h2>In session</h2>
          <div class="grid">${galleryFigures(GALLERY_UGC)}</div>
        </section>
      </main>
      <footer>HC GamerLife · ${BUSINESS_ADDRESS} · <a href="/terms">Terms</a> · <a href="/privacy-policy">Privacy</a></footer>
    </div>
    <dialog id="lightbox" aria-label="Photograph">
      <img alt="" />
      <form method="dialog"><button type="submit">Close</button></form>
    </dialog>
    <script>
      const box = document.getElementById("lightbox");
      const frame = box.querySelector("img");
      document.querySelectorAll(".shot").forEach((shot) => {
        shot.querySelector("button").addEventListener("click", () => {
          frame.src = shot.getAttribute("data-full");
          frame.alt = shot.querySelector("img").alt;
          box.showModal();
        });
      });
    </script>
  </body>
</html>`;
  return new Response(page, { headers: HEADERS });
}

function notFoundPage(): Response {
  const page = `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="robots" content="noindex, nofollow" /><link rel="canonical" href="${SITE_URL}/" /><link rel="icon" href="/favicon.svg" type="image/svg+xml" /><title>Page not found | HC GamerLife</title><style>:root{color-scheme:dark;--ink:#f5f7fb;--muted:#a8b1c4;--bg:#0a0e16;--red:#ff4f5e;--secondary:#6bc9ff}body{background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,sans-serif;margin:0;min-height:100vh;display:grid;place-items:center;padding:32px}main{max-width:28rem}.eyebrow{color:var(--secondary);font-size:.73rem;font-weight:800;letter-spacing:.18em;text-transform:uppercase}h1{font-size:clamp(2.4rem,8vw,4.2rem);letter-spacing:-.07em;line-height:.95}p{color:var(--muted)}a{color:var(--red)}</style></head><body><main><div class="eyebrow">404</div><h1>This path is a miss.</h1><p>That page is not on HC GamerLife. Head back to the <a href="/">HCG1 home</a> or the <a href="/gallery">gallery</a>.</p></main></body></html>`;
  const headers = new Headers(HEADERS);
  headers.set("cache-control", "public, max-age=0, must-revalidate");
  return new Response(page, { status: 404, headers });
}

async function servePublicAsset(request: Request, env: Env, pathname: string): Promise<Response> {
  const inbound = new Headers();
  const range = request.headers.get("Range");
  if (range) inbound.set("Range", range);
  const assetRequest = new Request(new URL(pathname, request.url).toString(), { method: "GET", headers: inbound });
  const upstream = await env.ASSETS.fetch(assetRequest);
  if (upstream.status === 404) {
    if (pathname.includes(".")) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=UTF-8", "cache-control": "no-store", "strict-transport-security": "max-age=31536000" } });
    return notFoundPage();
  }
  const headers = new Headers(upstream.headers);
  if (pathname.startsWith("/assets/")) headers.set("cache-control", "public, max-age=31536000, immutable");
  else if (pathname.startsWith("/brand/")) headers.set("cache-control", "public, max-age=604800");
  else headers.set("cache-control", "public, max-age=3600");
  headers.set("strict-transport-security", "max-age=31536000");
  if (pathname.endsWith(".mp4") && !headers.has("accept-ranges")) headers.set("accept-ranges", "bytes");
  if (request.method === "HEAD") return new Response(null, { status: upstream.status, headers });
  return new Response(upstream.body, { status: upstream.status, headers });
}

function renderArticle(article: Article): Response {
  const imageKey = articleMediaKey(article);
  const articleUrl = `${SITE_URL}/journal/${article.slug}`;
  const articleImageUrl = `${SITE_URL}/media/image?key=${imageKey}&variant=hero&v=4`;
  const articleJsonLd = safeJsonLd({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    articleSection: article.section,
    mainEntityOfPage: articleUrl,
    image: [articleImageUrl],
    author: { "@type": "Organization", name: "HC GamerLife", url: SITE_URL },
    publisher: { "@type": "Organization", name: "HC GamerLife", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.svg` } },
    isPartOf: { "@type": "WebSite", name: "HC GamerLife", url: SITE_URL }
  });
  const breadcrumbJsonLd = safeJsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "HC GamerLife", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/#journal` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl }
    ]
  });
  const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#0a0e16" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <meta name="description" content="${article.excerpt}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="author" content="HC GamerLife" />
    <link rel="canonical" href="${articleUrl}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="HC GamerLife" />
    <meta property="og:url" content="${articleUrl}" />
    <meta property="og:title" content="${article.title} | HC GamerLife" />
    <meta property="og:description" content="${article.excerpt}" />
    <meta property="og:image" content="${articleImageUrl}" />
    <meta property="og:image:alt" content="${article.title}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${article.title} | HC GamerLife" />
    <meta name="twitter:description" content="${article.excerpt}" />
    <meta name="twitter:image" content="${articleImageUrl}" />
    <link rel="manifest" href="/site.webmanifest" />
    <script type="application/ld+json">${articleJsonLd}</script>
    <script type="application/ld+json">${breadcrumbJsonLd}</script>
    <title>${article.title} | HC GamerLife</title>
    <style>
      :root { color-scheme: dark; --ink:#f5f7fb; --muted:#a8b1c4; --line:rgba(181,196,224,.16); --bg:#0a0e16; --panel:#101722; --red:#ff4f5e; --secondary:#6bc9ff; }
      * { box-sizing: border-box; }
      body { margin:0; background:var(--bg); color:var(--ink); font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; line-height:1.6; }
      a { color:inherit; text-decoration:none; }
      .wrap { margin:0 auto; max-width:1040px; padding:0 24px; }
      header { align-items:center; display:flex; justify-content:space-between; padding:25px 0; }
      .brand { align-items:center; display:inline-flex; font-weight:850; gap:11px; letter-spacing:-.04em; }
      .brand-mark { align-items:center; background:var(--red); border-radius:10px; color:#19090e; display:inline-flex; font-size:.8rem; height:33px; justify-content:center; width:38px; }
      .back { color:var(--muted); font-size:.86rem; }
      .back:hover { color:var(--ink); }
      .hero { border-bottom:1px solid var(--line); padding:58px 0 54px; }
      .kicker { color:var(--secondary); font-size:.72rem; font-weight:800; letter-spacing:.18em; text-transform:uppercase; }
      h1 { font-size:clamp(2.75rem,7vw,5.8rem); letter-spacing:-.085em; line-height:.94; margin:13px 0 21px; max-width:850px; }
      .dek { color:var(--muted); font-size:1.15rem; max-width:650px; }
      .feature { border:1px solid var(--line); border-radius:22px; margin:42px 0; overflow:hidden; }
      .feature img { display:block; height:clamp(240px,38vw,430px); object-fit:cover; width:100%; }
      .prose { max-width:730px; padding-bottom:80px; }
      .prose h2 { font-size:1.75rem; letter-spacing:-.04em; line-height:1.1; margin:39px 0 12px; }
      .prose p { color:#d6dce7; font-size:1.04rem; margin:0 0 17px; }
      .callout { background:linear-gradient(135deg,rgba(107,201,255,.1),rgba(255,79,94,.08)); border:1px solid var(--line); border-radius:16px; color:#dfe6f1; margin:30px 0; padding:20px 22px; }
      .more { border-top:1px solid var(--line); padding:34px 0 70px; }
      .more h2 { font-size:1.5rem; letter-spacing:-.04em; }
      .more a { color:var(--secondary); }
      footer { border-top:1px solid var(--line); color:var(--muted); font-size:.8rem; padding:25px 0 40px; }
      @media (max-width:580px) { header { padding:18px 0; } .hero { padding-top:38px; } .wrap { padding:0 16px; } }
      /* Keep the journal in the same signal-noir world as the home page. */
      :root { --bg:#14110f; --panel:#201b18; --ink:#f5efe4; --muted:#b4ac9f; --line:rgba(245,239,228,.16); --secondary:#6bc9ff; --coral:#ff765c; }
      html { background:#0d0b0a; overflow-x:clip; }
      body { background:radial-gradient(circle at 90% 10%,rgba(255,118,92,.13),transparent 22rem),#14110f; font-family:"Avenir Next","Century Gothic","Trebuchet MS",sans-serif; overflow-x:clip; }
      h1, .prose h2, .more h2 { font-family:"Bodoni 72",Didot,"Iowan Old Style",Baskerville,Georgia,serif; font-weight:500; }
      .brand { font-family:"IBM Plex Mono","Courier New",monospace; font-size:.78rem; letter-spacing:.16em; }
      .brand-mark { background:var(--brand-red, #ff4f5e); border-radius:3px; color:#210a10; }
      .kicker { color:var(--secondary); font-family:"IBM Plex Mono","Courier New",monospace; }
      .hero { border-bottom-color:var(--line); }
      .feature { border-radius:4px 34px 4px 34px; box-shadow:0 18px 55px rgba(0,0,0,.25); }
      .callout { background:linear-gradient(135deg,rgba(107,201,255,.12),rgba(255,118,92,.12)); border-color:rgba(107,201,255,.35); border-radius:4px 22px 4px 22px; }
      .more a { color:var(--secondary); }
      /* Legibility pass: preserve the editorial voice while giving reading copy a comfortable floor. */
      .brand { font-size:.82rem; }
      .back { font-size:.94rem; line-height:1.4; }
      .kicker { font-size:.78rem; line-height:1.4; }
      .dek { font-size:1.2rem; line-height:1.55; }
      .prose p { font-size:1.08rem; line-height:1.72; }
      .prose h2 { font-size:clamp(1.85rem, 4vw, 2.25rem); line-height:1.12; }
      .callout { font-size:1rem; line-height:1.6; }
      .more { font-size:1rem; }
      .more h2 { font-size:1.7rem; }
      footer { font-size:.88rem; }
      @media (max-width:580px) {
        .dek { font-size:1.08rem; }
        .prose p { font-size:1.05rem; }
      }
      .brand-mark { background:var(--brand-red, #ff4f5e); color:#210a10; }
      .kicker, .more a { color:var(--brand-red, #ff4f5e); }
      .back { font-size:1rem; }
      .kicker { font-size:.82rem; }
      .dek { font-size:1.22rem; }
      .prose p { font-size:1.1rem; }
      .callout, .more { font-size:1.04rem; }
    </style>
  </head>
  <body>
    <div class="wrap"><header><a class="brand" href="/"><span class="brand-mark">HC</span> GAMERLIFE</a><a class="back" href="${ORG_HOME_CHECKOUT_URL}">${SHOP_CTA_LABEL} ↗</a></header></div>
    <main><div class="wrap"><section class="hero"><div class="kicker">${article.section}</div><h1>${article.title}</h1><p class="dek">${article.excerpt}</p></section><figure class="feature"><img src="/media/image?key=${imageKey}&amp;variant=hero&amp;v=3" alt="${article.title}" decoding="async" fetchpriority="high" /></figure><article class="prose">${article.body}<div class="callout"><strong>Make the next session easier.</strong><br />Save this guide, share it with your squad, and explore the HCG1 setup when you are ready for a simple, wired connection.</div></article><section class="more"><h2>Keep exploring</h2><p><a href="${ORG_HOME_CHECKOUT_URL}">Shop the HCG1 Pro on hcgamerlife.com</a> · <a href="/#setup">See the setup guide</a> · <a href="/#journal">Browse every guide</a></p></section></div></main>
    <div class="wrap"><footer><a class="brand" href="/"><span class="brand-mark">HC</span> GAMERLIFE</a> · <a href="/terms">Terms</a> · <a href="/privacy-policy">Privacy</a></footer></div>
  </body>
</html>`;
  return new Response(page, { headers: HEADERS });
}

const clampDimension = (value: string | null, fallback: number, maximum: number): number => {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? Math.min(Math.max(parsed, 120), maximum) : fallback;
};

const negotiatedFormat = (request: Request): "avif" | "webp" | undefined => {
  const accept = request.headers.get("accept") ?? "";
  if (accept.includes("image/avif")) return "avif";
  if (accept.includes("image/webp")) return "webp";
  return undefined;
};

async function serveOptimizedImage(request: Request, url: URL): Promise<Response> {
  const sourceKey = url.searchParams.get("key") ?? "";
  const source = MEDIA_SOURCES[sourceKey];
  if (!source) return new Response("Unknown media asset", { status: 404 });

  const width = clampDimension(url.searchParams.get("width"), 1200, 2400);
  const height = clampDimension(url.searchParams.get("height"), 900, 2400);
  const requestedFit = url.searchParams.get("fit");
  const fit = requestedFit === "contain" || requestedFit === "scale-down" ? requestedFit : "cover";
  const format = negotiatedFormat(request);
  const requestedVariant = url.searchParams.get("variant");
  const defaultVariant = sourceKey === "product-hero" ? "product" : sourceKey === "product-angle" ? "hero" : "card";
  const variant = requestedVariant === "public" || requestedVariant === "product" || requestedVariant === "hero" || requestedVariant === "card"
    ? requestedVariant
    : defaultVariant;
  const imageDeliverySource = source.includes("imagedelivery.net/") ? `${source}/${variant}` : source;
  const cacheUrl = new URL(request.url);
  cacheUrl.searchParams.set("format", format ?? "source");
  const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });
  const cache = (caches as unknown as { default: Cache }).default;
  let cached: Response | undefined;
  try {
    cached = await cache.match(cacheKey);
  } catch {
    cached = undefined;
  }
  if (cached) return cached;

  let upstream: Response | undefined;
  try {
    upstream = source.includes("imagedelivery.net/")
      ? await fetch(imageDeliverySource)
      : await fetch(source, {
          cf: {
            image: {
              fit,
              width,
              height,
              quality: 82,
              ...(format ? { format } : {})
            }
          }
        } as RequestInit);
  } catch {
    upstream = undefined;
  }

  if (!upstream?.ok) {
    try {
      upstream = await fetch(imageDeliverySource);
    } catch {
      upstream = undefined;
    }
  }
  if (!upstream?.ok) return new Response("Media source unavailable", { status: 502 });
  const headers = new Headers(upstream.headers);
  headers.set("cache-control", "public, max-age=31536000, immutable");
  headers.set("cdn-cache-control", "public, max-age=31536000, immutable");
  headers.set("vary", "Accept");
  headers.set("cross-origin-resource-policy", "same-origin");
  const response = new Response(upstream.body, { status: upstream.status, headers });
  try {
    await cache.put(cacheKey, response.clone());
  } catch {
    // Cache writes are best effort; the transformed response is still valid.
  }
  return response;
}

function withHsts(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("strict-transport-security", "max-age=31536000");
  headers.set("x-frame-options", "DENY");
  return new Response(response.body, { status: response.status, headers });
}

function htmlHead(status: number): Response {
  return new Response(null, { status, headers: HEADERS });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    return withHsts(await handleRequest(request, env));
  }
};

async function handleRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (url.hostname === `www.${APEX_HOST}` || (url.hostname === APEX_HOST && url.protocol === "http:")) {
    return Response.redirect(`https://${APEX_HOST}${url.pathname}${url.search}`, 301);
  }
  if (url.pathname === "/api/quiz") {
    return handleQuizApi(request, env);
  }
  if (url.pathname === "/api/stripe/webhook") {
    return handleStripeWebhook(request, env);
  }
  if (url.pathname === "/api/shopify/iws-label") {
    return handleIwsLabelWebhook(request, env);
  }
  if (url.pathname.startsWith("/api/")) {
    return new Response(JSON.stringify({ ok: false, error: "Not found" }), {
      status: 404,
      headers: { "content-type": "application/json; charset=UTF-8", "cache-control": "no-store" }
    });
  }
  if (
    url.pathname.startsWith("/assets/") ||
    url.pathname.startsWith("/brand/") ||
    /^\/[0-9a-f]{32}\.txt$/.test(url.pathname)
  ) {
    return servePublicAsset(request, env, url.pathname);
  }
  if (url.pathname.startsWith("/go/")) {
    const target = trackedShopifyUrl(url.pathname.slice(4).replace(/\/+$/, ""), url.searchParams.get("c"));
    if (!target) return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
    return new Response(null, {
      status: 302,
      headers: { location: target, "cache-control": "no-store", "referrer-policy": "strict-origin-when-cross-origin" }
    });
  }
  if (url.pathname === "/healthz") {
    return new Response(JSON.stringify({ ok: true, service: "hc-gamer-life" }), {
      headers: { "content-type": "application/json; charset=UTF-8", "cache-control": "no-store" }
    });
  }
  if (url.pathname === "/robots.txt") {
    return new Response(`User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
      headers: { "content-type": "text/plain; charset=UTF-8", "cache-control": "public, max-age=3600" }
    });
  }
  if (url.pathname === "/llms.txt") {
    const llmsBody = [
      "# HC GamerLife",
      "",
      "> HCG1 Pro wired gaming headset — 53mm drivers, detachable boom microphone, inline mute and volume, and spring-steel frame for PC, PlayStation, Xbox, Nintendo Switch, and mobile.",
      "",
      `Canonical base URL: ${SITE_URL}`,
      "",
      "## Key Pages",
      `- Home & HCG1 Pro Overview: ${SITE_URL}/`,
      `- Gamer Audio Profile Quiz: ${SITE_URL}/quiz`,
      `- Product & Lifestyle Gallery: ${SITE_URL}/gallery`,
      `- Setup & Gaming Guides: ${SITE_URL}/#journal`,
      `- Terms of Sale: ${SITE_URL}/terms`,
      `- Privacy Policy: ${SITE_URL}/privacy-policy`,
      `- Sitemap: ${SITE_URL}/sitemap.xml`,
      "",
      "## Product Facts",
      "- Product: HCG1 Pro Wired Gaming Headset (3.5mm universal jack)",
      `- Regular price: ${REGULAR_PRICE_LABEL} (final stock, free shipping in continental US)`,
      `- Official checkout: ${SHOPIFY_PRODUCT_URL}`,
      `- Contact: ${CONTACT_EMAIL}`,
      ""
    ].join("\n");
    return new Response(request.method === "HEAD" ? null : llmsBody, {
      headers: { "content-type": "text/plain; charset=UTF-8", "cache-control": "public, max-age=3600" }
    });
  }
  if (url.pathname === "/sitemap.xml") {
    return new Response(SITEMAP_XML, {
      headers: { "content-type": "application/xml; charset=UTF-8", "cache-control": "public, max-age=3600" }
    });
  }
  if (url.pathname === "/site.webmanifest") {
    return new Response(MANIFEST_JSON, {
      headers: { "content-type": "application/manifest+json; charset=UTF-8", "cache-control": "public, max-age=3600" }
    });
  }
  if (url.pathname === "/favicon.svg") {
    return new Response(FAVICON, { headers: { "content-type": "image/svg+xml; charset=UTF-8", "cache-control": "public, max-age=31536000, immutable" } });
  }
  if (url.pathname === "/checkout/config") {
    return new Response(JSON.stringify({ ready: false, checkout: "shopify", url: SHOPIFY_PRODUCT_URL }), {
      headers: { "content-type": "application/json; charset=UTF-8", "cache-control": "no-store" }
    });
  }
  if (url.pathname === "/checkout" || url.pathname === "/checkout/") return shopifyCheckoutRedirect();
  const legal = legalKind(url.pathname);
  if (legal) {
    if (request.method === "HEAD") return htmlHead(200);
    return renderLegalPage(legal);
  }
  if (url.pathname.startsWith("/journal/")) {
    const slug = decodeURIComponent(url.pathname.slice("/journal/".length)).replace(/\/+$/, "");
    const article = ARTICLES.find((candidate) => candidate.slug === slug);
    if (!article) return notFoundPage();
    if (request.method === "HEAD") return htmlHead(200);
    return renderArticle(article);
  }
  if (url.pathname === "/media/image") return serveOptimizedImage(request, url);
  if (url.pathname === "/gallery" || url.pathname === "/gallery/") {
    if (request.method === "HEAD") return htmlHead(200);
    return renderGallery();
  }
  if (url.pathname === "/quiz" || url.pathname === "/quiz/") {
    if (request.method === "HEAD") return htmlHead(200);
    return renderQuizPage();
  }
  if (url.pathname === "/" || url.pathname === "") {
    if (request.method === "HEAD") return htmlHead(200);
    return new Response(PAGE, { headers: HEADERS });
  }
  if (url.pathname.includes(".")) {
    return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=UTF-8", "cache-control": "no-store" } });
  }
  if (request.method === "HEAD") return htmlHead(404);
  return notFoundPage();
}

