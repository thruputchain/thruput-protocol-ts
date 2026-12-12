// -*- TypeScript -*-
// Generated Code: DO NOT CHECK IN

// Generated from x23c commit: 278c68fe7f439edef0248a3c609db313f1e91cdb

import { type XdrCodec, withCodecBudget, VoidCodec, OptionCodec, VarArrayCodec, FixedArrayCodec, type FixedBytes, type FixedArray, type VarBytes, type VarArray, type VarString } from "@thruputchain/xdr";
import * as proto from "./index.js";



export enum ConfigParamID {
  kConfigParamMaxSHA256Buffers = 0,
  kConfigParamMaxCrossInvokeDepth = 1,
  kConfigParamMaxNewContractsPerTx = 2,
  kConfigParamMaxBytestringLen = 3,
  kConfigParamMaxContractSizeBytes = 4,
  kConfigParamMaxSavepointDepth = 5,
  kConfigParamMaxSHA256BufferBytes = 6,
  kConfigParamMaxAuthTokenDepth = 7,
  kConfigParamMaxRv32CodeBytes = 8,
  kConfigParamMaxRv32MemoryBytes = 9,
  kConfigParamMaxAuthTokens = 10,
  kConfigParamMaxCalldataLen = 11,
  kConfigParamMaxReturnBufferLen = 12,
  kConfigParamMaxTxGas = 13,
  kConfigParamMinRv32ArtifactVersion = 14,
  kConfigParamMaxRv32ArtifactVersion = 15,
  kConfigParamMaxSubtransactionOutputBytes = 16,
  kConfigParamMinSyscallApiMinor = 17,
  kConfigParamMaxSyscallApiMinor = 18,
  kConfigParamMaxOutboundQueueBlockEntries = 19,
}

export type ConfigParam =
  | { param: proto.ConfigParamID.kConfigParamMaxSHA256Buffers; max_sha256_buffers: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxCrossInvokeDepth; max_cross_invoke_depth: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxNewContractsPerTx; max_new_contracts_per_tx: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxBytestringLen; max_bytestring_len: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxContractSizeBytes; max_contract_size_bytes: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxSavepointDepth; max_savepoint_depth: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxSHA256BufferBytes; max_sha256_buffer_bytes: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxAuthTokenDepth; max_auth_token_depth: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxRv32CodeBytes; max_rv32_code_bytes: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxRv32MemoryBytes; max_rv32_memory_bytes: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxAuthTokens; max_auth_tokens: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxCalldataLen; max_calldata_len: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxReturnBufferLen; max_return_buffer_len: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxTxGas; max_tx_gas: proto.GasAmount }
  | { param: proto.ConfigParamID.kConfigParamMinRv32ArtifactVersion; min_rv32_artifact_version: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxRv32ArtifactVersion; max_rv32_artifact_version: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxSubtransactionOutputBytes; max_subtransaction_output_bytes: bigint }
  | { param: proto.ConfigParamID.kConfigParamMinSyscallApiMinor; min_syscall_api_minor: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxSyscallApiMinor; max_syscall_api_minor: bigint }
  | { param: proto.ConfigParamID.kConfigParamMaxOutboundQueueBlockEntries; max_outbound_queue_block_entries: bigint }
;

export interface NetworkConfigV0 {
  /** XDR: `ConfigParam params<>`. */
  params: proto.ConfigParam[];
}

export type NetworkConfig =
  | { v: 0; v0: proto.NetworkConfigV0 }
;

export interface ConfigHashPreimage {
  storage_cost_model: proto.StorageCostModelXdr;
  network_config: proto.NetworkConfig;
  default_wallet: proto.DeployedContractHash;
}


//
// XDR Codecs below this point
//

const _ConfigParamID: XdrCodec<ConfigParamID> = {
  encode(w, val) { w.writeInt32(BigInt(val)); },
  decode(r) { return Number(r.readInt32()) as ConfigParamID; },
};

