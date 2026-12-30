import { WgslExec } from "./wgsl_exec.js";
import { TypeInfo } from "./reflect/info.js";
import type { ExecContext } from "./exec/exec_context.js";
import type { ExecInterface } from "./exec/exec_interface.js";
/**
 * @class Node
 * @category AST
 * Base class for AST nodes parsed from a WGSL shader.
 */
export declare class Node {
    static _id: number;
    id: number;
    line: number;
    constructor();
    constEvaluate(context: WgslExec, type?: Type[]): Data | null;
}
/**
 * @class Statement
 * @extends Node
 * @category AST
 */
export declare class Statement extends Node {
}
/**
 * @class Function
 * @extends Statement
 * @category AST
 */
export declare class Function extends Statement {
    name: string;
    args: Argument[];
    returnType: Type | null;
    body: Statement[];
    attributes: Attribute[] | null;
    startLine: number;
    endLine: number;
    calls: Set<Function>;
    constructor(name: string, args: Argument[], returnType: Type | null, body: Statement[], startLine: number, endLine: number);
}
/**
 * @class StaticAssert
 * @extends Statement
 * @category AST
 */
export declare class StaticAssert extends Statement {
    expression: Expression;
    constructor(expression: Expression);
}
/**
 * @class While
 * @extends Statement
 * @category AST
 */
/**
 * @class Continuing
 * @extends Statement
 * @category AST
 */
/**
 * @class For
 * @extends Statement
 * @category AST
 */
/**
 * @class Var
 * @extends Statement
 * @category AST
 */
export declare class Var extends Statement {
    name: string;
    type: Type | null;
    storage: string | null;
    access: string | null;
    value: Expression | null;
    attributes: Attribute[] | null;
    constructor(name: string, type: Type | null, storage: string | null, access: string | null, value: Expression | null);
}
/**
 * @class Override
 * @extends Statement
 * @category AST
 */
export declare class Override extends Statement {
    name: string;
    type: Type | null;
    value: Expression | null;
    attributes: Attribute[] | null;
    constructor(name: string, type: Type | null, value: Expression | null);
}
/**
 * @class Let
 * @extends Statement
 * @category AST
 */
export declare class Let extends Statement {
    name: string;
    type: Type | null;
    storage: string | null;
    access: string | null;
    value: Expression | null;
    attributes: Attribute[] | null;
    constructor(name: string, type: Type | null, storage: string | null, access: string | null, value: Expression | null);
}
/**
 * @class Const
 * @extends Statement
 * @category AST
 */
export declare class Const extends Statement {
    name: string;
    type: Type | null;
    storage: string | null;
    access: string | null;
    value: Expression;
    attributes: Attribute[] | null;
    constructor(name: string, type: Type | null, storage: string | null, access: string | null, value: Expression);
    constEvaluate(context: WgslExec, type?: Type[]): Data | null;
}
/**
 * @class Increment
 * @extends Statement
 * @category AST
 */
/**
 * @class Assign
 * @extends Statement
 * @category AST
 */
/**
 * @class Call
 * @extends Statement
 * @category AST
 */
/**
 * @class Loop
 * @extends Statement
 * @category AST
 */
/**
 * @class Switch
 * @extends Statement
 * @category AST
 */
/**
 * @class If
 * @extends Statement
 * @category AST
 */
/**
 * @class Return
 * @extends Statement
 * @category AST
 */
/**
 * @class Enable
 * @extends Statement
 * @category AST
 */
export declare class Enable extends Statement {
    name: string;
    constructor(name: string);
}
/**
 * @class Requires
 * @extends Statement
 * @category AST
 */
export declare class Requires extends Statement {
    extensions: string[];
    constructor(extensions: string[]);
}
/**
 * @class Diagnostic
 * @extends Statement
 * @category AST
 */
export declare class Diagnostic extends Statement {
    severity: string;
    rule: string;
    constructor(severity: string, rule: string);
}
/**
 * @class Alias
 * @extends Statement
 * @category AST
 */
export declare class Alias extends Statement {
    name: string;
    type: Type;
    constructor(name: string, type: Type);
}
/**
 * @class Discard
 * @extends Statement
 * @category AST
 */
/**
 * @class Break
 * @extends Statement
 * @category AST
 */
/**
 * @class Continue
 * @extends Statement
 * @category AST
 */
/**
 * @class Type
 * @extends Statement
 * @category AST
 */
export declare class Type extends Statement {
    name: string;
    attributes: Attribute[] | null;
    constructor(name: string);
    get isStruct(): boolean;
    get isArray(): boolean;
    static x32: Type;
    static f32: Type;
    static i32: Type;
    static u32: Type;
    static f16: Type;
    static bool: Type;
    static void: Type;
    getTypeName(): string;
}
/**
 * @class ForwardType
 * @extends Type
 * @category AST
 * Internal type used as a placeholder for a type being used before it has been defined.
 */
export declare class ForwardType extends Type {
    constructor(name: string);
}
/**
 * @class StructType
 * @extends Type
 * @category AST
 */
