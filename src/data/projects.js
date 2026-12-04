import courseView from '../assets/PersonalLessonAssistant/course-view.png';
import interview from '../assets/PersonalLessonAssistant/interview.png';
import moduleBrowser from '../assets/PersonalLessonAssistant/module-browser.png';
import blockScreen from '../assets/Blocker/BlockScreen.png';
import hyprDashboard from '../assets/Blocker/HyprBlocker_Dashboard.png';
import hyprBlocks from '../assets/Blocker/HyprBlocker_Blocks.png';
import hyprStatistics from '../assets/Blocker/HyprBlocker_Statistics.png';
import hyprBrowsers from '../assets/Blocker/HyprBlocker_Browsers.png';
import hyprSettings from '../assets/Blocker/HyprBlocker_Settings.png';
import androidScreens from '../assets/SelfControlAndroid/AndroidBlocker_3Screens.png';
import sermonSlides from '../assets/SermonSlides/SermonSlides.png';
import pedalboardWebUI from '../assets/Pedalboard/PedalboardWebUI.png';
import pistompSimulator from '../assets/PistompHAL/PistompSimulator.png';
import portfolioWebsite from '../assets/Portfolio/PortfolioWebsite.png';
import stompLinkHardware from '../assets/StompLink/hardware.jpg';
import stompLinkDemo from '../assets/StompLink/knob-demo.mp4';
import airMidiEnclosure from '../assets/AirMidi/enclosure.jpg';
import airMidiPcb from '../assets/AirMidi/pcb.jpg';
import airMidiStatus from '../assets/AirMidi/webui-status.png';
import airMidiPlay from '../assets/AirMidi/webui-play.png';
import airMidiPhone from '../assets/AirMidi/phone-app.png';
import airMidiArrangement from '../assets/AirMidi/desktop-arrangement.png';
import airMidiSequencer from '../assets/AirMidi/desktop-sequencer.png';
import airMidiDesktopPlay from '../assets/AirMidi/desktop-play.png';

// Single source of truth for the projects shown on the site.
// `languages` and `areas` drive the filter bar; `tags` are the chips displayed on each card.
// `accent` is a hue (0-360) used for the card's LED dot and the placeholder faceplate.
// `featured: true` renders a large full-width card at the top of the grid.
// `images` is a list; each entry is either an imported src/assets image
// (optimized through Astro's pipeline in index.astro / the detail page) or a
// /public path string (the animated GIFs, which the pipeline would flatten to
// a single frame). Multi-image projects auto-cycle on the cards and get a
// manual carousel on their detail page.
// `video` is a YouTube video ID shown in the demo modal, or `{ file }` with an
// imported local video, played directly in the modal instead of an embed.
// `mediaPlanned: true` marks projects whose screenshots/videos are still being produced —
// the placeholder shows a "media in production" chip until an `image` or `video` lands.
// `details` is the long-form write-up shown on the project's /projects/<id> page,
// one string per paragraph.

