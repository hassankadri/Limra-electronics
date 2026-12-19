---
version: alpha
name: Limra Electronics
description: A television opens on a dark workbench. A blue line guides visitors from a familiar symptom to the right repair service.
colors:
  primary: "#0B1D33"
  secondary: "#42526B"
  accent: "#2456E6"
  neutral: "#F7F5F0"
  surface: "#FFFFFF"
  muted: "#E8EBEF"
  line: "#D9DEE6"
  inverse: "#C5D2E4"
  signal: "#91B5FF"
  hover: "#1944BD"
  pressed: "#143591"
  outline: "#687990"
  error: "#A12829"
  error-fill: "#FFF1EF"
typography:
  display:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 5rem
    fontWeight: 600
    lineHeight: 1.02
  h1:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 4rem
    fontWeight: 600
    lineHeight: 1.06
  h2:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 3rem
    fontWeight: 500
    lineHeight: 1.1
  h3:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 2rem
    fontWeight: 500
    lineHeight: 1.18
  lead:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.6
  control:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.25
  small:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: JetBrains Mono, Consolas, monospace
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 4px
  md: 8px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  section: 112px
---

# Limra Electronics · The missing picture

> Home follows the approved [Porcelain direction](docs/superpowers/plans/2026-12-17-porcelain.md). Continuous white, charcoal Manrope, blue actions, a centred hardware portrait and real articulated hardware distinguish this direction. The tokens and specification below document the earlier experience retained on other routes.

### Porcelain Home ending · 18 December 2026

After the four repair steps, place a compact ruled invitation to the FAQ. Keep the journey, gallery and closing in their existing order.

Centre “Talk to the person who’ll fix it.” on two lines with the final two words in blue. Keep the reminder to review drafts beside the actions. Use the verified channels from `src/lib/site.ts`. WhatsApp and voice numbers are distinct. Offer Gmail compose and a call to the first number here, with a standard email link and both voice numbers in the footer.

### Porcelain FAQ · 18 December 2026

Keep the four-page header in the shared layout. Use compact link spacing, blue text and a fine active underline on desktop. Retain the blue booking action and the mobile menu.

The FAQ has four sections on white. Pair the two-tone headline with clear and blue glass conversation bubbles. Follow with one compact phone and laptop scene and a horizontal four-stage rail. Use a left category list beside one question group, switching to scrollable horizontal tabs at 760px. Keep one answer open at most. End with a smaller glass conversation bubble and one direct link to Book a repair.

Align the wordmark and short description with the FAQ margin. Place site navigation opposite, followed by any confirmed contact details. On phones, stack the identity above two columns of links. Finish with copyright and Back to top. Omit an unconfirmed service area.

### Porcelain Book a repair · 18 December 2026

This section supersedes the older booking preview. Keep the shared white header and footer, Manrope type and action blue. Put the two-line invitation and three ruled contact links alongside the optional enquiry. At 960px and below, lead with direct contact. The current Book a repair link jumps to the form without resetting it.

Show the benefit of describing the problem beside the optional label. Once the customer chooses an appliance, show a short set of multi-select observations, an unsure option and an example in the description field. Use a checkmark and colour together. Keep timing, brand and model under one disclosure. Never infer a cause. Leave the customer in control of reviewing and sending the draft.

### Porcelain Services · 18 December 2026

The current public navigation is Home, Services, FAQ and Book a repair. Contact methods appear in the booking introduction. All pages share the approved white header and footer. The earlier specifications below remain reference material for the other routes.

The Services headline sits beside a five-product portrait. All eight appliance links follow immediately in the client’s order. Above 1100px the product thumbnails scroll under the mast and the names remain accessible. At narrower widths use two rows of four links and offer All appliances in each chapter. Each anchor lands below the visible navigation. The gallery keeps the same Manrope, white, charcoal and action blue as Home.

Alternate the large photographs with concise symptom headlines, explicit type lists and a direct booking link. Centre the television and surround system. On phones, lead with the copy and link before each product. Give the household enquiry a smaller ruled space. Finish with the invitation on the left and booking on the right. The archived detail routes remain addressable for reference and are omitted from this journey.

## Overview

