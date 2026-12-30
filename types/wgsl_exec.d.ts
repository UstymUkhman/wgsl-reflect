import { Node, Type, /* Return, Break, Continue, Let, Var, Const,
    If, For, While, Loop, Continuing, Assign, Increment, Struct, Override, ArrayType, /*
    Call, Diagnostic, Alias, */ BinaryOperator, LiteralExpr, // type Expression,
VariableExpr, CallExpr, CreateExpr, ConstExpr, BitcastExpr, UnaryOperator } from "./wgsl_ast.js";
import { type Data } from "./wgsl_ast.js";
import { Reflect } from "./reflect/reflect.js";
import { TypeInfo } from "./reflect/info.js";
import { ExecContext } from "./exec/exec_context.js";
import { ExecInterface } from "./exec/exec_interface.js";
export declare class WgslExec extends ExecInterface {
    ast: Node[];
    context: ExecContext;
    reflection: Reflect;
    typeInfo: Record<string, TypeInfo>;
    constructor(ast?: Node[], context?: ExecContext);
    evalExpression(node: Node, context: ExecContext): Data | null;
    getTypeInfo(type: Type | string): TypeInfo | null;
    _evalBitcast(node: BitcastExpr, context: ExecContext): Data | null;
    _evalConst(node: ConstExpr, context: ExecContext): Data | null;
    _evalCreate(node: CreateExpr | CallExpr | Call, context: ExecContext): Data | null;
    _evalLiteral(node: LiteralExpr, context: ExecContext): Data | null;
    _evalVariable(node: VariableExpr, context: ExecContext): Data | null;
    static _priority: Map<string, number>;
    _maxFormatTypeInfo(x: TypeInfo[]): TypeInfo | null;
    _evalUnaryOp(node: UnaryOperator, context: ExecContext): Data | null;
    _isMatrixType(data: Data): boolean;
    _isVectorType(data: Data): boolean;
    _evalBinaryOp(node: BinaryOperator, context: ExecContext): Data | null;
    _callConstructorValue(node: CreateExpr, context: ExecContext): Data | null;
    _callConstructorVec(node: CreateExpr | LiteralExpr, context: ExecContext): Data | null;
    _callConstructorMatrix(node: CreateExpr | LiteralExpr, context: ExecContext): Data | null;
}
