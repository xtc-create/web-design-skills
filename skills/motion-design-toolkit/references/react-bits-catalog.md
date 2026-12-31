# React Bits component catalog

Total: 223 components.
Generated from the official registry (`public/r/*.json`) in DavidHDev/react-bits. Metadata only: names, descriptions, npm dependencies. Component source is not included (MIT + Commons Clause forbids redistributing it); install it with the CLI.

Install any entry: `npx shadcn@latest add @react-bits/<Name>-<JS|TS>-<CSS|TW>` or `npx jsrepo@latest add https://reactbits.dev/r/<Name>-<JS|TS>-<CSS|TW>`.

`none` = no npm deps beyond React. Variants column lists flavors present in the registry.

## Text Animations (33)

| Name | What it does | npm deps | Variants |
|---|---|---|---|
| `ASCIIText` | Waving ASCII text that tilts toward the pointer, scrambles on hover and ripples on click. | none | all 4 |
| `BlurText` | Text starts blurred then crisply resolves for a soft-focus reveal effect. | motion | all 4 |
| `CircularText` | Layouts characters around a circle with optional rotation animation. | motion | all 4 |
| `CountUp` | Animated number counter supporting formatting and decimals. | motion | all 4 |
| `CurvedLoop` | Flowing looping text path along a customizable curve with drag interaction. | none | all 4 |
| `DecryptedText` | Hacker-style decryption cycling random glyphs until resolving to real text. | motion | all 4 |
| `DepthText` | Layered extruded type with parallax that shifts against the pointer. | none | all 4 |
| `EchoText` | Ghosted copies trail behind the text and settle into a single word. | none | all 4 |
| `FallingText` | Text that breaks apart and tumbles into a pile you can drag, throw and swipe, then flies back into place. | matter-js | all 4 |
| `FoldText` | Lines unfold into place like creased paper opening flat. | gsap | all 4 |
| `FuzzyText` | Vibrating fuzzy text with controllable hover intensity. | none | all 4 |
| `GlitchText` | RGB split and distortion glitch effect with jitter effects. | none | all 4 |
| `GradientText` | Living gradients inside your text: a sliding sweep, a drifting mesh or a swinging conic fan. | none | all 4 |
| `MaskedHeading` | A headline with a drifting colour mesh or image showing through, revealed word by word. | gsap | all 4 |
| `ParticleText` | Text assembles from drifting particles that scatter and reform on demand. | none | all 4 |
| `RotatingText` | Cycles through multiple phrases with 3D rotate / flip transitions. | motion | all 4 |
| `ScrambledText` | Detects cursor position and applies a distortion effect to text. | gsap | all 4 |
| `ScrollFloat` | Text gently floats / parallax shifts on scroll. | gsap | all 4 |
| `ScrollReveal` | Text gently unblurs and reveals on scroll. | gsap | all 4 |
| `ScrollVelocity` | Text marquee animatio - speed and distortion scale with user's scroll velocity. | motion | all 4 |
| `ShinyText` | A sheen of light that sweeps across text, from soft bands to chrome-like reflections. | none | all 4 |
| `Shuffle` | Animated text reveal where characters shuffle before settling. | @gsap/react, gsap | all 4 |
| `SplitFlapText` | Mechanical split-flap departure board that clacks through to each new phrase. | none | all 4 |
| `SplitText` | Splits text into characters / words for staggered entrance animation. | @gsap/react, gsap | all 4 |
| `StrokeText` | Outlined letterforms draw themselves on, then flood with fill. | gsap | all 4 |
| `TechText` | A wordmark whose letters turn into dashed vector paths under the cursor. | none | all 4 |
| `TextCursor` | Text or emoji that trails your cursor as stamped copies, a following chain or a ribbon of letters. | none | all 4 |
| `TextLoop` | A seamless text marquee that flows along curved SVG paths. | gsap | all 4 |
| `TextPressure` | Characters scale / warp interactively based on pointer pressure zone. | none | all 4 |
| `TextType` | Typewriter effect with blinking cursor and adjustable typing cadence. | gsap | all 4 |
| `TrueFocus` | Applies dynamic blur / clarity based over a series of words in order. | motion | all 4 |
| `VariableProximity` | Letter styling changes continuously with pointer distance mapping. | none | all 4 |
| `WarpText` | WebGL warp that bends and refracts the text around the pointer. | ogl | all 4 |

