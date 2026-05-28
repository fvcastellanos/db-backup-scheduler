declare module 'bootstrap/dist/js/bootstrap.bundle.min.js' {
  const bootstrap: {
    Modal: new (element: Element, options?: Record<string, unknown>) => {
      show: () => void;
      hide: () => void;
      toggle: () => void;
      dispose: () => void;
    };
    Dropdown: new (element: Element, options?: Record<string, unknown>) => {
      show: () => void;
      hide: () => void;
      toggle: () => void;
      dispose: () => void;
    };
    Tooltip: new (element: Element, options?: Record<string, unknown>) => {
      show: () => void;
      hide: () => void;
      toggle: () => void;
      dispose: () => void;
    };
    Toast: new (element: Element, options?: Record<string, unknown>) => {
      show: () => void;
      hide: () => void;
      dispose: () => void;
    };
  };
  export default bootstrap;
}
