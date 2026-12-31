// -*- TypeScript -*-
// Generated Code: DO NOT CHECK IN

// Generated from x23c commit: ca055525583993e58a7cfe8933f2c0c0cae959d8

import { type XdrCodec, withCodecBudget, VoidCodec, OptionCodec, VarArrayCodec, FixedArrayCodec, type FixedBytes, type FixedArray, type VarBytes, type VarArray, type VarString, type RpcProgramMeta } from "@thruputchain/xdr";
import * as proto from "./index.js";



export interface EncodedTxEvent {
  /** XDR: `opaque pair<>`. */
  pair: Uint8Array;
  event_log_length: bigint;
  nondeterministic_data_length: bigint;
}


export interface eventexecutor_report_tx_failure_args {
  arg0: proto.TransactionHash;
  arg1: proto.TxFailureDiagnostic;
}

export interface eventexecutor_emit_event_args {
  arg0: proto.BlockID;
  arg1: proto.TransactionID;
  arg2: proto.EncodedTxEvent;
  arg3: proto.OutboundMessageBatch;
}

export interface EventBlockRoots {
  events_hash: proto.EventsHash;
  outbound_hash: proto.OutboundHash;
}

export type EventBlockResult =
  | { error: proto.RPCError.kRPCNone; roots: proto.EventBlockRoots }
  | { error: number }
;


export interface eventsched_close_block_args {
  arg0: proto.BlockID;
  arg1: proto.BlockHeight;
}

export interface eventsched_commit_block_args {
  arg0: proto.BlockID;
  arg1: proto.ConsensusValue;
}


//
// XDR Codecs below this point
//

const _EncodedTxEvent: XdrCodec<EncodedTxEvent> = withCodecBudget<EncodedTxEvent>({
  encode(w, val) {
    w.writeVarOpaque(val.pair, Number(0xFFFFFFFF));
    w.writeUint32(val.event_log_length);
    w.writeUint32(val.nondeterministic_data_length);
  },
  decode(r) {
    const pair = r.readVarOpaque(Number(0xFFFFFFFF));
    const event_log_length = r.readUint32();
    const nondeterministic_data_length = r.readUint32();
    return { pair, event_log_length, nondeterministic_data_length };
  },
});

const _eventexecutor_report_tx_failure_args: XdrCodec<eventexecutor_report_tx_failure_args> = withCodecBudget<eventexecutor_report_tx_failure_args>({
  encode(w, val) {
    proto.codec.TransactionHash.encode(w, val.arg0);
    proto.codec.TxFailureDiagnostic.encode(w, val.arg1);
  },
  decode(r) {
    const arg0 = proto.codec.TransactionHash.decode(r);
    const arg1 = proto.codec.TxFailureDiagnostic.decode(r);
    return { arg0, arg1 };
  },
});

const _eventexecutor_emit_event_args: XdrCodec<eventexecutor_emit_event_args> = withCodecBudget<eventexecutor_emit_event_args>({
  encode(w, val) {
    proto.codec.BlockID.encode(w, val.arg0);
    proto.codec.TransactionID.encode(w, val.arg1);
    proto.codec.EncodedTxEvent.encode(w, val.arg2);
    proto.codec.OutboundMessageBatch.encode(w, val.arg3);
  },
  decode(r) {
    const arg0 = proto.codec.BlockID.decode(r);
    const arg1 = proto.codec.TransactionID.decode(r);
    const arg2 = proto.codec.EncodedTxEvent.decode(r);
    const arg3 = proto.codec.OutboundMessageBatch.decode(r);
    return { arg0, arg1, arg2, arg3 };
  },
});

const _EventBlockRoots: XdrCodec<EventBlockRoots> = withCodecBudget<EventBlockRoots>({
  encode(w, val) {
    proto.codec.EventsHash.encode(w, val.events_hash);
    proto.codec.OutboundHash.encode(w, val.outbound_hash);
  },
  decode(r) {
    const events_hash = proto.codec.EventsHash.decode(r);
    const outbound_hash = proto.codec.OutboundHash.decode(r);
    return { events_hash, outbound_hash };
  },
});

