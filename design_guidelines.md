# Nepthaya Store Management System - Design Guidelines

## Design Approach

**Selected Framework:** Material Design (Data-Focused Adaptation)
**Rationale:** This is a productivity-focused, data-intensive inventory management application requiring clear information hierarchy, efficient data entry, and spreadsheet-like interface patterns. Material Design excels at structured data presentation and form interactions.

**Core Principles:**
- Data clarity over decoration
- Efficient workflows with minimal clicks
- Excel-familiar patterns for ease of adoption
- Professional, trustworthy aesthetic

---

## Typography System

**Font Family:** Inter (via Google Fonts CDN) - excellent readability for data-dense interfaces

**Hierarchy:**
- App Header/Brand: 24px, semibold (600)
- Section Headers: 20px, medium (500)
- Table Headers: 14px, medium (500), uppercase tracking
- Table Data/Body Text: 15px, regular (400)
- Button Text: 14px, medium (500)
- Helper Text/Labels: 13px, regular (400)
- Small Text/Counts: 12px, regular (400)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Component padding: p-4, p-6
- Section gaps: gap-6, gap-8
- Table cell padding: px-4, py-3
- Form field spacing: space-y-4
- Button padding: px-6, py-2

**Container Structure:**
- Main container: max-w-7xl, mx-auto, px-4
- Dashboard layout: Full-width content area with minimal chrome
- No sidebar needed - single-purpose application
- Top navigation bar: Fixed height h-16

---

## Core Components

### Application Header
- Full-width navigation bar with store name "Nepthaya Store" (left)
- Stock summary metrics (right): Total Products count, Total Stock Value
- Clean, professional header without unnecessary decoration
- Border-b for subtle separation

### Primary Data Table
**Excel-Inspired Design:**
- Full-width responsive table with sticky header
- Columns: Product Name (flex-grow), Stock Quantity (120px), Price (120px), Actions (140px)
- Alternating row treatment for scannability
- Hover state on rows for interactivity feedback
- Inline editing: Click to edit mode with save/cancel actions
- Sortable columns with arrow indicators

**Cell Structure:**
- Left-aligned text for product names
- Right-aligned numbers for stock/price (financial convention)
- Monospace font for numerical data: 'Roboto Mono' (via CDN)

### Action Toolbar
Position above table with:
- Primary "Add Product" button (prominent, left-aligned)
- Search input field (right-aligned, w-64)
- Filter options if needed (dropdown for stock status)
- Spacing: gap-4 between elements

### Forms (Add/Edit Product)

**Modal Dialog Pattern:**
- Centered modal, max-w-md
- Clean white surface with subtle shadow
- Modal header with title + close button
- Form fields in vertical stack (space-y-4)
- Input fields: Full-width, clear labels above inputs, h-10 height
- Number inputs with step controls for stock/price
- Footer with action buttons (Cancel + Save/Add)

**Form Field Specifications:**
- Label: 14px, medium weight, mb-1.5
- Input: 15px text, px-3 py-2, border rounded
- Focus state: Clear focus ring (ring-2)
- Error states: Red accent with helper text below

### Buttons

**Primary Action (Add/Save):**
- px-6, py-2.5, rounded-md
- Medium weight text
- Clear hover/active states

**Secondary Action (Cancel/Edit):**
- px-4, py-2, rounded-md
- Outline or ghost treatment

**Danger Action (Delete):**
- Icon button or text button
- Confirmation dialog before deletion

### Delete Confirmation Dialog
- Smaller modal (max-w-sm)
- Warning icon at top
- Clear message: "Delete [Product Name]?"
- Subtext: "This action cannot be undone"
- Action buttons: Cancel + Delete (danger treatment)

### Empty State
When no products exist:
- Centered content area
- Icon representation (box/inventory icon from Heroicons)
- Message: "No products yet"
- Subtext: "Add your first product to get started"
- Call-to-action "Add Product" button

---

## Interaction Patterns

**Table Interactions:**
- Click row to expand/collapse additional details (optional for mobile)
- Double-click cell to enter edit mode
- Inline editing with immediate save/cancel actions
- Keyboard navigation: Tab through editable cells

**Data Entry:**
- Auto-focus first field when modal opens
- Enter key submits form (when valid)
- Escape key closes modal/cancels edit
- Tab order: Name → Stock → Price → Save

**Feedback:**
- Toast notifications for success/error states (top-right, auto-dismiss)
- Loading states for actions
- Validation feedback inline with form fields

---

## Responsive Behavior

**Desktop (lg:):**
- Full table layout with all columns visible
- Modal dialogs centered
- Optimal data density

**Tablet (md:):**
- Maintain table layout
- Slightly reduce padding
- Stack action toolbar items if needed

**Mobile (base to sm:):**
- Convert table to card-based layout
- Each product as a card with:
  - Product name (bold, top)
  - Stock and Price in horizontal layout below
  - Edit/Delete actions as icon buttons (top-right)
- Search bar full-width above cards
- Add button as floating action button (bottom-right)

---

## Accessibility

- All interactive elements have focus states
- Modal traps focus while open
- Proper ARIA labels for icon-only buttons
- Form labels properly associated with inputs
- Keyboard navigation throughout
- Screen reader announcements for dynamic content changes

---

## Images

**No hero image required** - This is a data-focused application, not a marketing site. All visual interest comes from clean data presentation and efficient UI patterns.

---

## Component Library

**Icons:** Heroicons (outline style via CDN)
- Plus icon (Add Product)
- Pencil icon (Edit)
- Trash icon (Delete)
- Search icon (Search field)
- X icon (Close modal)
- Arrow up/down (Sort indicators)
- Exclamation triangle (Delete warning)

**Additional Elements:**
- Badge component for stock status indicators (Low Stock, Out of Stock)
- Subtle shadows for elevation (modals, dropdowns)
- Consistent border-radius: rounded-md (6px) for most elements