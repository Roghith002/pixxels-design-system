/**
 * For Vue. Pass this to the Vue compiler so it treats every Pixxels tag as a custom element
 * instead of looking for a Vue component with that name.
 */
export const isPixxelsElement = (tag: string) => tag.startsWith('px-');
