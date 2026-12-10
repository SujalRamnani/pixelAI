# Product Requirements Document (PRD): PixelAI – AI-Powered Image Editor

---

## 1. Document Information

| Field | Value |
|---|---|
| **Product Name** | PixelAI – AI-Powered Image Editor |
| **Document Version** | 1.0.0 |
| **Status** | Draft – Ready for Design & Implementation Planning |
| **Author** | Senior Product Manager & Technical Documentation Engineer |
| **Last Updated** | December 10, 2026 |
| **Target Release** | MVP v1.0 |

---

## 2. Product Overview

**PixelAI** is an AI-powered image editing SaaS platform that enables users to upload, edit, optimize, and download images through a fast, intuitive web interface. By combining AI background removal with essential image manipulation tools—resizing, compression, filters, and format conversion—into a single unified workspace, PixelAI eliminates the need for users to switch between multiple fragmented single-purpose tools or install heavy desktop software.

---

## 3. Problem Statement

Content creators, e-commerce sellers, marketers, and everyday users frequently need to perform quick image edits such as removing backgrounds, resizing for social media, compressing files for web performance, applying basic visual adjustments, and converting between formats (e.g., PNG to WebP).

Currently, users face the following pain points:
- **Tool Fragmentation:** Users must visit separate websites for background removal, compression, resizing, and format conversion.
- **High Complexity & Cost:** Professional desktop software (e.g., Adobe Photoshop) has a steep learning curve and high subscription cost for simple, repetitive tasks.
- **Lack of History & Persistence:** Most free online tools do not store editing history, forcing users to re-upload and re-edit images if they lose a downloaded file.
- **Inconsistent UX & Ad Clutter:** Many free utilities are cluttered with ads, watermarks, or unpredictable file size limits.

PixelAI solves these problems by providing a clean, unified, credit-based SaaS platform with cloud-backed image history.

---

## 4. Product Vision and Mission

- **Vision:** To become the go-to browser-based AI image utility platform where anyone can transform and optimize visual assets in seconds.
- **Mission:** Deliver a fast, reliable, and accessible web-based image editing suite powered by AI background removal and cloud-native image transformations, backed by a transparent freemium model.

---

## 5. Product Goals and Objectives

| Goal ID | Objective | Measurable Target (Proposed) |
|---|---|---|
| **GOAL-001** | Deliver a unified MVP covering 5 core editing capabilities | 100% of core tools (BG Removal, Resize, Compress, Filters, Convert) operational |
| **GOAL-002** | Provide frictionless onboarding | Users can sign in with Google OAuth and process their first image in < 60 seconds |
| **GOAL-003** | Ensure reliable cloud persistence | 100% of processed images saved to user history with download & delete support |
| **GOAL-004** | Validate SaaS monetization | End-to-end Razorpay Test Mode subscription & credit deduction flow verified |

---

## 6. Target Audience and User Personas

### 6.1 Primary Personas

1. **E-Commerce Seller ("Maya")**
   - **Needs:** Clean product photos with transparent or white backgrounds, consistent dimensions, and compressed file sizes for fast store loading.
   - **Pain Point:** Spends hours manually cropping product images or paying per-image on multiple sites.
2. **Social Media & Content Creator ("Alex")**
   - **Needs:** Quick resizing to platform presets (Instagram, YouTube thumbnails), visual filters (brightness, contrast, saturation), and WebP/JPG exports.
   - **Pain Point:** Needs fast turnaround without opening heavy desktop apps.
3. **Web Developer / Designer ("Rohan")**
   - **Needs:** Batch-friendly format conversion (PNG/JPG to WebP), lossless/lossy compression, and reliable image history.
   - **Pain Point:** Tired of ad-heavy online converters with arbitrary limits.

---

## 7. User Stories

| Story ID | As a... | I want to... | So that... |
|---|---|---|---|
| **US-001** | New User | Sign in with my Google account | I can access PixelAI without creating a new password |
| **US-002** | Authenticated User | Upload an image from my device and preview it | I can verify I selected the right file before editing |
| **US-003** | E-Commerce Seller | Remove the background of a product image automatically | I can download a clean transparent PNG |
| **US-004** | Content Creator | Resize an image using custom dimensions or presets | My image fits specific social media aspect ratios |
| **US-005** | Web Developer | Compress an image and see the before/after file size | I can reduce page load times while keeping acceptable quality |
| **US-006** | Content Creator | Apply filters (grayscale, brightness, contrast, blur, sharpen, saturation) | I can enhance my image before downloading |
| **US-007** | Web Developer | Convert images between JPG, PNG, and WebP | I can use the optimal format for my project |
| **US-008** | Authenticated User | View, download, and delete my previously processed images | I can manage my assets and reuse past edits |
| **US-009** | Free User | Upgrade to a paid subscription via Razorpay | I can get more processing credits when my free credits run out |

