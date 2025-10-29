# Product Requirements Document: Shabbat NYC

**Version:** 1.0  
**Date:** January 2025  
**Status:** Initial MVP

---

## Executive Summary (8 points)

**Product Name:** Shabbat NYC

**Elevator Pitch:**  
Shabbat NYC is a community-driven platform that connects Jews and Israelis across New York City for Shabbat meals, accommodations, and events. By facilitating meaningful connections and rewarding community participation through a gamified Mitzvah Points system, we ensure that no one spends Shabbat alone while building a vibrant, supportive Jewish community.

**Core Problem Being Solved:**  
Many Jews and Israelis in NYC, especially students, young professionals, and newcomers, struggle to find Shabbat hosts or community connections. The lack of a centralized, accessible platform creates social isolation during one of the most community-centered times of the week.

---

## Problem Statement & Opportunity (10 points)

### The Problem

Shabbat is a cornerstone of Jewish life, designed for rest, community, and connection. However, for many Jews and Israelis in New York City—particularly:

- **Students** away from home for the first time
- **New arrivals** without established social networks
- **Young professionals** without local family
- **Expats** navigating a new country

Finding a Shabbat meal or community event is surprisingly challenging. Existing solutions are fragmented:

- **Chabad houses** and synagogues post events separately on their own websites or Facebook pages
- **Word of mouth** works only if you already have connections
- **Generic event platforms** (Meetup, Eventbrite) don't focus on Shabbat community needs
- **Student groups** are siloed by campus, limiting cross-campus community building

The result: Many Jews end up spending Shabbat alone, missing out on the communal experience that defines Jewish life.

### Why This Matters

- **Social isolation** during religious observance compounds loneliness
- **Students** disproportionately affected, with higher rates of depression and anxiety
- **Community strength** diminishes when individuals feel disconnected
- **Cultural continuity** requires active community participation

### Current Alternatives & Their Shortcomings

1. **Individual Chabad/Synagogue Websites**
   - Shortcoming: Requires checking multiple sites, fragmented experience
   
2. **Facebook Groups**
   - Shortcoming: Informal, hard to filter by neighborhood/vibe, no verification system
   
3. **Word of Mouth**
   - Shortcoming: Only works if you already have friends, excludes newcomers
   
4. **Campus-Specific Organizations**
   - Shortcoming: Isolation by university, no cross-campus community

---

## Target Users & User Personas (8 points)

### Primary Persona 1: Maya, 19 - University Student

**Demographics:**  
- Israeli exchange student at Columbia University
- First year in NYC, living in university housing
- Observant but flexible about Shabbat practices

**Needs & Pain Points:**
- Wants authentic Shabbat experiences, not just generic campus programming
- Struggles to find consistent hosts or campus communities
- Interested in connecting with both Israeli and American Jewish peers
- Limited budget (student-friendly options important)
- Cannot easily discover cross-campus Shabbat programming

**Why Maya Needs Shabbat NYC:**
She can explore events across multiple campuses, find student swap opportunities, and build her network from day one without relying on established friend circles.

---

### Primary Persona 2: David, 27 - Young Professional

**Demographics:**
- Software engineer, moved to NYC 6 months ago for work
- Lives in Manhattan, works in Brooklyn
- Looking to deepen Jewish connections beyond childhood synagogue

**Needs & Pain Points:**
- Wants to host Shabbat meals but unsure how to find guests
- Interested in attending diverse Shabbat events beyond his neighborhood
- Seeks authentic connections, not just networking
- Values reciprocity—wants to contribute, not just receive

**Why David Needs Shabbat NYC:**
He can post his availability to host, earn Mitzvah Points for his hospitality, discover neighborhood events that match his vibe, and build meaningful connections with like-minded peers.

---

## MVP Feature Specifications (12 points)

### MVP Scope (Demonstrated in Initial Prototype)

**Critical Note:** For this initial prototype (Week 1), we are demonstrating the Events & Chabad Directory feature with a foundational interface. The full Shabbat NYC platform will expand to include all features listed in the Future Roadmap section.

---

### MVP Feature 1: Home Page & Core Navigation

**User Story:**  
As a user, I want to immediately understand what Shabbat NYC offers and how to navigate key features, so that I can quickly find what I'm looking for.

**Acceptance Criteria:**
- Home page clearly communicates the platform's purpose
- Navigation menu includes: Home, Discover Events, Host a Meal (placeholder), About
- Clean, welcoming design that represents community warmth
- Mobile-responsive layout
- Functional navigation between main sections

---

### MVP Feature 2: Events & Chabad Directory (Explorable)

**User Story:**  
As a user, I want to browse upcoming Shabbat events in NYC so that I can find community gatherings that interest me.

**Acceptance Criteria:**
- Events page displays a curated list of Shabbat-related events
- Each event shows: event name, date, location, time, brief description
- Events are organized chronologically (upcoming first)
- Users can interact with event cards (hover states, clickable elements)
- "Coming Soon" indicators for premium features (filtering, RSVP, directions)
- Data is stored client-side in JavaScript for prototype demonstration

---