export declare class Struct extends Type {
    members: Member[];
    startLine: number;
    endLine: number;
    constructor(name: string, members: Member[], startLine: number, endLine: number);
    get isStruct(): boolean;
}
/**
 * @class TemplateType
 * @extends Type
 * @category AST
 */
export declare class TemplateType extends Type {
    format: Type | null;
    access: string | null;
    constructor(name: string, format: Type | null, access: string | null);
    getTypeName(): string;
    static vec2f: TemplateType;
    static vec3f: TemplateType;
    static vec4f: TemplateType;
    static vec2i: TemplateType;
    static vec3i: TemplateType;
    static vec4i: TemplateType;
    static vec2u: TemplateType;
    static vec3u: TemplateType;
    static vec4u: TemplateType;
    static vec2h: TemplateType;
    static vec3h: TemplateType;
    static vec4h: TemplateType;
    static vec2b: TemplateType;
    static vec3b: TemplateType;
    static vec4b: TemplateType;
    static mat2x2f: TemplateType;
    static mat2x3f: TemplateType;
    static mat2x4f: TemplateType;
    static mat3x2f: TemplateType;
    static mat3x3f: TemplateType;
    static mat3x4f: TemplateType;
    static mat4x2f: TemplateType;
    static mat4x3f: TemplateType;
    static mat4x4f: TemplateType;
    static mat2x2h: TemplateType;
    static mat2x3h: TemplateType;
    static mat2x4h: TemplateType;
    static mat3x2h: TemplateType;
    static mat3x3h: TemplateType;
    static mat3x4h: TemplateType;
    static mat4x2h: TemplateType;
    static mat4x3h: TemplateType;
    static mat4x4h: TemplateType;
    static mat2x2i: TemplateType;
    static mat2x3i: TemplateType;
    static mat2x4i: TemplateType;
    static mat3x2i: TemplateType;
    static mat3x3i: TemplateType;
    static mat3x4i: TemplateType;
    static mat4x2i: TemplateType;
    static mat4x3i: TemplateType;
    static mat4x4i: TemplateType;
    static mat2x2u: TemplateType;
    static mat2x3u: TemplateType;
    static mat2x4u: TemplateType;
    static mat3x2u: TemplateType;
    static mat3x3u: TemplateType;
    static mat3x4u: TemplateType;
    static mat4x2u: TemplateType;
    static mat4x3u: TemplateType;
    static mat4x4u: TemplateType;
}
/**
 * @class PointerType
 * @extends Type
 * @category AST
 */
export declare class PointerType extends Type {
    storage: string;
    type: Type | null;
    access: string | null;
    constructor(name: string, storage: string, type: Type | null, access: string | null);
}
/**
 * @class ArrayType
 * @extends Type
 * @category AST
 */
export declare class ArrayType extends Type {
    attributes: Attribute[] | null;
    format: Type | null;
    count: number;
    constructor(name: string, attributes: Attribute[] | null, format: Type | null, count: number);
    get isArray(): boolean;
}
/**
 * @class SamplerType
 * @extends Type
 * @category AST
 */
export declare class SamplerType extends Type {
    format: Type | string | null;
    access: string | null;
    constructor(name: string, format: Type | string | null, access: string | null);
}
/**
 * @class Expression
 * @extends Node
 * @category AST
 */
export declare class Expression extends Node {
    postfix: Expression | null;
    hasParen: boolean;
    constructor();
}
/**
 * @class StringExpr
 * @extends Expression
 * @category AST
 */
export declare class StringExpr extends Expression {
    value: string;
    constructor(value: string);
}
/**
 * @class CreateExpr
 * @extends Expression
 * @category AST
 */
export declare class CreateExpr extends Expression {
    type: Type | null;
    args: Expression[] | null;
    constructor(type: Type | null, args: Expression[] | null);
    constEvaluate(context: WgslExec, type?: Type[]): Data | null;
}
/**
 * @class CallExpr
 * @extends Expression
 * @category AST
 */
export declare class CallExpr extends Expression {
    name: string;
    args: Expression[] | null;
    constructor(name: string, args: Expression[] | null);
    constEvaluate(context: WgslExec, type?: Type[]): Data;
}
/**
 * @class VariableExpr
 * @extends Expression
 * @category AST
 */
export declare class VariableExpr extends Expression {
    name: string;
    constructor(name: string);
    constEvaluate(context: WgslExec, type?: Type[]): Data;
}
/**
 * @class ConstExpr
 * @extends Expression
 * @category AST
 */
export declare class ConstExpr extends Expression {
    name: string;
    initializer: Expression;
    constructor(name: string, initializer: Expression);
    constEvaluate(context: WgslExec, type?: Type[]): Data | null;
}
/**
 * @class LiteralExpr
 * @extends Expression
 * @category AST
 */
