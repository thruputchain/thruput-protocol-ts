// -*- TypeScript -*-
// Generated Code: DO NOT CHECK IN

// Generated from x23c commit: b1c3baacf648fe08116d91b6ec59b16511e66299

import { type XdrCodec, withCodecBudget, VoidCodec, OptionCodec, VarArrayCodec, FixedArrayCodec, type FixedBytes, type FixedArray, type VarBytes, type VarArray, type VarString } from "@thruputchain/xdr";
import * as proto from "./index.js";



/** XDR: `typedef opaque OutboundMessageId[32]` (exactly 32 bytes). */
export type OutboundMessageId = FixedBytes<32> & { readonly __brand: { readonly OutboundMessageId: true } };
export function outboundMessageId(data: Uint8Array): OutboundMessageId {
  if (data.length !== 32) throw new Error(`OutboundMessageId must be exactly 32 bytes, got ${data.length}`);
  return data as OutboundMessageId;
}

export interface OutboundMessage {
  sender: proto.ContractAddress;
  message_id: proto.OutboundMessageId;
}

/** XDR: `typedef OutboundMessage OutboundMessageBatch<>`. */
export type OutboundMessageBatch = proto.OutboundMessage[] & { readonly __brand: { readonly OutboundMessageBatch: true } };
export function outboundMessageBatch(val: proto.OutboundMessage[]): OutboundMessageBatch {
  return val as OutboundMessageBatch;
}

export type OutboundHash = (NonNullable<proto.SHA256Hash> & { readonly __brand: { readonly OutboundHash: true } }) | Extract<proto.SHA256Hash, null>;
export function outboundHash(val: proto.SHA256Hash): OutboundHash {
  return val as OutboundHash;
}


//
// XDR Codecs below this point
//

const _OutboundMessageId: XdrCodec<OutboundMessageId> = {
  encode(w, val) { w.writeFixedOpaque(val, 32); },
  decode(r) { return outboundMessageId(r.readFixedOpaque(32)); },
};

const _OutboundMessage: XdrCodec<OutboundMessage> = withCodecBudget<OutboundMessage>({
  encode(w, val) {
    proto.codec.ContractAddress.encode(w, val.sender);
    proto.codec.OutboundMessageId.encode(w, val.message_id);
  },
  decode(r) {
    const sender = proto.codec.ContractAddress.decode(r);
    const message_id = proto.codec.OutboundMessageId.decode(r);
    return { sender, message_id };
  },
});

const _OutboundMessageBatch = VarArrayCodec(() => proto.codec.OutboundMessage, Number(0xFFFFFFFF)) as XdrCodec<OutboundMessageBatch>;

const _OutboundHash: XdrCodec<OutboundHash> = withCodecBudget(() => proto.codec.SHA256Hash as XdrCodec<OutboundHash>);

export const codec = {
  OutboundMessageId: _OutboundMessageId,
  OutboundMessage: _OutboundMessage,
  OutboundMessageBatch: _OutboundMessageBatch,
  OutboundHash: _OutboundHash,
} as const;

