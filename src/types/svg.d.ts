declare module '*.svg?react' {
    import * as React from 'react';
    const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
    export default ReactComponent;
}

// optional: allow raw url imports without ?react
declare module '*.svg' {
    const url: string;
    export default url;
}