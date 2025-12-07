import { Config } from 'ziggy-js';

declare global {
    interface Window {
        Ziggy: Config;
    }

    // Mendefinisikan helper route() agar dikenali TypeScript
    var route: (
        name?: string,
        params?: any,
        absolute?: boolean,
        config?: Config,
    ) => string;
}