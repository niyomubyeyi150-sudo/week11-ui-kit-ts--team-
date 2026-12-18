
import { useState } from "react";

import { Button } from "./components/ui/Button";
import { Alert } from "./components/ui/Alert";
import { Card } from "./components/ui/Card";
import {
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from "./components/ui/Tabs";

const NAV_ITEMS = [
  { id: "overview", label: "Introduction" },
  { id: "button", label: "Button" },
  { id: "alert", label: "Alert" },
  { id: "card", label: "Card" },
  { id: "tabs", label: "Tabs" },
] as const;

type SectionId = (typeof NAV_ITEMS)[number]["id"];

const buttonVariants = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "danger",
] as const;

const buttonSizes = ["sm", "md", "lg"] as const;

function CodeExample({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg bg-[#29231f] p-5 text-sm leading-7 text-[#f4e9dc]">
      <code>{code}</code>
    </pre>
  );
}

function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#98775e]">
        {eyebrow}
      </p>

      <h1 className="mb-4 text-4xl font-semibold tracking-tight text-[#30251f] sm:text-5xl">
        {title}
      </h1>

      <p className="text-base leading-8 text-[#77685f]">
        {description}
      </p>
    </div>
  );
}

function ExampleHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5">
      <h3 className="text-lg font-semibold text-[#30251f]">
        {title}
      </h3>
      <p className="mt-1 text-sm leading-6 text-[#887970]">
        {description}
      </p>
    </div>
  );
}

function ExampleSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-[#e9dfd5] py-9">
      <ExampleHeading title={title} description={description} />
      {children}
    </section>
  );
}

