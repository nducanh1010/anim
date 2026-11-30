# Spec: Terminal Client-Intake Chatbot (Dock to Terminal Chat)

Status: ready-for-agent
Feature Slug: `terminal-chat`

---

## 1. Problem Statement

Prospective clients (hiring managers, founders, and potential partners looking for a skilled freelancer) visiting `anhnd.studio` currently see a traditional static mock CLI when clicking the Terminal icon from the macOS Dock.

Visitors face unnecessary friction:
- They must guess commands or type `help`.
- Within the critical **first 10 seconds**, they cannot immediately answer three core questions:
  1. **What do you do?** (1. Frontend Development [Angular/Nuxt/React], 2. QA Engineering, 3. API & System Integration).
  2. **Do you have proof?** (Verified case studies with Problem -> Solution -> Measurable Result).
  3. **How do I contact or hire you?** (Instant estimate/brief intake with in-place editable AI draft).

---

## 2. Proposed Solution

Transform the Terminal window into an **Interactive Client-Intake AI Chat Terminal** combining:
1. **Kokonut UI `@kokonutui/ai-prompt`**: Chat prompt bar with `/` command menu and tactile action pills.
2. **Kokonut UI `@kokonutui/ai-send`**: AI-generated email draft card rendered directly in the conversation stream, allowing in-place editing and countdown cancellation before sending.

### Core Highlights:
1. **Zero-Guesswork Entry (10-Second Rule):** Upon opening from the Dock, the terminal immediately greets the client and renders 4 high-contrast clickable action pills (`[ Xem dịch vụ ]`, `[ Xem dự án đã làm ]`, `[ Nhận báo giá ]`, `[ Liên hệ trực tiếp ]`), plus slash command support (`/`) for keyboard users.
2. **Prioritized Service Matrix:**
   - **Frontend Engineering**: Angular, Nuxt/Vue, React/Next.js, Tailwind, Motion.
   - **QA Engineering**: Test strategy, automated/manual QA, regression testing, bug lifecycle.
   - **API Integration & Performance**: RESTful/GraphQL, third-party services, web performance tuning.
3. **Step-by-Step Brief Intake (One Question at a Time):**
   - Q1: Lĩnh vực & Tính năng cốt lõi
   - Q2: Tech stack & Nền tảng mong muốn
   - Q3: Timeline & Thời gian dự kiến hoàn thành
   - Q4: Khoảng ngân sách tham khảo
4. **Seamless AI Send Email Draft (`@kokonutui/ai-send`):**
   - After Q4, the assistant generates a structured draft inside an `@kokonutui/ai-send` card.
   - Visitor can edit the draft in-place, enter/verify their reply-to email, and press "Send".
   - Features a smooth countdown with cancel/undo before dispatching to `ngn.ducanhwork@gmail.com`.
5. **Authentic & Honest Persona:** Concise answers (2-3 lines), auto language matching (VI/EN), clear AI disclaimer, and graceful fallback when questions fall outside scope.

---

## 3. User Stories

1. **US-01 (Instant Onboarding):** As a client opening the terminal from the Dock, I want to see an immediate warm greeting and 4 clickable action pills, so that I know what to do within 10 seconds without typing.
2. **US-02 (Slash Command Menu):** As a developer or power user, I want to type `/` to see a searchable list of commands (`/services`, `/projects`, `/quote`, `/contact`, `/clear`), so that I preserve the authentic terminal keyboard workflow.
3. **US-03 (Services Overview):** As a client exploring capabilities, I want to view a concise 3-service summary where Frontend is featured first, followed by QA Engineering, and then API Integration, so that I can immediately gauge technical fit.
4. **US-04 (Tangible Case Studies):** As a hiring manager seeking proof, I want to see 2-3 structured project cards highlighting the Problem, Solution, Result, and live links, so that I have concrete evidence of delivery.
5. **US-05 (One-Question Brief Intake):** As a client requesting a project estimate, I want the assistant to ask only one concise question at a time (4 questions total), so that providing requirements feels effortless.
6. **US-06 (In-Place AI Email Draft via `ai-send`):** As a client completing the brief, I want the assistant to render an editable email draft using `@kokonutui/ai-send`, so that I can review and adjust the brief directly before sending with a countdown confirmation.
7. **US-07 (Session Persistence):** As a visitor minimizing or reopening the terminal window, I want my chat history preserved in the browser session, so that I don't lose my conversation progress.
8. **US-08 (Escape & Window Controls):** As a non-technical visitor, I want standard macOS traffic light controls (close/minimize) and a "Quay lại Desktop" button, so that I never feel trapped in a terminal.
9. **US-09 (Transparency & Honesty):** As a client chatting with the terminal, I want a clear indicator that this is an AI assistant answering from verified portfolio knowledge, and for it to honestly defer out-of-scope inquiries to Anh directly.

