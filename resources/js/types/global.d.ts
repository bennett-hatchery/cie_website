import { AxiosInstance } from 'axios';
import { route as routeFn } from '@/lib/routeHelper';

declare global {
    interface Window {
        axios: AxiosInstance;
        route: typeof routeFn;
    }

    /* eslint-disable no-var */
    var route: typeof routeFn;
}
