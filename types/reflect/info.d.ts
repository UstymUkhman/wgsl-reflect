import type { Attribute } from "../wgsl_ast.js";
export declare class TypeInfo {
    name: string;
    attributes: Attribute[] | null;
    size: number;
    constructor(name: string, attributes: Attribute[] | null);
    get isArray(): boolean;
    get isStruct(): boolean;
    getTypeName(): string;
}
export declare class MemberInfo {
    name: string;
    type: TypeInfo;
    attributes: Attribute[] | null;
    offset: number;
    size: number;
    constructor(name: string, type: TypeInfo, attributes: Attribute[] | null);
}
export declare class StructInfo extends TypeInfo {
    members: MemberInfo[];
    align: number;
    startLine: number;
    endLine: number;
    inUse: boolean;
    constructor(name: string, attributes: Attribute[] | null);
    get isStruct(): boolean;
}
export declare class ArrayInfo extends TypeInfo {
    format: TypeInfo;
    count: number;
    stride: number;
    constructor(name: string, attributes: Attribute[] | null);
    get isArray(): boolean;
}
export declare class PointerInfo extends TypeInfo {
    format: TypeInfo;
    constructor(name: string, format: TypeInfo, attributes: Attribute[] | null);
}
export declare enum ResourceType {
    Uniform = 0,
    Storage = 1,
    Immediate = 2,
    Texture = 3,
    Sampler = 4,
    StorageTexture = 5
}
export declare class VariableInfo {
    attributes: Attribute[] | null;
    name: string;
    type: TypeInfo;
    group: number;
    binding: number;
    resourceType: ResourceType;
    access: string;
    relations: Array<VariableInfo> | null;
    constructor(name: string, type: TypeInfo, group: number, binding: number, attributes: Attribute[] | null, resourceType: ResourceType, access: string);
    get size(): number;
    get format(): TypeInfo | null;
}
export declare class AliasInfo {
    name: string;
    type: TypeInfo;
    constructor(name: string, type: TypeInfo);
}
export declare class InputInfo {
    name: string;
    type: TypeInfo | null;
    locationType: string;
    location: number | string;
    interpolation: string | null;
    constructor(name: string, type: TypeInfo | null, locationType: string, location: number | string);
}
export declare class FunctionInfo {
    name: string;
    stage: string | null;
    inputs: InputInfo[];
    outputs: OutputInfo[];
    arguments: ArgumentInfo[];
    returnType: TypeInfo | null;
    resources: VariableInfo[];
    overrides: OverrideInfo[];
    attributes: Attribute[] | null;
    startLine: number;
    endLine: number;
    inUse: boolean;
    calls: Set<FunctionInfo>;
    constructor(name: string, stage: string | null, attributes: Attribute[] | null);
}
export declare class EntryFunctions {
    vertex: FunctionInfo[];
    fragment: FunctionInfo[];
    compute: FunctionInfo[];
}