---

## 4. Implementation Decisions

### 4.1 Component Architecture & Kokonut UI Integration
- **Kokonut UI Components Installed:**
  - `@kokonutui/ai-prompt` (`components/kokonutui/ai-prompt.tsx`): Main chat composer with `/` command menu and expanding textarea.
  - `@kokonutui/ai-send` (`components/kokonutui/ai-send.tsx`): Email draft card with in-place editing, recipient fields, and undoable countdown.
- **File Structure:**
  ```
  components/
  ├── kokonutui/
  │   ├── ai-prompt.tsx                   # Kokonut UI chat prompt bar
  │   └── ai-send.tsx                     # Kokonut UI email draft card
  └── os/
      └── views/
          ├── terminal-view.tsx           # Refactored Terminal Chat window
          └── terminal/
              ├── terminal-header.tsx     # Session status & AI transparency banner
              ├── terminal-messages.tsx   # Message stream container with auto-scroll
              ├── action-pills.tsx        # Tactile quick action buttons
              └── project-card.tsx        # Problem - Solution - Result visual card
  ```

### 4.2 State Machine for Client Intake
The conversation operates on an explicit state machine:
```
[GREETING / IDLE]
       │
       ├───> [SERVICES_VIEW] ────> Frontend -> QA -> API Integration
       │
       ├───> [PROJECTS_VIEW] ────> Display 2-3 case studies
       │
       ├───> [DIRECT_CONTACT] ───> Email / Zalo / Telegram quick links
       │
       └───> [BRIEF_INTAKE] ─────> (1 question at a time)
                   │
                   ├── Q1: Lĩnh vực & Tính năng chính
                   ├── Q2: Công nghệ / Nền tảng mong muốn
                   ├── Q3: Deadline / Thời gian dự kiến launch
                   ├── Q4: Khoảng ngân sách tham khảo
                   └── Trigger AI Send Draft
                           │
                   [AI_SEND_CARD: In-place edit -> Countdown Send -> Sent]
```

### 4.3 Data & Intelligence Layer
- **Client-Side Instant Engine (`lib/terminal/assistant-engine.ts`):**
  - Instant response latency for FAQs, Services, Projects, and Brief questionnaire flow.
- **Session Persistence:**
  - Backed by `sessionStorage` (`next_anim:terminal_chat_history`) to survive window toggles and re-focusing.
- **Language Detection:**
  - Default Vietnamese, automatically detect English inputs and reply in matching language.

---

## 5. Visual & UX Polish (Apple macOS & Kokonut UI Aesthetics)

- **Typography:** `SF Mono` for terminal commands and code badges, paired with `SF Pro Text` for conversational bubbles.
- **Color Palette (from `docs/DESIGN.md`):**
  - Accent: Teal (`oklch(62% 0.130 195)`) for highlights, prompts, and active buttons.
  - Surface: Frosted terminal dark glass (`rgba(18, 18, 20, 0.88)` with `backdrop-blur-xl`).
- **Typewriter Effect:** Subtle letter-by-letter reveal (12-18ms per character) for assistant responses to evoke vintage terminal feel without slowing down reading.
- **Escape Hatch:** Explicit "Quay lại Desktop OS" button in the header for visitors who prefer standard web browsing.

---

## 6. Testing Decisions & Seams

- **Seam 1 — Command & Intent Parser:**
  - Test pure function `parseInput(text)`: recognizes `/services`, `/projects`, `/quote`, `/contact`, `/clear`, `/help`, and natural language queries.
- **Seam 2 — Brief State Machine Flow:**
  - Test transitions across all 4 questionnaire steps, ending with successful `@kokonutui/ai-send` draft payload generation.
- **Seam 3 — Session Storage & Hydration:**
  - Test restoring conversation state upon component mount without hydration mismatch.

---

## 7. Out of Scope

- Direct online payment processing (invoices/agreements handled post-brief).
- Complex code compiler/interpreter inside terminal.