## Animations (39)

| Name | What it does | npm deps | Variants |
|---|---|---|---|
| `AnimatedContent` | Wrapper that reveals its content on scroll with slides, blur, 3D tilts, soft wipes and staggered children. | gsap | all 4 |
| `BlobCursor` | Liquid metal blob cursor that stretches, sloshes and bursts into droplets, in chrome, jelly, pearl or ink. | three | all 4 |
| `ClickSpark` | Bursts of sparks at every click, as dashes, comets, dots or stars, that can spill around buttons. | none | all 4 |
| `Crosshair` | Crosshair cursor with live coordinates that locks onto links and buttons and measures them. | none | all 4 |
| `CrystalizedBall` | A glass ball with a crackling electric rim and glowing dust that swirls with the cursor. | ogl | all 4 |
| `Cubes` | A grid of outlined 3D cubes that turn to face the cursor, spin when swept and ripple on click. | none | all 4 |
| `CursorGrid` | A crisp grid whose cells light up and fade behind the cursor, with grid styles, tiles and click pulses. | none | all 4 |
| `DitherVeil` | A 1-bit dithered photo the cursor burns through to full colour, knitting back cell by cell. | ogl | all 4 |
| `ElasticMesh` | Turns text or any logo into a puffy inflated shape you can press, poke and stretch like jelly. | none | all 4 |
| `ElectricBorder` | Wraps any element in crackling strands of current that surge near the cursor and leap off in sparks. | none | all 4 |
| `ElectricLogo` | Turns any logo into a living lightning outline, with arcs that leap off its edges. | ogl | all 4 |
| `FadeContent` | Wrapper that fades content in on scroll, plain or out of focus, from washed-out gray, or through grain, mist and pixel blocks. | gsap | all 4 |
| `GhostCursor` | A ghost of glowing smoke that floats after the cursor and curls away as it rises. | none | all 4 |
| `GlareHover` | A glossy light streak that sweeps across any element in the direction the cursor moves. | none | all 4 |
| `GlowCursor` | Light that pours from the cursor, drifts softly through the air and cools as it fades. | none | all 4 |
| `GradualBlur` | Progressive edge blur for headers, footers, captions and carousels, with an optional fade to color that hides at the ends of a scroll. | none | all 4 |
| `HalftoneReveal` | A halftone print of an image whose dots swell into the real photo under the cursor. | none | all 4 |
| `ImageTrail` | Cursor-based image trail with several built-in variants. | gsap | all 4 |
| `LaserFlow` | A beam of light that splashes onto your content and pours over its corners. | none | all 4 |
| `LogoLoop` | Continuously looping marquee of brand or tech logos with seamless repeat and hover pause. | none | all 4 |
| `Magnet` | Elements magnetically ease toward the cursor then settle back with spring physics. | none | all 4 |
| `MetaBalls` | Liquid metaballs that merge, stretch and pinch apart, with a cursor blob that pushes through them. | none | all 4 |
| `MetallicPaint` | Liquid chrome that flows over your logo or text, adapted from Paper's Liquid Metal shader. | none | all 4 |
| `NeonLogo` | Turns any logo or word into a neon heat map that melts open under the cursor. | none | all 4 |
| `Noise` | Film grain overlay for photos and pages, from fine 35mm grain to dust, paper and TV static. | none | all 4 |
| `OrbitImages` | SVG Path customizable orbiting images effect | none | all 4 |
| `PixelSwap` | New content builds in pixel by pixel in a springy wave that starts wherever the cursor enters. | none | all 4 |
| `PixelTrail` | Glossy pixels melt into a fluid goo trail behind the cursor, with color shifts and drips. | none | all 4 |
| `PixelTransition` | Retro pixel dissolve that covers a card in solid pixels, swaps the content underneath and clears again. | none | all 4 |
| `Ribbons` | Springy ribbons that trail the cursor, in lens, comet or even shapes with an optional wave. | none | all 4 |
| `RippleDistortion` | Pointer-driven water displacement that warps content and leaves a decaying wake. | ogl | all 4 |
| `ScrollExpand` | A rounded media frame that grows to full bleed as it scrolls through the viewport. | none | all 4 |
| `ShapeBlur` | A crisp logo or shape that drifts out of focus under the pointer like a camera lens. | none | all 4 |
| `SplashCursor` | A fluid simulation that trails the cursor in swirling ink and bursts into a splash on click. | none | all 4 |
| `StarBorder` | A twinkling star that travels the exact outline of any button, pill or card, trailing light and stardust. | none | all 4 |
| `StickerPeel` | A die-cut sticker you can peel at any edge, drag, throw and swing, in gloss, matte or holographic finishes. | none | all 4 |
| `Strands` | Spectral strands that twist inside a frosted glass orb and swell into a smooth bulge where they come together, like the new Siri. | none | all 4 |
| `SwarmCursor` | A liquid swarm of particles that flows after the cursor, curls into eddies and pours around hovered buttons. | none | all 4 |
| `TargetCursor` | A reticle cursor whose corner brackets snap around targets, matching their shape. | react-dom | all 4 |

