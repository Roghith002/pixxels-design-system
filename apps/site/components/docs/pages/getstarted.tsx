import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import { H2, Note, PageHead } from '../parts';
import PageFrame from '../PageFrame';
import { FIGMA_COMMUNITY_URL, GITHUB, SITE_URL } from '@/lib/base';

const Card = ({ href, t, d }: { href: string; t: string; d: string }) => (
  <Link className="dx-card" href={href}>
    <b>{t}</b>
    <span>{d}</span>
  </Link>
);

export function Overview() {
  return (
    <>
      <PageHead
        group="Get started"
        title="Pixxels Design System"
        desc="One system for the way your team designs, builds and ships. Tokens, icons, React components and web components, the same in Figma and in code."
      />
      <p>
        Pixxels gives you ready-made components and the design tokens behind them. Every screen
        looks and behaves the same in Figma and in React, because both are built from the same
        values.
      </p>
      <H2>Start here</H2>
      <div className="dx-cards">
        <Card
          href="/docs/get-started/design/"
          t="Design"
          d="Use the Figma library to design with Pixxels."
        />
        <Card
          href="/docs/get-started/develop/"
          t="Develop"
          d="Set up Pixxels in React, Vue, Angular or plain HTML."
        />
        <Card
          href="/docs/foundations/colour/"
          t="Foundations"
          d="Colour, type, spacing, radius, elevation and icons."
        />
        <Card href="/docs/tokens/" t="Tokens" d="Every design token, with its value, searchable." />
        <Card
          href="/docs/components/button/"
          t="Components"
          d="Live examples, usage guidance and props."
        />
        <Card
          href="/docs/foundations/theming/"
          t="Colour playground"
          d="Re-colour the system with your brand."
        />
      </div>
      <H2>How it fits together</H2>
      <p>
        Tokens are the base. Components use only tokens, never raw values, so changing a token
        changes every component that uses it. The Figma library uses the same names, so a designer
        and a developer can talk about “primary” or “space-16” and mean the same thing.
      </p>
      <Note>
        Status. Pixxels 0.4.0 is on npm as <code>@pixxels/react</code>, <code>@pixxels/tokens</code>
        , <code>@pixxels/icons</code> and <code>@pixxels/web</code>. It is still early, so expect
        changes between versions.
      </Note>
      <p>
        <a href={GITHUB} target="_blank" rel="noreferrer">
          View the project on GitHub →
        </a>
      </p>
    </>
  );
}

export function Design() {
  return (
    <PageFrame
      group="Get started"
      title="Design"
      desc="Use the Pixxels Figma library to design with the same components and tokens the code uses."
      scene="design"
    >
      <H2>The Figma library</H2>
      <p>
        The Figma file holds the colours, type styles, spacing, radius and elevation as variables
        and styles, plus the components built from them. Names match the code, so what you design is
        what a developer builds.
      </p>
      {FIGMA_COMMUNITY_URL && (
        <Note>
          The library is free on Figma Community.{' '}
          <a href={FIGMA_COMMUNITY_URL} target="_blank" rel="noreferrer">
            Open Pixxels Design System in Figma
            <span className="sl__sr"> (opens in a new tab)</span>
          </a>
          .
        </Note>
      )}
      <H2>Designing with it</H2>
      <ol>
        <li>Duplicate the Figma file, then turn it on as a library under Assets.</li>
        <li>
          Pick colours, type and spacing from the variables instead of typing values, so your design
          stays on the system.
        </li>
        <li>
          Build screens from the components. Use their variants and states rather than detaching
          them.
        </li>
        <li>
          When you hand off, refer to token names such as <code>primary</code> or{' '}
          <code>space-16</code>. Developers will find the same names in the{' '}
          <Link href="/docs/tokens/">token list</Link>.
        </li>
      </ol>
      <H2>Use your own colours</H2>
      <p>
        If your brand is not purple, you can re-colour the whole system. See{' '}
        <Link href="/docs/foundations/theming/">Colour playground</Link>. In Figma, duplicate the
        colour variable collection and change the values.
      </p>
    </PageFrame>
  );
}

const WebSetup = () => (
  <>
    <Note>
      This package is in beta. It has all thirty-six components, with no dark mode yet. Picking a
      date range is the one thing only the React library does for now.
    </Note>
    <CodeBlock lang="bash" code={`npm install @pixxels/web`} />
    <p>
      Import the components and the two stylesheets once, at the start of your app. The first
      stylesheet holds the tokens. The second loads the Nunito Sans font.
    </p>
    <CodeBlock
      file="main.js"
      code={`import '@pixxels/web';
import '@pixxels/web/styles.css';
import '@pixxels/web/font.css';`}
    />
  </>
);

