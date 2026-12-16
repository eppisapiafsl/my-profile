declare module '@lynx-js/types' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface GlobalProps {
    /**
     * Define your global properties in this interface.
     * These types will be accessible through `lynx.__globalProps`.
     */
  }
}

declare module '@lynx-js/react/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      a: {
        'aria-label'?: string;
        children?: import('react').ReactNode;
        className?: string;
        download?: string;
        href: string;
        rel?: string;
        target?: '_blank' | '_self';
      };
    }
  }
}

// This export makes the file a module
export {};