## Components (48)

| Name | What it does | npm deps | Variants |
|---|---|---|---|
| `AccordionGallery` | Panels expand on hover or focus, revealing parallax imagery and captions. | gsap | all 4 |
| `AnimatedList` | A scrolling list whose rows spring into view, with a gliding selection and arrow keys. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `BorderGlow` | Glowing mesh-gradient border that follows cursor direction and intensifies near edges. | none | all 4 |
| `BounceCards` | A fan of photo cards that bounce in, then spread apart and straighten the one you hover. | none | all 4 |
| `BubbleMenu` | Floating circular expanding menu with staggered item reveal. | gsap | all 4 |
| `CardNav` | A navigation bar that springs open into a row of cards, each with its own links. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `CardSwap` | A 3D stack of cards that sends the front card to the back on a timer, or when you fling it. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `Carousel` | Swipeable cards for feature tours, stories and galleries, with five transitions and an autoplay timer. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `ChromaGrid` | A grid of grayscale photo cards where a spotlight follows the cursor and brings back color. | none | all 4 |
| `CircularCarousel` | A 3D ring of images with bendable cards, momentum drag, snapping and click to focus. | none | all 4 |
| `CircularGallery` | A curved image gallery you can drag, scroll or tab through, with cards that open to the full image. | none | all 4 |
| `Counter` | An odometer-style number whose digits roll to every new value, with currency, separators and locales. | none | all 4 |
| `CurvedInput` | Arc-bent input bar with text, caret and submit button all following the curve. | none | all 4 |
| `DecayCard` | An image card that tears and melts as the pointer moves, then pulls itself back together. | none | all 4 |
| `DepthCarousel` | Cards recede into depth on a 3D rail, with drag, keyboard and auto-advance. | gsap | all 4 |
| `Dock` | macOS style dock with smooth magnification, launch bounce, badges and context menus. | react-dom | all 4 |
| `DomeGallery` | Immersive 3D dome gallery projecting images on a hemispheric surface. | @use-gesture/react | all 4 |
| `DriftWall` | An endless perspective wall of tiles drifting past, lifting on hover. | none | all 4 |
| `ElasticSlider` | A slider that grows under your cursor and stretches like rubber when pulled past either end, then springs back. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `FlexCarousel` | An infinite image row that flows through invisible liquid glass at its edges. | ogl | all 4 |
| `FlowingMenu` | A full-height menu with a liquid band that glides between rows and reveals a scrolling marquee of each item. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `FluidGlass` | A 3D glass object that refracts your headline, image or video, follows the cursor and melts between shapes. | none | all 4 |
| `FlyingPosters` | 3D posters that twist and flip as you scroll or drag through an endless column. | none | all 4 |
| `Folder` | Folder that drops its flap open or swings open like a book, with pages you can pick. | none | all 4 |
| `GlassIcons` | Liquid glass icons that bend the color behind them, for app grids, docks and social links. | none | all 4 |
| `GlassSurface` | Apple-style liquid glass that bends what is behind it, in a rounded panel or any logo shape. | none | all 4 |
| `GooeyNav` | A navigation bar whose active pill breaks into goo that flows over to the item you pick. | none | all 4 |
| `HoloCard` | Collectible trading card with a real holographic foil and glitter that sparkles as it tilts. | none | all 4 |
| `InfiniteMenu` | A draggable sphere of image tiles that snaps the nearest one forward and shows its title. | none | all 4 |
| `InfiniteSpiral` | An endlessly looping 3D helix of images with adjustable motion, depth and spacing. | none | all 4 |
| `Lanyard` | Swinging 3D badge on a stretchy woven band that you can drag, throw or click to flip. | three | all 4 |
| `LineSidebar` | Static list navigation with a cursor-proximity effect that shifts and highlights nearby items. | none | all 4 |
| `MagicBento` | A bento grid of feature cards with live artwork, edge light that follows the cursor and a click wave. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `Masonry` | A masonry gallery that springs into place, reflows as it resizes and opens images in a lightbox. | @hugeicons/core-free-icons, @hugeicons/react, react-dom | all 4 |
| `ModelViewer` | A product-style 3D model viewer that frames itself and floats over a soft shadow. | @react-three/drei, @react-three/fiber, three | all 4 |
| `MorphSlider` | WebGL slider that melts between images with a displacement transition. | gsap, ogl | all 4 |
| `OptionWheel` | Curved option picker that spins with scroll, drag or arrow keys, tilting items away. | none | all 4 |
| `PillNav` | A pill navigation bar where a fill rises through each link as its label rolls over, with a sliding active dot. | none | all 4 |
| `PixelCard` | A card that fills with twinkling pixels on hover, rippling out from the center or the cursor. | none | all 4 |
| `ProfileCard` | A framed profile card that tilts toward the cursor, with holographic foil shining through a tiled pattern. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `ReflectiveCard` | A metal ID card that reflects your camera or a looping video and catches the light as it tilts. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `ScrollStack` | Cards pin and stack as you scroll, settling back into a dimmed deck with smooth, jitter-free motion. | none | all 4 |
| `SpecularButton` | Glass button whose edge catches the light, with a highlight that glides toward the cursor. | none | all 4 |
| `SpotlightCard` | Card lit by a soft spotlight that follows the pointer, catches its edge and reaches nearby cards. | none | all 4 |
| `Stack` | Pile of cards you can drag, flick or click through, with thrown cards tucking underneath. | motion | all 4 |
| `StaggeredMenu` | Menu with staggered item animations and smooth transitions on open/close. | gsap | all 4 |
| `Stepper` | A multi-step flow with a gliding step indicator, spring transitions and horizontal or vertical layouts. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `TiltedCard` | A 3D card that tilts toward the cursor, with glare, a soft shadow, floating layers and a flip side. | none | all 4 |