A visitor can hear the television but cannot see the picture. Start there. Open the set in side light, bring the backlight up, and let the finished picture lead into a row of other machines. The visitor can choose an appliance immediately, even on the first frame.

The visual language comes from a repair bench. Porcelain enamel, dark inspection glass, brushed aluminium, a single blue line under the part in focus. The line returns under the selected appliance and current route. Keep the existing navy and blue identity. Let light on physical material carry the detail.

This is the proposed visual authority. The front matter supplies Google DESIGN.md desktop tokens. Use the responsive rules below. The legacy design-tokens/DESIGN.md describes the earlier site. Reconcile it at implementation, including removal of decorative serif styles. [MOTION.md](MOTION.md) owns movement, [IMPLEMENTATION.md](IMPLEMENTATION.md) owns delivery and verification.

## Colors

Use neutral for all reading pages, surface for inputs and the appliance stage, primary for ink, film ground and footer. Secondary is supporting copy. On primary use surface headings, inverse body and signal links. Accent with white text is the primary action on either ground. Hover and pressed deepen it. Muted fills inactive controls, line separates rows, outline defines editable controls. Error text and error-fill are paired with a written message. No automatic dark inversion. Keep images out of text areas.

## Typography

Use installed Inter upright throughout and JetBrains Mono only for slide counts and short example codes. Remove Instrument Serif in the redesign. Use tabular figures for counters. All sizes below assume a 16px root. Express limits in rem and use clamp(min, preferred, max). Apply front matter weights and unitless leading at every width.

|Role|Min px|Preferred|Max px|Tracking em|Use|
|---|---:|---|---:|---:|---|
|display|40|5.6vw|80|−.048|Film A only|
|h1|36|4.6vw|64|−.04|Other page titles|
|h2|30|3.5vw|48|−.032|Sections, film B–D|
|h3|24|2.3vw|32|−.022|Selected appliance, questions|
|lead|18|1.5vw|20|−.008|Opening paragraph|
|body|16|1.25vw|17|0|Running text, fields|
|control|16|1rem|16|0|Buttons, labels, nav|
|small|14|.875rem|14|0|Helper and error text|
|mono|13|.8125rem|13|0|Position and codes|

Left align type. Limit body to 60ch, lead to 42ch, film copy to 34ch. Balance headings, no forced breaks on narrow displays. At ≥1200px break A after “Sound,”. Keep words intact and permit wrapping at spaces. A slash in a wireframe indicates a new row, a vertical bar indicates columns.

## Layout and spacing

|Viewport|Columns / gap|Outside edge|Nav height|Section padding Y|Group gap|
|---|---|---|---|---|---|
|≥1024|12 / 24px|max(48px, (100vw − 1320px)/2)|80|112|48|
|768–1023|8 / 20px|32px|72|80|40|
|320–767|4 / 16px|20px, 16px below 360|64|64|32|

All unsuffixed dimensions are CSS px. Add safe-area insets to top nav and bottom footer. Start normal pages one nav height + 64/48/32 below the top. Avoid doubling padding between same-ground sections, use one section interval. Tablet follows stacked wireframes with copy limited to six columns and media spanning eight. Keep section edges aligned across routes. Use 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 112 for spacing. Heading → lead 16, lead → actions 28, action gap 12. No arbitrary height caps on text. At 320px or increased text size stack actions if they wrap.

## Components

