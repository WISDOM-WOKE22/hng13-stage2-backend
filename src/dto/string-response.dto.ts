import { StringProperties } from './string-properties.dto';

export class StringResponseDto {
  id: string;
  value: string;
  properties: StringProperties;
  created_at: string;
}
