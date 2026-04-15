import type { CimVersion } from "../constants/protocol.js";
export interface TraceStep {
    readonly cim_version: CimVersion;
    readonly root_id: string;
    readonly step_index: number;
    readonly previous_step_hash: string;
    readonly state_hash: string;
    readonly timestamp_utc: string;
    readonly step_hash: string;
}
