// -*- TypeScript -*-
// Generated Code: DO NOT CHECK IN

// Generated from x23c commit: 30105424a8fa342fa6cc1df4a8f2afdb4d3d4165

import { type XdrCodec, withCodecBudget, VoidCodec, OptionCodec, VarArrayCodec, FixedArrayCodec, type FixedBytes, type FixedArray, type VarBytes, type VarArray, type VarString } from "@thruputchain/xdr";
import * as proto from "./index.js";


/** XDR: `typedef string ServerAddress<260>` (max 260 bytes). */
export type ServerAddress = VarString<260> & { readonly __brand: { readonly ServerAddress: true } };
export function serverAddress(val: string): ServerAddress {
  return val as ServerAddress;
}

/** XDR: `typedef opaque UPID[8]` (exactly 8 bytes). */
export type UPID = FixedBytes<8> & { readonly __brand: { readonly UPID: true } };
export function upid(data: Uint8Array): UPID {
  if (data.length !== 8) throw new Error(`UPID must be exactly 8 bytes, got ${data.length}`);
  return data as UPID;
}

/** XDR: `typedef opaque ProtocolCommit[20]` (exactly 20 bytes). */
export type ProtocolCommit = FixedBytes<20> & { readonly __brand: { readonly ProtocolCommit: true } };
export function protocolCommit(data: Uint8Array): ProtocolCommit {
  if (data.length !== 20) throw new Error(`ProtocolCommit must be exactly 20 bytes, got ${data.length}`);
  return data as ProtocolCommit;
}


//
// XDR Codecs below this point
//

const _ServerAddress: XdrCodec<ServerAddress> = {
  encode(w, val) { w.writeString(val, Number(260)); },
  decode(r) { return serverAddress(r.readString(Number(260))); },
};

const _UPID: XdrCodec<UPID> = {
  encode(w, val) { w.writeFixedOpaque(val, 8); },
  decode(r) { return upid(r.readFixedOpaque(8)); },
};

const _ProtocolCommit: XdrCodec<ProtocolCommit> = {
  encode(w, val) { w.writeFixedOpaque(val, 20); },
  decode(r) { return protocolCommit(r.readFixedOpaque(20)); },
};

export const codec = {
  ServerAddress: _ServerAddress,
  UPID: _UPID,
  ProtocolCommit: _ProtocolCommit,
} as const;

