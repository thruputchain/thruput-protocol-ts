// -*- TypeScript -*-
// Generated Code: DO NOT CHECK IN

// Generated from x23c commit: 8704f18a34bd45db56b316bb7d3c49cb3057bea9

import { type XdrCodec, withCodecBudget, VoidCodec, OptionCodec, VarArrayCodec, FixedArrayCodec, type FixedBytes, type FixedArray, type VarBytes, type VarArray, type VarString, type RpcProgramMeta } from "@thruputchain/xdr";
import * as proto from "./index.js";


export interface DogwoodTreeNode {
  node: proto.ValidatorID;
  num_children: proto.DogwoodInt32;
}

/** XDR: `typedef DogwoodTreeNode DogwoodTree<>`. */
export type DogwoodTree = proto.DogwoodTreeNode[] & { readonly __brand: { readonly DogwoodTree: true } };
export function dogwoodTree(val: proto.DogwoodTreeNode[]): DogwoodTree {
  return val as DogwoodTree;
}

export type DogwoodTreeHash = (NonNullable<proto.SHA256Hash> & { readonly __brand: { readonly DogwoodTreeHash: true } }) | Extract<proto.SHA256Hash, null>;
export function dogwoodTreeHash(val: proto.SHA256Hash): DogwoodTreeHash {
  return val as DogwoodTreeHash;
}

export type DogwoodStreamID = (NonNullable<proto.DogwoodInt64> & { readonly __brand: { readonly DogwoodStreamID: true } }) | Extract<proto.DogwoodInt64, null>;
export function dogwoodStreamID(val: proto.DogwoodInt64): DogwoodStreamID {
  return val as DogwoodStreamID;
}

export type DogwoodTransmissionID = (NonNullable<proto.DogwoodInt64> & { readonly __brand: { readonly DogwoodTransmissionID: true } }) | Extract<proto.DogwoodInt64, null>;
export function dogwoodTransmissionID(val: proto.DogwoodInt64): DogwoodTransmissionID {
  return val as DogwoodTransmissionID;
}

export interface DogwoodStream {
  source_id: proto.ValidatorID;
  stream_id: proto.DogwoodStreamID;
}

export interface DogwoodRoute {
  route_hash: proto.DogwoodTreeHash | null;
  route_tree: proto.DogwoodTree | null;
}

export enum DogwoodTransmissionType {
  DogwoodTransmissionPayload = 0,
  DogwoodTransmissionRoute = 1,
}

export interface DogwoodTransmission {
  transmission_id: proto.DogwoodTransmissionID;
  type: proto.DogwoodTransmissionType;
  num_payload_bytes: proto.DogwoodInt64;
  num_payload_sheaves: proto.DogwoodInt32;
  num_parity_sheaves: proto.DogwoodInt32;
  max_bytes_per_chunk: proto.DogwoodInt32;
  shuffle_seed: proto.DogwoodInt32;
}

export interface DogwoodChunk {
  sheaf_index: proto.DogwoodInt32;
  chunk_index: proto.DogwoodInt32;
  /** XDR: `opaque chunk<>`. */
  chunk: Uint8Array;
}

export interface DogwoodPackage {
  transmission: proto.DogwoodTransmission;
  chunk: proto.DogwoodChunk;
}

export interface DogwoodDelivery {
  stream: proto.DogwoodStream;
  route: proto.DogwoodRoute;
  pkg: proto.DogwoodPackage;
}

export interface DogwoodRouting {
  /** XDR: `DogwoodTree routes<>`. */
  routes: proto.DogwoodTree[];
}

export interface DogwoodDeliveryEnvelope {
  signature: proto.Signature;
  delivery: proto.DogwoodDelivery;
}



//
// XDR Codecs below this point
//