const _ConfigParam: XdrCodec<ConfigParam> = withCodecBudget<ConfigParam>({
  encode(w, val) {
    w.writeInt32(BigInt(val.param));
    switch (val.param) {
      case proto.ConfigParamID.kConfigParamMaxSHA256Buffers:
        w.writeUint32(val.max_sha256_buffers);
        break;
      case proto.ConfigParamID.kConfigParamMaxCrossInvokeDepth:
        w.writeUint32(val.max_cross_invoke_depth);
        break;
      case proto.ConfigParamID.kConfigParamMaxNewContractsPerTx:
        w.writeUint32(val.max_new_contracts_per_tx);
        break;
      case proto.ConfigParamID.kConfigParamMaxBytestringLen:
        w.writeUint32(val.max_bytestring_len);
        break;
      case proto.ConfigParamID.kConfigParamMaxContractSizeBytes:
        w.writeUint32(val.max_contract_size_bytes);
        break;
      case proto.ConfigParamID.kConfigParamMaxSavepointDepth:
        w.writeUint32(val.max_savepoint_depth);
        break;
      case proto.ConfigParamID.kConfigParamMaxSHA256BufferBytes:
        w.writeUint32(val.max_sha256_buffer_bytes);
        break;
      case proto.ConfigParamID.kConfigParamMaxAuthTokenDepth:
        w.writeUint32(val.max_auth_token_depth);
        break;
      case proto.ConfigParamID.kConfigParamMaxRv32CodeBytes:
        w.writeUint32(val.max_rv32_code_bytes);
        break;
      case proto.ConfigParamID.kConfigParamMaxRv32MemoryBytes:
        w.writeUint32(val.max_rv32_memory_bytes);
        break;
      case proto.ConfigParamID.kConfigParamMaxAuthTokens:
        w.writeUint32(val.max_auth_tokens);
        break;
      case proto.ConfigParamID.kConfigParamMaxCalldataLen:
        w.writeUint32(val.max_calldata_len);
        break;
      case proto.ConfigParamID.kConfigParamMaxReturnBufferLen:
        w.writeUint32(val.max_return_buffer_len);
        break;
      case proto.ConfigParamID.kConfigParamMaxTxGas:
        proto.codec.GasAmount.encode(w, val.max_tx_gas);
        break;
      case proto.ConfigParamID.kConfigParamMinRv32ArtifactVersion:
        w.writeUint32(val.min_rv32_artifact_version);
        break;
      case proto.ConfigParamID.kConfigParamMaxRv32ArtifactVersion:
        w.writeUint32(val.max_rv32_artifact_version);
        break;
      case proto.ConfigParamID.kConfigParamMaxSubtransactionOutputBytes:
        w.writeUint32(val.max_subtransaction_output_bytes);
        break;
      case proto.ConfigParamID.kConfigParamMinSyscallApiMinor:
        w.writeUint32(val.min_syscall_api_minor);
        break;
      case proto.ConfigParamID.kConfigParamMaxSyscallApiMinor:
        w.writeUint32(val.max_syscall_api_minor);
        break;
      case proto.ConfigParamID.kConfigParamMaxOutboundQueueBlockEntries:
        w.writeUint32(val.max_outbound_queue_block_entries);
        break;
    }
  },
  decode(r) {
    const param = Number(r.readInt32());
    switch (param) {
      case proto.ConfigParamID.kConfigParamMaxSHA256Buffers:
        const max_sha256_buffers = r.readUint32();
        return { param, max_sha256_buffers };
      case proto.ConfigParamID.kConfigParamMaxCrossInvokeDepth:
        const max_cross_invoke_depth = r.readUint32();
        return { param, max_cross_invoke_depth };
      case proto.ConfigParamID.kConfigParamMaxNewContractsPerTx:
        const max_new_contracts_per_tx = r.readUint32();
        return { param, max_new_contracts_per_tx };
      case proto.ConfigParamID.kConfigParamMaxBytestringLen:
        const max_bytestring_len = r.readUint32();
        return { param, max_bytestring_len };
      case proto.ConfigParamID.kConfigParamMaxContractSizeBytes:
        const max_contract_size_bytes = r.readUint32();
        return { param, max_contract_size_bytes };
      case proto.ConfigParamID.kConfigParamMaxSavepointDepth:
        const max_savepoint_depth = r.readUint32();
        return { param, max_savepoint_depth };
      case proto.ConfigParamID.kConfigParamMaxSHA256BufferBytes:
        const max_sha256_buffer_bytes = r.readUint32();
        return { param, max_sha256_buffer_bytes };
      case proto.ConfigParamID.kConfigParamMaxAuthTokenDepth:
        const max_auth_token_depth = r.readUint32();
        return { param, max_auth_token_depth };
      case proto.ConfigParamID.kConfigParamMaxRv32CodeBytes:
        const max_rv32_code_bytes = r.readUint32();
        return { param, max_rv32_code_bytes };
      case proto.ConfigParamID.kConfigParamMaxRv32MemoryBytes:
        const max_rv32_memory_bytes = r.readUint32();
        return { param, max_rv32_memory_bytes };
      case proto.ConfigParamID.kConfigParamMaxAuthTokens:
        const max_auth_tokens = r.readUint32();
        return { param, max_auth_tokens };
      case proto.ConfigParamID.kConfigParamMaxCalldataLen:
        const max_calldata_len = r.readUint32();
        return { param, max_calldata_len };
      case proto.ConfigParamID.kConfigParamMaxReturnBufferLen:
        const max_return_buffer_len = r.readUint32();
        return { param, max_return_buffer_len };
      case proto.ConfigParamID.kConfigParamMaxTxGas:
        const max_tx_gas = proto.codec.GasAmount.decode(r);
        return { param, max_tx_gas };
      case proto.ConfigParamID.kConfigParamMinRv32ArtifactVersion:
        const min_rv32_artifact_version = r.readUint32();
        return { param, min_rv32_artifact_version };
      case proto.ConfigParamID.kConfigParamMaxRv32ArtifactVersion:
        const max_rv32_artifact_version = r.readUint32();
        return { param, max_rv32_artifact_version };
      case proto.ConfigParamID.kConfigParamMaxSubtransactionOutputBytes:
        const max_subtransaction_output_bytes = r.readUint32();
        return { param, max_subtransaction_output_bytes };
      case proto.ConfigParamID.kConfigParamMinSyscallApiMinor:
        const min_syscall_api_minor = r.readUint32();
        return { param, min_syscall_api_minor };
      case proto.ConfigParamID.kConfigParamMaxSyscallApiMinor:
        const max_syscall_api_minor = r.readUint32();
        return { param, max_syscall_api_minor };
      case proto.ConfigParamID.kConfigParamMaxOutboundQueueBlockEntries:
        const max_outbound_queue_block_entries = r.readUint32();
        return { param, max_outbound_queue_block_entries };
      default:
        throw new Error(`Unknown ConfigParam discriminant: ${param}`);
    }
  },
});

