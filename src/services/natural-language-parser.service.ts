import { Injectable, BadRequestException, UnprocessableEntityException } from '@nestjs/common';
import { FilterStringsDto } from '../dto/filter-strings.dto';

@Injectable()
export class NaturalLanguageParserService {
  parseQuery(query: string): Partial<FilterStringsDto> {
    const lowerQuery = query.toLowerCase();
    const filters: Partial<FilterStringsDto> = {};

    try {
      // Parse palindrome-related queries
      if (this.containsPalindromeKeywords(lowerQuery)) {
        filters.is_palindrome = true;
      }

      // Parse length-related queries
      const lengthMatch = lowerQuery.match(/(?:longer than|more than|at least)\s+(\d+)\s+characters?/);
      if (lengthMatch) {
        filters.min_length = parseInt(lengthMatch[1]) + 1;
      }

      const maxLengthMatch = lowerQuery.match(/(?:shorter than|less than|at most)\s+(\d+)\s+characters?/);
      if (maxLengthMatch) {
        filters.max_length = parseInt(maxLengthMatch[1]) - 1;
      }

      // Parse length queries without "characters" keyword
      const lengthMatchSimple = lowerQuery.match(/(?:longer than|more than|at least)\s+(\d+)/);
      if (lengthMatchSimple && !filters.min_length) {
        filters.min_length = parseInt(lengthMatchSimple[1]) + 1;
      }

      const maxLengthMatchSimple = lowerQuery.match(/(?:shorter than|less than|at most)\s+(\d+)/);
      if (maxLengthMatchSimple && !filters.max_length) {
        filters.max_length = parseInt(maxLengthMatchSimple[1]) - 1;
      }

      // Parse word count queries
      const singleWordMatch = lowerQuery.match(/(?:single|one)\s+word/);
      if (singleWordMatch) {
        filters.word_count = 1;
      }

      const wordCountMatch = lowerQuery.match(/(\d+)\s+words?/);
      if (wordCountMatch) {
        filters.word_count = parseInt(wordCountMatch[1]);
      }

      // Parse character-related queries
      const characterMatch = lowerQuery.match(/contain(?:s|ing)?\s+(?:the\s+)?letter\s+([a-z])/);
      if (characterMatch) {
        filters.contains_character = characterMatch[1];
      }

      const vowelMatch = lowerQuery.match(/contain(?:s|ing)?\s+(?:the\s+)?(?:first\s+)?vowel/);
      if (vowelMatch) {
        filters.contains_character = 'a'; // Default to 'a' as first vowel
      }

      // Validate that we found at least one filter
      if (Object.keys(filters).length === 0) {
        throw new BadRequestException('Unable to parse natural language query');
      }

      // Check for conflicting filters
      if (filters.min_length && filters.max_length && filters.min_length > filters.max_length) {
        throw new UnprocessableEntityException('Query parsed but resulted in conflicting filters');
      }

      return filters;
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof UnprocessableEntityException) {
        throw error;
      }
      throw new BadRequestException('Unable to parse natural language query');
    }
  }

  private containsPalindromeKeywords(query: string): boolean {
    const palindromeKeywords = [
      'palindrome',
      'palindromic',
      'reads the same forwards and backwards',
      'same forwards and backwards',
      'reversible'
    ];
    
    return palindromeKeywords.some(keyword => query.includes(keyword));
  }
}
