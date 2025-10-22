import { StringResponseDto } from './string-response.dto';
import { FilterStringsDto } from './filter-strings.dto';

export class FilteredStringsResponseDto {
  data: StringResponseDto[];
  count: number;
  filters_applied: Partial<FilterStringsDto>;
}
