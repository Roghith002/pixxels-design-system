import type { Preview } from '@storybook/react-vite';
import '@fontsource-variable/nunito-sans/wght.css';
import '../src/styles.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: {
      options: {
        surface: { name: 'Surface', value: '#f9fafc' },
        white: { name: 'White', value: '#ffffff' },
      },
    },
    controls: { matchers: { color: /(background|color)$/i } },
  },
  initialGlobals: { backgrounds: { value: 'surface' } },
  decorators: [
    (Story) => {
      document.body.classList.add('px-root');
      return Story();
    },
  ],
};
export default preview;