export function Develop() {
  return (
    <PageFrame
      group="Get started"
      title="Develop"
      desc="Set up the Pixxels tokens and components in React, Vue, Angular or plain HTML."
      scene="develop"
      tabs={[
        {
          id: 'react',
          label: 'React',
          h2: ['Install', 'Load the styles', 'Use a component', 'Next.js'],
        },
        { id: 'vue', label: 'Vue', h2: ['Install for Vue', 'Set up Vue', 'Use in Vue'] },
        { id: 'angular', label: 'Angular', h2: ['Install for Angular', 'Use in Angular'] },
        {
          id: 'html',
          label: 'Plain HTML',
          h2: ['Install for plain HTML', 'Use in plain HTML', 'Forms and events'],
        },
        { id: 'tokens', label: 'Tokens and Tailwind', h2: ['Use a token', 'Use with Tailwind'] },
      ]}
    >
      <H2>Install</H2>
      <CodeBlock lang="bash" code={`npm install @pixxels/react @pixxels/tokens react react-dom`} />
      <p>
        You need React 18 or newer. The icons package, <code>@pixxels/icons</code>, installs with
        the components. If you use pnpm or yarn, use their install command with the same package
        names.
      </p>
      <H2>Load the styles</H2>
      <p>
        Import the stylesheet once, at the top of your app. It already includes the tokens, the text
        styles and the Nunito Sans font, so nothing else needs loading.
      </p>
      <CodeBlock code={`import '@pixxels/react/styles.css';`} />
      <H2>Use a component</H2>
      <CodeBlock
        code={`import { Button } from '@pixxels/react';

export function Save() {
  return <Button variant="filled">Save</Button>;
}`}
      />
      <H2>Next.js</H2>
      <p>
        The components run in the browser. Re-export them from one client file and import from that
        file.
      </p>
      <CodeBlock
        lang="tsx"
        code={`// components/ui.ts
'use client';
export * from '@pixxels/react';`}
      />
      <H2>Install for Vue</H2>
      <WebSetup />
      <H2>Set up Vue</H2>
      <p>
        Tell Vue that tags starting with <code>px-</code> are not Vue components. Add this once in
        your Vite config.
      </p>
      <CodeBlock
        file="vite.config.ts"
        code={`// vite.config.ts
import vue from '@vitejs/plugin-vue';
import { isPixxelsElement } from '@pixxels/web/vue';

export default {
  plugins: [
    vue({ template: { compilerOptions: { isCustomElement: isPixxelsElement } } }),
  ],
};`}
      />
      <H2>Use in Vue</H2>
      <p>
        Bind the value with <code>:value</code> or <code>:checked</code>, and listen with{' '}
        <code>@input</code> or <code>@change</code>.
      </p>
      <CodeBlock
        file="App.vue"
        code={`<script setup>
import '@pixxels/web';
import { ref } from 'vue';
const name = ref('');
const agree = ref(false);
</script>

<template>
  <px-text-field label="Name" :value="name" @input="name = $event.target.value" />
  <px-checkbox :checked="agree" @change="agree = $event.target.checked">Agree</px-checkbox>
  <px-button :disabled="!agree">Continue</px-button>
</template>`}
      />
      <H2>Install for Angular</H2>
      <WebSetup />
      <H2>Use in Angular</H2>
      <p>
        Add <code>CUSTOM_ELEMENTS_SCHEMA</code> to the component that uses the tags, and import the
        package once in <code>main.ts</code>.
      </p>
      <CodeBlock
        file="form.component.ts"
        code={`// main.ts
import '@pixxels/web';

// my.component.ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-form',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`
    <px-text-field label="Name" [value]="name" (input)="name = $any($event.target).value" />
    <px-button (click)="save()">Save</px-button>
  \`,
})
export class FormComponent {
  name = '';
  save() {}
}`}
      />
      <p>
        To use <code>[(ngModel)]</code> or reactive forms with Checkbox and Toggle, add this small
        directive to your project.
      </p>
      <CodeBlock
        file="px-switch-accessor.directive.ts"
        code={`import { Directive, ElementRef, HostListener, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Directive({
  selector: 'px-checkbox[ngModel], px-checkbox[formControlName], px-toggle[ngModel], px-toggle[formControlName]',
  standalone: true,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PxSwitchAccessor), multi: true }],
})
export class PxSwitchAccessor implements ControlValueAccessor {
  private onChange: (v: boolean) => void = () => {};
  constructor(private el: ElementRef<HTMLInputElement>) {}
  writeValue(v: boolean) { this.el.nativeElement.checked = !!v; }
  registerOnChange(fn: (v: boolean) => void) { this.onChange = fn; }
  registerOnTouched() {}
  setDisabledState(d: boolean) { this.el.nativeElement.disabled = d; }
  @HostListener('change', ['$event.target.checked']) changed(v: boolean) { this.onChange(v); }
}`}
      />
      <H2>Install for plain HTML</H2>
      <Note>
        This package is in beta. It has six components so far, with no dark mode yet. Use the React
        library for anything not listed here.
      </Note>
      <CodeBlock lang="bash" code={`npm install @pixxels/web`} />
      <H2>Use in plain HTML</H2>
      <p>
        With no build step, load one script and one stylesheet from the installed package. The
        script has everything bundled inside.
      </p>
      <CodeBlock
        file="index.html"
        code={`<link rel="stylesheet" href="node_modules/@pixxels/web/dist/styles.css" />
<script type="module" src="node_modules/@pixxels/web/dist/standalone/pixxels-web.js"></script>

<px-button variant="filled">Save</px-button>
<px-badge type="success">Active</px-badge>
<px-alert status="info" heading="Heads up">Your trial ends soon.</px-alert>`}
      />
      <H2>Forms and events</H2>
      <p>
        Text field, Checkbox and Toggle work inside a normal <code>&lt;form&gt;</code>. Give them a{' '}
        <code>name</code> and their value is sent with the form. A Button with{' '}
        <code>type=&quot;submit&quot;</code> submits it, and <code>required</code> blocks the submit
        until the field is filled.
      </p>
      <CodeBlock
        file="signup.html"
        code={`<form id="signup">
  <px-text-field name="email" label="Email" type="email" required></px-text-field>
  <px-checkbox name="terms" value="yes">Accept terms</px-checkbox>
  <px-button type="submit">Create account</px-button>
</form>

<script>
  const field = document.querySelector('px-text-field');
  field.addEventListener('input', () => console.log(field.value));
  document.querySelector('px-checkbox').addEventListener('change', (e) => console.log(e.target.checked));
  document.querySelector('px-alert')?.addEventListener('px-close', () => console.log('closed'));
</script>`}
      />
      <p>
        Events: <code>input</code> and <code>change</code> on fields, <code>change</code> on
        Checkbox and Toggle, and <code>px-close</code> on a dismissible Alert.
      </p>
      <H2>Use a token</H2>
      <p>
        Tokens are CSS variables. Use them in your own styles so your screens stay on the system.
      </p>
      <CodeBlock
        lang="css"
        code={`.card {
  background: var(--px-color-surface-container-lowest);
  color: var(--px-color-on-surface);
  padding: var(--px-space-16);
  border-radius: var(--px-radius-md);
}`}
      />
      <p>
        See every token on the <Link href="/docs/tokens/">Tokens</Link> page.
      </p>
      <H2>Use with Tailwind</H2>
      <p>
        Pixxels does not need Tailwind, but the two work together. Load the Pixxels tokens, then
        point Tailwind’s theme at the role variables. Classes such as <code>bg-primary</code> and{' '}
        <code>rounded-md</code> then use Pixxels values, and they follow any colour change you make.
      </p>
      <p>Tailwind 4. Add this to your main stylesheet:</p>
      <CodeBlock
        lang="css"
        code={`@import 'tailwindcss';
@import '@pixxels/tokens/tokens.css';

@theme inline {
  --color-primary: var(--px-color-primary);
  --color-on-primary: var(--px-color-on-primary);
  --color-primary-container: var(--px-color-primary-container);
  --color-surface: var(--px-color-surface);
  --color-on-surface: var(--px-color-on-surface);
  --color-error: var(--px-color-error);
  --radius-sm: var(--px-radius-sm);
  --radius-md: var(--px-radius-md);
  --shadow-md: var(--px-shadow-down-md);
  --font-sans: var(--px-font-family);
}`}
      />
      <p>
        Tailwind 3. Import the tokens in your stylesheet, then extend the theme in{' '}
        <code>tailwind.config.js</code>:
      </p>
      <CodeBlock
        lang="tsx"
        code={`module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'var(--px-color-primary)',
        'on-primary': 'var(--px-color-on-primary)',
        surface: 'var(--px-color-surface)',
        'on-surface': 'var(--px-color-on-surface)',
        error: 'var(--px-color-error)',
      },
      borderRadius: { sm: 'var(--px-radius-sm)', md: 'var(--px-radius-md)' },
      boxShadow: { md: 'var(--px-shadow-down-md)' },
      fontFamily: { sans: 'var(--px-font-family)' },
    },
  },
};`}
      />
      <Note>
        The lines above map a few roles as a starting point. Add the others you need in the same
        way. In Tailwind 3, colour opacity such as <code>bg-primary/50</code> does not work with CSS
        variables. Tailwind 4 supports it.
      </Note>
    </PageFrame>
  );
}

