import {
  BadRequestException,
  Injectable,
  type PipeTransform,
} from '@nestjs/common';
import type { CreateBookDto } from './book.model.js';

@Injectable()
export class CreateBookPipe implements PipeTransform<unknown, CreateBookDto> {
  transform(value: unknown): CreateBookDto {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      throw new BadRequestException('Request body must be a JSON object');
    }

    const { title, author } = value as Record<string, unknown>;

    return {
      title: normalizeField('title', title),
      author: normalizeField('author', author),
    };
  }
}

function normalizeField(field: 'title' | 'author', value: unknown): string {
  if (typeof value !== 'string') {
    throw new BadRequestException(`"${field}" must be a string`);
  }

  const trimmed = value.trim();

  if (trimmed.length === 0) {
    throw new BadRequestException(`"${field}" must not be empty`);
  }

  return trimmed;
}
