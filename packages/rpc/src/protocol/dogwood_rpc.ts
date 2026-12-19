// -*- TypeScript -*-
// Generated Code: DO NOT CHECK IN

// Generated from x23c commit: bfc42c5952f50c1e200febb327fdb596a9fba66c

import { type XdrCodec, withCodecBudget, VoidCodec, OptionCodec, VarArrayCodec, FixedArrayCodec, type FixedBytes, type FixedArray, type VarBytes, type VarArray, type VarString, type RpcProgramMeta } from "@thruputchain/xdr";
import * as proto from "./index.js";


/** XDR: `typedef opaque Bytes<kDogwoodMaxPayloadBytes>` (max {@link kDogwoodMaxPayloadBytes} bytes). */
export type Bytes = VarBytes<proto.kDogwoodMaxPayloadBytes> & { readonly __brand: { readonly Bytes: true } };
export function bytes(data: Uint8Array): Bytes {
  if (data.length > Number(proto.kDogwoodMaxPayloadBytes)) throw new Error(`Bytes exceeds max length kDogwoodMaxPayloadBytes, got ${data.length}`);
  return data as Bytes;
}

export interface DogwoodStandaloneConfig {
  validator_config: proto.ValidatorConfig;
  router_config: proto.RouterConfig;
  dogwood_config: proto.DogwoodConfig;
}

export interface DogwoodReceived {
  from: proto.ValidatorID;
  /** XDR: `opaque payload<kDogwoodMaxPayloadBytes>` (max {@link kDogwoodMaxPayloadBytes} bytes). */
  payload: VarBytes<proto.kDogwoodMaxPayloadBytes>;
}


export interface dogwoodapi_send_args {
  arg0: proto.Milliseconds;
  arg1: proto.Bytes;
}


//
// XDR Codecs below this point
//

const _Bytes: XdrCodec<Bytes> = {
  encode(w, val) { w.writeVarOpaque(val, Number(proto.kDogwoodMaxPayloadBytes)); },
  decode(r) { return bytes(r.readVarOpaque(Number(proto.kDogwoodMaxPayloadBytes))); },
};

const _DogwoodStandaloneConfig: XdrCodec<DogwoodStandaloneConfig> = withCodecBudget<DogwoodStandaloneConfig>({
  encode(w, val) {
    proto.codec.ValidatorConfig.encode(w, val.validator_config);
    proto.codec.RouterConfig.encode(w, val.router_config);
    proto.codec.DogwoodConfig.encode(w, val.dogwood_config);
  },
  decode(r) {
    const validator_config = proto.codec.ValidatorConfig.decode(r);
    const router_config = proto.codec.RouterConfig.decode(r);
    const dogwood_config = proto.codec.DogwoodConfig.decode(r);
    return { validator_config, router_config, dogwood_config };
  },
});

const _DogwoodReceived: XdrCodec<DogwoodReceived> = withCodecBudget<DogwoodReceived>({
  encode(w, val) {
    proto.codec.ValidatorID.encode(w, val.from);
    w.writeVarOpaque(val.payload, Number(proto.kDogwoodMaxPayloadBytes));
  },
  decode(r) {
    const from = proto.codec.ValidatorID.decode(r);
    const payload = r.readVarOpaque(Number(proto.kDogwoodMaxPayloadBytes));
    return { from, payload };
  },
});

const _dogwoodapi_send_args: XdrCodec<dogwoodapi_send_args> = withCodecBudget<dogwoodapi_send_args>({
  encode(w, val) {
    proto.codec.Milliseconds.encode(w, val.arg0);
    proto.codec.Bytes.encode(w, val.arg1);
  },
  decode(r) {
    const arg0 = proto.codec.Milliseconds.decode(r);
    const arg1 = proto.codec.Bytes.decode(r);
    return { arg0, arg1 };
  },
});

export const codec = {
  Bytes: _Bytes,
  DogwoodStandaloneConfig: _DogwoodStandaloneConfig,
  DogwoodReceived: _DogwoodReceived,
} as const;

export const DogwoodAPIProgram: RpcProgramMeta = {
  programId: 0x8ee88ee8,
  version: 1,
  methods: {
    dogwoodapi_null: { proc: 0, request: () => VoidCodec, response: () => VoidCodec },
    dogwoodapi_send: { proc: 10, request: () => _dogwoodapi_send_args, response: () => VoidCodec },
    dogwoodapi_receive: { proc: 20, request: () => proto.codec.Milliseconds as XdrCodec<proto.Milliseconds>, response: () => _DogwoodReceived },
  },
};