const _DogwoodTreeNode: XdrCodec<DogwoodTreeNode> = withCodecBudget<DogwoodTreeNode>({
  encode(w, val) {
    proto.codec.ValidatorID.encode(w, val.node);
    proto.codec.DogwoodInt32.encode(w, val.num_children);
  },
  decode(r) {
    const node = proto.codec.ValidatorID.decode(r);
    const num_children = proto.codec.DogwoodInt32.decode(r);
    return { node, num_children };
  },
});

const _DogwoodTree = VarArrayCodec(() => proto.codec.DogwoodTreeNode, Number(0xFFFFFFFF)) as XdrCodec<DogwoodTree>;

const _DogwoodTreeHash: XdrCodec<DogwoodTreeHash> = withCodecBudget(() => proto.codec.SHA256Hash as XdrCodec<DogwoodTreeHash>);

const _DogwoodStreamID: XdrCodec<DogwoodStreamID> = withCodecBudget(() => proto.codec.DogwoodInt64 as XdrCodec<DogwoodStreamID>);

const _DogwoodTransmissionID: XdrCodec<DogwoodTransmissionID> = withCodecBudget(() => proto.codec.DogwoodInt64 as XdrCodec<DogwoodTransmissionID>);

const _DogwoodStream: XdrCodec<DogwoodStream> = withCodecBudget<DogwoodStream>({
  encode(w, val) {
    proto.codec.ValidatorID.encode(w, val.source_id);
    proto.codec.DogwoodStreamID.encode(w, val.stream_id);
  },
  decode(r) {
    const source_id = proto.codec.ValidatorID.decode(r);
    const stream_id = proto.codec.DogwoodStreamID.decode(r);
    return { source_id, stream_id };
  },
});

const _DogwoodRoute: XdrCodec<DogwoodRoute> = withCodecBudget<DogwoodRoute>({
  encode(w, val) {
    OptionCodec(_DogwoodTreeHash).encode(w, val.route_hash);
    OptionCodec(_DogwoodTree).encode(w, val.route_tree);
  },
  decode(r) {
    const route_hash = OptionCodec(_DogwoodTreeHash).decode(r);
    const route_tree = OptionCodec(_DogwoodTree).decode(r);
    return { route_hash, route_tree };
  },
});

const _DogwoodTransmissionType: XdrCodec<DogwoodTransmissionType> = {
  encode(w, val) { w.writeInt32(BigInt(val)); },
  decode(r) { return Number(r.readInt32()) as DogwoodTransmissionType; },
};

const _DogwoodTransmission: XdrCodec<DogwoodTransmission> = withCodecBudget<DogwoodTransmission>({
  encode(w, val) {
    proto.codec.DogwoodTransmissionID.encode(w, val.transmission_id);
    proto.codec.DogwoodTransmissionType.encode(w, val.type);
    proto.codec.DogwoodInt64.encode(w, val.num_payload_bytes);
    proto.codec.DogwoodInt32.encode(w, val.num_payload_sheaves);
    proto.codec.DogwoodInt32.encode(w, val.num_parity_sheaves);
    proto.codec.DogwoodInt32.encode(w, val.max_bytes_per_chunk);
    proto.codec.DogwoodInt32.encode(w, val.shuffle_seed);
  },
  decode(r) {
    const transmission_id = proto.codec.DogwoodTransmissionID.decode(r);
    const type = proto.codec.DogwoodTransmissionType.decode(r);
    const num_payload_bytes = proto.codec.DogwoodInt64.decode(r);
    const num_payload_sheaves = proto.codec.DogwoodInt32.decode(r);
    const num_parity_sheaves = proto.codec.DogwoodInt32.decode(r);
    const max_bytes_per_chunk = proto.codec.DogwoodInt32.decode(r);
    const shuffle_seed = proto.codec.DogwoodInt32.decode(r);
    return { transmission_id, type, num_payload_bytes, num_payload_sheaves, num_parity_sheaves, max_bytes_per_chunk, shuffle_seed };
  },
});

