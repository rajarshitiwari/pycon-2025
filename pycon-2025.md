---
# try also 'default' to start simple
theme: seriph
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
background: ./media/main-bg.png
# some information about your slides (markdown enabled)
title: The QSE story
info: |
  ## Analog quantum simulation made simple: The QSE story

# apply UnoCSS classes to the current slide
class: text-center
# https://sli.dev/features/drawing
drawings:
  persist: false
# slide transition: https://sli.dev/guide/animations.html#slide-transitions
transition: slide-up
# enable MDC Syntax: https://sli.dev/features/mdc
mdc: true
# duration of the presentation
duration: 35min
---

# Analog quantum simulation made simple: The QSE story

Rajarshi Tiwari

<br>

Irish Centre for High-End Computing (ICHEC)

Trinity Technology & Enterprise Campus, Dublin 2, Ireland

<div class="abs-br m-3 text-xl">
  <!--a href="https://www.ichec.ie" target="_blank" class="slidev-icon-btn">
  ![](./media/ichec-logo.png)
  </a-->
  <a href="https://github.com/rajarshitiwari/pycon-2025" target="_blank" class="slidev-icon-btn">
    <carbon:logo-github />
  </a>
</div>

---
transition: fade-out
---

# Table of Contents

<Toc minDepth="1" maxDepth="2" columns=3 />

---
transition: fade-out
---

# Outline

::banner
::list{marker="⚡"}
<v-clicks depth=2>

- ICHEC: Who we are
- HPCQS: What is it?
- What is Quantum Computing?
- Simulate 1D, 2D & 3D lattice structures
  - Parameterisable geometries and interactions for models
  - Support for known lattices such as Linear in 1D , Square, Triangular, Kagome in 2D
  - Typical models relevant to UC2: Ising model, Su–Schrieffer–Heeger (ssh) model, Hubbard model in 2D
  - Ability to "add" methods for computing: evolve Hamiltonian, compute observables, correlation functions, Quench-Dynamics
- Partners involved in T4.2.3
  - UIBK, ParityQC (Integrate LHZ lattice model to the library)

</v-clicks>
::

<!--
You can have `style` tag in markdown to override the style for the current page.
Learn more: https://sli.dev/features/slide-scope-style
-->

<!--
Here is another comment.
-->

---
layout: two-cols
---

# ICHEC: Who we are

::list{marker="⚡" style="text-sm"}
<v-clicks depth=2>

- ICHEC: Irish Centre for High-End Computing, is Ireland’s National HPC Centre
  - Established in 2005 to provide HPC e-infrastructure.
- Providing computing power and technical resource for HPC development for research.
  - Code development for scaling
  - Performance engineering
- Supports academic, industry & public sector science through advanced computing.
  - Expertise in several areas of science in computing
- Explores emerging technologies in computing
  - Artificial intelligence workflows
  - Quantum computing

</v-clicks>
::


::right::

```mermaid
mindmap
  root(("ICHEC"))
    (("Computing
    Power"))
    (("Technical
    Support"))
    (("Academic,
    industry &
    public sector"))
    (("Explore
    emerging
    technologies"))
    (("Performance
    engineering"))
```

---
transition: slide-up
---

# HPCQS: What is it?

<Grid cols="2-3" >

<div flex class="justify-pro" text-sm>

<List marker="⚡" color="blue" animated="false">
<v-clicks>

- **HPCQS**: is a pilot project funded by EuroHPC started in 2022
- **Goal**: To integrate quantum simulators directly into existing Tier-0 supercomputers in Europe
- **Result**: To create a federated, hybrid HPC-QS infrastructure to combine powers of classical and quantum computing.
- **Access**: To provide non-commercial cloud based access to European public and private users.

</v-clicks>
<br>
<br>

<v-click>

![](./media/hpcqs-key.png)

</v-click>

</List>
</div>

<Grid cols="2">

<div style="margin-bottom: auto;">

<v-click>

![](./media/hpcqs-wps.png)

</v-click>
</div>

<v-click>

![](./media/press-rel.png)

</v-click>

<v-click>

<Arrow x1="490" y1="150" x2="490" y2="310" width=1 color="blue"/> <!--WP3-->
<Arrow x1="500" y1="210" x2="500" y2="310" width=1 color="blue"/> <!--WP5-->

<Arrow x1="600" y1="150" x2="600" y2="310" width=1 color="blue"/> <!--WP4-->
<Arrow x1="640" y1="255" x2="640" y2="310" width=1 color="blue"/> <!--WP6-->