- **Mast.** Fixed clear strip. “Limra Electronics” text home link, Inter 20/24 600 −.03em (18 on phones), left edge. Right group in exact order “Home”, “Services”, “About”, “Book a repair”, “Contact”, 28 gap. Text links, 48 high, active 2px underline 6px below text, aria-current=page on exact match. On detail underline Services and mark current location. Below 1024 use “Menu” with 20px Menu icon, opens full-height porcelain dialog, brand + “Close” at top, five ruled 68px rows in h3. Keep skip link first. No competing bottom bar.
- **Actions.** Primary 52 high, horizontal padding 24, radius 8, 16/20 medium. On narrow screens min-height 48, padding 16. Only one filled action per group. Secondary underlined with 4px offset, 48 hit height. Accent on light, signal on dark. Hover underline thickens to 2px. Press translates down 1px unless motion reduced. Disabled muted with secondary label, no hover. Busy label “Preparing preview…” only during actual work. All controls show 3px focus-visible outline, offset 3, accent on light and signal on navy, plus 2px ground separator. State changes 140ms ease-out. Preserve system outlines in forced colors.
- **Selector.** One continuous white bench. Seven text tabs in order with a 2px blue baseline under selection, 48 high, gap 28. Scroll tabs horizontally if needed, bring active fully inside rail without page scroll. Below, product spans columns 1–7, aspect 3:2. Columns 9–12 vertically centre count “01 / 07”, h3 service name, body description and “Book a repair” + “View service” links. Gap 16 between count, title and description. Previous/next Lucide ChevronLeft/Right 20 stroke 1.75 in 48 square outlined controls, 8 gap, aligned below image on left. Mobile order tabs / product / count with arrows right / name / description / actions. Use min-height equal to tallest description at current width, measured with CSS grid overlap. Booking links always carry selected ID. Accessible names include the appliance.
- **Forms.** Use the verified shadcn/ui [Input](https://ui.shadcn.com/docs/components/base/input) and [Textarea](https://ui.shadcn.com/docs/components/base/textarea) as the component references. Adapt their native element, forwarded attributes, invalid and focus-visible states in BookingPreview. Reuse local CSS and labels. Omit registry scaffolding, shadows, class utilities and additional packages. Input/select 52 high, textarea min 144 and vertically resizable, white, outline 1, radius 8, padding 14×16, 16px regular. Labels 8 above, help 8 below, fields 24 apart. Hover primary border, focus action ring, invalid error border and linked inline error. Use native select, details/summary for FAQ, native dialog for mobile. No library carousel or visual effects pack.
- **Lists and images.** Rule 1px line between rows, no outer box. FAQ summary min 72, plus becomes minus when expanded. Answers max 58ch with 24 bottom space. No shadows except optical contact beneath products. Use Lucide only for controls. Hide decorative icons from accessibility APIs.
- **Footer, all pages.** Navy, 64 vertical padding desktop, 40 stacked. D [brand and line 1–5 | five links 7–12] / [credit if used]. M [brand / line / links in single column / credit]. “Limra Electronics” then “Appliance repair for your home.” Repeat mast links in order. Use the exact siteConfig air-conditioner credit with source and licence links if the existing photo appears anywhere. No invented address or social icons.

## Page layouts and final copy

All pages start with mast and end with footer. Words in quotation marks are production copy. Labels in brackets describe layout only. Use one H1 per page. “Book a repair” links to /book-a-repair, “Contact” to /contact, “All services” to /services. Display the preview disclosure before any personal fields.

### Home · /

D [copy 1–5 | turning TV 6–12] / [selector full] / [question 1–5 | example 7–12]  
M [copy / actions / TV / skip] / [selector] / [question / example / link]

1. **Film.** Navy edge-to-edge. Centre copy and art vertically in the area below mast, reserve 40px bottom for progress and “Skip animation”. Art square side min(available width, 100svh − nav − 64px). On stacked layouts reserve the copy height of the tallest passage, then actions, then largest fitting square. Allow static flow per MOTION.md. Keep the first line of each passage on the same baseline. Place a 96×2 progress rule at bottom left and skip link at bottom right.
   - A, H1 “Sound, but no picture?” Lead “Limra Electronics repairs TVs and home appliances. Choose yours and tell us what went wrong.”
   - B “The sound still works” • “That’s worth mentioning. It tells us the TV comes on, even though the screen stays dark.”
   - C “Behind the glass” • “On an LCD TV, a backlight shines through the screen. It’s one of the things to check when the picture disappears.”
   - D “The picture returns” • “That’s one possible repair. Your TV may need a different one.”
   - Persistent actions “Choose an appliance” → #appliances and “Book a repair”. The first action jumps to the selector and focuses its heading.
2. **White selector.** H2 “What needs fixing?” above shared selector with 32 gap. End with “All services”.
3. **Porcelain example.** H2 “What did you notice?” Right side h3 “The washer fills, but the drum won’t turn.” Body “A sentence like that is enough to get started. You don’t need to know which part is faulty.” Link “How to describe a fault” → /about.

### Services · /services

D [title 1–7 | intro 9–12] / [selector] / [FAQ title 1–4 | questions 6–12]  
M [title / intro / selector / FAQ]

1. H1 “Appliance repair services” alongside “Choose an appliance to see common problems and what to include in your repair request.” Align lead to last title line. Leave 48/32 below.
2. White selector, heading “Choose your appliance” visually hidden here. Render all seven detail links in server HTML, including without hydration.
3. H2 “Before you book”. Three independent disclosure rows.
   - “Do I need the model number?” • “No. If you already have it, add it to your description.”
   - “What if the problem comes and goes?” • “Tell us how often it happens and what the appliance was doing just before it stopped.”
   - “Can I book a visit online?” • “The form currently shows a preview. It doesn’t send a request or reserve a time.”

### Service detail · /services/[id]

D [All services / H1, lead, actions 1–5 | isolated product 6–12] / [symptoms 1–6 | detail image 8–12] / [prompt 1–8 | booking 10–12]  
M [All services / H1 / lead / actions / product / symptoms / detail / prompt / booking]

Start with “All services” link, 24 gap then service name as H1, description as lead, “Book a repair” with service query and “Contact”. Product 3:2 on porcelain. White second band H2 “Does this sound familiar?” then three unboxed symptom rows, 60 minimum each. Detail crop 4:3. End on porcelain with H2 “What to include” and the specific prompt, same booking link aligned bottom right. No diagnostic instructions or implied guarantees.

#### Shared service content in fixed order

Use the short tab, title, description, three individual row labels and prompt verbatim in the selector and template as applicable.

|ID · tab|Title|Description|Symptom rows|Prompt|
|---|---|---|---|---|
|tv · TVs|Television repair|You can hear the programme, but the screen is dark. We also look at picture lines and TVs that won’t switch on.|Sound without a picture / Lines across the screen / No power|Tell us whether you can hear sound and whether the menu appears.|
|refrigerator · Refrigerators|Refrigerator repair|The freezer still works, but the milk isn’t cold. Tell us which compartment has changed or where water collects.|Fridge feels warm / Ice builds up / Water under the drawers|Mention which compartment is affected and when you first noticed it.|
|microwave · Microwaves|Microwave repair|The timer counts down and the plate turns, but the food comes out cold. The display or keypad may also have stopped responding.|Food stays cold / Plate won’t turn / Buttons don’t respond|Describe what the display showed and whether the timer ran.|
|washing-machine · Washing machines|Washing machine repair|If a wash stops halfway, the point where it stopped matters. Tell us whether the drum filled, turned or drained.|Drum won’t spin / Water stays inside / Machine shakes during spin|Name the cycle and the last stage that worked.|
|air-conditioner · ACs|Air conditioner repair|The AC is running, but the room stays warm. Weak airflow, dripping water and unusual sounds are useful clues.|Air feels warm / Weak airflow / Water drips indoors|Mention when the cooling changed and where you noticed any water.|
|projector · Projectors|Projector repair|A dim image, uneven colour or a picture that cuts out can interrupt a presentation. Tell us what you saw on the screen.|Image is faint / Colours look uneven / Picture cuts out|Say whether the image changed immediately or after the projector warmed up.|
|home-theatre · Home theatre|Home theatre repair|Dialogue is missing, one speaker is silent or the sound drops out. We look at the system as a whole.|No dialogue / One silent speaker / Intermittent sound|Tell us which speakers you could hear and what was playing.|

### About · /about

D [title 1–6 | intro 8–12] / [wide TV cutaway 1–12] / [heading 1–4 | three lines 6–12]  
M [title / intro / cutaway / heading / lines / action]

1. H1 “About Limra Electronics”. Lead “We repair home appliances and entertainment systems, from the fridge in your kitchen to the projector in your living room.”
2. One edge-lit exploded TV still, navy field, 12:5 desktop / 4:3 mobile. Entire stack visible, no overlay. Caption “An LCD screen, its diffuser and the backlight behind it.” 12 below.
3. H2 “How to describe a fault”. Three ruled rows with h3 and body, 24 vertical padding.
   - “Start with what changed” • “Perhaps the fridge feels warmer than usual, or the TV takes longer to come on.”
   - “Tell us what still works” • “If the washer fills and drains but won’t spin, include all three details.”
   - “Add anything you remember” • “An error code, a new noise or the time the problem started can help narrow it down.”
   - “Choose a service” → /services.

### Book a repair · /book-a-repair

D [title, note 1–4 | single form or review 6–12]  
M [title / note / form or review]

H1 “Book a repair”. Lead “Tell us which appliance needs attention and what happened.” Persistent notice “This is a preview. Nothing you enter will be sent or saved by Limra Electronics.” Max form width 640. No duplicate live summary. Keep every field on its own line.

|Label|Help or initial value|Error|
|---|---|---|
|Appliance|“Choose an appliance” or valid service from query|“Choose the appliance that needs repair.”|
|What went wrong?|“What stopped working? Include any error code you saw.”|“Describe what happened.”|
|Your name|“Use a sample name for this preview.”|“Enter a name.”|
|Phone or email|“Use sample contact details.”|Empty “Enter a phone number or email.” Invalid “Check the phone number or email address.”|

All required, trim whitespace. Use existing contact validator. Problem max 600 characters with visible count, name 80, contact 120. At limit “You’ve reached the character limit.” Validate on blur after interaction and on “Review details”. Focus first invalid control. Link errors with aria-describedby and set aria-invalid. Error summary “Check the highlighted fields.” Use text, never colour alone.

Review replaces form in place. Focus H2 “Your repair preview”. Body “Nothing has been sent. No visit has been booked.” Show four labelled values in order, escaped and wrapping. Actions “Edit details” preserves state and “Clear preview” resets all fields and focuses appliance. Announce “Preview cleared.” No send button, fake success, storage or API. If scripts unavailable show “The preview needs JavaScript. You can still browse our services.” Link “All services”.

### Contact · /contact

D [title and lead 1–5 | contact rows or empty state 7–12] / [preparation note full]  
M [title / lead / available details or empty state / note / action]

H1 “Contact Limra Electronics”. Lead “Have a question about an appliance? Tell us what it is and what changed.” Render verified config values only, in ruled rows min 64, labels “Phone”, “Email”, “Address”, “Hours”, “Service area”. Use tel and mailto links only for actual values. When neither phone nor email is available show “Phone and email details aren’t available here yet.” Omit blank rows entirely.

White closing band H2 “Before you get in touch”. Body “Make a note of the appliance, the problem and any error message. You can use the booking preview to put those details together.” Action “Open booking preview” → /book-a-repair. No second form or decorative map.

## Imagery

Match one neutral studio setup across seven original, unbranded renders. Product cutouts at 1800×1200, transparent, baseline y=86%, contain within x=10–90% and y=9–86%, centred by visual mass. Soft elliptical shadow at feet, 12% navy opacity and 18px blur at source resolution. Keep cooling unit wall-mounted with shadow behind. Front three-quarter view, yaw −16°, camera 7° above centre, equivalent 65mm lens. Clean bevels and true reflections. Detail crops use separate 1200×900 exports. No identifying control labels, logos, media interfaces or fabricated premises.

|Subject|Hero material and shape|Detail crop|
|---|---|---|
|TV|Graphite thin bezel, two feet, original still of late sun across a cobalt sea on restored screen|Lower corner showing layered glass|
|Refrigerator|Tall brushed silver two-door unit, recessed handle|Gasket meeting door edge|
|Microwave|Porcelain shell, black mesh door, single dial|Mesh and dial junction|
|Washer|White front loader, smoked circular glass|Steel drum perforations behind rubber lip|
|AC|Ivory split indoor unit, partly open vane|Louvres from below|
|Projector|Warm grey vented case, blue lens coating|Lens barrel and vents|
|Home theatre|Two matching walnut speakers flanking charcoal receiver|Woven grille and cone edge|

Selector images beside identical names use empty alt. Template images use the subject and visible detail in plain language. Film canvas is decorative with an accessible text equivalent in its passages. No cut-off feet or letterboxing. In the opening reflection use only a narrow strip of window light. Preserve true blacks and distinguish each dark layer against navy.

## Exclusions

No italic flourishes, tiny all-caps labels, generic trust claims, invented reviews, badges, bento grids, gradient headings, tinted glows, floating ornaments, stock technicians, repeated card shells, pulsing buttons, cursor tricks, autoplay or scroll capture. Each section must help someone recognise a fault, choose a service or prepare a request.