---

## 8. Functional Requirements

### 8.1 Authentication & User Management (`AUTH`)
- **AUTH-001:** System shall support Google OAuth 2.0 login.
- **AUTH-002:** System shall issue a signed JWT upon successful authentication and store/validate it for protected API routes.
- **AUTH-003:** System shall automatically register a new user record in MongoDB Atlas on first Google OAuth login and assign initial free credits.
- **AUTH-004:** System shall protect all editing, history, profile, and payment routes from unauthenticated access.
- **AUTH-005:** System shall allow users to log out, clearing client-side session/token state.
- **AUTH-006:** System shall allow authenticated users to view and update basic profile details (e.g., display name) and view remaining credits and subscription status.

### 8.2 Image Upload (`IMG`)
- **IMG-001:** Users shall be able to upload images from their local device via drag-and-drop or file picker.
- **IMG-002:** System shall validate file type (e.g., `image/jpeg`, `image/png`, `image/webp`) on both frontend and backend.
- **IMG-003:** System shall validate file size (e.g., max 10 MB proposed) before uploading.
- **IMG-004:** System shall display an immediate local preview of the selected image.
- **IMG-005:** System shall upload validated original images to Cloudinary and return a secure URL.
- **IMG-006:** System shall display clear error messages for unsupported formats, oversized files, or upload failures.

### 8.3 AI Background Removal (`BG`)
- **BG-001:** Users shall be able to trigger automatic background removal on an uploaded image.
- **BG-002:** Backend shall send the image to the ClearBackdrop API and retrieve the processed transparent PNG.
- **BG-003:** System shall display a side-by-side or slider comparison of the original and background-removed image.
- **BG-004:** Users shall be able to download the resulting transparent PNG.
- **BG-005:** System shall deduct 1 processing credit only after successful background removal.
- **BG-006:** System shall handle ClearBackdrop API timeouts, rate limits, and errors gracefully without deducting credits.

### 8.4 Image Editing: Resizing, Compression, Filters, Conversion (`EDIT`)
- **EDIT-001 (Resizing):** Users shall be able to specify custom width and height, toggle aspect ratio lock, or choose preset dimensions (e.g., Instagram Square 1080×1080, YouTube Thumbnail 1280×720), preview the result via Cloudinary transformations, and download.
- **EDIT-002 (Compression):** Users shall be able to compress an image with configurable quality settings (e.g., 10–100 or auto), view original vs. compressed file sizes, preview, and download.
- **EDIT-003 (Filters):** Users shall be able to apply Grayscale, Brightness, Contrast, Blur, Sharpen, and Saturation adjustments, preview changes before downloading, and export the final image.
- **EDIT-004 (Format Conversion):** Users shall be able to convert images across supported pairs: JPG → PNG, PNG → JPG, JPG → WebP, PNG → WebP, and WebP → JPG, preview, and download.
- **EDIT-005 (History):** System shall store every processed image result in MongoDB (`Images` collection) linked to the authenticated user, allowing users to view, download, and delete past results.

### 8.5 Payments & Subscriptions (`PAY`)
- **PAY-001:** System shall integrate Razorpay in Test Mode for subscription checkout.
- **PAY-002:** System shall display available subscription plans with pricing and credit allocations.
- **PAY-003:** Backend shall create a Razorpay order and return the `order_id` to the frontend.
- **PAY-004:** Frontend shall open Razorpay Checkout and pass payment details back to the backend upon completion.
- **PAY-005:** Backend shall verify the Razorpay payment signature (`razorpay_signature`) using HMAC-SHA256 before activating the subscription or adding credits.
- **PAY-006:** System shall update user subscription status and record the transaction in `Subscriptions` and `Payments` collections.
- **PAY-007:** System shall handle payment failures or user cancellations gracefully with clear retry options.

---

## 9. Detailed Feature Specifications

