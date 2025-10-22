import { Injectable } from '@nestjs/common';
import { createHash } from 'crypto';
import { StringProperties } from '../dto/string-properties.dto';

@Injectable()
export class StringAnalysisService {
  analyzeString(value: string): StringProperties {
    const length = value.length;
    const is_palindrome = this.isPalindrome(value);
    const unique_characters = this.getUniqueCharacterCount(value);
    const word_count = this.getWordCount(value);
    const sha256_hash = this.generateSHA256Hash(value);
    const character_frequency_map = this.getCharacterFrequencyMap(value);

    return {
      length,
      is_palindrome,
      unique_characters,
      word_count,
      sha256_hash,
      character_frequency_map,
    };
  }

  private isPalindrome(value: string): boolean {
    const cleaned = value.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
  }

  private getUniqueCharacterCount(value: string): number {
    const uniqueChars = new Set(value.toLowerCase());
    return uniqueChars.size;
  }

  private getWordCount(value: string): number {
    return value.trim().split(/\s+/).filter(word => word.length > 0).length;
  }

  generateSHA256Hash(value: string): string {
    return createHash('sha256').update(value).digest('hex');
  }

  private getCharacterFrequencyMap(value: string): Record<string, number> {
    const frequencyMap: Record<string, number> = {};
    
    for (const char of value) {
      const lowerChar = char.toLowerCase();
      frequencyMap[lowerChar] = (frequencyMap[lowerChar] || 0) + 1;
    }
    
    return frequencyMap;
  }
}
