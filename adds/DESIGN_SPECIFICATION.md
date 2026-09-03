# DESIGN SPECIFICATION

## PDF GENERATOR — WINDOWS XP VISUAL DESIGN

## 1. Design Objective

Redesign the PDF Generator application so that it faithfully recreates the visual experience of using a classic Windows XP desktop application.

The primary goal is nostalgia.

The user should feel as if they have opened an actual utility program on a Windows XP computer rather than visiting a modern website with a retro theme.

The interface should combine:

- Windows XP visual language
- Early-2000s desktop software aesthetics
- Pixel-oriented visual details
- Green application branding
- Functional simplicity
- Strong visual personality
- Modern usability underneath the nostalgic appearance

The design should feel intentional, authentic and handcrafted.

---

# 2. Primary Visual Reference

The provided visual reference image is the primary artistic reference for this project.

Use it to understand and reproduce the visual language of:

- Windows XP desktop environments
- Floating application windows
- Classic title bars
- Gray desktop controls
- Beveled borders
- Desktop icons
- Taskbar
- Start button
- System tray
- Pixel-oriented iconography
- Typography
- Spacing
- Shadows
- Overall composition

The reference should guide the implementation throughout the entire application.

Do not copy the image literally.

Instead, recreate the same visual experience and design language using the actual content and functionality of the PDF Generator.

---

# 3. Core Concept

The website should simulate a Windows XP desktop.

The PDF Generator should appear as a floating application window running on top of the desktop.

Conceptually:

Desktop
→ Windows XP wallpaper
→ Desktop icons
→ Floating PDF Generator window
→ Windows XP taskbar

The application window is the primary interactive element.

The desktop environment exists to establish context, atmosphere and nostalgia.

---

# 4. Design Philosophy

The design should follow the principle:

> Modern functionality inside an authentic Windows XP interface.

The application may be built using modern web technologies internally, but the visual result should intentionally resemble software from the Windows XP era.

Do not create a modern interface and simply add a few retro elements afterward.

The entire component design system should be based on classic Windows XP interfaces from the beginning.

---

# 5. Overall Visual Style

The final interface should feel:

- Nostalgic
- Retro
- Technical
- Functional
- Familiar
- Compact
- Slightly pixelated
- Playful
- Authentic
- Human-designed

The interface should not feel:

- Futuristic
- Minimalist in a modern sense
- Corporate
- SaaS-like
- AI-generated
- Cyberpunk
- Excessively decorative

---

# 6. Windows XP Desktop

The entire viewport should represent the Windows XP desktop.

The wallpaper should occupy the entire background.

The PDF Generator window should appear above it as a floating application.

The desktop should remain visible around the application window.

Do not replace the desktop with a modern website background.

The desktop itself is an important part of the experience.

---

# 7. Desktop Wallpaper

The background should strongly resemble the classic Windows XP "Bliss" desktop.

Use the recognizable visual characteristics:

- Bright blue sky
- White clouds
- Green grassy landscape
- Large open horizon
- Natural lighting
- Slightly compressed photographic appearance

The wallpaper should evoke an early-2000s computer desktop.

Avoid:

- Modern abstract wallpapers
- Dark gradients
- Futuristic landscapes
- Minimal geometric backgrounds
- Neon effects

The wallpaper should be immediately recognizable as Windows XP-inspired.

---

# 8. Desktop Icons

Place a small collection of classic desktop icons primarily along the left side of the screen.

Possible icons include:

- My Documents
- My Computer
- My Network Places
- Recycle Bin
- Internet Explorer

Use Portuguese labels where appropriate.

Example:

