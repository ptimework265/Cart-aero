# Aerotec E-Commerce Platform - Design Guidelines

## Design Approach: Utility-First E-Commerce System

**Rationale**: This is an information-dense, utility-focused e-commerce platform for computer hardware. The design prioritizes product discovery, comparison, and conversion over aesthetic experimentation. Following established e-commerce patterns with Bootstrap framework ensures familiarity and efficiency.

**Reference Inspiration**: Amazon's product density + Newegg's technical specification display + modern component library polish.

---

## Core Design Elements

### A. Typography
**Font Family**: Roboto (via Google Fonts CDN)
- **Headings (H1-H3)**: Roboto Medium (500) - 24px/20px/16px
- **Body Text**: Roboto Regular (400) - 14px
- **Product Prices**: Roboto Bold (700) - 18px (original), 24px (sale price in red)
- **Navigation**: Roboto Regular (400) - 14px
- **Buttons**: Roboto Medium (500) - 14px
- **Product Specs/Labels**: Roboto Regular (400) - 13px

**Hierarchy**: Keep text compact and scannable. Product names should be prominent but not oversized. Specifications use smaller text with clear key-value formatting.

---

### B. Layout System

**Spacing Units** (Tailwind): Use units of **2, 3, 4, 6, 8, 12** for consistent rhythm
- Component padding: p-4, p-6
- Section spacing: py-8, py-12
- Card gaps: gap-4, gap-6
- Form inputs: p-3

**Grid System**:
- **Product Grids**: 2 columns (mobile), 3 columns (tablet), 4-5 columns (desktop)
- **Filters Sidebar**: 1/4 width on desktop, collapsible drawer on mobile
- **Container**: max-w-7xl for main content areas

**Key Layouts**:
1. **Mega Menu Navigation**: Multi-column dropdowns with category images, organized in 3-4 column grids
2. **Product Cards**: Vertical orientation with image (4:3 ratio), name, price, discount badge, quick action buttons
3. **Product Detail**: 2-column split (image gallery left, details/cart right on desktop)
4. **Admin Dashboard**: Sidebar navigation (240px fixed) + main content area

---

### C. Color Palette

**From Branding JSON**:
- **Primary**: #6C757D (Gray) - Headers, secondary elements
- **Accent/CTA**: #FF0606 (Red) - Buttons, prices, badges, links
- **Background**: #FFFFFF (White) - Main background
- **Text**: #333333 (Dark gray) - Primary text
- **Borders**: #CCCCCC (Light gray) - Dividers, input borders
- **Hover States**: Darken accent by 10% (#E60505)

**Functional Colors**:
- **Success**: #28A745 (In Stock badges)
- **Warning**: #FFC107 (Limited Stock)
- **Danger**: #DC3545 (Out of Stock)
- **Discount Badge**: #FF0606 background with white text

---

### D. Component Library

#### Navigation
- **Top Bar**: Full-width dark gray (#6C757D) with contact info, login link (white text)
- **Main Header**: White background with logo (left), search bar (center), cart icon (right)
- **Mega Menu**: Appears on hover, white background with subtle shadow, organized category columns with thumbnails

#### Product Cards
- White background with 1px #CCCCCC border
- Image container with 4:3 aspect ratio, object-fit: cover
- Discount badge: Red circle/pill in top-right corner of image ("-48%")
- Product name: 2-line clamp, hover underline
- Price: Strikethrough original price (gray), red sale price (bold, larger)
- Hover: Subtle border color change to red, add shadow

#### Buttons
- **Primary (Add to Cart)**: Red (#FF0606) background, white text, sharp corners (border-radius: 0px)
- **Secondary**: Light gray (#F7F7F7) background, dark text, sharp corners
- **Icon Buttons**: Circular for wishlist/compare, outlined style
- No rounded corners - keep all buttons sharp-edged per branding

#### Forms & Inputs
- Border: 1px solid #CCCCCC
- Border-radius: 4px
- Padding: p-3
- Focus state: Red border (#FF0606)
- Labels: Roboto Regular, 14px, above input

#### Filters Panel
- Collapsible sections with chevron icons
- Checkboxes for multi-select (brand, features)
- Range slider for price (red accent color)
- Apply/Reset buttons at bottom

#### Admin Panel
- **Sidebar**: Dark background (#2C3E50), white text, icons for each section
- **Data Tables**: Striped rows, sortable headers, action buttons (edit/delete) in red
- **Forms**: Full-width inputs with clear labels, file upload for images
- **Dashboard Cards**: Grid of metric cards (sales, products, orders) with icons

---

### E. Images

**Product Images**: 
- Placeholder: Use solid light gray (#F0F0F0) rectangles with centered icon or text
- Actual products: Square/portrait orientation, white background preferred
- Image galleries: Thumbnail strip below main image (horizontal scroll on mobile)

**Hero Banners** (Homepage):
- Full-width rotating carousel (16:9 ratio on desktop, 4:3 on mobile)
- Feature promotional images with text overlay
- Text overlay: Blurred dark background behind text for readability
- CTA buttons on hero: Red background with blur/shadow for depth

**Category Icons/Thumbnails**:
- Small (64x64px) icons in mega menu representing categories
- Use simple tech-related icons from Font Awesome

**Logo**: 
- Use provided images.jpeg as Aerotec logo
- Header placement: Left-aligned, max-height 50px
- Maintain aspect ratio

---

### F. Responsive Behavior

**Breakpoints** (Tailwind):
- Mobile: < 768px (single column, hamburger menu, stacked cart)
- Tablet: 768px - 1024px (2-3 column product grids, simplified mega menu)
- Desktop: > 1024px (full mega menu, 4-5 column grids, sidebar filters)

**Mobile Optimizations**:
- Sticky header with search icon (expands to bar)
- Bottom navigation bar for cart/account/categories
- Filters as bottom sheet or side drawer
- Product cards: 2-column grid maximum

---

### G. Animations
**Minimal Use Only**:
- Hover: Scale product images slightly (1.05), transition: 200ms
- Mega menu: Fade in/out (150ms)
- Cart count badge: Pulse briefly on item add
- NO scroll animations, NO page transitions

---

## Key Design Principles

1. **Information Density**: Pack content efficiently - users want to see many products quickly
2. **Trust & Professionalism**: Clean, organized layouts build credibility for tech purchases
3. **Speed to Action**: Clear CTAs, minimal clicks to cart/checkout
4. **Specification Clarity**: Product specs in easy-to-scan tables with key-value pairs
5. **Consistency**: Reuse patterns across all product categories for familiarity

---

## Special Considerations

- **Deal/Discount Emphasis**: Red badges, strikethrough pricing, "Deal Zone" sections prominent
- **Stock Status**: Clear visual indicators (green/yellow/red badges)
- **Comparison**: Checkboxes on product cards for side-by-side comparison
- **Search**: Autocomplete with product thumbnails, search by category/SKU/name
- **Admin UX**: Bulk operations, CSV import/export, inline editing where possible