function App() {
  const [activeSection, setActiveSection] =
    useState<SectionId>("overview");

  // const activeItem = NAV_ITEMS.find(
  //   (item) => item.id === activeSection
  // );

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#30251f]">
      {/* Top navigation */}
      <header className="sticky top-0 z-50 border-b border-[#e9dfd5] bg-[#faf8f5]/95 backdrop-blur">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => setActiveSection("overview")}
            className="flex shrink-0 items-center gap-3 text-left"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#30251f] text-sm font-bold text-[#faf8f5]">
              S
            </span>

            <span>
              <span className="block text-base font-bold tracking-tight">
                Studio UI
              </span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-[#98775e]">
                Component library
              </span>
            </span>
          </button>

          <nav
            aria-label="Main navigation"
            className="flex max-w-[65%] items-center gap-1 overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                aria-current={
                  activeSection === item.id ? "page" : undefined
                }
                className={`whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors ${
                  activeSection === item.id
                    ? "bg-[#eee5dc] font-semibold text-[#30251f]"
                    : "text-[#77685f] hover:bg-[#f0e9e2] hover:text-[#30251f]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Documentation content */}
      <main className="mx-auto max-w-5xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        {/* Introduction */}
        {activeSection === "overview" && (
          <>
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#98775e]">
                Documentation / Getting started
              </p>

              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.12] tracking-tight text-[#30251f] sm:text-6xl">
                Build better interfaces, one component at a time.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-[#77685f]">
                Studio UI is a reusable React component library built
                with TypeScript. It provides flexible, accessible and
                consistent building blocks for creating user interfaces.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  onClick={() => setActiveSection("button")}
                >
                  Explore components
                </Button>

                <Button
                  variant="outline"
                  onClick={() => setActiveSection("card")}
                >
                  Learn about polymorphism
                </Button>
              </div>
            </div>

            <div className="my-16 border-t border-[#e9dfd5]" />

            <section className="max-w-3xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#98775e]">
                About the library
              </p>

              <h2 className="text-2xl font-semibold tracking-tight">
                What is Studio UI?
              </h2>

              <p className="mt-4 leading-8 text-[#77685f]">
                A component library is a collection of reusable
                interface elements. Instead of rebuilding the same
                button, card or alert in every application, developers
                can create a component once and reuse it wherever it
                is needed.
              </p>

              <p className="mt-4 leading-8 text-[#77685f]">
                This library demonstrates how React and TypeScript
                work together to create components with reusable
                styles, clear props and predictable behaviour.
              </p>
            </section>

            <section className="mt-16 border-t border-[#e9dfd5] pt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#98775e]">
                Installation
              </p>

              <h2 className="text-2xl font-semibold">
                Getting started
              </h2>

              <p className="mb-6 mt-3 leading-7 text-[#77685f]">
                Install the project dependencies and start the
                development server.
              </p>

              <CodeExample
                code={`npm install
npm run dev`}
              />
            </section>

            <section className="mt-16 border-t border-[#e9dfd5] pt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#98775e]">
                Explore
              </p>

              <h2 className="text-2xl font-semibold">
                Component documentation
              </h2>

              <p className="mb-8 mt-3 leading-7 text-[#77685f]">
                Select a component to understand its purpose, props
                and implementation.
              </p>

              <div className="space-y-0">
                {[
                  {
                    id: "button" as const,
                    number: "01",
                    title: "Button",
                    description:
                      "Interactive actions with different variants and sizes.",
                  },
                  {
                    id: "alert" as const,
                    number: "02",
                    title: "Alert",
                    description:
                      "Messages that communicate important information.",
                  },
                  {
                    id: "card" as const,
                    number: "03",
                    title: "Card",
                    description:
                      "A polymorphic component for flexible content containers.",
                  },
                  {
                    id: "tabs" as const,
                    number: "04",
                    title: "Tabs",
                    description:
                      "Organise related content into switchable panels.",
                  },
                ].map((component) => (
                  <button
                    key={component.id}
                    type="button"
                    onClick={() => setActiveSection(component.id)}
                    className="group flex w-full items-center gap-5 border-t border-[#e9dfd5] py-6 text-left transition-colors hover:bg-[#f3eee8]"
                  >
                    <span className="text-xs text-[#a58b78]">
                      {component.number}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-[#30251f]">
                        {component.title}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-[#887970]">
                        {component.description}
                      </span>
                    </span>

                    <span className="text-xl text-[#98775e] transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Button documentation */}
        {activeSection === "button" && (
          <>
            <PageHeading
              eyebrow="Components / Actions"
              title="Button"
              description="Buttons allow users to perform actions, submit information and navigate through an application. Studio UI provides different visual variants and sizes."
            />

            <ExampleSection
              title="Variants"
              description="Choose a variant based on the importance and purpose of an action."
            >
              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#e9dfd5] bg-white p-6">
                {buttonVariants.map((variant) => (
                  <Button key={variant} variant={variant}>
                    {variant.charAt(0).toUpperCase() +
                      variant.slice(1)}
                  </Button>
                ))}
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Sizes"
              description="Use different sizes to fit the visual hierarchy of your interface."
            >
              <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[#e9dfd5] bg-white p-6">
                {buttonSizes.map((size) => (
                  <Button key={size} size={size}>
                    {size.toUpperCase()} button
                  </Button>
                ))}
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Interactive example"
              description="Try clicking the button to see how it responds to user interaction."
            >
              <div className="rounded-lg border border-[#e9dfd5] bg-white p-8">
                <Button
                  onClick={() => alert("Your button is working!")}
                >
                  Click me
                </Button>
              </div>
            </ExampleSection>

            <ExampleSection
              title="Using the Button component"
              description="Import Button and provide the props you need."
            >
              <CodeExample
                code={`import { Button } from "./components/ui/Button";

function MyComponent() {
  return (
    <Button
      variant="primary"
      size="md"
      onClick={() => console.log("Clicked")}
    >
      Save changes
    </Button>
  );
}`}
              />
            </ExampleSection>
          </>
        )}

        {/* Alert documentation */}
        {activeSection === "alert" && (
          <>
            <PageHeading
              eyebrow="Components / Feedback"
              title="Alert"
              description="Alerts communicate important information to users. They can be used to show successful actions, warnings, errors or general information."
            />

            <ExampleSection
              title="Alert types"
              description="Each alert type communicates a different kind of message."
            >
              <div className="space-y-4 rounded-lg border border-[#e9dfd5] bg-white p-6">
                <Alert type="info" title="Information">
                  Here is some useful information for you.
                </Alert>

                <Alert type="success" title="Success">
                  Your changes have been saved successfully.
                </Alert>

                <Alert type="warning" title="Warning">
                  Please review the information before continuing.
                </Alert>

                <Alert type="error" title="Something went wrong">
                  We could not complete your request.
                </Alert>
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Alert type="info" title="Information">
  Here is some useful information.
</Alert>

<Alert type="success" title="Success">
  Your changes have been saved.
</Alert>

<Alert type="warning" title="Warning">
  Please review your information.
</Alert>

<Alert type="error" title="Error">
  Something went wrong.
</Alert>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Error with retry"
              description="The error variant can provide a retry action."
            >
              <div className="rounded-lg border border-[#e9dfd5] bg-white p-6">
                <Alert
                  type="error"
                  title="Connection failed"
                  onRetry={() => alert("Retrying request...")}
                >
                  We could not connect to the server. Please try again.
                </Alert>
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Alert
  type="error"
  title="Connection failed"
  onRetry={handleRetry}
>
  Please try again.
</Alert>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Using the Alert component"
              description="Import Alert and choose the appropriate type."
            >
              <CodeExample
                code={`import { Alert } from "./components/ui/Alert";

function Notification() {
  return (
    <Alert type="success" title="Completed">
      Your profile has been updated.
    </Alert>
  );
}`}
              />
            </ExampleSection>
          </>
        )}

        {/* Card documentation */}
        {activeSection === "card" && (
          <>
            <PageHeading
              eyebrow="Components / Layout"
              title="Card"
              description="Card is a reusable content container. It uses a polymorphic as prop, allowing developers to choose which HTML element should be rendered."
            />

            <section className="mb-10 rounded-lg border border-[#e9dfd5] bg-[#f1ebe4] p-5">
              <p className="text-sm font-semibold text-[#604c3e]">
                What does polymorphic mean?
              </p>

              <p className="mt-2 text-sm leading-7 text-[#77685f]">
                A polymorphic component can render as different HTML
                elements while keeping its own reusable styling and
                behaviour. For example, Card can render as a div,
                article or anchor element.
              </p>
            </section>

            <ExampleSection
              title="Default Card"
              description="Without an as prop, Card renders as a div."
            >
              <div className="rounded-lg border border-[#e9dfd5] bg-white p-6">
                <Card padding="lg">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#98775e]">
                    Default element
                  </p>
                  <h3 className="mt-2 text-xl font-semibold">
                    Welcome to Studio UI
                  </h3>
                  <p className="mt-2 leading-7 text-[#77685f]">
                    This is a reusable card using its default div element.
                  </p>
                </Card>
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Card padding="lg">
  <h3>Welcome to Studio UI</h3>
  <p>This is a reusable card.</p>
</Card>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Different HTML elements"
              description="Use the as prop to choose the element that best represents your content."
            >
              <div className="grid gap-5 rounded-lg border border-[#e9dfd5] bg-white p-6 sm:grid-cols-2">
                <Card as="article" padding="lg">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#98775e]">
                    Article
                  </p>
                  <h3 className="font-semibold">
                    Article card
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#77685f]">
                    This card is rendered as an article element.
                  </p>
                </Card>

                <Card as="section" padding="lg">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#98775e]">
                    Section
                  </p>
                  <h3 className="font-semibold">
                    Section card
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#77685f]">
                    This card is rendered as a section element.
                  </p>
                </Card>
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Card as="article" padding="lg">
  <h3>Article card</h3>
</Card>

<Card as="section" padding="lg">
  <h3>Section card</h3>
</Card>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Card as a link"
              description="When Card renders as an anchor, it can receive native anchor props such as href."
            >
              <div className="rounded-lg border border-[#e9dfd5] bg-white p-6">
                <Card
                  as="a"
                  href="#tabs"
                  padding="lg"
                  className="block transition-colors hover:border-[#98775e]"
                >
                  <h3 className="font-semibold">
                    Explore Tabs documentation →
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#77685f]">
                    This card is also a clickable link.
                  </p>
                </Card>
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Card as="a" href="/documentation">
  <h3>Read documentation</h3>
  <p>Explore more components.</p>
</Card>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Padding options"
              description="Control the internal spacing using the padding prop."
            >
              <div className="space-y-4 rounded-lg border border-[#e9dfd5] bg-white p-6">
                <Card padding="none">
                  <div className="bg-[#f1ebe4] p-2 text-sm">
                    No additional padding
                  </div>
                </Card>

                <Card padding="md">
                  <div className="bg-[#f1ebe4] p-2 text-sm">
                    Medium padding
                  </div>
                </Card>

                <Card padding="lg">
                  <div className="bg-[#f1ebe4] p-2 text-sm">
                    Large padding
                  </div>
                </Card>
              </div>

              <div className="mt-5">
                <CodeExample
                  code={`<Card padding="none">...</Card>
<Card padding="md">...</Card>
<Card padding="lg">...</Card>`}
                />
              </div>
            </ExampleSection>

            <ExampleSection
              title="Understanding the TypeScript pattern"
              description="The generic type allows Card to inherit the native props of the selected HTML element."
            >
              <CodeExample
                code={`type CardOwnProps<E extends ElementType> = {
  as?: E;
  padding?: "none" | "md" | "lg";
  children: ReactNode;
};

export type CardProps<E extends ElementType = "div"> =
  CardOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof CardOwnProps<E>>;`}
              />

              <p className="mt-4 text-sm leading-7 text-[#77685f]">
                For example, when you use{" "}
                <code className="rounded bg-[#eee5dc] px-1.5 py-1 text-[#604c3e]">
                  as="a"
                </code>
                , TypeScript understands that the component can receive
                anchor props such as href. When you use{" "}
                <code className="rounded bg-[#eee5dc] px-1.5 py-1 text-[#604c3e]">
                  as="section"
                </code>
                , it receives section props instead.
              </p>
            </ExampleSection>
          </>
        )}

        {/* Tabs documentation */}
        {activeSection === "tabs" && (
          <>
            <PageHeading
              eyebrow="Components / Navigation"
              title="Tabs"
              description="Tabs organise related information into separate panels. Users can switch between panels without leaving the current page."
            />

            <ExampleSection
              title="Interactive example"
              description="Select a tab to display its corresponding content."
            >
              <div className="rounded-lg border border-[#e9dfd5] bg-white p-6">
                <Tabs defaultValue="account">
                  <TabList label="Account settings">
                    <Tab value="account">Account</Tab>
                    <Tab value="security">Security</Tab>
                    <Tab value="notifications">Notifications</Tab>
                  </TabList>

                  <TabPanel value="account">
                    <div className="py-5">
                      <h3 className="font-semibold">
                        Account information
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#77685f]">
                        Manage your personal details and account information.
                      </p>
                    </div>
                  </TabPanel>

                  <TabPanel value="security">
                    <div className="py-5">
                      <h3 className="font-semibold">
                        Security settings
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#77685f]">
                        Manage your password and security preferences.
                      </p>
                    </div>
                  </TabPanel>

                  <TabPanel value="notifications">
                    <div className="py-5">
                      <h3 className="font-semibold">
                        Notification preferences
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#77685f]">
                        Choose how you want to receive notifications.
                      </p>
                    </div>
                  </TabPanel>
                </Tabs>
              </div>
            </ExampleSection>

            <ExampleSection
              title="Component structure"
              description="Tabs uses compound components. Each part has a specific responsibility."
            >
              <CodeExample
                code={`<Tabs defaultValue="account">
  <TabList label="Account settings">
    <Tab value="account">Account</Tab>
    <Tab value="security">Security</Tab>
    <Tab value="notifications">Notifications</Tab>
  </TabList>

  <TabPanel value="account">
    Account information
  </TabPanel>

  <TabPanel value="security">
    Security settings
  </TabPanel>

  <TabPanel value="notifications">
    Notification preferences
  </TabPanel>
</Tabs>`}
              />

              <div className="mt-8 space-y-5">
                <div>
                  <h3 className="font-semibold">Tabs</h3>
                  <p className="mt-1 text-sm leading-7 text-[#77685f]">
                    The parent component manages the active tab using
                    React state and provides shared information through
                    Context.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold">TabList</h3>
                  <p className="mt-1 text-sm leading-7 text-[#77685f]">
                    Groups the available tabs and provides an accessible
                    label.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold">Tab</h3>
                  <p className="mt-1 text-sm leading-7 text-[#77685f]">
                    Represents an individual tab and updates the active
                    value when clicked.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold">TabPanel</h3>
                  <p className="mt-1 text-sm leading-7 text-[#77685f]">
                    Displays the content associated with the selected tab.
                  </p>
                </div>
              </div>
            </ExampleSection>

            <ExampleSection
              title="Using Tabs in your application"
              description="Import the compound components and connect each tab to a matching panel value."
            >
              <CodeExample
                code={`import {
  Tabs,
  TabList,
  Tab,
  TabPanel,
} from "./components/ui/Tabs";

function Settings() {
  return (
    <Tabs defaultValue="profile">
      <TabList label="Settings">
        <Tab value="profile">Profile</Tab>
        <Tab value="password">Password</Tab>
      </TabList>

      <TabPanel value="profile">
        Profile settings
      </TabPanel>

      <TabPanel value="password">
        Password settings
      </TabPanel>
    </Tabs>
  );
}`}
              />
            </ExampleSection>
          </>
        )}

        {/* Footer */}
        <footer className="mt-20 border-t border-[#e9dfd5] pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold">Studio UI</p>
              <p className="mt-1 text-sm text-[#887970]">
                A reusable React and TypeScript component library.
              </p>
            </div>

            <p className="text-xs text-[#a58b78]">
              Documentation · React 19 · TypeScript
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
