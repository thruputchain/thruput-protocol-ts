// -*- TypeScript -*-
// Generated Code: DO NOT CHECK IN

// Generated from x23c commit: 00312ed8fe34994dadea7c3a65612de5b62180ca

import { type XdrCodec, withCodecBudget, VoidCodec, OptionCodec, VarArrayCodec, FixedArrayCodec, type FixedBytes, type FixedArray, type VarBytes, type VarArray, type VarString, type RpcProgramMeta } from "@thruputchain/xdr";
import * as proto from "./index.js";



export interface ShardIdentity {
  shard_id: bigint;
  total_shards: bigint;
}

export interface ShardCard {
  protocol: proto.ProtocolCommit;
  upid: proto.UPID;
  block_height: proto.BlockHeight;
  identity: proto.ShardIdentity;
  address_for_exec: proto.ServerAddress;
  address_for_sched: proto.ServerAddress;
  address_for_auth: proto.ServerAddress;
}

export interface Delta {
  address: proto.ContractAddress;
  native_token_delta: proto.int128_xdr;
}

export interface NativeTokensTransferredChunk {
  block: proto.BlockHeight;
  chunk_index: bigint;
  chunk_count: bigint;
  /** XDR: `Delta deltas<>`. */
  deltas: proto.Delta[];
}



//
// XDR Codecs below this point
//

const _ShardIdentity: XdrCodec<ShardIdentity> = withCodecBudget<ShardIdentity>({
  encode(w, val) {
    w.writeUint32(val.shard_id);
    w.writeUint32(val.total_shards);
  },
  decode(r) {
    const shard_id = r.readUint32();
    const total_shards = r.readUint32();
    return { shard_id, total_shards };
  },
});

const _ShardCard: XdrCodec<ShardCard> = withCodecBudget<ShardCard>({
  encode(w, val) {
    proto.codec.ProtocolCommit.encode(w, val.protocol);
    proto.codec.UPID.encode(w, val.upid);
    proto.codec.BlockHeight.encode(w, val.block_height);
    proto.codec.ShardIdentity.encode(w, val.identity);
    proto.codec.ServerAddress.encode(w, val.address_for_exec);
    proto.codec.ServerAddress.encode(w, val.address_for_sched);
    proto.codec.ServerAddress.encode(w, val.address_for_auth);
  },
  decode(r) {
    const protocol = proto.codec.ProtocolCommit.decode(r);
    const upid = proto.codec.UPID.decode(r);
    const block_height = proto.codec.BlockHeight.decode(r);
    const identity = proto.codec.ShardIdentity.decode(r);
    const address_for_exec = proto.codec.ServerAddress.decode(r);
    const address_for_sched = proto.codec.ServerAddress.decode(r);
    const address_for_auth = proto.codec.ServerAddress.decode(r);
    return { protocol, upid, block_height, identity, address_for_exec, address_for_sched, address_for_auth };
  },
});

const _Delta: XdrCodec<Delta> = withCodecBudget<Delta>({
  encode(w, val) {
    proto.codec.ContractAddress.encode(w, val.address);
    proto.codec.int128_xdr.encode(w, val.native_token_delta);
  },
  decode(r) {
    const address = proto.codec.ContractAddress.decode(r);
    const native_token_delta = proto.codec.int128_xdr.decode(r);
    return { address, native_token_delta };
  },
});

const _NativeTokensTransferredChunk: XdrCodec<NativeTokensTransferredChunk> = withCodecBudget<NativeTokensTransferredChunk>({
  encode(w, val) {
    proto.codec.BlockHeight.encode(w, val.block);
    w.writeUint32(val.chunk_index);
    w.writeUint32(val.chunk_count);
    VarArrayCodec(proto.codec.Delta, Number(0xFFFFFFFF)).encode(w, val.deltas);
  },
  decode(r) {
    const block = proto.codec.BlockHeight.decode(r);
    const chunk_index = r.readUint32();
    const chunk_count = r.readUint32();
    const deltas = VarArrayCodec(proto.codec.Delta, Number(0xFFFFFFFF)).decode(r);
    return { block, chunk_index, chunk_count, deltas };
  },
});

export const codec = {
  ShardIdentity: _ShardIdentity,
  ShardCard: _ShardCard,
  Delta: _Delta,
  NativeTokensTransferredChunk: _NativeTokensTransferredChunk,
} as const;

export const SchedDbProgram: RpcProgramMeta = {
  programId: 0x7ee79998,
  version: 1,
  methods: {
    scheddb_intro_shard: { proc: 1, request: () => _ShardCard, response: () => VoidCodec },
    scheddb_native_tokens_transferred_chunk: { proc: 4, request: () => _NativeTokensTransferredChunk, response: () => VoidCodec },
  },
};

