// Stub type declarations for static landing page
export type backendInterface = import("@icp-sdk/core/agent").ActorSubclass<Record<string, never>>;

export interface CreateActorOptions {
  agentOptions?: Record<string, unknown>;
}

export declare class ExternalBlob {
  constructor(bytes: Uint8Array, onProgress?: (progress: number) => void);
  getBytes(): Promise<Uint8Array>;
  onProgress?: (progress: number) => void;
  static fromURL(url: string): ExternalBlob;
}

export declare function createActor(
  canisterId: string,
  uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  downloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>,
  options?: CreateActorOptions,
): backendInterface;
