import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { StringResponseDto } from '../dto/string-response.dto';
import { FilterStringsDto } from '../dto/filter-strings.dto';
import { StringAnalysisService } from './string-analysis.service';

@Injectable()
export class StringStorageService {
  private strings: Map<string, StringResponseDto> = new Map();

  constructor(private readonly stringAnalysisService: StringAnalysisService) {}

  createString(value: string): StringResponseDto {
    const hash = this.stringAnalysisService.generateSHA256Hash(value);
    
    if (this.strings.has(hash)) {
      throw new ConflictException('String already exists in the system');
    }

    const properties = this.stringAnalysisService.analyzeString(value);
    const stringData: StringResponseDto = {
      id: hash,
      value,
      properties,
      created_at: new Date().toISOString(),
    };

    this.strings.set(hash, stringData);
    return stringData;
  }

  getStringByValue(value: string): StringResponseDto {
    const hash = this.stringAnalysisService.generateSHA256Hash(value);
    const stringData = this.strings.get(hash);
    
    if (!stringData) {
      throw new NotFoundException('String does not exist in the system');
    }
    
    return stringData;
  }

  getAllStrings(filters?: FilterStringsDto): StringResponseDto[] {
    let filteredStrings = Array.from(this.strings.values());

    if (filters) {
      filteredStrings = this.applyFilters(filteredStrings, filters);
    }

    return filteredStrings;
  }

  deleteString(value: string): void {
    const hash = this.stringAnalysisService.generateSHA256Hash(value);
    
    if (!this.strings.has(hash)) {
      throw new NotFoundException('String does not exist in the system');
    }
    
    this.strings.delete(hash);
  }

  private applyFilters(strings: StringResponseDto[], filters: FilterStringsDto): StringResponseDto[] {
    return strings.filter(stringData => {
      const { properties } = stringData;

      if (filters.is_palindrome !== undefined && properties.is_palindrome !== filters.is_palindrome) {
        return false;
      }

      if (filters.min_length !== undefined && properties.length < filters.min_length) {
        return false;
      }

      if (filters.max_length !== undefined && properties.length > filters.max_length) {
        return false;
      }

      if (filters.word_count !== undefined && properties.word_count !== filters.word_count) {
        return false;
      }

      if (filters.contains_character !== undefined) {
        const char = filters.contains_character.toLowerCase();
        if (!stringData.value.toLowerCase().includes(char)) {
          return false;
        }
      }

      return true;
    });
  }
}