export declare class LiteralExpr extends Expression {
    value: Data;
    type: Type;
    constructor(value: Data, type: Type);
    constEvaluate(context: WgslExec, type?: Type[]): Data | null;
    get isScalar(): boolean;
    get isVector(): boolean;
    get scalarValue(): number;
    get vectorValue(): Float32Array | Int32Array | Uint32Array;
}
/**
 * @class BitcastExpr
 * @extends Expression
 * @category AST
 */
export declare class BitcastExpr extends Expression {
    type: Type | null;
    value: Expression;
    constructor(type: Type | null, value: Expression);
}
/**
 * @class TypecastExpr
 * @extends Expression
 * @category AST
 */
/**
 * @class ArrayIndex
 * @extends Expression
 * @category AST
 */
export declare class ArrayIndex extends Expression {
    index: Expression;
    constructor(index: Expression);
}
/**
 * @class Operator
 * @extends Expression
 * @category AST
 */
export declare class Operator extends Expression {
    constructor();
}
/**
 * @class UnaryOperator
 * @extends Operator
 * @category AST
 * @property {string} operator +, -, !, ~
 */
export declare class UnaryOperator extends Operator {
    operator: string;
    right: Expression;
    constructor(operator: string, right: Expression);
    constEvaluate(context: WgslExec, type?: Type[]): Data | null;
}
/**
 * @class BinaryOperator
 * @extends Operator
 * @category AST
 * @property {string} operator +, -, *, /, %, ==, !=, <, >, <=, >=, &&, ||
 */
export declare class BinaryOperator extends Operator {
    operator: string;
    left: Expression;
    right: Expression;
    constructor(operator: string, left: Expression, right: Expression);
    constEvaluate(context: WgslExec, type?: Type[]): Data | null;
}
/**
 * @class SwitchCase
 * @extends Node
 * @category AST
 */
/**
 * @class Case
 * @extends SwitchCase
 * @category AST
 */
/**
 * @class Default
 * @extends SwitchCase
 * @category AST
 */
/**
 * @class Argument
 * @extends Node
 * @category AST
 */
export declare class Argument extends Node {
    name: string;
    type: Type;
    attributes: Attribute[] | null;
    constructor(name: string, type: Type, attributes: Attribute[] | null);
}
/**
 * @class ElseIf
 * @extends Node
 * @category AST
 */
/**
 * @class Member
 * @extends Node
 * @category AST
 */
export declare class Member extends Node {
    name: string;
    type: Type | null;
    attributes: Attribute[] | null;
    constructor(name: string, type: Type | null, attributes: Attribute[] | null);
}
/**
 * @class Attribute
 * @extends Node
 * @category AST
 */
export declare class Attribute extends Node {
    name: string;
    value: string | string[] | null;
    constructor(name: string, value: string | string[] | null);
}
export declare abstract class Data {
    static _id: number;
    typeInfo: TypeInfo;
    parent: Data | null;
    id: number;
    constructor(typeInfo: TypeInfo, parent: Data | null);
    abstract clone(): Data;
    getSubData(exec: ExecInterface, postfix: Expression | null, context: ExecContext): Data | null;
    toString(): string;
}
export declare class VoidData extends Data {
    constructor();
    static readonly void: VoidData;
    clone(): Data;
    toString(): string;
}
export declare class PointerData extends Data {
    reference: Data;
    constructor(reference: Data);
    clone(): Data;
    getSubData(exec: ExecInterface, postfix: Expression | null, context: ExecContext): Data | null;
    toString(): string;
}
export declare class ScalarData extends Data {
    data: Int32Array | Uint32Array | Float32Array;
    constructor(value: number | Int32Array | Uint32Array | Float32Array, typeInfo: TypeInfo, parent?: Data | null);
    clone(): Data;
    get value(): number;
    set value(v: number);
    getSubData(exec: ExecInterface, postfix: Expression | null, context: ExecContext): Data | null;
    toString(): string;
}
export declare class VectorData extends Data {
    data: Int32Array | Uint32Array | Float32Array;
    constructor(value: number[] | Float32Array | Uint32Array | Int32Array, typeInfo: TypeInfo, parent?: Data | null);
    clone(): Data;
    getSubData(exec: ExecInterface, postfix: Expression | null, context: ExecContext): Data | null;
    toString(): string;
}
export declare class MatrixData extends Data {
    data: Float32Array;
    constructor(value: number[] | Float32Array, typeInfo: TypeInfo, parent?: Data | null);
    clone(): Data;
    getSubData(exec: ExecInterface, postfix: Expression | null, context: ExecContext): Data | null;
    toString(): string;
}
export declare class TypedData extends Data {
    buffer: ArrayBuffer;
    offset: number;
    constructor(data: ArrayBuffer | Float32Array | Uint32Array | Int32Array | Uint8Array | Int8Array, typeInfo: TypeInfo, offset?: number, parent?: Data | null);
    clone(): Data;
    setData(exec: ExecInterface, value: Data, typeInfo: TypeInfo, offset: number, context: ExecContext): void;
    getSubData(exec: ExecInterface, postfix: Expression | null, context: ExecContext): Data | null;
    toArray(): number[] | Float32Array | Int32Array | Uint32Array | null;
    toString(): string;
}
