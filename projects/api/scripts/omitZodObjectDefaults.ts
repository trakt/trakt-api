import ts from 'typescript';

type Range = { start: number; end: number };

const ZOD_OBJECT = /(^|\.)ZodObject$/;
const INFERRED_ARGUMENTS = 2;
const ALL_ARGUMENTS = 5;

function toTypeArguments(node: ts.Node) {
  if (ts.isTypeReferenceNode(node) && ZOD_OBJECT.test(node.typeName.getText()))
    return node.typeArguments;
  if (
    ts.isImportTypeNode(node) &&
    ZOD_OBJECT.test(node.qualifier?.getText() ?? '')
  )
    return node.typeArguments;

  return undefined;
}

function findInferredArguments(node: ts.Node): Range[] {
  const nested: Range[] = [];
  ts.forEachChild(node, (child) => {
    nested.push(...findInferredArguments(child));
  });

  const typeArguments = toTypeArguments(node);
  if (typeArguments?.length !== ALL_ARGUMENTS) return nested;

  const start = typeArguments[ALL_ARGUMENTS - INFERRED_ARGUMENTS - 1]!.end;
  const end = typeArguments[ALL_ARGUMENTS - 1]!.end;

  return [...nested.filter((range) => range.start < start), { start, end }];
}

/**
 * Drops the `Output` and `Input` type arguments from every `ZodObject`. tsc
 * writes them out in full, but they equal the defaults Zod derives from the
 * fields, and nesting multiplies them. JSR runs out of memory on the full size.
 */
export function omitZodObjectDefaults(source: string): string {
  const file = ts.createSourceFile(
    'index.d.ts',
    source,
    ts.ScriptTarget.Latest,
    true,
  );

  return findInferredArguments(file)
    .toSorted((a, b) => b.start - a.start)
    .reduce(
      (text, { start, end }) => text.slice(0, start) + text.slice(end),
      source,
    );
}