### 9.1 AI Background Removal (`BG-001` to `BG-006`)
- **Description:** Removes the background from any uploaded portrait, product, or object image using ClearBackdrop API.
- **User Story:** `US-003`
- **Expected User Behavior:** User uploads image → clicks "Remove Background" → sees loading indicator → views original vs. transparent comparison → clicks "Download PNG".
- **Input:** Validated image file / Cloudinary URL.
- **Output:** Transparent PNG URL (stored on Cloudinary) + updated credit balance.
- **API Dependencies:** `POST /api/images/remove-bg`, ClearBackdrop API, Cloudinary Upload API.
- **Error Scenarios:** Insufficient credits (402/403), ClearBackdrop API failure (502), network timeout (504).
- **Acceptance Criteria:** Transparent PNG is generated, saved to user history, comparison view renders, and 1 credit is deducted only on success.

### 9.2 Image Resizing (`EDIT-001`)
- **Description:** Resizes images to custom dimensions or social media presets using Cloudinary transformation parameters.
- **User Story:** `US-004`
- **Expected User Behavior:** User enters width/height or selects a preset → toggles aspect ratio lock → previews → downloads.
- **Input:** Image ID/URL, `width`, `height`, `maintainAspectRatio` (boolean).
- **Output:** Resized image URL + metadata.
- **API Dependencies:** `POST /api/images/resize`, Cloudinary Transformation API.
- **Error Scenarios:** Invalid dimensions (e.g., `<= 0` or `> 5000px`), insufficient credits.
- **Acceptance Criteria:** Output image matches requested dimensions and aspect ratio rules.

### 9.3 Image Compression (`EDIT-002`)
- **Description:** Reduces image file size using Cloudinary quality optimization.
- **User Story:** `US-005`
- **Expected User Behavior:** User selects quality level → clicks "Compress" → sees original size vs. compressed size (e.g., 2.4 MB → 420 KB) → downloads.
- **Input:** Image ID/URL, `quality` (1–100 or `auto`).
- **Output:** Compressed image URL, `originalSize`, `compressedSize`, percentage saved.
- **API Dependencies:** `POST /api/images/compress`, Cloudinary Transformation API.
- **Error Scenarios:** Quality out of range, Cloudinary error.
- **Acceptance Criteria:** Both original and compressed file sizes are accurately displayed; compressed image is downloadable.

### 9.4 Image Filters (`EDIT-003`)
- **Description:** Applies visual adjustments (Grayscale, Brightness, Contrast, Blur, Sharpen, Saturation) via Cloudinary effects.
- **User Story:** `US-006`
- **Expected User Behavior:** User adjusts sliders/toggles → previews filtered image → clicks "Apply & Save" → downloads.
- **Input:** Image ID/URL, filter parameters (`grayscale`, `brightness`, `contrast`, `blur`, `sharpen`, `saturation`).
- **Output:** Filtered image URL saved to history.
- **API Dependencies:** `POST /api/images/filter`, Cloudinary Effects API.
- **Error Scenarios:** Parameter values out of supported bounds.
- **Acceptance Criteria:** Preview reflects selected filters accurately before download.

### 9.5 Image Format Conversion (`EDIT-004`)
- **Description:** Converts images between JPG, PNG, and WebP.
- **User Story:** `US-007`
- **Expected User Behavior:** User selects target format (`jpg`, `png`, `webp`) → clicks "Convert" → previews → downloads.
- **Input:** Image ID/URL, `targetFormat`.
- **Output:** Converted image URL with target MIME type.
- **API Dependencies:** `POST /api/images/convert`, Cloudinary Format Transformation.
- **Error Scenarios:** Unsupported conversion pair or invalid format.
- **Acceptance Criteria:** Downloaded file has the exact requested extension and valid encoding.

---

## 10. User Journey and User Flows

### 10.1 Main User Journey

```mermaid
flowchart TD
    A[Visit PixelAI Landing Page] --> B{Authenticated?}
    B -- No --> C[Sign in with Google OAuth]
    C --> D[Dashboard / Editor Workspace]
    B -- Yes --> D
    D --> E[Upload Image from Device]
    E --> F[Select Tool: BG Removal / Resize / Compress / Filters / Convert]
    F --> G{Sufficient Credits?}
    G -- No --> H[Prompt to Upgrade Plan via Razorpay]
    H --> I[Complete Razorpay Test Checkout]
    I --> F
    G -- Yes --> J[Process Image & Deduct Credit]
    J --> K[Preview Result & Save to History]
    K --> L[Download Processed Image]
```

---