const _DogwoodChunk: XdrCodec<DogwoodChunk> = withCodecBudget<DogwoodChunk>({
  encode(w, val) {
    proto.codec.DogwoodInt32.encode(w, val.sheaf_index);
    proto.codec.DogwoodInt32.encode(w, val.chunk_index);
    w.writeVarOpaque(val.chunk, Number(0xFFFFFFFF));
  },
  decode(r) {
    const sheaf_index = proto.codec.DogwoodInt32.decode(r);
    const chunk_index = proto.codec.DogwoodInt32.decode(r);
    const chunk = r.readVarOpaque(Number(0xFFFFFFFF));
    return { sheaf_index, chunk_index, chunk };
  },
});

const _DogwoodPackage: XdrCodec<DogwoodPackage> = withCodecBudget<DogwoodPackage>({
  encode(w, val) {
    proto.codec.DogwoodTransmission.encode(w, val.transmission);
    proto.codec.DogwoodChunk.encode(w, val.chunk);
  },
  decode(r) {
    const transmission = proto.codec.DogwoodTransmission.decode(r);
    const chunk = proto.codec.DogwoodChunk.decode(r);
    return { transmission, chunk };
  },
});

const _DogwoodDelivery: XdrCodec<DogwoodDelivery> = withCodecBudget<DogwoodDelivery>({
  encode(w, val) {
    proto.codec.DogwoodStream.encode(w, val.stream);
    proto.codec.DogwoodRoute.encode(w, val.route);
    proto.codec.DogwoodPackage.encode(w, val.pkg);
  },
  decode(r) {
    const stream = proto.codec.DogwoodStream.decode(r);
    const route = proto.codec.DogwoodRoute.decode(r);
    const pkg = proto.codec.DogwoodPackage.decode(r);
    return { stream, route, pkg };
  },
});

const _DogwoodRouting: XdrCodec<DogwoodRouting> = withCodecBudget<DogwoodRouting>({
  encode(w, val) {
    VarArrayCodec(proto.codec.DogwoodTree, Number(0xFFFFFFFF)).encode(w, val.routes);
  },
  decode(r) {
    const routes = VarArrayCodec(proto.codec.DogwoodTree, Number(0xFFFFFFFF)).decode(r);
    return { routes };
  },
});

const _DogwoodDeliveryEnvelope: XdrCodec<DogwoodDeliveryEnvelope> = withCodecBudget<DogwoodDeliveryEnvelope>({
  encode(w, val) {
    proto.codec.Signature.encode(w, val.signature);
    proto.codec.DogwoodDelivery.encode(w, val.delivery);
  },
  decode(r) {
    const signature = proto.codec.Signature.decode(r);
    const delivery = proto.codec.DogwoodDelivery.decode(r);
    return { signature, delivery };
  },
});

export const codec = {
  DogwoodTreeNode: _DogwoodTreeNode,
  DogwoodTree: _DogwoodTree,
  DogwoodTreeHash: _DogwoodTreeHash,
  DogwoodStreamID: _DogwoodStreamID,
  DogwoodTransmissionID: _DogwoodTransmissionID,
  DogwoodStream: _DogwoodStream,
  DogwoodRoute: _DogwoodRoute,
  DogwoodTransmissionType: _DogwoodTransmissionType,
  DogwoodTransmission: _DogwoodTransmission,
  DogwoodChunk: _DogwoodChunk,
  DogwoodPackage: _DogwoodPackage,
  DogwoodDelivery: _DogwoodDelivery,
  DogwoodRouting: _DogwoodRouting,
  DogwoodDeliveryEnvelope: _DogwoodDeliveryEnvelope,
} as const;

export const DogwoodProgram: RpcProgramMeta = {
  programId: 0x8ee82002,
  version: 1,
  methods: {
    dogwood_null: { proc: 0, request: () => VoidCodec, response: () => VoidCodec },
    dogwood_deliver: { proc: 10, request: () => _DogwoodDeliveryEnvelope, response: () => VoidCodec },
  },
};

