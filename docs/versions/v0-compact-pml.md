# CompactPML (v0) — Legacy precursor

_Status: archived / read-only_

CompactPML is the proto-language that preceded HDSL. It validated whether a condensed, code-like format could describe full-stack projects in a way that AI tools interpret consistently.

## Reference syntax

```cpml
<CPML>
/* CompactPML: AI-friendly project specification language
 * Rules:
 * - Sections marked with ## SECTION_NAME
 * - Key-value pairs use format: KEY: VALUE
 * - Lists use - prefix
 * - Components use @component syntax
 * - Code patterns use !pattern syntax
 * - Hierarchies shown through indentation
 */

## META
NAME: "TaskManager App"
STACK: React, Node.js, MongoDB
AUTHOR: User
VERSION: 1.0

## ARCHITECTURE
- client/
  - components/
  - services/
  - store/
- server/
  - controllers/
  - models/
  - routes/

## COMPONENTS
@component Header {
  type: "navigation",
  elements: ["Logo", "Menu", "SearchBar", "UserProfile"],
  state: "minimal", // Known pattern: minimal state
  responsive: true
}

@component ProductList {
  type: "data-view",
  data_source: "products API",
  layout: "grid(3,2,1)", // 3 cols desktop, 2 tablet, 1 mobile
  elements: ["ProductCard", "Pagination", "FilterSidebar"],
  state: "filterable", // Known pattern: filterable list
  behavior: "infinite-scroll"
}

## DATA_MODELS
!model Product {
  fields: {
    id: "ObjectId",
    name: "String(required)",
    price: "Number(required)",
    description: "String",
    image_url: "String",
    category: "String(enum)",
    created_at: "Date"
  },
  relations: ["Category", "Review"],
  validations: ["price > 0", "name.length >= 3"]
}

## FLOWS
!flow Purchase {
  steps: [
    "BrowseProducts → SelectProduct",
    "AddToCart → ViewCart",
    "Checkout → EnterShippingInfo → EnterPayment",
    "ConfirmOrder → DisplayConfirmation"
  ],
  api_calls: ["GET /products", "POST /cart", "POST /orders"]
}

## STYLES
!style MainTheme {
  colors: {
    primary: "#3B82F6",
    secondary: "#10B981",
    background: "#F9FAFB",
    text: "#1F2937"
  },
  typography: "system-ui, sans-serif",
  spacing: "4px base unit",
  shadows: "material design standard"
}

## API
!api ProductAPI {
  endpoints: [
    "GET /products - List all products with pagination",
    "GET /products/:id - Get single product details",
    "POST /products - Create new product (auth required)",
    "PUT /products/:id - Update product (auth required)",
    "DELETE /products/:id - Delete product (auth required)"
  ],
  auth: "JWT",
  rate_limit: "100 requests per minute"
}

## PATTERNS
!pattern AuthFlow {
  type: "JWT authentication",
  storage: "localStorage",
  routes: ["Login", "Register", "ForgotPassword", "ResetPassword"],
  protected_routes: ["Profile", "Admin", "Checkout"]
}

!pattern Responsive {
  breakpoints: [
    "mobile: 0-640px",
    "tablet: 641-1024px",
    "desktop: 1025px+"
  ],
  approach: "mobile-first"
}

## IMPLEMENTATION
!priority_features [
  "User authentication and registration",
  "Product catalog with search and filters",
  "Shopping cart functionality",
  "Checkout process",
  "Order history"
]

!code_style {
  frontend: "functional components, hooks, named exports",
  backend: "controller-service pattern, async/await",
  naming: "camelCase for variables, PascalCase for components"
}
</CPML>
```

## Key benefits

- **Universal syntax** — borrows familiar programming constructs (comments, key/value pairs, indentation)
- **Semantic markers** — prefixes such as `@`, `!`, and `-` separate entities, patterns, and lists
- **Balanced density** — squeezes architecture, flows, models, and styles into a single readable block
- **AI-optimized** — keeps terminology concrete so assistants can map structure directly into code scaffolds

## AI outcomes

CompactPML proved that assistants could:

- Quickly grasp project structure and component relationships
- Reuse known patterns (auth, responsiveness, API schemas) without improvising
- Maintain naming consistency across generated files
- Translate a single document into end-to-end implementations with minimal clarification