export const projects = [
  {
    id: 'gesture-synth',
    title: 'GestureSynth',
    context: 'Audio DSP + Creative UI',
    description:
      'A Juno-inspired polyphonic synthesizer plugin in C++20/JUCE, built with Claude Code, with all of its own DSP (no DSP libraries): PolyBLEP anti-aliased oscillators, a state-variable filter, bucket-brigade delay, and a 16-line FDN reverb. Drag any LFO or envelope onto any knob to route it, with live connector lines drawing the whole modulation graph. Nothing on the audio thread locks or allocates, and it ships as AU, VST3, AUv3, and CLAP.',
    images: ['/Images/Synth/GestureSynth.gif'], // TODO(Tyler): replace GIF with a muted looping <video> (see TODO.md)
    tags: ['C++', 'JUCE', 'DSP', 'Audio', 'UI Design'],
    languages: ['C++'],
    areas: ['Audio & DSP', 'Desktop'],
    video: 'nWYTKmqFDi4',
    featured: true,
    links: {
      code: 'https://github.com/TTeuber/GestureSynth',
    },
    accent: 245,
    details: [
      'A Juno-inspired polyphonic synthesizer plugin built with Claude Code in C++20 with JUCE 8, shipping as Standalone, AU, VST3, AUv3, and CLAP. Every stage of the DSP lives in the project instead of coming from a library: a PolyBLEP anti-aliased, 4×-oversampled DCO with a morphing sub-oscillator, a resonant state-variable filter, Juno-style chorus, a bucket-brigade-style delay, and a 16-line feedback-delay-network reverb.',
      'Its defining feature is a gesture-based modulation workflow: drag a source — four LFOs, four curve-shaped envelopes, or MIDI expression — onto any knob to route it, with live connector lines visualizing the entire modulation graph as the sound plays.',
      'The audio path is real-time-safe by construction: lock-free UI↔audio messaging, cached atomics, and no locks or allocations anywhere in processBlock. Catch2 tests and benchmarks, pluginval validation, and cross-platform GitHub Actions CI keep it honest.',
    ],
  },
  {
    id: 'pistomp-pedalboard',
    title: 'Pistomp Pedalboard',
    context: 'Embedded Real-Time Audio · My Live Rig in Progress',
    description:
      'A C++17 multi-effect guitar pedalboard on a Raspberry Pi 5 — the rig I\'m building to perform through live, nearly complete. One binary runs 30+ JUCE effects plus real-time neural amp modeling, an on-device LVGL UI, and a phone-friendly Svelte control surface synced over Server-Sent Events. The audio thread never takes a lock: chain edits publish through epoch-based RCU, so effects reorder mid-performance without a click.',
    images: [pedalboardWebUI], // TODO(Tyler): add photo of the physical pedalboard
    tags: ['C++', 'JUCE', 'Svelte', 'LVGL', 'Embedded'],
    languages: ['C++'],
    areas: ['Audio & DSP', 'Systems'],
    video: null, // TODO(Tyler): YouTube ID of a live playing/demo video
    featured: true,
    links: {
      code: 'https://github.com/TTeuber/PistompPedalboard',
    },
    accent: 10,
    details: [
      'A general-purpose multi-effect guitar pedalboard in C++17 for pi-Stomp v3 hardware (Raspberry Pi 5), built to be my own live performance rig. It’s the one project here still in active development — nearly complete, not yet gigged.',
      'One binary drives the whole instrument: 30+ effects (delays, reverbs, modulation, drives, dynamics, EQ, tuner) built on juce::dsp, a Neural Amp Modeler block running .nam amp captures in realtime, the on-device LVGL screen with encoders and footswitches, and a Svelte web control surface served from the pedal itself and kept live-consistent over Server-Sent Events.',
      'Chain edits are lock-free via an epoch-based RCU scheme, so effects can be added and reordered mid-performance without a click — verified by a TSan/ASan-swept stress test. Rigs, presets, and setlists persist as JSON with atomic writes, there’s tap-tempo sync, a hardware-free Catch2 suite of DSP invariant tests, and a containerized arm64 build/deploy pipeline.',
    ],
  },
  {
    id: 'pistomp-hal',
    title: 'Pistomp HAL',
    context: 'C++ Library + Hardware Drivers',
    description:
      'A JUCE-free C++17 hardware abstraction layer extracted from the pedalboard: rotary encoders, footswitches, NeoPixel LEDs, an LVGL display, and a realtime ALSA duplex audio loop behind clean headers — the board object owns the shared SPI mutex so consumers can never corrupt the bus. The same headers are backed by a full macOS simulator, so an entire pedal app can be developed with no Pi attached.',
    images: [pistompSimulator],
    tags: ['C++', 'ALSA', 'LVGL', 'CMake', 'Embedded'],
    languages: ['C++'],
    areas: ['Systems', 'Audio & DSP'],
    links: {
      code: 'https://github.com/TTeuber/pistomp-hal',
    },
    accent: 105,
    details: [
      'A JUCE-free C++17 hardware abstraction layer for the pi-Stomp v3 guitar-pedal platform (Raspberry Pi 5), extracted from the Pistomp Pedalboard project and consumed as a static library via CMake FetchContent.',
      'It packages rotary encoders (libgpiod), SPI footswitches, NeoPixel LEDs, an ILI9341 TFT driven by LVGL v9, ADC input metering, and a realtime duplex ALSA audio path (SCHED_FIFO, xrun recovery) behind clean headers — the Board class owns the shared SPI mutex so consumers can’t corrupt the bus.',
      'The same headers are backed by a macOS simulator — LVGL rendering in SDL2, audio through CoreAudio/miniaudio, keyboard-mapped controls — so an entire pedal app can be developed and tested with no Pi attached.',
    ],
  },
  {
    id: 'stomplink',
    title: 'StompLink',
    context: 'Dual-MCU Guitar Pedal',
    description:
      'A stereo guitar pedal (overdrive, tremolo, delay) with its firmware split across two microcontrollers: a Daisy Seed (STM32) does nothing but audio at 48 kHz, while an ESP32-S3 handles USB, WiFi, and a web UI served from the pedal itself. Turn a physical knob and the OLED and every connected browser update instantly; move a slider in the browser and the pedal follows. The audio callback never takes a lock, and the shared protocol has host-runnable unit tests in CI.',
    images: [stompLinkHardware],
    tags: ['C', 'C++', 'STM32', 'ESP32', 'FreeRTOS'],
    languages: ['C', 'C++'],
    areas: ['Audio & DSP', 'Systems'],
    video: { file: stompLinkDemo },
    links: {
      code: 'https://github.com/TTeuber/StompLink',
    },
    accent: 300,
    details: [
      'A stereo guitar effects pedal, built into a Hothouse enclosure, that splits its firmware across two microcontrollers so the real-time work and the bursty work never compete: a Daisy Seed (STM32H750, Cortex-M7 at 480 MHz) runs overdrive, tremolo, and delay at 48 kHz in interrupt context, while an ESP32-S3 acts as USB host, WiFi gateway, and web server, and drives an SSD1306 OLED over I2C. The controls are the real thing: six knobs, three toggles, and two footswitches for bypass and tap tempo.',
      'One ASCII protocol travels over both USB CDC and WebSocket, so state stays in sync bidirectionally no matter where a change comes from: turn a knob and the OLED and every connected browser update, edit in the browser and the pedal follows, with parameter ownership arbitrated so web writes never fight the physical knobs. The audio callback never takes a lock. Parameters cross context boundaries as single-word volatile writes and get de-zippered per sample so changes are click-free.',
      'The web UI is a gzipped single page embedded in flash, with WiFi provisioning, mDNS, and simultaneous SoftAP + station mode (ESP-IDF v5.5, FreeRTOS). The shared protocol header is plain C that compiles as C99 or C++ and runs its unit tests on the host in CI on every commit. It also surfaced the kind of bugs you only meet on real hardware: USB VBUS sensing blocking enumeration, newlib-nano missing float formatting, and the CDC link silently dropping burst data, solved with retry logic.',
    ],
  },
  {
    id: 'airmidi',
    title: 'AirMidi',
    context: 'Wireless MIDI Hardware · Firmware · Phone & Desktop Apps',
    description:
      'A battery-powered box that gives any wired MIDI device Bluetooth and Wi-Fi, on a custom PCB in a 3D-printed enclosure, plus the Android and macOS apps that play it. I built it with Claude Code, which wrote the firmware and apps and designed the PCB, and I breadboarded and measured each circuit before ordering boards. The ESP32 firmware is C on ESP-IDF and FreeRTOS, speaks BLE MIDI, Network MIDI 2.0, RTP-MIDI, and USB MIDI, and only accepts signed over-the-air updates. The apps are one Flutter project: the phone sets the box up over Bluetooth and plays it as an MPE instrument, and the Mac app is a MIDI-only DAW for hardware synths whose tracks know each synth\'s controls from what it reported over MIDI-CI.',
    images: [
      airMidiEnclosure,
      airMidiArrangement,
      airMidiPhone,
      airMidiPcb,
      airMidiSequencer,
      airMidiDesktopPlay,
      airMidiPlay,
      airMidiStatus,
    ],
    tags: ['C', 'ESP32', 'FreeRTOS', 'Flutter', 'MIDI', 'PCB Design'],
    languages: ['C', 'Dart', 'C++'],
    areas: ['Systems', 'Audio & DSP', 'Mobile', 'Desktop'],
    links: {
      code: 'https://github.com/TTeuber/AirMidi',
    },
    accent: 130,
    details: [
      'A battery-powered wireless MIDI interface that gives any TRS MIDI device Bluetooth and Wi-Fi, along with the phone and desktop apps that set it up and play it. I built all of it with Claude Code, which wrote the firmware and apps and designed the PCB. My part on the hardware was understanding each circuit well enough to trust it: I breadboarded and measured every one before ordering assembled boards from JLCPCB. The board carries a XIAO ESP32-C6 (or S3), an optocoupled MIDI input, and a Li-ion cell feeding a buck-boost regulator, inside a 3D-printed enclosure. One button switches between Play mode (Wi-Fi off), Network mode, and a Setup access point, and the box also serves its own web UI for when there\'s no app around.',
      'The firmware is C on ESP-IDF and FreeRTOS, built around a portable C11 core that never includes an ESP-IDF header, so all of it can be unit tested on a laptop. Around that core it covers most of the ways MIDI travels without a cable: BLE MIDI (8.4 ms median from the air to the TRS jack, nothing lost in the hardware tests), Network MIDI 2.0 with forward error correction that macOS connects to natively, RTP-MIDI with lost packets repaired from the recovery journal, USB MIDI on the S3, a BLE central mode that connects to wireless keyboards by itself, and ESP-NOW so two boxes can act as a wireless cable. Over MIDI-CI it asks the synth on its jacks for its controls, so the web UI and the apps can draw faders, pickers, and toggles for them.',
      'The apps are one Flutter project that builds two, sharing the box pages, the Bluetooth and Wi-Fi links, and a synth page built from the synth\'s MIDI-CI control list. The Android app sets the box up over a BLE service that carries the same JSON API as the web UI, so there\'s no joining an access point to type in a Wi-Fi password, and it plays the synth as an MPE instrument: pedal-steel-style strips where each finger bends its own note, plus keys and drum pads. The macOS app is a MIDI-only DAW for hardware synths, with a piano roll, MPE takes that keep every note\'s bend, pressure, and timbre, and a step sequencer with probability, nudge, and parameter locks. Each track keeps its synth\'s control list, so lanes and locks show the synth\'s own names and units, and the synth\'s program and settings get sent before play so a song sounds the same the next day. Underneath it, a small C++ engine on libremidi reaches the computer\'s MIDI ports over Dart FFI, with a real-time thread that sends each message within a fraction of a millisecond of when it\'s due.',
      'Updates can come from the browser, the latest GitHub release, or over BLE when the box isn\'t on Wi-Fi, and every image has to be signed; a new image has to pass a self-test or the box rolls back. 17 host unit test suites run under AddressSanitizer and UndefinedBehaviorSanitizer in CI, including property tests that push the RTP-MIDI journal through 30-50% packet loss, and the apps have their own Flutter tests for the strips, MPE packing, the router, and the DAW. On the hardware side, an audio interface cabled to the box puts both ends of every test on the same clock, so latency and loss get measured one way with no round trip to guess at.',
    ],
  },
  {
    id: 'arcade-sfx',
    title: 'ArcadeSoundFX',
    context: 'Browser Synth · Built for My Students',
    description:
      'A browser-based 8-bit sound-effects generator built so my coding students’ games wouldn’t be silent. A dual-oscillator Tone.js engine with curated presets, a smart randomizer, and one-click WAV export through a custom encoder — plus an AI prompt bar that turns “a sad laser powering down” into synth parameters via the Claude API behind a rate-limited Cloudflare Worker.',
    images: ['/Images/ArcadeFX/ArcadeSoundFX.gif'], // TODO(Tyler): replace GIF with a muted looping <video>
    tags: ['React', 'TypeScript', 'Tone.js', 'Web Audio', 'Claude API'],
    languages: ['TypeScript'],
    areas: ['Audio & DSP', 'Web', 'AI'],
    links: {
      demo: 'https://tteuber.github.io/ArcadeSoundFX/',
      code: 'https://github.com/TTeuber/ArcadeSoundFX',
    },
    accent: 340,
    details: [
      'A browser-based 8-bit sound effects generator inspired by classic 80s arcade machines, built for my coding students whose Pygame and Scratch games were silent.',
      'A dual-oscillator synth engine (tone + noise) with amplitude and pitch envelopes and a vibrato LFO runs on Tone.js in React 19 + TypeScript, with curated presets, archetype-aware randomize with undo, patches shareable via URL hash, a live oscilloscope, and one-click 16-bit PCM WAV export through a custom encoder.',
      'An AI prompt bar (“a sad laser powering down”) turns text into synth parameters via the Claude API behind a rate-limited Cloudflare Worker proxy — origin-locked CORS, per-IP and global limits in Workers KV — with a bring-your-own-key fallback. Deployed as a static site to GitHub Pages via CI.',
    ],
  },
  {
    id: 'lesson-agent',
    title: 'Personal Lesson Agent',
    context: 'Agentic AI Engineering',
    description:
      'An AI desktop learning platform that turns a short interview into a complete personalized course — lessons, multi-file coding exercises, and quizzes — with a context-aware tutor beside every module. Built on a custom multi-agent framework with a bounded tool-use loop and a four-level hierarchical context model, in Electron + React 19 + strict TypeScript.',
    images: [courseView, interview, moduleBrowser],
    tags: ['TypeScript', 'React', 'Electron', 'AI Agents', 'Tailwind'],
    languages: ['TypeScript'],
    areas: ['AI', 'Desktop'],
    links: {
      code: 'https://github.com/TTeuber/PersonalLessonAgent',
    },
    accent: 265,
    details: [
      'An AI-powered desktop learning platform (React 19, TypeScript, Electron) that turns a short interview into a complete personalized course — lessons, multi-file coding exercises, and quizzes — with a context-aware tutor beside every module.',
      'It’s built on a custom multi-agent framework: four specialized agents (Interview, CourseDesigner, ContentGenerator, Tutor) extend a shared abstract base with a bounded tool-use loop, calling Claude through a typed OpenRouter client.',
      'The defining design is a four-level hierarchical context model — User → Subject → Course → Module — so every AI interaction knows the learner’s background, tools, and current objective. Data persists as inspectable JSON and Markdown on disk, the Electron renderer is sandboxed behind a path-validated IPC layer, and exercises open directly in the user’s IDE.',
    ],
  },
  {
    id: 'selfcontrol-android',
    title: 'SelfControl for Android',
    context: 'OS-Level Enforcement',
    description:
      'An Android self-control app enforced at the OS level through Device Owner APIs — the same layer as enterprise MDM — so blocks survive any attempt to uninstall the app. Scheduled blocks with overnight windows, commitment locks that can tighten but never loosen, and website rules pushed into Chrome via managed configurations. Kotlin 2.0, Jetpack Compose, Room, Hilt.',
    images: [androidScreens],
    tags: ['Kotlin', 'Jetpack Compose', 'Android', 'Room', 'Hilt'],
    languages: ['Kotlin'],
    areas: ['Mobile', 'Systems'],
    links: {
      code: 'https://github.com/TTeuber/AndroidPhoneManager',
    },
    accent: 160,
    details: [
      'An Android self-control app that blocks distracting apps and websites using Device Owner APIs — the same device-management layer as enterprise MDM — so restrictions can’t be bypassed by uninstalling the app.',
      'Apps are suspended at the OS level with setPackagesSuspended(), and website rules are pushed into Chrome via managed configurations: URL blocklists, forced SafeSearch, disabled incognito. Schedulable block groups support overnight windows, and add-only lock semantics — locked blocks can tighten but never loosen — are enforced in a single LockManager.',
      'Installation gating classifies newly installed apps from their Play Store page and imposes a 24-hour cooldown on restricted categories. Built with Kotlin 2.0, Jetpack Compose, Room, Hilt, and WorkManager, with unit-tested domain logic and CI.',
    ],
  },
  {
    id: 'hypr-blocker',
    title: 'HyprBlocker',
    context: 'Adversarial Systems Design',
    description:
      'A tamper-resistant website and app blocker for Linux that treats “future me trying to cheat” as the adversary: a Python/FastAPI daemon defended by a self-healing mesh of watchdog processes, NTP-verified time locks that defeat clock tampering, and a heartbeat-tracked browser extension — any browser that stops reporting gets closed. Managed from a React + TypeScript GUI; fails closed on any error.',
    images: [hyprDashboard, hyprBlocks, hyprStatistics, hyprBrowsers, hyprSettings, blockScreen],
    tags: ['Python', 'FastAPI', 'React', 'Linux', 'Browser Extension'],
    languages: ['Python', 'TypeScript'],
    areas: ['Systems', 'Desktop'],
    links: {
      code: 'https://github.com/TTeuber/HyprBlocker',
    },
    accent: 200,
    details: [
      'A tamper-resistant website and app blocker for Linux + Hyprland that treats “future me trying to cheat” as the adversary. A Python/FastAPI daemon running under systemd owns all enforcement and fails closed on any error.',
      'It defends in depth: a self-healing mesh of 2–5 watchdog processes with obfuscated names monitors the daemon and each other, NTP-verified time locks mean changing the system clock can’t end a block early, and a Manifest v3 browser extension’s heartbeat is tracked — any browser that stops reporting gets closed via Hyprland IPC.',
      'Wildcard and path-level URL patterns with allow-list exceptions, per-weekday schedules, read-only lock mode, and safe-search enforcement are all managed from a React + TypeScript GUI in a native pywebview window, plus a system tray app. pytest, ruff, and bun in CI.',
    ],
  },
  {
    id: 'sermon-slides',
    title: 'Sermon Slides Generator',
    context: 'Automation With Real Users',
    description:
      'A macOS desktop app that turns a list of Bible references into presentation-ready PDF slides in seconds, replacing a weekly manual copy-paste job — still used every week by the church I built it for. Passages are scraped and cleaned, split across slides at sentence boundaries, rendered with Pillow, and shipped as a self-contained .app with a headless CLI.',
    images: [sermonSlides],
    tags: ['Python', 'PyWebView', 'Pillow', 'Web Scraping'],
    languages: ['Python'],
    areas: ['Desktop'],
    links: {
      code: 'https://github.com/TTeuber/Sermon_Slides_Generator',
    },
    accent: 35,
    details: [
      'A macOS desktop app built for my church that turns a list of Bible references into presentation-ready PDF slides in seconds, replacing a weekly manual copy-paste job — still used every week, even now that I’ve moved on.',
      'Passages are fetched from BibleGateway with polite rate limiting via Requests + BeautifulSoup, cleaned, and automatically split across slides at sentence boundaries; slides are rendered with Pillow — custom typography, optional QR-code/logo title slide — and merged into a single PDF with pypdf.',
      'The UI is a PyWebView desktop window with a Python backend, there’s a headless CLI for automation, and PyInstaller packages the whole thing as a self-contained ~19 MB .app bundle. Tested with pytest and linted with ruff in CI.',
    ],
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    context: "You're Looking at It",
    description:
      'I designed and built this site with Claude Code using Astro, Svelte 5, and Sass (no template). Static-first with islands of interactivity like the project filter above, and a design system borrowed from the hardware I build: signal-chain sections, silkscreen labels, and one amber LED too many.',
    images: [portfolioWebsite],
    tags: ['Astro', 'Svelte', 'Sass'],
    languages: ['JavaScript'],
    areas: ['Web'],
    links: {
      code: 'https://github.com/TTeuber/DeveloperPortfolio',
    },
    accent: 215,
    details: [
      'I designed and built this site with Claude Code using Astro, Svelte 5, and Sass (no template). Static-first, with islands of interactivity only where they earn their weight: the filterable project grid, the demo video modal.',
      'The design system is borrowed from the hardware I build: signal-chain section numbering, silkscreen mono labels, brushed faceplate placeholders with corner screws, and VU-meter amber everywhere a signal flows. Images run through Astro’s asset pipeline into responsive WebP, and the whole thing ships as static HTML.',
    ],
  },
];

// Reorder/re-feature the project list for a variant home page (see variants.js).
// `order` lists the ids to move to the front (unlisted projects keep their
// relative order after them); `featured` replaces the per-project featured flags.
export function projectsForVariant({ order, featured } = {}) {
  let list = projects;
  if (order?.length) {
    const rank = new Map(order.map((id, i) => [id, i]));
    list = [...list].sort(
      (a, b) => (rank.get(a.id) ?? order.length) - (rank.get(b.id) ?? order.length)
    );
  }
  if (featured) {
    list = list.map((p) => ({ ...p, featured: featured.includes(p.id) }));
  }
  return list;
}

export const languageFilters = [...new Set(projects.flatMap((p) => p.languages))];
export const areaFilters = [...new Set(projects.flatMap((p) => p.areas))];

// Everything a project can be filtered by — used to decide which skills are clickable.
export const filterableTags = new Set(
  projects.flatMap((p) => [...p.languages, ...p.areas, ...p.tags])
);