## 11. Application Pages and Navigation

| Page / Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page showcasing features, pricing, and Google OAuth CTA |
| `/login` | Public | Google OAuth sign-in page |
| `/dashboard` | Protected | Overview of remaining credits, recent edits, and quick tool launchers |
| `/editor` | Protected | Main workspace for uploading images and applying all 5 editing tools |
| `/history` | Protected | Gallery of previously processed images with download and delete actions |
| `/pricing` | Public / Protected | Subscription plans and Razorpay checkout trigger |
| `/profile` | Protected | User profile details, current plan, credit balance, and payment history |

---

## 12. UI/UX Requirements

- **Responsive Design:** Fully responsive across desktop, tablet, and mobile viewports using Tailwind CSS.
- **Clean Studio Aesthetic:** Dark/light neutral workspace that keeps the user's image as the focal point.
- **Real-Time Feedback:** Loading spinners/progress bars during uploads, ClearBackdrop API calls, and Cloudinary processing.
- **Comparison View:** Interactive before/after view for AI Background Removal and Compression.
- **Accessible Controls:** Clear labels, keyboard-navigable buttons, and descriptive error toasts.

---

## 13. Technology Stack

| Feature | Technology |
|---|---|
| Frontend | React.js + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| Authentication | Google OAuth + JWT |
| Image Storage | Cloudinary |
| AI Background Removal | ClearBackdrop API |
| Image Resizing | Cloudinary |
| Image Compression | Cloudinary |
| Image Filters | Cloudinary |
| Image Format Conversion | Cloudinary |
| Payment Gateway | Razorpay (Test Mode) |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

---

## 14. High-Level System Architecture

```mermaid
flowchart LR
    User[User Browser - React.js + Tailwind CSS] -->|HTTPS / REST + JWT| API[Node.js + Express.js Backend]
    User -->|OAuth 2.0| Google[Google OAuth]
    User -->|Checkout Modal| Razorpay[Razorpay Test Mode]
    API -->|Mongoose ODM| DB[(MongoDB Atlas)]
    API -->|Upload & Transform| Cloudinary[Cloudinary]
    API -->|Remove Background| ClearBackdrop[ClearBackdrop API]
    API -->|Verify Signature| Razorpay
```

---

## 15. Frontend Architecture Requirements

- **Framework:** React.js (functional components + hooks) styled with Tailwind CSS.
- **Routing:** Client-side routing with protected route wrappers that redirect unauthenticated users to `/login`.
- **State Management:** Context API or lightweight state store for auth state, user credits, and active editor state.
- **API Client:** Centralized HTTP client (e.g., Axios/Fetch) that automatically attaches `Authorization: Bearer <jwt>` headers and handles `401 Unauthorized` responses.

---

## 16. Backend Architecture Requirements

- **Framework:** Node.js + Express.js following an MVC / modular service-controller-route structure.
- **Middleware:**
  - `authMiddleware`: Verifies JWT and attaches `req.user`.
  - `uploadMiddleware`: Handles multipart form data (e.g., Multer) with file type and size limits.
  - `errorMiddleware`: Centralized error handler returning consistent JSON error responses.
- **Environment Configuration:** All secrets (`MONGO_URI`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `CLOUDINARY_*`, `CLEARBACKDROP_API_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`) managed via `.env` variables.

---

## 17. Database Design and MongoDB Collections

> **Note:** The schemas below are proposed designs for implementation and have not yet been created.

### 17.1 `Users` Collection
| Field | Data Type | Required | Purpose | Relationships |
|---|---|---|---|---|
| `_id` | ObjectId | Yes | Primary identifier | Referenced by `Images`, `Subscriptions`, `Payments` |
| `googleId` | String | Yes | Unique Google OAuth subject ID | — |
| `email` | String | Yes | User email address (unique) | — |
| `name` | String | Yes | Display name | — |
| `avatar` | String | No | Profile picture URL | — |
| `credits` | Number | Yes | Remaining image-processing credits | — |
| `plan` | String | Yes | Current plan (`free`, `pro`, `enterprise`) | — |
| `createdAt` | Date | Yes | Account creation timestamp | — |

