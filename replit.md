# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

---

## TailoHive Mobile App

**TailoHive** is a full-featured pet e-commerce + community mobile app built with Expo React Native.

### Design System
- **Primary**: `#FF7043` (terracotta)
- **Secondary**: `#B2DFD8` (mint)
- **Tertiary**: `#263238` (charcoal)
- **Fonts**: Fraunces_700Bold (headings) + Nunito family (body)

### Architecture
- **Framework**: Expo SDK + Expo Router (file-based routing)
- **State**: AuthContext (JWT + AsyncStorage), CartContext
- **Mock data**: `artifacts/tailohive/data/mockData.ts`
- **Icons**: `@expo/vector-icons` (Ionicons + MaterialCommunityIcons)
- **Images**: `expo-image` (Image component)
- **Gradients**: `expo-linear-gradient`

### Screen Inventory (60 screens total)

**Auth flow (6)**
- `(auth)/index` — Splash screen (terracotta gradient, Fraunces title)
- `(auth)/onboarding` — 3-slide onboarding carousel
- `(auth)/login` — Login with email/password + social
- `(auth)/signup` — Signup form
- `(auth)/otp` — OTP verification
- `(auth)/pet-setup` — Pet profile setup after signup

**Main Tabs (4)**
- `(tabs)/index` — Home (stories, hero banner, essentials, flash sale, best sellers, services, new arrivals, quick links)
- `(tabs)/shop` — Shop with search, filter chips, product grid
- `(tabs)/community` — PawCommunity feed with events/stories/leaderboard quick links
- `(tabs)/profile` — Full profile with stats, menu sections (pets, community, account, services, app)

**Shop / Commerce (12)**
- `product/[productId]` — Product detail (gallery, description, reviews, add to cart)
- `cart` — Cart with item management, promo codes, summary
- `checkout` — Address + payment + order review + success state
- `orders` — Order history list
- `order/[orderId]` — Order detail with timeline
- `tracking` — AWB shipment stepper
- `review` — Star + aspect ratings + success state
- `wishlist` — Saved items grid
- `coupons` — Available coupons with copy functionality
- `flash-sale` — Flash sale with countdown timer
- `category/[categoryId]` — Category grid with sort/filter
- `brand/[brandId]` — Brand profile with stats and products
- `deals` — Today's deals with flash countdown + category filters
- `product-compare` — Side-by-side spec comparison
- `search` — Search with suggestions and results

**Services (6)**
- `vet-consult` — Vet consultation booking (video/chat/home visit)
- `grooming` — Grooming booking
- `dog-walking` — Dog walking booking  
- `boarding` — Pet boarding booking
- `bookings` — My bookings (Upcoming/Completed/Cancelled tabs)
- `vet-finder` — Find vets near you with filter/sort

**Community (6)**
- `community/post/[postId]` — Post detail with comments
- `create-post` — Create community post with media
- `community/events` — Pet community events with RSVP
- `community/stories` — Full-screen story viewer with progress bars
- `lost-found` — Lost & Found with contact/share actions
- `adoption` — Pet adoption listings

**Pet Care (10)**
- `pets` — My pets list
- `pet-profile/[petId]` — 4-tab pet profile (Overview/Health/Diet/Gallery)
- `learn` — Educational articles
- `nutrition-calculator` — Interactive calorie/macro calculator
- `vaccine-tracker` — Vaccination records with reminders
- `pet-insurance` — 3-tier insurance plans
- `trainer` — Dog trainers + training programs toggle
- `pet-gps` — GPS tracker with live location, safe zones, history
- `breed-guide` — Breed explorer with filter by type/size
- `donate` — Donate to animal causes with cause picker

**Profile / Account (10)**
- `edit-profile` — Full profile editor with social links
- `address` — Saved addresses management
- `wallet` — TailoHive wallet with transaction history
- `payment-methods` — Card widget + UPI management
- `refer` — Refer & Earn with share functionality
- `notifications` — Full notification center with type filters
- `subscription` — 3-tier membership plans
- `tailpoints` — TailPoints rewards dashboard
- `help` — Help & Support with FAQ + ticket
- `settings` — App settings

**Gamification / Community Tools (4)**
- `leaderboard` — TailPoints podium + ranked list
- `challenge/[challengeId]` — Community challenge detail + join
- `order-return` — Return/exchange flow with refund method selection

### Key Patterns
- **Safe area**: `insets.top + (Platform.OS === "web" ? 67 : 0)` for top padding
- **Bottom padding**: `Platform.OS === "web" ? 34 : insets.bottom + 16` for bottom
- **Animations**: `useNativeDriver: false` for all Animated (web limitation)
- **Navigation**: Expo Router with `router.push(path as any)` for dynamic routes
- **Shadow**: Use `boxShadow` (not deprecated `shadow*` props)
- **Cart addItem**: `{ product_id, product_name, product_image, brand, price, quantity, variant? }` — no `id` field
- **Species cast**: Use `formSpecies as "dog" | "cat"` when converting from string state
- **Mock field names**: Products use `discount_pct` (not `discount_percent`), `stock` (not `in_stock`); Pets use `avatar_url` (not `photo_url`), `age_months`/`weight_kg` (not `age`/`weight`)

### Theme
- **ThemeContext**: `contexts/ThemeContext.tsx` — LIGHT/DARK palettes, AsyncStorage persistence, `useTheme()` hook
- `ThemeProvider` wraps all providers in `_layout.tsx`
- Colors from `useTheme()`: `colors.bg`, `colors.card`, `colors.text`, `colors.sub`, etc.

### Completed Batches
- **Batch 6**: Google/Apple direct login, Phone modal, OTP phone param, Forgot Password modal, ThemeContext + dark mode, community user-profile nav, post comments + like toggle, checkout stepper + wallet + coupon, Notify Me on OOS, TailPoints redeem, shop FlatList backgrounds, TS type cleanup (0 errors)