export function AiReady() {
  return (
    <PageFrame
      group="Get started"
      title="AI-ready"
      desc="Plain-text docs and data that AI coding tools can read."
      status="New"
      scene="ai"
      tabs={[
        { id: 'overview', label: 'Overview', h2: ['Why this exists', 'The files'] },
        {
          id: 'setup',
          label: 'Set up your project',
          h2: ['Add rules to your project', 'Ask for what you need'],
        },
        { id: 'limits', label: 'Good to know', h2: ['What this does not do'] },
      ]}
    >
      <p>
        More and more screens are built with the help of AI coding tools. These tools do not know
        Pixxels unless someone tells them, so they guess: they invent component names, hard-code
        colours and skip the tokens. Pixxels publishes a few plain files so that a tool can read the
        real components and rules instead.
      </p>
      <H2>Why this exists</H2>
      <p>
        A person can browse the docs. An AI tool does better with plain text and structured data. So
        the docs are also published in forms made for tools. They are generated from the real code
        and docs each time the site is built, so they stay in step with the system.
      </p>
      <H2>The files</H2>
      <div className="dx-table" role="group" aria-label="AI files" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>What it holds</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <a href={`${SITE_URL}/llms.txt`}>llms.txt</a>
              </th>
              <td>A short index: the rules, and a link to every docs page.</td>
            </tr>
            <tr>
              <th scope="row">
                <a href={`${SITE_URL}/components.json`}>components.json</a>
              </th>
              <td>
                Every component with its import, props, allowed values, defaults and the tokens it
                uses.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <a href={`${SITE_URL}/llms-full.txt`}>llms-full.txt</a>
              </th>
              <td>All the documentation in one plain-text file.</td>
            </tr>
            <tr>
              <th scope="row">
                <a href={`${SITE_URL}/DESIGN.md`}>DESIGN.md</a>
              </th>
              <td>
                How Pixxels looks and behaves in one file: principles, colour, type, spacing,
                states, accessibility and writing rules.
              </td>
            </tr>
            <tr>
              <th scope="row">
                <code>…/index.md</code>
              </th>
              <td>
                A plain-text copy of each docs page. Add <code>index.md</code> to the end of any
                docs address, for example <code>/docs/components/button/index.md</code>.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The tokens are also available as JSON, in <code>@pixxels/tokens/tokens.json</code>.
      </p>
      <H2>Add rules to your project</H2>
      <p>
        Most AI coding tools read a rules file in your project. It is called <code>CLAUDE.md</code>{' '}
        for Claude Code, <code>AGENTS.md</code> for several other tools, and a rules file for
        Cursor. Paste this into the one your tool uses.
      </p>
      <CodeBlock
        lang="bash"
        file="CLAUDE.md"
        code={`# Pixxels Design System

This project uses the Pixxels design system.

- Import components from \`@pixxels/react\`. Do not rebuild one that exists.
- Load \`@pixxels/react/styles.css\` once, at the root of the app.
- Use the \`--px-*\` CSS variables for colour, spacing, radius, type and shadow.
  Never hard-code hex values or pixel sizes.
- Use colour roles such as \`--px-color-primary\` and \`--px-color-on-surface\`,
  not ramp shades such as \`--px-color-primary-500\`.
- Icons come from \`@pixxels/icons\`.
- Before using a component, read its props in ${SITE_URL}/components.json
- Full docs for AI tools: ${SITE_URL}/llms.txt`}
      />
      <H2>Ask for what you need</H2>
      <p>If your tool can open web addresses, point it at the index when you start. For example:</p>
      <CodeBlock
        lang="bash"
        file="Prompt"
        code={`Read ${SITE_URL}/llms.txt, then build a settings page
using Pixxels components and tokens only.`}
      />
      <p>
        If it cannot open web addresses, download <code>components.json</code> and{' '}
        <code>llms-full.txt</code> into your project and ask it to read them.
      </p>
      <H2>What this does not do</H2>
      <p>
        These files make mistakes less likely. They do not remove them. An AI tool can still choose
        the wrong component or ignore a rule, so check what it produces, in the same way you would
        review a teammate&rsquo;s work.
      </p>
      <p>
        Pixxels does not have a live connection for AI tools yet, such as an MCP server. The files
        above are what is available today. The <code>@pixxels/web</code> components for Vue and
        Angular are not in <code>components.json</code> yet; they are described on the{' '}
        <Link href="/docs/get-started/develop/">Develop</Link> page.
      </p>
    </PageFrame>
  );
}