</v-click>

<v-click>

::box{color="blue"}
The QSE package emerged from parts of the work done under HPCQS
::

</v-click>

www.hpcqs.eu

</Grid>
</Grid>



---
transition: slide-up
---

# Quantum Computing

<Grid cols="3-2">

<Banner>
<List marker="⚡" class="justify-pro">

<v-click>

- It's a fundamentally different, new class of computing that leverages the laws of quantum mechanics.

</v-click>
<v-click>

- In computing, we have some information, and perform operation on it, that yields result.

</v-click>
<v-click>

- In classical computing, the fundamental unit is a bit

</v-click>
<v-click>

- In quantum computing, this fundamental unit is a qubit, which is a state that can exist in two states, as well as various possible superpositions of the two states.

</v-click>

<div v-click>

$$
|\Psi\rangle = \alpha|0\rangle + \beta|1\rangle
$$

</div>
<v-click>

- In classical computing, bits are acted on by a variety of logic gates: AND, OR, XOR
</v-click>
<v-click>

- In quantum computing one has quantum gates to manipulate qubits to do computing.

</v-click>
</List>
</Banner>

<span>

<v-click>

::box{class="text-center" width="auto" align="center"}
https://ichec.github.io/qpcc
::

</v-click>

<FancyTable width="full" v-click>

|    |Bit |Qubit |
|--- |--- |----- |
|Info Unit|Binary  |Complex|
| Values           | 0 or 1 | $\begin{pmatrix}\alpha \\ \beta \end{pmatrix}$ |
|Control behaviour | Deterministic | Probabilistic |

</FancyTable>

<br>
<br>

<Grid cols="2" v-click>
<Banner class="justify-pro">
There are several hardware technologies that implement qubits and gates to perform computing

</Banner>

![](./media/bloch-sphere.png)

</Grid>

</span>
</Grid>

---
transition: slide-up
---

# Neutral-atom based quantum simulation

<Grid cols="3-2" text-sm>
<span>
<List marker="⚡" class="justify-pro">

- It is a form of analog computing, where an array of highly controlled neutral atoms are held in place by lasers
- Atoms represent qubit, which interact with each other.
- The collective system in presence of external laser field is described by a Hamiltonian, which is evolved in time.
- It allows us to explore complex energy landscape, and quickly find minima of the Hamiltonian
- One can simulate several lattice models of quantum many-body theory that are otherwise hard to solve.
- Interacting spins, electrons etc.*
- Optimization problems that can be mapped to Hamiltonian can be rapidly solved due to large number of qubits available (100+ qubits).

</List>

<Box type=success width=auto align=center>

$$
H = \sum_i \Omega (t)\sigma_i^x - \delta (t)\sigma_i^z + \sum_{ij} \frac{C_6}{r_{ij}^6} n_i n_j
$$
</Box>
<Box type=warning width=auto align=center>
<b>MyQLM & Pulser</b> are two software SDKs to setup simulation problems
</Box>
</span>

<span>

![](./media/neutral-atom.png)

</span>
</Grid>

---
transition: slide-up
---

# Neutral-atom based quantum simulation

<Grid cols="3-2">
<span>
<List marker="⚡" class="justify-pro">

- Primary use cases defined were Ising model, and similar on 1D, 2D & 3D lattice systems

- To formulate the problem
  - One needs to generate appropriate lattice geometry. This defines the interacting part, and the system.
  - One needs to define the external time dependent field that acts on the atoms. This defines the driving part, and the external field.

- We needed a library that can flexibly generate arbitrary lattice and could easily leverage quantum SDKs to perform simulation.
- As majority of quantum SDKs are written in **python**, it was a natural choice.

</List>


<Box type=success width=auto align=center>

CC: Classical Computation

QC: Quantum Computation/Simulation

</Box>

</span>

<div>

<Image src="./media/image20.png" width="90" over="cc" >
Molecule
</Image>

<TextBox width="155px" opacity="20" color="green">

**Physical ingredients (CC):**

Define model, geometry, and model parameters
</TextBox>

<br>

<TextBox width="35px" color="blue">

$|\Psi_0\rangle$

</TextBox>

<TextBox width="120px" color="blue">

Evolve the state $|\Psi_0\rangle$ with $H(t)$

</TextBox>

</div>

</Grid>

---
layout: image-right
image: https://cover.sli.dev
---

# Code