```text
Meus documentos

Meu computador

Meus locais
de rede

Lixeira

Internet Explorer
````

Desktop icons should include:

* Icon
* White label
* Dark text shadow
* Compact spacing

They should resemble traditional Windows XP desktop icons.

Do not fill the desktop with unnecessary icons.

---

# 9. Desktop Icon Behavior

Desktop icons should be visually recognizable as desktop elements.

They may support subtle interactions such as:

* Hover highlight
* Selection state
* Slight visual response

However, they do not need to behave as fully functional operating-system applications unless explicitly required.

Their primary purpose is visual immersion.

---

# 10. Main Application Window

The PDF Generator should exist inside a floating window.

The window should resemble a classic Windows XP application.

It should have:

* Title bar
* Application icon
* Window title
* Minimize button
* Maximize/restore button
* Close button
* Main content area
* Status bar

The window should visually float above the desktop.

---

# 11. Window Composition

The application window should have a rectangular desktop-software appearance.

Avoid modern UI conventions such as:

* Large rounded cards
* Excessive border radius
* Glassmorphism
* Floating translucent panels
* Minimalist card layouts

Use classic desktop proportions.

The window should feel compact and functional.

---

# 12. Window Position

On desktop screens, the window should initially appear centered or slightly offset from center.

Enough wallpaper should remain visible around it to establish the desktop context.

The application should not automatically occupy the entire screen.

The user should immediately understand:

> This is a program running on a desktop.

---

# 13. Window Border

The window should use classic Windows-style borders.

Borders should provide visual depth through:

* Light outer edges
* Darker inner edges
* Subtle beveling
* Clearly defined separation between window and desktop

Avoid completely flat modern borders.

---

# 14. Window Title Bar

The title bar is one of the most important visual elements.

It must be GREEN.

The green title bar represents the application's unique identity while maintaining the structural appearance of a Windows XP title bar.

The title bar should include:

* Small application icon
* Application title
* Window controls

Example:

```text
[PDF ICON] Gerador de PDFs
```

The title should use white text.

---

# 15. Green Identity

Green is the primary brand color of the PDF Generator.

The green should be used mainly for:

* Window title bar
* Primary action
* Active states
* Small interface accents
* Focus states
* Selected elements

The rest of the application should primarily use the classic Windows XP gray palette.

The result should visually communicate:

> Windows XP interface + custom green application identity.

---

# 16. Green Color Direction

The green should resemble a customized Windows XP application title bar.

Use:

* Dark green
* Medium green
* Slightly brighter green for highlights

Avoid:

* Neon green
* Fluorescent green
* Cyberpunk green
* Emerald gradients
* Excessively saturated modern greens

The title bar may use a subtle tonal gradient to reproduce the appearance of classic desktop title bars.

---

# 17. Window Controls

The top-right corner should contain classic window controls:

* Minimize
* Maximize / Restore
* Close

Controls should resemble Windows XP buttons.

They should have:

* Raised appearance
* Beveled borders
* Compact dimensions
* Clear symbols
* Strong contrast

The close button should use a red visual treatment similar to classic Windows interfaces.

---

# 18. Window Control States

Window controls should visually respond like desktop controls.

### Default

Raised and clearly defined.

### Hover

Slight visual highlight.

### Active

Pressed appearance.

### Focus

Clear visual indication.

The interactions should be quick and subtle.

---

# 19. Application Body

The body of the application window should use the classic Windows XP gray interface.

Primary surface colors should include:

* Light gray
* Warm gray
* Medium gray

Avoid pure white as the dominant background.

The interface should feel like a classic Windows utility.

---

# 20. Gray Interface

The main application body should be predominantly gray.

Use different gray tones to establish hierarchy:

```text
Window Background
    ↓
Panel
    ↓
Input
    ↓
Button
```

Do not use excessive green inside the main body.

Green should remain an accent and identity color.

---

# 21. Beveled Surfaces

Use classic Windows-style beveling.

Elements may use:

* Light top border
* Light left border
* Dark bottom border
* Dark right border

This creates the characteristic raised or recessed appearance of classic desktop software.

Bevels should remain subtle enough to feel authentic.

---

# 22. Application Header Content

Inside the application window, display:

* PDF/document icon
* Application title
* Short description

Example:

```text
Gerador de PDFs

