# Specification

## Summary
**Goal:** Build a colourful, student-friendly notes portal where users can manage classes and subjects, upload PDF notes, and browse/download notes by class and subject (with Class 11 available by default).

**Planned changes:**
- Create a cohesive, colourful UI theme (colors, typography, layout) applied across key screens (browse, manage, upload) with all text in English.
- Implement class management: view classes, create new classes, and include Class 11 by default; persist data across reloads.
- Implement subject management per class: view subjects for a selected class, add subjects, and persist per-class associations.
- Implement PDF-only note upload: require class + subject selection and a PDF file; validate PDFs on client and backend; store PDFs in the canister and persist associations.
- Implement browsing flow: Classes > Subjects > Notes, showing basic note metadata (filename and upload time or similar) with empty states; enable in-browser opening and downloading of PDFs.
- Add clear content-creation UX: forms with required-field validation, loading states, and success/error messages.
- Add and use generated static visuals from `frontend/public/assets/generated` to reinforce the student theme (no backend fetching).

**User-visible outcome:** Users can create/manage classes (including Class 11) and subjects, upload PDF notes tied to a class and subject, and browse/open/download those PDFs through a student-friendly interface.
