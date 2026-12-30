# BioVerse quality assurance

## Purpose

This checklist distinguishes automated repository checks from tests that require a real browser and device. A passing GitHub Actions workflow does not prove that every 3D scene, scientific explanation or mobile interaction has been visually and functionally verified.

## Automated checks

The GitHub Actions workflow currently checks:

- JavaScript syntax for the core page and laboratory modules.
- Unique HTML element IDs.
- All in-page links resolve to an element ID.
- Local JavaScript files referenced by the page exist.
- Core laboratory and platform sections are present.
- A mobile CSS breakpoint and touch-interaction styling are present.

These are static checks. They do not execute WebGL scenes or validate scientific outcomes.

## Automated biological-engine tests

The validation workflow runs the Node test suite in `tests/*.test.mjs`. It currently covers DNA transcription, translation and mutation; sequence-driven DNA replication; the Evolution Lab's population engine, and the Physiology Lab's integrated response calculations. These tests exercise deterministic logic and data contracts, not rendered browser behaviour.

## Manual browser acceptance

Run these checks on a desktop browser and on a real Android phone:

### Navigation and platform
- Open the deployed GitHub Pages site and reload it.
- Open and close the mobile navigation.
- Visit every laboratory from the navigation and from the Explore cards.
- Open each guided learning pathway, advance and go back through its steps.
- Search for osmosis, synapse, DNA replication and Kepler; each result should lead to the relevant lab.

### 3D scenes
- Confirm that each 3D scene renders rather than showing an empty region.
- Rotate with one finger or mouse drag.
- Zoom with pinch or wheel where supported.
- Use each reset-view control.
- Select organelles, neurons/planet profiles and confirm the relevant explanatory content changes.
- Confirm that the page remains usable if WebGL is unavailable; fallback content should appear where implemented.

### Experiments
- Cell Lab: change membrane transport modes and concentrations; test active transport with ATP both enabled and disabled.
- Cell Lab: vary glucose and oxygen in the respiration experiment; compare aerobic and no-oxygen teaching branches.
- Plant cell: select wall, membrane, vacuole, chloroplast, nucleus and mitochondrion; vary light, CO2 and water and identify the limiting factor.
- Genetics: test replication, transcription, translation, mutation and inheritance controls.
- Evolution: compare selection and drift, change selection pressure and advance generations.
- Neuroscience: advance each action-potential stage and test synaptic receptor blocking.
- Physiology: change activity, hydration, heat and glucose and inspect cross-system responses.
- Cosmos: select each planet, advance time and compare orbital periods.

### Accessibility and usability
- Check text contrast and readability at phone width.
- Confirm controls have understandable labels and can be reached by keyboard on desktop.
- Confirm that buttons do not overlap, clip or become too small to tap.
- Check that page scrolling remains smooth and the 3D canvas does not trap touch scrolling outside its own interaction area.

## Scientific review boundaries

- Schematic 3D geometry is not a molecular reconstruction or scale model unless explicitly stated.
- Teaching simulations use simplified assumptions and must label relative indices or estimated values as such.
- Do not present model outputs as clinical predictions, exact biological rates or precision astronomical ephemerides.
- Distinguish established mechanisms from simplifications and identify important omitted variables.

## Release status

A milestone is not fully accepted until automated checks pass, manual desktop and Android checks are performed, scientific explanations are reviewed, and the deployed website is inspected. Record any failures and the commit that resolves them before marking a milestone complete.


## Neuroscience engine coverage

The test suite covers the six-stage action-potential walkthrough, safe phase lookup, synaptic threshold behaviour, calcium-dependent vesicle release, postsynaptic receptor blockade and input clamping. The synapse engine is a conceptual teaching model, not a quantitative electrophysiology simulator.


## Advanced neuroscience coverage

Automated tests cover neurotransmitter/receptor descriptions, excitatory and inhibitory summation, qualitative synaptic plasticity, myelination/conduction comparisons, refractory-state classification and bounded transmitter clearance. These checks validate deterministic teaching-model behaviour, not biological parameter accuracy or browser rendering.


## Neuroscience 5.4 coverage

Tests cover saturating receptor occupancy, efficacy-dependent response, sensory/interneuron/motor circuit state, and declining sensory response during sustained stimulation. Tests validate deterministic teaching-model behaviour and boundaries, not physiological calibration or browser performance.


## Neuroscience 5.5 coverage

Automated tests cover stretch-reflex afferent thresholding, spinal inhibitory gating, bounded motor output, safe input clamping, ordered motor-unit recruitment and fatigue-related force reduction. These tests validate deterministic teaching-model behaviour, not clinical reflexes, measured muscle force or rendered browser interactions.


## Neuroscience 5.6 coverage

Automated tests cover motor-nerve thresholding, calcium-dependent ACh release, receptor blockade, transmitter availability, muscle-impulse dependence, calcium-linked troponin activation and ATP-dependent force capacity. These checks validate bounded teaching-model logic, not measured neuromuscular physiology or clinical predictions.


## Neuroscience 5.7 coverage

Automated tests cover all-or-none threshold behaviour, absolute and relative refractory states, myelinated versus unmyelinated conduction estimates, and input/output bounds. The model is a qualitative teaching abstraction, not a Hodgkin–Huxley or cable-equation simulation.

Manual acceptance: vary stimulus below and above threshold; set the interval below 1 ms, between 1 and 4 ms, and above 4 ms; compare myelinated and unmyelinated modes; verify the threshold, firing state and conduction estimate update without horizontal overflow on Android.


## Neuroscience 5.8 coverage

Automated tests cover excitatory spatial summation, frequency-dependent temporal summation, inhibitory opposition, postsynaptic threshold behaviour and input/voltage bounds. The model is intentionally linear and qualitative, not a multicompartment simulation.

Manual acceptance: vary excitatory and inhibitory inputs independently, raise frequency to observe temporal summation, confirm threshold state updates, and check the card on a narrow mobile viewport.
