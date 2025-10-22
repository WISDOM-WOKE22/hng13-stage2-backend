import { StringResponseDto } from './string-response.dto';
import { FilterStringsDto } from './filter-strings.dto';

export class NaturalLanguageResponseDto {
  data: StringResponseDto[];
  count: number;
  interpreted_query: {
    original: string;
    parsed_filters: Partial<FilterStringsDto>;
  };
}