Crie arquivos PDF com texto aleatório
instantaneamente.
```

The title should be visually prominent.

The description should remain secondary.

---

# 23. PDF Icon

The PDF icon should resemble a classic Windows-era document icon.

It should not look like a modern minimalist SVG icon.

Prefer:

* Pixel-oriented appearance
* Strong silhouette
* Small amount of detail
* Classic document shape
* PDF visual indicator

The icon should visually belong to the same era as the rest of the interface.

---

# 24. Typography

Typography should evoke Windows XP-era desktop applications.

Preferred characteristics:

* Compact
* Highly readable
* Functional
* Small-to-medium sizes
* System-like appearance

Preferred font direction:

* Tahoma
* MS Sans Serif-inspired fonts
* Similar classic system fonts

If the exact historical font is unavailable, use the closest practical system-style alternative.

Do not use:

* Futuristic fonts
* Editorial display fonts
* Handwritten fonts
* Large geometric modern fonts

---

# 25. Typography Hierarchy

The hierarchy should be clear but compact.

### Application Title

Bold and prominent.

### Description

Smaller and regular weight.

### Form Labels

Medium or bold weight.

### Input Values

Clear and highly readable.

### Button Text

Bold enough to communicate action.

### Status Text

Small and secondary.

Avoid oversized typography.

---

# 26. Form Layout

The form is the primary function of the application.

It should remain simple and immediately understandable.

The user should be able to identify the following without explanation:

```text
Páginas por PDF

Quantidade de PDFs

