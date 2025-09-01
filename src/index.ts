import type { StringMap, Optional, OptionalJSON } from "@nova-registry/types";
import util = require("node:util");

/**
 * The namespace for the NovaRegistry logger package.
 */
namespace logger {
    // Escape Codes
    const resetC =  '\x1b[0m\x1b[39m';
    const boldC =   '\x1b[1m' ;
    const italicC = '\x1b[3m' ;
    const infoC =   '\x1b[32m';
    const warnC =   '\x1b[33m';
    const errC =    '\x1b[31m';

    function createLoggerFN(prefix: string, color: string, type: "log" | "warn" | "error"): (msg: string, ...format: any[]) => void {
        return (msg, ...format) => {
            const prefixString = color + boldC + italicC + prefix + resetC + " ";
            const formatString = util.format(msg, ...format);

            console[type](prefixString + formatString);
        }
    }

    const mod = {
        info: createLoggerFN("info", infoC, "log"),
        warn: createLoggerFN("warn", warnC, "warn"),
        err: createLoggerFN("err", errC,    "error")
    };

    export function info(msg: string, ...format: any[]) {
        return mod.info(msg, ...format);
    }

    export function warn(msg: string, ...format: any[]) {
        return mod.warn(msg, ...format);
    }

    export function err(msg: string, ...format: any[]) {
        return mod.err(msg, ...format);
    }
}

export = logger;