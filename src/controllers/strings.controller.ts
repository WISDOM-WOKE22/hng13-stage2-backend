import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  BadRequestException,
  ConflictException,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { StringStorageService } from '../services/string-storage.service';
import { NaturalLanguageParserService } from '../services/natural-language-parser.service';
import { CreateStringDto } from '../dto/create-string.dto';
import { StringResponseDto } from '../dto/string-response.dto';
import { FilterStringsDto } from '../dto/filter-strings.dto';
import { FilteredStringsResponseDto } from '../dto/filtered-strings-response.dto';
import { NaturalLanguageFilterDto } from '../dto/natural-language-filter.dto';
import { NaturalLanguageResponseDto } from '../dto/natural-language-response.dto';

@Controller('strings')
export class StringsController {
  constructor(
    private readonly stringStorageService: StringStorageService,
    private readonly naturalLanguageParserService: NaturalLanguageParserService,
  ) {}

  @Post()
  async createString(@Body() createStringDto: CreateStringDto): Promise<StringResponseDto> {
    try {
      return this.stringStorageService.createString(createStringDto.value);
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new BadRequestException('Invalid request body or missing "value" field');
    }
  }

  @Get('filter-by-natural-language')
  async filterByNaturalLanguage(@Query() query: NaturalLanguageFilterDto): Promise<NaturalLanguageResponseDto> {
    try {
      const parsedFilters = this.naturalLanguageParserService.parseQuery(query.query);
      const strings = this.stringStorageService.getAllStrings(parsedFilters);
      
      return {
        data: strings,
        count: strings.length,
        interpreted_query: {
          original: query.query,
          parsed_filters: parsedFilters,
        },
      };
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof UnprocessableEntityException) {
        throw error;
      }
      throw new BadRequestException('Unable to parse natural language query');
    }
  }

  @Get()
  async getAllStrings(@Query() filters: FilterStringsDto): Promise<FilteredStringsResponseDto> {
    try {
      const strings = this.stringStorageService.getAllStrings(filters);
      
      return {
        data: strings,
        count: strings.length,
        filters_applied: filters,
      };
    } catch (error) {
      throw new BadRequestException('Invalid query parameter values or types');
    }
  }

  @Get(':value')
  async getString(@Param('value') value: string): Promise<StringResponseDto> {
    try {
      return this.stringStorageService.getStringByValue(value);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException('Invalid string value');
    }
  }

  @Delete(':value')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteString(@Param('value') value: string): Promise<void> {
    try {
      this.stringStorageService.deleteString(value);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException('Invalid string value');
    }
  }
}