Gerar e Baixar
```

Do not introduce unnecessary fields.

Do not add decorative elements inside the form without purpose.

---

# 27. Input Fields

Inputs should visually resemble Windows XP text fields.

Characteristics:

* White or near-white interior
* Thin dark border
* Inset appearance
* Minimal or no border radius
* Black text
* Comfortable but compact padding

Inputs should feel like native desktop controls.

---

# 28. Input Labels

Labels should use classic application-style typography.

Example:

```text
Páginas por PDF (Máx. 50)
```

and:

```text
Quantidade de PDFs (Máx. 20)
```

Maximum values should remain secondary information.

Labels should sit close to their corresponding input.

---

# 29. Number Controls

Number fields should preserve the visual characteristics of classic desktop numeric inputs.

Where supported, spinner controls should be visible.

The controls should resemble classic Windows number input arrows.

They should allow the user to:

* Increase the value
* Decrease the value
* Type a value directly

---

# 30. Primary Action

The "Gerar e Baixar" button is the most important interactive element.

It should look like a classic Windows button while using the application's green identity.

The button should have:

* Green or green-accented surface
* Beveled edges
* Clear icon
* Bold text
* Compact height
* Moderate width

Do not use modern pill-shaped buttons.

Do not use large rounded corners.

---

# 31. Button States

Buttons should behave visually like physical desktop controls.

### Default

Raised appearance.

### Hover

Slight highlight.

### Active

Pressed appearance.

The visual depth should compress when clicked.

### Disabled

Muted gray/green appearance.

### Focus

Classic visible focus indication.

---

# 32. Button Icon

Use a small download/save icon next to:

```text
Gerar e Baixar
```

The icon should match the classic visual language.

Avoid oversized modern line icons.

---

# 33. Status Feedback

Generation states should be clearly communicated.

Possible states:

```text
Gerar e Baixar
```

```text
Gerando...
```

```text
PDFs Gerados
```

```text
Falha ao gerar
```

Transitions between states should be subtle and appropriate to the retro interface.

---

# 34. Success Feedback

Successful generation should provide clear confirmation.

Possible feedback:

* Button state change
* Small success indicator
* Status text
* Subtle animation

Do not use modern celebration effects such as:

* Confetti
* Large particle systems
* Full-screen animations
* Excessive glowing effects

The application should remain a utility.

---

# 35. Error Feedback

Errors should be clear and understandable.

Avoid exposing unnecessary technical details.

Example:

```text
Não foi possível gerar os PDFs.
Verifique os valores informados e tente novamente.
```

Error feedback should fit naturally into the Windows XP visual language.

---

# 36. Status Bar

The bottom of the application window should contain a classic Windows-style status bar.

Example:

```text
Projeto para geração de dados fictícios.                    v1.0
```

The status bar may use recessed sections.

It should visually resemble classic desktop software.

---

# 37. Status Bar Typography

Status text should be:

* Small
* Compact
* Dark
* Secondary

It should not compete with the application content.

---

# 38. Taskbar

The bottom of the viewport should contain a Windows XP-inspired taskbar.

It should span the entire screen width.

The taskbar should include:

* Start button
* Active application button
* System tray
* Language indicator
* Clock

The taskbar is essential to the desktop illusion.

---

# 39. Start Button

The Start button should strongly resemble the Windows XP Start button.

It should include:

* Windows logo
* "Iniciar" text
* Green color
* XP-style shape
* Raised appearance

The Start button should visually stand out from the rest of the taskbar.

---

# 40. Taskbar Color

The taskbar should use the classic Windows XP blue visual language.

Use:

* Blue
* Dark blue
* Medium blue
* Highlighted blue

Avoid modern flat blue surfaces.

Use subtle gradients and highlights where necessary to reproduce the classic XP appearance.

---

# 41. Active Application Button

The taskbar should contain an active application button representing the PDF Generator.

Example:

```text
[PDF ICON] Gerador de PDFs
```

It should appear selected or active.

This reinforces the illusion that the application is currently running.

---

# 42. System Tray

The bottom-right corner should contain a small system tray.

Possible elements:

* Network icon
* Volume icon
* Security icon
* Language indicator
* Clock

These elements do not need to provide actual operating-system functionality unless explicitly required.

Their primary purpose is visual authenticity.

---

# 43. Clock

Display a small clock in the system tray.

The clock should visually resemble the Windows XP taskbar clock.

If implemented dynamically, use the user's local time.

Keep the typography compact.

---

# 44. Language Indicator

Include a small language indicator.

Example:

```text
PT
```

or:

```text
PT-BR
```

It should appear in the taskbar/system tray area.

---

# 45. Pixel Aesthetic

The interface should have a subtle pixel-oriented appearance.

This does not mean making the entire application intentionally low-resolution or blurry.

Instead, use:

* Crisp small icons
* Compact typography
* Hard-edged borders
* Classic bevels
* Small controls
* Pixel-inspired graphics

Avoid excessive blur.

Avoid soft modern shadows.

---

# 46. Shadows

Use shadows sparingly.

The application window may cast a subtle shadow over the desktop.

The shadow should feel appropriate to older desktop software.

Avoid:

* Huge soft shadows
* Floating card shadows
* Modern neumorphism
* Excessive glow effects

---

# 47. Rounded Corners

Use very little rounding.

Windows XP controls are generally more rectangular than modern interfaces.

Prefer:

* Square corners
* Very small radius
* Classic beveled shapes

Do not use:

* Large rounded cards
* Pills
* Fully rounded buttons

---

# 48. Decorative Elements

Decorative elements should reinforce the Windows XP environment.

Appropriate elements include:

* Desktop icons
* Classic window controls
* Pixel icons
* Beveled borders
* Status bars
* Taskbar elements
* Small system indicators
* Resize grip
* Classic separators

Avoid unrelated decorative graphics.

---

# 49. Interaction Philosophy

Interactions should feel like desktop software rather than a modern web application.

Prefer:

* Quick transitions
* Pressed buttons
* Hover highlights
* Focus states
* Small visual feedback
* Window-like interactions

Avoid:

* Large cinematic transitions
* Scroll-triggered spectacle
* Excessive parallax
* Floating elements
* Modern spring-heavy animations

---

# 50. Animation Compatibility

The visual system must work naturally with Anime.js.

Anime.js animations should preserve the Windows XP aesthetic.

Good uses include:

* Window opening
* Window appearing
* Button press
* Status transition
* Subtle icon movement
* Desktop initialization
* Small feedback animations

Animations should feel like an enhanced version of classic desktop interactions.

They should not feel like modern motion-design effects pasted onto an old interface.

---

# 51. Window Opening Animation

When the application initially appears, a subtle opening animation may be used.

Possible behavior:

* Slight vertical movement
* Very small scale adjustment
* Opacity transition

The animation should be quick.

Avoid cinematic entrances.

The user should feel that a program has opened.

---

# 52. Responsive Design

The desktop experience is the primary design target.

However, the application must remain fully usable on:

* Desktop
* Laptop
* Tablet
* Mobile

Responsive behavior should preserve the Windows XP concept.

---

# 53. Mobile Strategy

On smaller screens, the application window should adapt to the viewport.

The desktop environment should become secondary.

Possible behavior:

* Reduce desktop icons
* Simplify taskbar elements
* Make the application window wider
* Preserve the title bar
* Preserve the classic gray interface
* Maintain the green identity

Do not simply scale the entire desktop down.

The application must remain readable and usable.

---

# 54. Mobile Application Window

On mobile, the application window may occupy most of the available viewport.

It should still visually resemble a Windows XP window.

Maintain:

* Green title bar
* Window title
* Window controls
* Gray body
* Classic inputs
* Green action button
* Status bar

---

# 55. Accessibility

Despite the retro appearance, the application must remain accessible.

Ensure:

* Sufficient text contrast
* Visible focus states
* Keyboard navigation
* Proper labels
* Semantic HTML
* Accessible button names
* Appropriate ARIA usage where necessary

Do not sacrifice accessibility for visual authenticity.

---

# 56. Usability

The nostalgia must never interfere with the primary task.

The user should immediately understand:

1. What the application does.
2. Where to enter the number of pages.
3. Where to enter the number of PDFs.
4. How to generate the files.
5. Whether the generation succeeded or failed.

The retro aesthetic is secondary to usability.

---

# 57. Authenticity Rule

For every visual decision, ask:

> Would this element look believable inside a Windows XP application?

If not, redesign it.

The goal is not generic retro design.

The goal is specifically Windows XP-inspired desktop software.

---

# 58. Anti-Modern-UI Rules

Do NOT introduce:

* Glassmorphism
* Modern translucent cards
* Large gradients
* Neon effects
* Excessive shadows
* Giant typography
* Pill-shaped buttons
* Floating blobs
* 3D abstract shapes
* Modern SaaS cards
* Dashboard layouts
* Generic hero sections
* Excessive whitespace
* Modern minimalist navigation
* Random decorative illustrations

---

# 59. Anti-AI Design Rules

The application must not look like a modern AI-generated interface that received a Windows XP skin.

Avoid common AI-generated patterns such as:

* Excessive cards
* Excessive rounded corners
* Random decorative elements
* Unnecessary sections
* Excessive gradients
* Generic icon libraries
* Modern landing-page compositions
* Decorative elements without functional or contextual purpose

Every element must have a reason to exist.

---

# 60. Functional Simplicity

The application is intentionally simple.

Do not add unnecessary functionality or interface elements merely to make the application appear more sophisticated.

The main interface should remain focused on:

```text
PDF Generator

