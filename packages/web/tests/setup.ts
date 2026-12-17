// jsdom does not have ElementInternals, which the form fields use. This stand-in keeps the tests simple.
if (!('attachInternals' in HTMLElement.prototype)) {
  Object.defineProperty(HTMLElement.prototype, 'attachInternals', {
    value() {
      return {
        form: null,
        setFormValue(v: unknown) {
          (this as { _v?: unknown })._v = v;
        },
        setValidity() {},
      };
    },
  });
}
