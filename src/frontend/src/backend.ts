// Stub backend for static landing page (no Motoko canister)
import { type ActorSubclass } from "@icp-sdk/core/agent";

export type backendInterface = ActorSubclass<Record<string, never>>;

export interface CreateActorOptions {
  agentOptions?: Record<string, unknown>;
}

export class ExternalBlob {
  constructor(
    private _bytes: Uint8Array,
    public onProgress?: (progress: number) => void,
  ) {}

  async getBytes(): Promise<Uint8Array> {
    return this._bytes;
  }

  static fromURL(_url: string): ExternalBlob {
    return new ExternalBlob(new Uint8Array());
  }
}

export function createActor(
  _canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  _options?: CreateActorOptions,
): backendInterface {
  return {} as backendInterface;
}