Pages per PDF

Number of PDFs

Generate and Download
```

The visual sophistication should come from execution.

Not from complexity.

---

# 61. Visual Hierarchy

The hierarchy should be:

```text
WINDOW TITLE BAR
        ↓
APPLICATION TITLE
        ↓
APPLICATION DESCRIPTION
        ↓
FORM LABELS
        ↓
INPUT FIELDS
        ↓
PRIMARY ACTION
        ↓
STATUS BAR
```

The desktop wallpaper and desktop icons establish the environment but should not compete with the application.

---

# 62. Overall Composition

The complete screen should resemble a screenshot of a Windows XP desktop with the PDF Generator currently open.

The visual relationship should be:

```text
Windows XP Desktop
        +
Windows XP Taskbar
        +
Floating PDF Generator Window
```

This composition is the defining characteristic of the application.

---

# 63. Product Identity

The application should have its own identity while remaining visually consistent with Windows XP.

The green title bar is the main differentiator.

The combination should communicate:

```text
Windows XP
+
PDF Generator
+
Green Custom Application Identity
```

The result should feel like a real utility application that someone could have installed on a Windows XP computer.

---

# 64. Final Experience

The ideal user reaction is:

> "This feels like I just opened an old Windows XP program."

The user should recognize:

* The desktop
* The wallpaper
* The taskbar
* The Start button
* The application window
* The gray controls
* The beveled buttons
* The system tray
* The pixel-oriented icons

The nostalgia should come from visual authenticity rather than generic "retro" decoration.

---

# 65. Final Design Goal

Transform the existing PDF Generator into a nostalgic Windows XP-inspired desktop utility.

The final application should combine:

* Windows XP visual authenticity
* Green application branding
* Classic gray interface
* Pixel-oriented details
* Floating application window
* XP desktop wallpaper
* XP-style taskbar
* Classic desktop controls
* Modern web technology
* Excellent usability
* Accessible interactions
* Refined Anime.js motion

The final result should feel like a genuine Windows XP utility rather than a modern web application wearing a retro costume.

The design should be simple.

The implementation should be modern.

The visual experience should be nostalgic.

Most importantly:

**Every detail should feel intentional.**

```
```