```python [example.py] {all|4|5-7|8-9|all} twoslash
# A sample python code
import numpy as np
N = 1000
rr = np.random.random([N, N])
rr = 2 * rr - 1
eig, evec = np.linalg.eigh(rr)
print(eig.min(), eig.max())
```

<CodeWindow title="example.py">

```python {all|4|5-7|8-9|all} twoslash
# A sample python code
import numpy as np
N = 1000
rr = np.random.random([N, N])
rr = 2 * rr - 1
eig, evec = np.linalg.eigh(rr)
print(eig.min(), eig.max())
```

</CodeWindow>

<!--arrow v-click="[4, 5]" x1="350" y1="310" x2="195" y2="342" color="#953" width="2" arrowSize="1" /-->

<!-- This allow you to embed external code blocks -->
<!--<<< @/snippets/example.py#snippet -->
<!--
Notes can also sync with clicks

[click] This will be highlighted after the first click

[click] Highlighted with `count = ref(0)`

[click:3] Last click (skip two clicks)
-->


---

# Components

<div grid="~ cols-2 gap-4">
<div>

You can use Vue components directly inside your slides.

We have provided a few built-in components like `<Tweet/>` and `<Youtube/>` that you can use directly. And adding your custom components is also super easy.

```html
<Counter :count="10" />
```

<!-- ./components/Counter.vue -->
<Counter :count="10" m="t-4" />