### 17.2 `Images` Collection
| Field | Data Type | Required | Purpose | Relationships |
|---|---|---|---|---|
| `_id` | ObjectId | Yes | Primary identifier | — |
| `userId` | ObjectId | Yes | Owner of the image | References `Users._id` |
| `originalUrl` | String | Yes | Cloudinary URL of uploaded image | — |
| `processedUrl` | String | Yes | Cloudinary URL of edited image | — |
| `operation` | String | Yes | Tool used (`bg_remove`, `resize`, `compress`, `filter`, `convert`) | — |
| `metadata` | Object | No | Dimensions, format, file sizes, filter params | — |
| `createdAt` | Date | Yes | Processing timestamp | — |

### 17.3 `Subscriptions` Collection
| Field | Data Type | Required | Purpose | Relationships |
|---|---|---|---|---|
| `_id` | ObjectId | Yes | Primary identifier | — |
| `userId` | ObjectId | Yes | Subscribed user | References `Users._id` |
| `planName` | String | Yes | Plan identifier (`pro`, `business`) | — |
| `status` | String | Yes | `active`, `expired`, `cancelled` | — |
| `startDate` | Date | Yes | Subscription start date | — |
| `endDate` | Date | Yes | Subscription expiry date | — |

### 17.4 `Payments` Collection
| Field | Data Type | Required | Purpose | Relationships |
|---|---|---|---|---|
| `_id` | ObjectId | Yes | Primary identifier | — |
| `userId` | ObjectId | Yes | Paying user | References `Users._id` |
| `razorpayOrderId` | String | Yes | Razorpay order ID | — |
| `razorpayPaymentId` | String | No | Razorpay payment ID (after success) | — |
| `amount` | Number | Yes | Amount in smallest currency unit (e.g., paise) | — |
| `currency` | String | Yes | Currency code (e.g., `INR`) | — |
| `status` | String | Yes | `created`, `paid`, `failed` | — |
| `createdAt` | Date | Yes | Transaction timestamp | — |

---

## 18. API Requirements

| Method | Endpoint | Purpose | Auth | Request Params / Body | Expected Response | Error Responses |
|---|---|---|---|---|---|---|
| `POST` | `/api/auth/google` | Authenticate via Google OAuth token & issue JWT | Public | `{ idToken }` | `200 { token, user }` | `400`, `401` |
| `GET` | `/api/auth/me` | Get current user profile & credits | JWT | — | `200 { user }` | `401` |
| `POST` | `/api/images/upload` | Upload image to Cloudinary | JWT | `multipart/form-data` (`image`) | `201 { imageUrl, publicId }` | `400`, `401`, `413` |
| `POST` | `/api/images/remove-bg` | Remove background via ClearBackdrop | JWT | `{ imageUrl }` | `200 { processedUrl, credits }` | `401`, `402`, `502` |
| `POST` | `/api/images/resize` | Resize image via Cloudinary | JWT | `{ imageUrl, width, height, maintainAspectRatio }` | `200 { processedUrl, credits }` | `400`, `401`, `402` |
| `POST` | `/api/images/compress` | Compress image via Cloudinary | JWT | `{ imageUrl, quality }` | `200 { processedUrl, originalSize, compressedSize, credits }` | `400`, `401`, `402` |
| `POST` | `/api/images/filter` | Apply filters via Cloudinary | JWT | `{ imageUrl, filters }` | `200 { processedUrl, credits }` | `400`, `401`, `402` |
| `POST` | `/api/images/convert` | Convert image format via Cloudinary | JWT | `{ imageUrl, targetFormat }` | `200 { processedUrl, credits }` | `400`, `401`, `402` |
| `GET` | `/api/images/history` | Fetch user's processed images | JWT | Query: `page`, `limit` | `200 { images, total }` | `401` |
| `DELETE` | `/api/images/:id` | Delete an image from history & Cloudinary | JWT | Param: `id` | `200 { message }` | `401`, `404` |
| `POST` | `/api/payments/create-order` | Create Razorpay order | JWT | `{ planId }` | `200 { orderId, amount, currency, keyId }` | `400`, `401` |
| `POST` | `/api/payments/verify` | Verify Razorpay signature & activate plan | JWT | `{ razorpay_order_id, razorpay_payment_id, razorpay_signature, planId }` | `200 { success, subscription, credits }` | `400`, `401` |
| `GET` | `/api/payments/history` | Get user's payment history | JWT | — | `200 { payments }` | `401` |

---

## 19. Authentication and Authorization Flow