const _EventBlockResult: XdrCodec<EventBlockResult> = withCodecBudget<EventBlockResult>({
  encode(w, val) {
    w.writeInt32(BigInt(val.error));
    switch (val.error) {
      case proto.RPCError.kRPCNone:
      {
        const v = val as { error: number; roots: proto.EventBlockRoots };
        if (v.roots === undefined) {
          throw new Error("EventBlockResult encode: roots is undefined");
        }
        proto.codec.EventBlockRoots.encode(w, v.roots);
        break;
      }
    }
  },
  decode(r) {
    const error = Number(r.readInt32());
    switch (error) {
      case proto.RPCError.kRPCNone:
        const roots = proto.codec.EventBlockRoots.decode(r);
        return { error, roots };
      default:
        return { error };
    }
  },
});

const _eventsched_close_block_args: XdrCodec<eventsched_close_block_args> = withCodecBudget<eventsched_close_block_args>({
  encode(w, val) {
    proto.codec.BlockID.encode(w, val.arg0);
    proto.codec.BlockHeight.encode(w, val.arg1);
  },
  decode(r) {
    const arg0 = proto.codec.BlockID.decode(r);
    const arg1 = proto.codec.BlockHeight.decode(r);
    return { arg0, arg1 };
  },
});

const _eventsched_commit_block_args: XdrCodec<eventsched_commit_block_args> = withCodecBudget<eventsched_commit_block_args>({
  encode(w, val) {
    proto.codec.BlockID.encode(w, val.arg0);
    proto.codec.ConsensusValue.encode(w, val.arg1);
  },
  decode(r) {
    const arg0 = proto.codec.BlockID.decode(r);
    const arg1 = proto.codec.ConsensusValue.decode(r);
    return { arg0, arg1 };
  },
});

export const codec = {
  EncodedTxEvent: _EncodedTxEvent,
  EventBlockRoots: _EventBlockRoots,
  EventBlockResult: _EventBlockResult,
} as const;

export const EventExecutorProgram: RpcProgramMeta = {
  programId: 0x8aa81224,
  version: 1,
  methods: {
    eventexecutor_null: { proc: 0, request: () => VoidCodec, response: () => VoidCodec },
    eventexecutor_open_block: { proc: 31, request: () => proto.codec.BlockID as XdrCodec<proto.BlockID>, response: () => proto.codec.RPCError as XdrCodec<proto.RPCError> },
    eventexecutor_close_block: { proc: 32, request: () => proto.codec.BlockID as XdrCodec<proto.BlockID>, response: () => proto.codec.RPCError as XdrCodec<proto.RPCError> },
    eventexecutor_report_tx_failure: { proc: 33, request: () => _eventexecutor_report_tx_failure_args, response: () => proto.codec.RPCError as XdrCodec<proto.RPCError> },
    eventexecutor_emit_event: { proc: 30, request: () => _eventexecutor_emit_event_args, response: () => proto.codec.RPCError as XdrCodec<proto.RPCError> },
  },
};

export const EventSchedProgram: RpcProgramMeta = {
  programId: 0x8aa81226,
  version: 1,
  methods: {
    eventsched_null: { proc: 0, request: () => VoidCodec, response: () => VoidCodec },
    eventsched_open_block: { proc: 10, request: () => proto.codec.BlockID as XdrCodec<proto.BlockID>, response: () => proto.codec.RPCError as XdrCodec<proto.RPCError> },
    eventsched_close_block: { proc: 30, request: () => _eventsched_close_block_args, response: () => _EventBlockResult },
    eventsched_commit_block: { proc: 31, request: () => _eventsched_commit_block_args, response: () => proto.codec.RPCError as XdrCodec<proto.RPCError> },
    eventsched_abandon_block: { proc: 40, request: () => proto.codec.BlockID as XdrCodec<proto.BlockID>, response: () => proto.codec.RPCError as XdrCodec<proto.RPCError> },
  },
};