## Micro (35)

| Name | What it does | npm deps | Variants |
|---|---|---|---|
| `BellToggle` | Pill toggle where a press rings the bell, crossfades the label and unfurls the pill. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `BranchedMenu` | Collapsible menu that branches each section from a trunk and traces a line to your pick. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `CallChip` | Tool-call chip whose fill wipes across as a live timer ticks, ending green or shaking red. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `CodeSlots` | One-time code input whose digits spring into their slots, with paste and SMS autofill. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `CometDial` | Tick-ring dial you flick by angle, with a comet that streaks behind the lit head. | motion | all 4 |
| `DodgeField` | Wrapper that makes any child dodge the pointer until it relents and glides home. | motion | all 4 |
| `FlipCard` | Two-faced card that flips in 3D on a click, drag or flick and settles on a spring. | motion | all 4 |
| `FlyingButton` | Button that fires its thrusters on hover, lifts off on a WebGL smoke plume and lands back in its own cloud. | none | all 4 |
| `FolderFloat` | Folder whose notes spring out into a floating cloud when it opens on hover or press. | matter-js | all 4 |
| `FuseButton` | Action button whose done state carries an undo on a burning fuse. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `GlideSelect` | Select chip whose menu pops from its corner and whose highlight glides between rows. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `HoldButton` | Hold-to-confirm button whose liquid fill rises while pressed and snaps back if you let go. | none | all 4 |
| `JellyRadio` | Radio group of chips where the chosen one swells and barges its neighbours outward. | motion | all 4 |
| `LatticeLoader` | Agent status row with a lattice of cells that brighten in a wave beside a live stopwatch. | none | all 4 |
| `PaperCrumple` | An image that crumples into a textured 3D sheet while you hold and drag it. | three | all 4 |
| `PeekRating` | Star rating that lifts a wave of stars up to the pointer, then commits with a pop on click. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `PromptBar` | Chat composer with @ sources, / commands, a model picker, dictation and attachments. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `PulseHeart` | Like button that contracts to a dot, flips colour and pulses back as the count ticks over. | @hugeicons/core-free-icons | all 4 |
| `RefineFrame` | Media frame that steps an image through generation stages without any layout shift. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `RubberSegment` | Segmented control whose rubber thumb stretches across the gap and squashes into place. | motion | all 4 |
| `ScrubField` | Number chip you drag to scrub, with rubber-band limits and click to type. | motion | all 4 |
| `Shredder` | A list with a paper shredder at the bottom that cuts dragged rows into curling strips. | react-dom | all 4 |
| `SlideCommit` | Slide-to-confirm handle that spins while your action runs and unfurls into a done pill. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `SlingButton` | Send button you pull back like a slingshot and release to fire. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `SloshGauge` | Tank gauge whose liquid chases the value, tilts as it moves and splashes when it fills. | none | all 4 |
| `SpringCheck` | Checkbox row where one spring fills the box, draws the tick and strikes through the label. | @hugeicons/core-free-icons, motion | all 4 |
| `SquishSwitch` | Switch whose thumb stretches with speed and squashes against the end when you flick it. | motion | all 4 |
| `StatusMark` | Agent task status glyph that morphs from an idle ring to a progress arc, then a check. | motion | all 4 |
| `SwipeRow` | List row that swipes open to reveal actions and deletes on a full swipe. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `SwipeToast` | Toast that swipes down to dismiss and burns a thin fuse for its remaining time. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `TearTicket` | Ticket whose perforated stub tears off by hand, fibre by fibre, and drops away. | motion | all 4 |
| `ThoughtLine` | Reasoning trace header with a live clock that folds its steps into one line when done. | @hugeicons/core-free-icons, @hugeicons/react, motion | all 4 |
| `VoicePill` | Mic button that swells into a capsule of live equalizer bars and a timer while recording. | @hugeicons/core-free-icons, @hugeicons/react | all 4 |
| `WakeSlider` | Thumbless range slider of thin bars where drag speed raises a wake behind the handle. | motion | all 4 |
| `WarmTooltip` | Tooltip group where the first label waits, then its siblings open instantly while warm. | motion, react-dom | all 4 |

