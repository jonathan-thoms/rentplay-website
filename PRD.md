# Product Requirements Document: RentPlay Kerala Booking Website

## 1. Overview
Mobile-first single-page booking web app for **RentPlay Kerala**, a PlayStation 5 rental service in Kerala. Built to convert Instagram profile and ad traffic into structured **WhatsApp** or **Instagram DM** booking requests in under 30 seconds. Visual identity: "Vice City × Kerala" — original comic-panel artwork of Kerala scenes, a hero panel carousel, and a booking backdrop that swaps to the selected console edition's art.

## 2. Business Configuration (`CONFIG` in `app.js`)
- **Brand Name:** RentPlay Kerala
- **WhatsApp Number:** `917012806955`
- **Instagram Handle:** `rentplay.ps5` (Profile URL: `https://instagram.com/rentplay.ps5`, DM URL: `https://ig.me/m/rentplay.ps5`)
- **Extra Controller Rate:** `₹50` per day (`₹50 × number of days`)

### Console Editions & Pricing
1. **Console 1 — GTA VI Solo Edition (`standard`)**
   - **Included Games:** Grand Theft Auto VI, Astro Bot
   - **Rates (with 1 DualSense Controller):**
     - `1 Day` (1 day): `₹899`
     - `3 Days` (3 days): `₹2,399`
     - `1 Week` (7 days): `₹3,999`
2. **Console 2 — Ultimate Party Edition (`pro`)** *(Badge: "Most Popular")*
   - **Included Games:** Grand Theft Auto VI, Grand Theft Auto V, EA Sports FC 27 (FIFA 27), Mortal Kombat, Astro Bot
   - **Rates (with 1 DualSense Controller):**
     - `1 Day` (1 day): `₹1,099`
     - `3 Days` (3 days): `₹2,999`
     - `1 Week` (7 days): `₹4,999`

## 3. Page Sections & Functional Requirements

### A. Sticky Top Bar
- Left: Pure CSS/HTML collapsible wordmark (`RentPlay` at `scrollY <= 40`, smoothly collapsing `ent` and `lay` into `RP` when scrolled past `40px`).
- Right: Compact **"Book Now"** button scrolling smoothly to the calculator.

### B. Hero Section
- Headline: **"Play GTA VI on PS5. Delivered to Your Door."**
- Subheadline: *"Choose between our GTA VI Solo console or the 5-Game Ultimate Party PS5 (with EA FC 27 & Mortal Kombat). Delivered across Kerala."*
- Trust Badges: `GTA VI Preloaded` • `2 Console Editions` • `Wi-Fi Ready`

### C. Interactive 4-Step Booking & Price Calculator
1. **Step 1 — Choose Your PS5 Console & Games:**
   - Two selectable cards clearly listing the preloaded game pills for **Standard Edition** (GTA VI, Astro Bot) and **Ultimate Party Edition** (GTA VI, GTA V, EA FC 27 / FIFA 27, Mortal Kombat, Astro Bot).
2. **Step 2 — Select Rental Duration:**
   - Radio cards for **1 Day (24 Hrs)**, **3 Days**, and **1 Week (7 Days)** dynamically showing the price for the currently selected console edition.
3. **Step 3 — Controllers:**
   - Toggle between **1 DualSense Controller (Included)** and **2 DualSense Controllers (+₹50/day)**, dynamically displaying the exact add-on subtotal (`+₹50` for 1 day, `+₹150` for 3 days, `+₹350` for 1 week).
4. **Step 4 — Delivery Details & Live Quote Box:**
   - Inputs: **Full Name**, **Phone Number**, **Delivery Location / City**, and **Handover Date & Time**.
   - Live Quote Summary: Shows selected Console Edition, Duration, Controller Count, and **Total Payable (`basePrice + (extraControllers * 50 * days)`)**.
   - **Dual Checkout Buttons:**
     1. **Primary CTA — "Book via WhatsApp":** Opens `https://wa.me/917012806955?text=${encodeURIComponent(bookingSummary)}` in a new tab.
     2. **Secondary CTA — "Book via Instagram DM":** Copies the formatted booking summary to the user's clipboard, shows a toast notification (*"Booking details copied! Paste in Instagram DM"*), and opens `https://ig.me/m/rentplay.ps5` (with fallback to `https://instagram.com/rentplay.ps5`).

### D. What's Included & Rental Rules FAQ
- **Box Contents:** PS5 Console, 1 or 2 DualSense Controllers, HDMI 2.1 Cable, Power Cord, USB-C Charging Cable (do not list a console stand).
- **Accordion FAQ:**
  - *Can I connect to Wi-Fi?* Yes, you are free to connect to Wi-Fi—just keep our preloaded PSN account signed in.
  - *Can I extend my booking?* Yes, message us at least 3 hours before your scheduled return time for discounted extension rates.
  - *How does delivery work?* Doorstep delivery and pickup with quick Govt ID verification at handover.

### E. Footer
- Direct links to **WhatsApp (`+91 70128 06955`)** and **Instagram (`@rentplay.ps5`)**.