Check out [the guides](https://sli.dev/builtin/components.html) for more.

</div>
<div>

```html
<Tweet id="1390115482657726468" />
```

<Tweet id="1390115482657726468" scale="0.65" />

</div>
</div>

<!--
Presenter note with **bold**, *italic*, and ~~striked~~ text.

Also, HTML elements are valid:
<div class="flex w-full">
  <span style="flex-grow: 1;">Left content</span>
  <span>Right content</span>
</div>
-->

---
class: px-20
---

# Themes

Slidev comes with powerful theming support. Themes can provide styles, layouts, components, or even configurations for tools. Switching between themes by just **one edit** in your frontmatter:

<div grid="~ cols-2 gap-2" m="t-2">

```yaml
---
theme: default
---
```

```yaml
---
theme: seriph
---
```

<img border="rounded" src="https://github.com/slidevjs/themes/blob/main/screenshots/theme-default/01.png?raw=true" alt="">

<img border="rounded" src="https://github.com/slidevjs/themes/blob/main/screenshots/theme-seriph/01.png?raw=true" alt="">

</div>

Read more about [How to use a theme](https://sli.dev/guide/theme-addon#use-theme) and
check out the [Awesome Themes Gallery](https://sli.dev/resources/theme-gallery).

---

# Clicks Animations

You can add `v-click` to elements to add a click animation.

<div v-click>

This shows up when you click the slide:

```html
<div v-click>This shows up when you click the slide.</div>
```

</div>

<br>

<v-click>

The <span v-mark.red="3"><code>v-mark</code> directive</span>
also allows you to add
<span v-mark.circle.orange="4">inline marks</span>
, powered by [Rough Notation](https://roughnotation.com/):

```html
<span v-mark.underline.orange>inline markers</span>
```

</v-click>

<div mt-20 v-click>

[Learn more](https://sli.dev/guide/animations#click-animation)

</div>

---

# Motions

Motion animations are powered by [@vueuse/motion](https://motion.vueuse.org/), triggered by `v-motion` directive.

```html
<div
  v-motion
  :initial="{ x: -80 }"
  :enter="{ x: 0 }"
  :click-3="{ x: 80 }"
  :leave="{ x: 1000 }"
>
  Slidev
</div>
```

<div class="w-60 relative">
  <div class="relative w-40 h-40">
    <img
      v-motion
      :initial="{ x: 800, y: -100, scale: 1.5, rotate: -50 }"
      :enter="final"
      class="absolute inset-0"
      src="https://sli.dev/logo-square.png"
      alt=""
    />
    <img
      v-motion
      :initial="{ y: 500, x: -100, scale: 2 }"
      :enter="final"
      class="absolute inset-0"
      src="https://sli.dev/logo-circle.png"
      alt=""
    />
    <img
      v-motion
      :initial="{ x: 600, y: 400, scale: 2, rotate: 100 }"
      :enter="final"
      class="absolute inset-0"
      src="https://sli.dev/logo-triangle.png"
      alt=""
    />
  </div>

  <div
    class="text-5xl absolute top-14 left-40 text-[#2B90B6] -z-1"
    v-motion
    :initial="{ x: -80, opacity: 0}"
    :enter="{ x: 0, opacity: 1, transition: { delay: 2000, duration: 1000 } }">
    Slidev
  </div>
</div>

<!-- vue script setup scripts can be directly used in markdown, and will only affects current page -->
<script setup lang="ts">
const final = {
  x: 0,
  y: 0,
  rotate: 0,
  scale: 1,
  transition: {
    type: 'spring',
    damping: 10,
    stiffness: 20,
    mass: 2
  }
}
</script>

<div
  v-motion
  :initial="{ x:35, y: 30, opacity: 0}"
  :enter="{ y: 0, opacity: 1, transition: { delay: 3500 } }">

[Learn more](https://sli.dev/guide/animations.html#motion)

</div>

---

# $\LaTeX$

$\LaTeX$ is supported out-of-box. Powered by [$\KaTeX$](https://katex.org/).

<div h-3 />

Inline $\sqrt{3x-1}+(1+x)^2$

Block
$$ {1|3|all}
\begin{aligned}
\nabla \cdot \vec{E} &= \frac{\rho}{\varepsilon_0} \\
\nabla \cdot \vec{B} &= 0 \\
\nabla \times \vec{E} &= -\frac{\partial\vec{B}}{\partial t} \\
\nabla \times \vec{B} &= \mu_0\vec{J} + \mu_0\varepsilon_0\frac{\partial\vec{E}}{\partial t}
\end{aligned}
$$

[Learn more](https://sli.dev/features/latex)

---

# Diagrams

You can create diagrams / graphs from textual descriptions, directly in your Markdown.

<div class="grid grid-cols-4 gap-5 pt-4 -mb-6">

```mermaid {scale: 0.5, alt: 'A simple sequence diagram'}
sequenceDiagram
    Alice->John: Hello John, how are you?
    Note over Alice,John: A typical interaction
```

```mermaid {theme: 'neutral', scale: 0.8}
graph TD
B[Text] --> C{Decision}
C -->|One| D[Result 1]
C -->|Two| E[Result 2]
```

```mermaid
mindmap
  root((mindmap))
    Origins
      Long history
      ::icon(fa fa-book)
      Popularisation
        British popular psychology author Tony Buzan
    Research
      On effectiveness<br/>and features
      On Automatic creation
        Uses
            Creative techniques
            Strategic planning
            Argument mapping
    Tools
      Pen and paper
      Mermaid
```

```plantuml {scale: 0.7}
@startuml

package "Some Group" {
  HTTP - [First Component]
  [Another Component]
}

node "Other Groups" {
  FTP - [Second Component]
  [First Component] --> FTP
}

cloud {
  [Example 1]
}

database "MySql" {
  folder "This is my folder" {
    [Folder 3]
  }
  frame "Foo" {
    [Frame 4]
  }
}

[Another Component] --> [Example 1]
[Example 1] --> [Folder 3]
[Folder 3] --> [Frame 4]

@enduml
```

</div>

Learn more: [Mermaid Diagrams](https://sli.dev/features/mermaid) and [PlantUML Diagrams](https://sli.dev/features/plantuml)

---
foo: bar
dragPos:
  square: 691,32,167,_,-16
---

# Draggable Elements

Double-click on the draggable elements to edit their positions.

<br>

###### Directive Usage

```md
<img v-drag="'square'" src="https://sli.dev/logo.png">
```

<br>

###### Component Usage

```md
<v-drag text-3xl>
  <div class="i-carbon:arrow-up" />
  Use the `v-drag` component to have a draggable container!
</v-drag>
```

<v-drag pos="663,206,261,_,-15">
  <div text-center text-3xl border border-main rounded>
    Double-click me!
  </div>
</v-drag>

<img v-drag="'square'" src="https://sli.dev/logo.png">

###### Draggable Arrow

```md
<v-drag-arrow two-way />
```

<v-drag-arrow pos="67,452,253,46" two-way op70 />

---
src: ./pages/imported-slides.md
hide: false
---

---

# Monaco Editor

Slidev provides built-in Monaco Editor support.

Add `{monaco}` to the code block to turn it into an editor:

```ts {monaco}
import { ref } from 'vue'
import { emptyArray } from './external'

const arr = ref(emptyArray(10))
```

Use `{monaco-run}` to create an editor that can execute the code directly in the slide:

```ts {monaco-run}
import { version } from 'vue'
import { emptyArray, sayHello } from './external'

sayHello()
console.log(`vue ${version}`)
console.log(emptyArray<number>(10).reduce(fib => [...fib, fib.at(-1)! + fib.at(-2)!], [1, 1]))
```

---
layout: center
class: text-center
---

# Thank you


---
transition: slide-up
layout: two-cols
---

# Fractal Visualization
<P5Loader src="mandelbrot" width="200">
</P5Loader>

::right::
# Simple

<script setup>
import { ref } from 'vue'
const radius = ref(50)
</script>

# Interactive Geometry
Move the slider to animate the SVG natively.

<input type="range" v-model="radius" min="10" max="100" />

<svg width="200" height="200" class="mx-auto">
  <circle 
    cx="100" cy="100" 
    :r="radius" 
    fill="none" 
    stroke="currentColor" 
    stroke-width="2" 
  />
</svg>

---
transition: fade-out
---

<div class="flex justify-center gap-10 py-20">
  <div 
    v-motion
    :initial="{ y: 0, scale: 0.6 }"
    :enter="{ 
      y: 100, 
      scale: 1.2,
      transition: { 
        repeat: Infinity, 
        repeatType: 'mirror', 
        duration: 2000,
        type: 'spring',
        stiffness: 100
      } 
    }"
    class="w-32 h-12 bg-blue-500 rounded-xl shadow-lg flex items-center justify-center text-white"
  >
    Processor
  </div>

  <div 
    v-motion
    :initial="{ rotate: 0 }"
    :enter="{ 
      rotate: 360, 
      transition: { 
        repeat: Infinity, 
        duration: 10000, 
        ease: 'linear' 
      } 
    }"
    class="w-32 h-12 border-2 border-solid border-green-500 rounded-1 flex items-center justify-center"
  >
    Network
  </div>
</div>

<div v-motion :initial="{ x: -100, opacity: 0 }" :enter="{ x: 30, opacity: 1 }">
  
  ::box{type="info" width="auto"}
  This box slides in from the left!
  ::

</div>

---
transition: fade-out
---

# Interactive Vector

<Grid cols="1-2">

<div flex>

The drawing now scales perfectly with the container.

</div>

<script setup>
import { ref, computed } from 'vue'

const angle = ref(45)
// Internal coordinate system (independent of display size)
const radius = 90
const vCenter = 100 

const arrowTip = computed(() => {
  // Convert degrees to radians and flip Y for SVG coordinate space
  const rad = (angle.value * Math.PI) / 180
  return {
    x: vCenter + radius * Math.cos(rad),
    y: vCenter - radius * Math.sin(rad) 
  }
})
</script>

<Box>
<div class="flex flex-col items-center py-5">
  <svg width="250" height="250" viewBox="0 0 200 200" class="overflow-visible">
    <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" opacity="0.1" />
    <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" opacity="0.1" />
    <circle cx="100" cy="100" :r="radius" fill="yellow" stroke="currentColor" stroke-width="1" class="opacity-20" />
    <line x1="100" y1="100" :x2="arrowTip.x" :y2="arrowTip.y" stroke="#3B82F6" stroke-width="1" stroke-linecap="round"/>
    <circle :cx="arrowTip.x" :cy="arrowTip.y" r="3" fill="#3B82F6" />
  </svg>

  <div class="w-64 mt-4">
    <input type="range" v-model="angle" min="0" max="360" class="w-full" />
    <div class="text-center font-mono text-blue-500 mt-1"> θ = {{ angle }}° </div>
  </div>

</div>
</Box>
</Grid>


---
layout: center
---

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const angle = ref(0)
const isPlaying = ref(true)

// Animation logic remains local to this slide
let frame = null
const animate = () => {
  if (isPlaying.value) angle.value = (angle.value + 1) % 360
  frame = requestAnimationFrame(animate)
}
onMounted(() => frame = animate())
onUnmounted(() => cancelAnimationFrame(frame))

const tip = computed(() => ({
  x: 100 + 60 * Math.cos((angle.value * Math.PI) / 180),
  y: 100 - 60 * Math.sin((angle.value * Math.PI) / 180)
}))
</script>

# Interactive Unit Circle

<div class="flex flex-col items-center">
  <svg width="300" height="300" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" stroke-width=8 opacity="0.2" />
    <line x1="100" y1="100" :x2="tip.x" :y2="tip.y" stroke="#3B82F6" stroke-width="3" />
    <circle :cx="tip.x" :cy="tip.y" r="4" fill="#3B82F6" />
  </svg>

  <input type="range" v-model.number="angle" min="0" max="360" class="w-64 mt-4" />
</div>

::gt
THIS is text
::