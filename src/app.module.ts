import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StringsController } from './controllers/strings.controller';
import { StringAnalysisService } from './services/string-analysis.service';
import { StringStorageService } from './services/string-storage.service';
import { NaturalLanguageParserService } from './services/natural-language-parser.service';

@Module({
  imports: [],
  controllers: [AppController, StringsController],
  providers: [AppService, StringAnalysisService, StringStorageService, NaturalLanguageParserService],
})
export class AppModule {}