const _NetworkConfigV0: XdrCodec<NetworkConfigV0> = withCodecBudget<NetworkConfigV0>({
  encode(w, val) {
    VarArrayCodec(proto.codec.ConfigParam, Number(0xFFFFFFFF)).encode(w, val.params);
  },
  decode(r) {
    const params = VarArrayCodec(proto.codec.ConfigParam, Number(0xFFFFFFFF)).decode(r);
    return { params };
  },
});

const _NetworkConfig: XdrCodec<NetworkConfig> = withCodecBudget<NetworkConfig>({
  encode(w, val) {
    w.writeInt32(BigInt(val.v));
    switch (val.v) {
      case 0:
        proto.codec.NetworkConfigV0.encode(w, val.v0);
        break;
    }
  },
  decode(r) {
    const v = Number(r.readInt32());
    switch (v) {
      case 0:
        const v0 = proto.codec.NetworkConfigV0.decode(r);
        return { v, v0 };
      default:
        throw new Error(`Unknown NetworkConfig discriminant: ${v}`);
    }
  },
});

const _ConfigHashPreimage: XdrCodec<ConfigHashPreimage> = withCodecBudget<ConfigHashPreimage>({
  encode(w, val) {
    proto.codec.StorageCostModelXdr.encode(w, val.storage_cost_model);
    proto.codec.NetworkConfig.encode(w, val.network_config);
    proto.codec.DeployedContractHash.encode(w, val.default_wallet);
  },
  decode(r) {
    const storage_cost_model = proto.codec.StorageCostModelXdr.decode(r);
    const network_config = proto.codec.NetworkConfig.decode(r);
    const default_wallet = proto.codec.DeployedContractHash.decode(r);
    return { storage_cost_model, network_config, default_wallet };
  },
});

export const codec = {
  ConfigParamID: _ConfigParamID,
  ConfigParam: _ConfigParam,
  NetworkConfigV0: _NetworkConfigV0,
  NetworkConfig: _NetworkConfig,
  ConfigHashPreimage: _ConfigHashPreimage,
} as const;

