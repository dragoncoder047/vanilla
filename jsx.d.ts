// vanilla's jsx runtime returns real DOM elements; teach tsc that, and let
// any tag (including custom ones) take any props -- vanilla sets them as
// attributes, so event handlers are attached after creation, not as props.
declare global {
    namespace JSX {
        type Element = HTMLElement;
        interface IntrinsicElements {
            [elemName: string]: any;
        }
    }
}
export * from "./vanilla";
