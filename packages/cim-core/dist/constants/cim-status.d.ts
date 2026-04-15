export declare const CIM_STATUS: {
    readonly VERIFIED: "VERIFIED";
    readonly DEGRADED: "DEGRADED";
    readonly BROKEN: "BROKEN";
    readonly UNKNOWN: "UNKNOWN";
};
export declare const CIM_STATUS_VALUES: readonly ["VERIFIED", "DEGRADED", "BROKEN", "UNKNOWN"];
export declare const CIM_STATUS_PRECEDENCE: readonly ["BROKEN", "VERIFIED", "DEGRADED", "UNKNOWN"];
export type CimStatus = (typeof CIM_STATUS_VALUES)[number];