```mermaid
sequenceDiagram
    participant U as User (React)
    participant G as Google OAuth
    participant B as Backend (Express)
    participant DB as MongoDB Atlas

    U->>G: Click "Sign in with Google"
    G-->>U: Return Google ID Token
    U->>B: POST /api/auth/google { idToken }
    B->>G: Verify ID Token
    G-->>B: Validated User Info (email, name, googleId)
    B->>DB: Find or Create User
    DB-->>B: User Document
    B-->>U: Return Signed JWT + User Profile
    U->>B: Subsequent Requests (Authorization: Bearer JWT)
    B->>B: Verify JWT Middleware
```

---

## 20. Cloudinary Integration

- **Upload:** Original and processed images are uploaded to Cloudinary using the official Node.js SDK, organized by user folder (e.g., `pixelai/users/<userId>/`).
- **Transformations:** Resizing (`w_`, `h_`, `c_fit`/`c_fill`), compression (`q_auto` or `q_<value>`), filters (`e_grayscale`, `e_brightness`, `e_contrast`, `e_blur`, `e_sharpen`, `e_saturation`), and format conversion (`f_jpg`, `f_png`, `f_webp`) are executed via Cloudinary's transformation API.
- **Deletion:** Deleting an image from history also triggers `cloudinary.uploader.destroy(publicId)` to free cloud storage.

---

## 21. ClearBackdrop API Integration

```mermaid
sequenceDiagram
    participant U as User (React)
    participant B as Backend (Express)
    participant CB as ClearBackdrop API
    participant CL as Cloudinary

    U->>B: POST /api/images/remove-bg { imageUrl }
    B->>B: Check User Credits >= 1
    B->>CB: Send Image for Background Removal
    CB-->>B: Return Transparent PNG
    B->>CL: Upload Transparent PNG
    CL-->>B: Return Secure Processed URL
    B->>B: Deduct 1 Credit & Save to Images Collection
    B-->>U: Return { processedUrl, credits }
```

---

## 22. Razorpay Payment Flow

```mermaid
sequenceDiagram
    participant U as User (React)
    participant B as Backend (Express)
    participant R as Razorpay (Test Mode)
    participant DB as MongoDB Atlas

    U->>B: POST /api/payments/create-order { planId }
    B->>R: Create Order (amount, currency)
    R-->>B: Return order_id
    B->>DB: Save Payment (status: created)
    B-->>U: Return { orderId, amount, keyId }
    U->>R: Open Razorpay Checkout Modal
    R-->>U: Return { razorpay_order_id, razorpay_payment_id, razorpay_signature }
    U->>B: POST /api/payments/verify
    B->>B: Verify HMAC-SHA256 Signature
    B->>DB: Update Payment (paid), Create Subscription, Add Credits
    B-->>U: Return { success: true, credits }
```

### 22.1 Proposed Freemium & Pricing Model
> **Note:** All pricing, credit limits, and plan tiers below are **proposed values requiring business confirmation**.

| Plan | Proposed Price (INR) | Proposed Credits | Key Features |
|---|---|---|---|
| **Free** | ₹0 / month | 10 credits (one-time or monthly) | Access to all 5 tools, standard queue, history |
| **Pro** | ₹499 / month | 200 credits / month | Priority processing, full history, all formats |
| **Business** | ₹1,499 / month | 1,000 credits / month | High-volume processing, priority support |

- **Credit Deduction Rule:** 1 credit is deducted per successful image processing operation. Failed operations never deduct credits.

---

## 23. Non-Functional Requirements

- **Availability:** Target 99.5% uptime for frontend (Vercel) and backend (Render).
- **Scalability:** Stateless Express.js backend with externalized state in MongoDB Atlas and media in Cloudinary.
- **Maintainability:** Modular codebase with clear separation of routes, controllers, services, and models.

---

## 24. Security Requirements

- **Authentication:** Verify Google ID tokens server-side; sign JWTs with strong secrets and expiration (`exp`).
- **Authorization:** Enforce ownership checks (`image.userId === req.user.id`) on all history and delete endpoints.
- **Input Validation:** Strictly validate file MIME types, file sizes, and numeric transformation bounds.
- **Payment Security:** Never trust client-side payment success callbacks without backend HMAC-SHA256 signature verification.
- **Secrets Management:** Store all API keys in environment variables; never expose secrets in frontend bundles or Git.

---

## 25. Error Handling and Edge Cases