## Backgrounds (68)

| Name | What it does | npm deps | Variants |
|---|---|---|---|
| `AcidSquares` | A rolling field of glossy squares that ripples under two drifting colored lights. | none | all 4 |
| `AeroShards` | Silk ribbons of thick glass shards streaming on layered depths among survey markers, catching light along their edges. | vgpu | all 4 |
| `Antigravity` | A field of particles that lifts into a glowing ring around the cursor and bursts outward on click. | none | all 4 |
| `Aurora` | A soft, calm aurora that flows across the top of the page and drifts toward the cursor. | none | all 4 |
| `Balatro` | The swirling Balatro paint shader, with crisp pixels, a cursor that stirs the paint and click whirlpools. | none | all 4 |
| `Ballpit` | A soft-lit pit of physics balls you can shove with the cursor, grab, throw and blast apart. | none | all 4 |
| `Beams` | Glossy ribbons that ripple in the dark and catch the light, which follows your cursor. | none | all 4 |
| `CRTWarp` | A blocky plasma glowing on a curved CRT, with real scanlines, a phosphor mask, afterglow and a power-on intro. | none | all 4 |
| `ColorBends` | Vibrant color bends with smooth flowing animation. | three | all 4 |
| `DarkVeil` | A silky veil of light that drifts in the dark and bends around the cursor. | none | all 4 |
| `Dither` | Retro dithered waves with Bayer, halftone, line and noise patterns, palettes and cursor trails. | none | all 4 |
| `DotField` | A gradient dot field seen through a lens that follows the cursor, magnifying, pinching or swirling the dots. | none | all 4 |
| `DotGrid` | A springy dot grid that the cursor flicks and drags through like jelly, with click shockwaves. | none | all 4 |
| `EvilEye` | Procedural evil eye shader with animated iris, slit pupil, and fiery outer glow. | ogl | all 4 |
| `FaultyTerminal` | A flickering CRT terminal of glowing glyphs, with phosphor trails under the cursor and glitches on click. | none | all 4 |
| `Ferrofluid` | A glossy sea of magnetic fluid where swells of spikes roll in and the cursor raises a crown. | none | all 4 |
| `FloatingLines` | Ribbons of fine glowing lines that drift in waves, part around the cursor and curl when clicked. | none | all 4 |
| `FluxLines` | Glowing flux lines tracing a churning magnetic fluid. The cursor magnet reveals and curls them. | none | all 4 |
| `Galaxy` | Endless flight through a twinkling starfield with warp jumps, cursor repulsion and star palettes. | none | all 4 |
| `GhostFibers` | Layered ribbons of fine glowing fibers that twist, fold and drift through soft depth of field. | none | all 4 |
| `GradientASCII` | Soft gradient glows drawn in ASCII characters that scramble under the cursor. | none | all 4 |
| `GradientBlinds` | Satin gradient blinds lit by a spotlight that follows the cursor, swaying and turning toward the light. | none | all 4 |
| `GradientWaves` | Lit satin waves rolling in from a hazy horizon, with a light that follows the cursor and swells on click. | none | all 4 |
| `Grainient` | Flowing grainy gradients you can stir with the cursor. | none | all 4 |
| `GridDistortion` | Image background that breaks into a grid of blocks under the cursor and settles back into place. | none | all 4 |
| `GridMotion` | A tilted wall of drifting tiles that slides with the pointer and lights up where it rests. | none | all 4 |
| `GridScan` | A 3D grid room swept by a scanning light that follows your view. | none | all 4 |
| `Heatwave` | Arcs of heat that rise from a single point, warm up around the cursor and send a heat wave out on click. | none | all 4 |
| `HoloMosaic` | Holographic tiles that split light into sweeping color as it moves, with glitter, a flip-in intro and click waves. | none | all 4 |
| `Hyperspeed` | Night highway of glowing light trails on a winding road that warps into hyperspace while you hold. | three | all 4 |
| `Iridescence` | Liquid iridescent surface with shifting folds that you can stir with the cursor. | none | all 4 |
| `LetterGlitch` | A calm field of letters that flicker, scramble and glitch in color, stirred by the cursor and torn by clicks. | none | all 4 |
| `LightPillar` | A swirling pillar of light that ignites on load, leans toward the cursor and surges on click. | none | all 4 |
| `LightRays` | Volumetric light rays from any edge, with source glow and haze. The cursor steers the beam and casts a shadow. | none | all 4 |
| `LightTunnel` | A swirling fibre-optic tunnel where comets of light race into depth, steered by the cursor. | none | all 4 |
| `Lightfall` | Streaks of light falling down a curved tunnel, bending around the cursor and stretching into warp trails on hold. | none | all 4 |
| `Lightning` | Crackling, branching lightning that bends toward the cursor and strikes wherever you click. | none | all 4 |
| `LineSpiral` | Glowing lines that spiral down an endless 3D tunnel, brighten around the cursor and send a wave of light on click. | none | all 4 |
| `LineWaves` | Fine lines that flow in silky waves while a band of light drifts through them. | none | all 4 |
| `LiquidChrome` | Soft ribbons of liquid chrome that swirl through a dark pool, ripple under the cursor and catch the light as it moves. | none | all 4 |
| `LiquidEther` | A glowing liquid that swirls under the cursor, colored by how fast it flows. | none | all 4 |
| `MagicRings` | Glowing rings that pulse outward in a wave, swell toward the cursor and flare on click. | none | all 4 |
| `MagnetLines` | A field of magnetic lines that swing toward the cursor, ripple outward and spin with every click. | none | all 4 |
| `MicroSlats` | A wall of tiny slats that becomes a rolling sea in perspective, with glinting crests. | ogl | all 4 |
| `MoltenMetal` | Swirling caustic filaments with white-hot cores that heat up under the cursor and flare on click. | none | all 4 |
| `NeonGlyphs` | A deep field of glowing neon glyphs floating through a 3D plane, with bloom and a color-split edge fade. | none | all 4 |
| `Orb` | A glowing ring of swirling color that breathes, trails an orbiting light and reaches toward the cursor. | none | all 4 |
| `Particles` | A drifting 3D field of particles with glow, twinkle, constellation lines and cursor interaction. | none | all 4 |
| `PatternWaves` | A lit halftone surface of dots, lines or glyphs that moves like draped silk. | ogl | all 4 |
| `PixelBlast` | Dithered pixel clouds that drift, shimmer and light up under the cursor, with ripples, shapes and a perspective floor. | none | all 4 |
| `PixelSnow` | Pixel-art snowflakes drifting down in layers of depth, brushed aside by the cursor. | none | all 4 |
| `Plasma` | Folds of satin light twisting slowly through the dark, turning to follow the cursor. | none | all 4 |
| `PlasmaWave` | Two ribbons of plasma curling through each other, with soft glow and white-hot cores. | none | all 4 |
| `Prism` | Rotating prism of glowing spectral light with configurable shape, colors and motion. | none | all 4 |
| `PrismaticBurst` | A burst of prismatic light rays that leans toward the cursor and sends a wave of light outward on click. | none | all 4 |
| `Radar` | A radar scope whose sweep leaves a phosphor afterglow and picks up moving contacts. | none | all 4 |
| `RippleGrid` | A crisp grid that ripples like water, bending and lighting up as waves pass through it. | none | all 4 |
| `Scanner` | Glowing interference lines swept by a scan beam, with a CRT finish, cursor lensing and click pings. | none | all 4 |
| `ShapeGrid` | A drifting grid of shapes that lights up under the cursor, with perspective tilt and rainbow trails. | none | all 4 |
| `ShapeWaves` | A field of triangles, circles and squares that brighten and grow along rolling waves. | vgpu | all 4 |
| `SideRays` | Shafts of light that fan in from a corner or side, shimmer slowly and lean toward the cursor. | none | all 4 |
| `Silk` | Flowing satin folds with glossy highlights that turn toward the cursor and ripple on click. | none | all 4 |
| `SlicedWaves` | Waves of colored light sliced into glowing bars, seen in depth with a focus that follows the cursor. | none | all 4 |
| `SoftAurora` | Soft aurora borealis shader with 3D Perlin noise and cosine gradient palettes. | none | all 4 |
| `Threads` | Flowing threads that fray apart and part around the cursor, from fine silk to contour lines. | none | all 4 |
| `Topography` | A 3D landscape drawn in glowing contour lines that rises under the cursor, with light pulses on click. | none | all 4 |
| `Waves` | Dense flowing lines that sway like silk, bend around the cursor and spring back into place. | none | all 4 |
| `WebThreads` | Glowing threads woven through luminous pinch points that light up under the cursor and carry light on click. | none | all 4 |

