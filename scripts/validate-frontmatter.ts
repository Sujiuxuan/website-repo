#!/usr/bin/env tsx

import { readFileSync, readdirSync, statSync } from 'fs';
import { join, extname, relative } from 'path';
import { parse } from 'yaml';
import { ZodError } from 'zod';
import { docSchema, noteSchema, seriesSchema, pathSchema } from '../src/lib/schemas';

const CONTENT_DIR = join(process.cwd(), 'content');

interface ValidationError {
  file: string;
  errors: string[];
}

interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
}

const requiredDocFields = ['title', 'slug', 'category', 'tags', 'author'];
const requiredNoteFields = ['title', 'slug', 'category', 'tags', 'author'];
const requiredSeriesFields = ['id', 'title', 'description', 'order'];
const requiredPathFields = ['id', 'title', 'phases'];

function walkDir(dir: string, extensions: string[] = ['.mdx', '.md', '.json']): string[] {
  const files: string[] = [];
  const entries = readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkDir(fullPath, extensions));
    } else if (extensions.includes(extname(entry.name))) {
      files.push(fullPath);
    }
  }

  return files;
}

function validateFrontMatter(content: string, schema: any, filePath: string): string[] {
  const errors: string[] = [];

  // 提取 front matter
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
  if (!fmMatch) {
    errors.push('Missing front matter (--- delimiter)');
    return errors;
  }

  try {
    const frontMatter = parse(fmMatch[1]);
    const result = schema.safeParse(frontMatter);

    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${issue.path.join('.')}: ${issue.message}`);
      }
    }
  } catch (e) {
    errors.push(`YAML parse error: ${e instanceof Error ? e.message : 'Unknown error'}`);
  }

  return errors;
}

function validateDocLinks(content: string, filePath: string): string[] {
  const warnings: string[] = [];
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    const [, , href] = match;
    // 检查相对链接是否以 ./ 或 ../ 开头且不以 .mdx 结尾
    if (href.startsWith('./') || href.startsWith('../')) {
      if (!href.endsWith('.mdx') && !href.endsWith('.md') && !href.includes('#')) {
        warnings.push(`Relative link "${href}" may need .mdx extension`);
      }
    }
  }

  return warnings;
}

function validateFile(filePath: string, relativePath: string): ValidationError[] {
  const errors: ValidationError[] = [];
  const content = readFileSync(filePath, 'utf-8');

  if (relativePath.startsWith('docs/') && (relativePath.endsWith('.mdx') || relativePath.endsWith('.md'))) {
    const fmErrors = validateFrontMatter(content, docSchema, filePath);
    if (fmErrors.length > 0) {
      errors.push({ file: relativePath, errors: fmErrors });
    }
    const linkWarnings = validateDocLinks(content, filePath);
    if (linkWarnings.length > 0) {
      errors.push({ file: relativePath, errors: linkWarnings.map(w => `WARNING: ${w}`) });
    }
  } else if (relativePath.startsWith('notes/') && (relativePath.endsWith('.mdx') || relativePath.endsWith('.md'))) {
    const fmErrors = validateFrontMatter(content, noteSchema, filePath);
    if (fmErrors.length > 0) {
      errors.push({ file: relativePath, errors: fmErrors });
    }
  } else if (relativePath.startsWith('series/') && relativePath.endsWith('.json')) {
    const fmErrors = validateFrontMatter(content, seriesSchema, filePath);
    if (fmErrors.length > 0) {
      errors.push({ file: relativePath, errors: fmErrors });
    }
  } else if (relativePath.startsWith('paths/') && relativePath.endsWith('.json')) {
    const fmErrors = validateFrontMatter(content, pathSchema, filePath);
    if (fmErrors.length > 0) {
      errors.push({ file: relativePath, errors: fmErrors });
    }
  }

  return errors;
}

function main() {
  console.log('🔍 Validating content files...\n');

  const files = walkDir(CONTENT_DIR);
  let totalErrors = 0;
  let totalWarnings = 0;
  const allErrors: ValidationError[] = [];

  for (const file of files) {
    const relativePath = relative(CONTENT_DIR, file);
    const errors = validateFile(file, relativePath);

    if (errors.length > 0) {
      for (const error of errors) {
        const isWarning = error.errors.some(e => e.startsWith('WARNING:'));
        if (isWarning) {
          totalWarnings += error.errors.filter(e => e.startsWith('WARNING:')).length;
          console.log(`⚠️  ${error.file}`);
          error.errors.filter(e => e.startsWith('WARNING:')).forEach(e => console.log(`   ${e}`));
        } else {
          totalErrors += error.errors.length;
          console.log(`❌ ${error.file}`);
          error.errors.forEach(e => console.log(`   ${e}`));
        }
        allErrors.push(error);
      }
    }
  }

  console.log('\n' + '='.repeat(50));
  if (totalErrors === 0 && totalWarnings === 0) {
    console.log('✅ All content files are valid!');
    process.exit(0);
  } else {
    console.log(`📊 Validation complete: ${totalErrors} errors, ${totalWarnings} warnings`);
    if (totalErrors > 0) {
      console.log('❌ Validation failed due to errors');
      process.exit(1);
    } else {
      console.log('✅ Validation passed with warnings');
      process.exit(0);
    }
  }
}

main();