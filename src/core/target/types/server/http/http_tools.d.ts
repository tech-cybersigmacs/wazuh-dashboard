import { Lifecycle, Request, ResponseToolkit, Server, ServerOptions, Util } from '@hapi/hapi';
import { ValidationError } from 'joi';
import { HttpConfig } from './http_config';
/**
 * Converts OpenSearch Dashboards `HttpConfig` into `ServerOptions` that are accepted by the Hapi server.
 */
export declare function getServerOptions(config: HttpConfig, { configureTLS }?: {
    configureTLS?: boolean | undefined;
}): ServerOptions;
export declare function getListenerOptions(config: HttpConfig): {
    keepaliveTimeout: number;
    socketTimeout: number;
};
interface ListenerOptions {
    keepaliveTimeout: number;
    socketTimeout: number;
}
export declare function createServer(serverOptions: ServerOptions, listenerOptions: ListenerOptions): Server;
/**
 * Hapi extends the ValidationError interface to add this output key with more data.
 */
export interface HapiValidationError extends ValidationError {
    output: {
        statusCode: number;
        headers: Util.Dictionary<string | string[]>;
        payload: {
            statusCode: number;
            error: string;
            message?: string;
            validation: {
                source: string;
                keys: string[];
            };
        };
    };
}
/**
 * Used to replicate Hapi v16 and below's validation responses. Should be used in the routes.validate.failAction key.
 */
export declare function defaultValidationErrorHandler(request: Request, h: ResponseToolkit, err?: Error): Lifecycle.ReturnValue;
export declare function getRequestId(request: Request, options: HttpConfig['requestId']): string;
export {};
//# sourceMappingURL=http_tools.d.ts.map