- **Insufficient Credits:** Return `402 Payment Required` with a clear prompt to upgrade.
- **Oversized / Invalid File:** Reject immediately on frontend and backend (`400` / `413`) with supported format/size details.
- **Third-Party API Failure:** If ClearBackdrop or Cloudinary fails, return `502 Bad Gateway` and do not deduct user credits.
- **Payment Cancelled / Failed:** Record `failed` status if applicable and allow the user to retry without corrupting subscription state.

---

## 26. Performance Requirements

- **Page Load:** Landing and dashboard pages should load in < 2 seconds on standard broadband.
- **Image Upload & Preview:** Local preview should render instantaneously (< 100ms); Cloudinary upload should complete within 3–5 seconds for typical images (< 5 MB).
- **API Response Time:** Standard metadata/history endpoints should respond in < 300ms.

---

## 27. Testing Strategy

- **Unit Testing:** Test utility functions, credit deduction logic, and Razorpay signature verification.
- **Integration Testing:** Test Express API endpoints (auth, upload, processing, history, payments) with mocked or test-mode third-party services.
- **End-to-End (E2E) Testing:** Verify critical user flows: Google OAuth login → Image upload → Background removal → History download → Razorpay Test Mode checkout.

---

## 28. Deployment Strategy

- **Frontend (Vercel):** Connect GitHub repository to Vercel; configure `REACT_APP_*` / `VITE_*` environment variables; enable automatic preview and production deployments.
- **Backend (Render):** Deploy Node.js/Express service as a Render Web Service; configure all `.env` secrets in Render Dashboard; set health check endpoint (`GET /api/health`).
- **Database (MongoDB Atlas):** Configure IP allowlist / network access for Render and use connection string with TLS enabled.

---

## 29. MVP Scope

- Google OAuth + JWT authentication.
- Local image upload with validation & Cloudinary storage.
- AI Background Removal (ClearBackdrop API) with comparison & PNG download.
- Image Resizing, Compression, Filters, and Format Conversion (Cloudinary).
- User Image History (view, download, delete).
- Razorpay Test Mode subscription checkout & credit system.

---

## 30. Out of Scope Features

- Batch / bulk multi-image zip processing.
- Custom AI image generation (text-to-image) or inpainting.
- Team/organization multi-seat workspaces.
- Native mobile apps (iOS / Android).
- Live Razorpay production billing (MVP uses Test Mode only).

---

## 31. Future Enhancements

- Batch processing for e-commerce catalogs.
- AI upscaling and object eraser.
- Custom brand presets and watermarks.
- Public developer API with API keys.

---

## 32. Development Roadmap

1. **Phase 1:** PRD Creation
2. **Phase 2:** Google Stitch Design
3. **Phase 3:** Implementation Planning
4. **Phase 4:** Frontend Development
5. **Phase 5:** Backend & Authentication
6. **Phase 6:** Cloudinary & AI Image Processing
7. **Phase 7:** Razorpay Payment Integration
8. **Phase 8:** Testing & Bug Fixing
9. **Phase 9:** Deployment

---

## 33. Acceptance Criteria

- [ ] Users can sign in with Google OAuth and access protected routes via JWT.
- [ ] Users can upload valid JPG/PNG/WebP images and see previews.
- [ ] AI Background Removal produces a downloadable transparent PNG via ClearBackdrop API.
- [ ] Resizing, Compression, Filters, and Format Conversion work via Cloudinary and save to history.
- [ ] Users can view, download, and delete their past images.
- [ ] Razorpay Test Mode checkout completes, verifies signature on backend, and updates credits/subscription.
- [ ] Frontend is deployed on Vercel and Backend on Render.

---

## 34. Success Metrics

- **Activation Rate:** % of signed-up users who process at least 1 image.
- **Tool Adoption:** Usage distribution across the 5 editing tools.
- **Conversion Rate:** % of free users upgrading to a paid plan.
- **API Reliability:** < 1% error rate on image processing and payment verification endpoints.

---

## 35. Risks and Dependencies

| Risk / Dependency | Impact | Mitigation |
|---|---|---|
| **ClearBackdrop API Downtime / Rate Limits** | High – blocks background removal | Graceful error handling, no credit deduction on failure, clear user messaging |
| **Cloudinary Storage / Bandwidth Limits** | Medium – affects media delivery | Enforce file size limits and allow users to delete old history |
| **Razorpay Test Mode vs. Live Mode** | Low – MVP is Test Mode | Isolate Razorpay keys in `.env` for seamless switch to Live Mode later |
| **Render Cold Starts (Free Tier)** | Medium – slower first API call | Configure health check and communicate loading states in UI |