### MVP Feature 3: Host a Meal Form (Interactive Demonstration)

**User Story:**  
As a potential host, I want to submit my hosting availability so that I can offer a meal to community members.

**Acceptance Criteria:**
- Form includes fields: name, email, neighborhood, date, number of guests, special notes
- Form validation ensures required fields are completed
- On submission, displays a confirmation message
- Form data can be logged to console (demonstrating data capture logic)
- Clear indication that this is a prototype (actual matching coming in future versions)

---

## Future Roadmap (7 points)

### Phase 2: Community Matching System (Weeks 2-3)

**Hosting & Matching System**
- Randomized matching algorithm considering neighborhood, vibe, date
- Host profiles with photos, bios, hosting preferences
- Guest request system with host approval flow
- Real-time availability calendar

**User Profiles & Authentication**
- User registration and login
- Profile pages with bio, hosting history, earned rewards
- Profile photo upload
- Privacy settings

---

### Phase 3: Mitzvah Points & Rewards (Week 4)

**Points System**
- Automatic point calculation when hosts submit confirmation
- Admin approval interface for point grants
- Transaction history visible to users
- Point balance displayed on profile

**Redemption System**
- Integration with partner businesses
- Redeem now confirmation flow
- "Not enough points" messaging
- Admin approval for redemption requests

---

### Phase 4: Student Exchange & Advanced Features (Week 5)

**Student Shabbat Exchange**
- Campus-specific filtering
- Student verification system
- Swap requests (host substrates at other campuses)
- Cross-campus event discovery

**Accommodation Finder**
- Integration with local listings (hostels, Airbnbs, donation-based)
- Category filtering (free, donation-based, paid)
- Distance-based sorting
- Hosting availability integration

---

### Phase 5: Business Partnerships & Community Building (Week 6)

**Business & Organization Partnerships**
- Business partner registration portal
- Discount code generation
- Partnership tiers (sponsor, premium, standard)
- Featured partner promotions

**Raffles & Rewards**
- Weekly random selection algorithm
- Past host eligibility tracking
- Automated prize distribution
- Raffle history and winners display

**Donation & Community Support**
- PayPal integration
- Voluntary donation interface
- Community fundraising campaigns
- Impact tracking

**Advanced Events**
- Event RSVP system
- Capacity management
- User ratings and reviews
- Event categories (dinners, onegs, learning, social)

---

## Success Metrics (5 points)

### Primary Metrics

**1. User Engagement**
- **Target:** 100+ registered users within first 3 months
- **Measurement:** User registration count tracked in database
- **Definition of Success:** 50% of registrants host or attend at least one event

**2. Community Participation**
- **Target:** 200+ successful meal matches (host-guest connections) within first 6 months
- **Measurement:** Confirmed hosting events tracked via admin panel
- **Definition of Success:** Average of 5-10 new matches per week

**3. Platform Trust & Safety**
- **Target:** 95%+ positive feedback rating from users
- **Measurement:** User rating system (1-5 stars) after each match
- **Definition of Success:** Zero safety incidents reported

**4. Business Integration**
- **Target:** 10+ partner businesses within first year
- **Measurement:** Active partner business count in admin panel
- **Definition of Success:** Average 2-3 redemptions per partner per month

---

## Open Questions (5 points)

### Strategic Decisions

**1. Monetization Strategy**  
Should Shabbat NYC remain free for hosts and guests, or should we introduce a subscription model (e.g., "Premium Host" subscription for businesses offering paid accommodations)? How do we balance accessibility with sustainability?

**2. Verification & Safety**  
What verification process should we implement to ensure platform safety? Should we require government ID verification, references from existing users, or both? How do we prevent fraud while accommodation newcomers?

**3. Geographic Expansion Priority**  
After NYC, which city should we expand to next (e.g., Los Angeles, Boston, Chicago)? Should the decision be data-driven (most user requests) or based on existing organizational partnerships?

**4. Host Incentive Model**  
How can we incentivize hosts to participate beyond Mitzvah Points? Should we offer monthly "Super Host" recognition, partner with rabbinic organizations for official recognition, or focus purely on community connection?

**5. Event Curation vs. Open Platform**  
Should all Chabad houses and organizations automatically be listed, or should we curate and verify events? Does this impact platform credibility and user trust?

---

## Appendix: Technical Considerations

### Technology Stack (Future Development)
- **Frontend:** React.js or Next.js for dynamic user interface
- **Backend:** Node.js/Express or Python/Flask for API and business logic
- **Database:** PostgreSQL for user data, PostgreSQL/Redis for session management
- **Authentication:** JWT tokens with refresh token rotation
- **File Storage:** AWS S3 or Cloudinary for profile photos and documents
- **Payment Page:** Stripe for business partner transactions
- **Email:** SendGrid or AWS SES for transactional emails
- **Deployment:** Vercel for frontend, AWS/Railway for backend

### MVP Prototype Technology
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox/Grid, responsive design
- **Vanilla JavaScript** - Client-side interactivity, JSON data storage

---

**Document Owner:** Product Team  
**Last Updated:** January 2025  
**Next Review:** After initial prototype deployment
