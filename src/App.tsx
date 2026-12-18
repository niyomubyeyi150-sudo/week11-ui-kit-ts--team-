
import {
  Card,
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from "./components/ui";

type Section = {
  id: string;
  title: string;
  description: string;
};

const SECTIONS = [
  {
    id: "introduction",
    title: "Introduction",
    description: "Getting started with the library",
  },
  {
    id: "card",
    title: "Card",
    description: "Polymorphic container",
  },
  {
    id: "tabs",
    title: "Tabs",
    description: "Compound components",
  },
] as const satisfies readonly Section[];

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6">
          <a href="#introduction" className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-sm font-bold text-white">
              U
            </div>

            <span className="font-semibold tracking-tight">
              UI Kit
            </span>

            <span className="hidden rounded-md border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-500 sm:inline-block">
              DOCUMENTATION
            </span>
          </a>

          <div className="flex items-center gap-5 text-sm text-slate-500">
            <span className="hidden sm:inline">
              React · TypeScript
            </span>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
              v1.0
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* Documentation navigation */}
        <aside className="hidden border-r border-slate-200 lg:block">
          <div className="sticky top-16 h-[calc(100vh-64px)] overflow-y-auto px-6 py-9">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Getting started
            </p>

            <nav className="space-y-1">
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group block rounded-md px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="my-8 border-t border-slate-200" />

            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Components
            </p>

            <nav className="space-y-1">
              <a
                href="#card"
                className="block rounded-md px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                Card
              </a>

              <a
                href="#tabs"
                className="block rounded-md px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
              >
                Tabs
              </a>
            </nav>

            <div className="mt-12 rounded-lg border border-slate-200 p-4">
              <p className="text-xs font-semibold">
                Built with
              </p>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                React 19, TypeScript, Tailwind CSS v4 and clsx.
              </p>
            </div>
          </div>
        </aside>

        {/* Main documentation */}
        <main className="min-w-0 px-6 py-10 sm:px-10 lg:px-16 lg:py-14">

          {/* Introduction */}
          <section
            id="introduction"
            className="scroll-mt-24 border-b border-slate-200 pb-14"
          >
            <div className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-500">
              <span>Documentation</span>
              <span>/</span>
              <span className="text-slate-950">
                Introduction
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
              Build consistent interfaces with reusable components.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              A collection of carefully structured React components,
              built with strict TypeScript and designed for
              consistency, accessibility and reuse.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                "React 19",
                "TypeScript",
                "Tailwind CSS v4",
                "clsx",
              ].map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600"
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>

          {/* Card documentation */}
          <section
            id="card"
            className="scroll-mt-24 border-b border-slate-200 py-14"
          >
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Pattern 04
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Card
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                A reusable polymorphic container that adapts to
                different HTML elements through the{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                  as
                </code>{" "}
                prop while preserving their native properties.
              </p>
            </div>

            {/* Card examples */}
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
                <span className="text-xs font-semibold text-slate-700">
                  Live examples
                </span>

                <span className="text-xs text-slate-400">
                  Four element types
                </span>
              </div>

              <div className="grid gap-5 bg-slate-50 p-5 sm:grid-cols-2 sm:p-8">

                {/* Default div */}
                <Card>
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    Default · div
                  </span>

                  <h3 className="mt-3 text-lg font-semibold">
                    Basic Card
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Renders as a div by default and uses medium
                    padding when no padding value is provided.
                  </p>
                </Card>

                {/* Semantic section */}
                <Card as="section" padding="lg">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    Section · section
                  </span>

                  <h3 className="mt-3 text-lg font-semibold">
                    Semantic Section
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Uses a semantic section element with large
                    internal spacing.
                  </p>
                </Card>

                {/* Semantic article */}
                <Card as="article" padding="md">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    Article · article
                  </span>

                  <h3 className="mt-3 text-lg font-semibold">
                    Article Card
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Uses an article element for independent and
                    reusable content.
                  </p>
                </Card>

                {/* Anchor */}
                <Card
                  as="a"
                  href="#introduction"
                  className="block transition hover:border-indigo-300 hover:shadow-md"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                    Anchor · a
                  </span>

                  <h3 className="mt-3 text-lg font-semibold">
                    Interactive Card
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Accepts href because it renders as a native
                    anchor element.
                  </p>

                  <span className="mt-4 inline-block text-sm font-semibold text-indigo-600">
                    Explore introduction →
                  </span>
                </Card>
              </div>
            </div>

            {/* Padding options */}
            <div className="mt-10">
              <div className="mb-5">
                <h3 className="text-lg font-semibold">
                  Padding options
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Choose between three spacing values to control
                  the internal space of the Card.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <Card padding="none">
                  <div className="border-b border-slate-200 px-4 py-3">
                    <span className="text-xs font-semibold text-indigo-600">
                      NONE
                    </span>
                  </div>

                  <div className="px-4 py-3">
                    <p className="text-sm font-medium">
                      No internal padding
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      padding="none"
                    </p>
                  </div>
                </Card>

                <Card padding="md">
                  <span className="text-xs font-semibold text-indigo-600">
                    MEDIUM
                  </span>

                  <p className="mt-3 text-sm font-medium">
                    Default spacing
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    padding="md"
                  </p>
                </Card>

                <Card padding="lg">
                  <span className="text-xs font-semibold text-indigo-600">
                    LARGE
                  </span>

                  <p className="mt-3 text-sm font-medium">
                    Larger spacing
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    padding="lg"
                  </p>
                </Card>
              </div>
            </div>

            {/* Usage examples */}
            <div className="mt-10">
              <h3 className="mb-3 text-lg font-semibold">
                Usage
              </h3>

              <div className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm text-slate-100">
                <pre className="leading-7">
{`// Default div
<Card>
  <h2>Basic Card</h2>
</Card>

// Semantic section
<Card as="section" padding="lg">
  <h2>Section Card</h2>
</Card>

// Semantic article
<Card as="article" padding="md">
  <h2>Article Card</h2>
</Card>

// Anchor with native href
<Card as="a" href="/products">
  View Products
</Card>

// No internal padding
<Card padding="none">
  <h2>Custom Content</h2>
</Card>`}
                </pre>
              </div>
            </div>

            {/* Properties reference */}
            <div className="mt-10">
              <h3 className="mb-3 text-lg font-semibold">
                Properties
              </h3>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">
                        Prop
                      </th>

                      <th className="px-4 py-3 font-semibold">
                        Type
                      </th>

                      <th className="px-4 py-3 font-semibold">
                        Default
                      </th>

                      <th className="px-4 py-3 font-semibold">
                        Description 
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-4 py-3 font-medium">
                        as
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        ElementType
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        div
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        HTML element to render
                      </td>
                    </tr>

                    <tr>
                      <td className="px-4 py-3 font-medium">
                        padding
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        "none" | "md" | "lg"
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        md
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        Internal spacing
                      </td>
                    </tr>

                    <tr>
                      <td className="px-4 py-3 font-medium">
                        children
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        ReactNode
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        Required
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        Card content
                      </td>
                    </tr>

                    <tr>
                      <td className="px-4 py-3 font-medium">
                        className
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        string
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        Optional
                      </td>

                      <td className="px-4 py-3 text-slate-600">
                        Additional CSS classes
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Tabs documentation */}
          <section
            id="tabs"
            className="scroll-mt-24 py-14"
          >
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Pattern 05
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Tabs
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                A compound component system that shares state
                through a typed React Context. Each tab controls
                its matching panel.
              </p>
            </div>

            {/* Interactive Tabs preview */}
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <div className="border-b border-slate-200 px-5 py-3">
                <span className="text-xs font-medium text-slate-500">
                  Interactive preview
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <Tabs defaultValue="installation">
                  <TabList label="Tabs documentation">
                    <Tab value="installation">
                      Installation
                    </Tab>

                    <Tab value="composition">
                      Composition
                    </Tab>

                    <Tab value="accessibility">
                      Accessibility
                    </Tab>
                  </TabList>

                  <TabPanel value="installation">
                    <h3 className="font-semibold">
                      Installation
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Import the compound components from the UI
                      library and compose them inside the Tabs root.
                    </p>
                  </TabPanel>

                  <TabPanel value="composition">
                    <h3 className="font-semibold">
                      Component composition
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      Tabs provides the shared state. TabList groups
                      the controls, while Tab and TabPanel represent
                      each tab and its content.
                    </p>
                  </TabPanel>

                  <TabPanel value="accessibility">
                    <h3 className="font-semibold">
                      Accessibility
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      The component structure includes tablist,
                      tab and tabpanel roles, linked IDs and
                      selected state.
                    </p>
                  </TabPanel>
                </Tabs>
              </div>
            </div>

            {/* Tabs composition example */}
            <div className="mt-10">
              <h3 className="mb-3 text-lg font-semibold">
                Composition
              </h3>

              <div className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm text-slate-100">
                <pre className="leading-7">
{`<Tabs defaultValue="installation">
  <TabList label="Documentation">
    <Tab value="installation">Installation</Tab>
    <Tab value="composition">Composition</Tab>
  </TabList>

  <TabPanel value="installation">
    Installation content
  </TabPanel>

  <TabPanel value="composition">
    Composition content
  </TabPanel>
</Tabs>`}
                </pre>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-200 py-8 text-xs text-slate-500">
            UI Kit Documentation · Built with React and TypeScript
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;
