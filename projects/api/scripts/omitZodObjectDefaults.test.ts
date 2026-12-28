import { expect, test } from 'bun:test';
import { omitZodObjectDefaults } from './omitZodObjectDefaults.ts';

test('omitZodObjectDefaults - drops the output and input types', () => {
  expect(
    omitZodObjectDefaults(
      'declare const a: z.ZodObject<{ id: z.ZodNumber }, "strip", z.ZodTypeAny, { id: number }, { id: number }>;',
    ),
  ).toBe(
    'declare const a: z.ZodObject<{ id: z.ZodNumber }, "strip", z.ZodTypeAny>;',
  );
});

test('omitZodObjectDefaults - drops them from nested objects', () => {
  const inner =
    'z.ZodObject<{ id: z.ZodNumber }, "strip", z.ZodTypeAny, { id: number }, { id: number }>';

  expect(
    omitZodObjectDefaults(
      `declare const a: z.ZodObject<{ ids: z.ZodArray<${inner}, "many"> }, "strip", z.ZodTypeAny, { ids: { id: number }[] }, { ids: { id: number }[] }>;`,
    ),
  ).toBe(
    'declare const a: z.ZodObject<{ ids: z.ZodArray<z.ZodObject<{ id: z.ZodNumber }, "strip", z.ZodTypeAny>, "many"> }, "strip", z.ZodTypeAny>;',
  );
});

test('omitZodObjectDefaults - handles inline imports', () => {
  expect(
    omitZodObjectDefaults(
      'declare const a: import("zod").ZodObject<{}, "strip", import("zod").ZodTypeAny, {}, {}>;',
    ),
  ).toBe(
    'declare const a: import("zod").ZodObject<{}, "strip", import("zod").ZodTypeAny>;',
  );
});

test('omitZodObjectDefaults - keeps the types of a transform', () => {
  const source = 'declare const a: z.ZodEffects<z.ZodString, number, string>;';

  expect(omitZodObjectDefaults(source)).toBe(source);
});
