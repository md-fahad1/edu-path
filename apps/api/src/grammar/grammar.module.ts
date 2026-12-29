import { Body, ConflictException, Controller, Delete, Get, Module, NotFoundException, Param, Post, Put, UseGuards } from '@nestjs/common';
import { IsBoolean, IsObject, IsString, Matches, MinLength } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';
import { CurrentUser, JwtAuthGuard, Roles, RolesGuard, type AuthUser } from '../common/roles';

class TopicDto {
  @Matches(/^[a-z0-9-]+$/) slug!: string;
  @IsString() @MinLength(1) level!: string;
  @IsString() @MinLength(1) title!: string;
  @IsString() summary!: string;
  @IsObject() content!: Record<string, any>;
  @IsBoolean() isPublished!: boolean;
}

const flat = ({ content, ...t }: any) => ({ rules: [], practice: [], test: { minutes: 10, questions: [] }, ...content, ...t });

@Controller('grammar')
class GrammarController {
  constructor(private prisma: PrismaService) {}

  @Get() async list() {
    const rows = await this.prisma.grammarTopic.findMany({ where: { isPublished: true }, orderBy: { createdAt: 'asc' } });
    return rows.map(flat);
  }

  @Get(':slug') async one(@Param('slug') slug: string) {
    const t = await this.prisma.grammarTopic.findFirst({ where: { slug, isPublished: true } });
    if (!t) throw new NotFoundException('Topic not found');
    return flat(t);
  }
}

@Controller('admin/grammar')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN', 'TEACHER')
class GrammarAdminController {
  constructor(private prisma: PrismaService) {}

  @Get() async list() {
    return (await this.prisma.grammarTopic.findMany({ orderBy: { createdAt: 'asc' } })).map(flat);
  }

  @Post() async create(@Body() dto: TopicDto, @CurrentUser() u: AuthUser) {
    await this.checkSlug(dto.slug);
    return this.prisma.grammarTopic.create({ data: this.data(dto, u) });
  }

  @Put(':id') async update(@Param('id') id: string, @Body() dto: TopicDto, @CurrentUser() u: AuthUser) {
    await this.checkSlug(dto.slug, id);
    return this.prisma.grammarTopic.update({ where: { id }, data: this.data(dto, u) });
  }

  @Delete(':id') @Roles('ADMIN') remove(@Param('id') id: string) {
    return this.prisma.grammarTopic.delete({ where: { id } });
  }

  // teacher save korle draft thakbe, publish korbe shudhu admin
  private data(dto: TopicDto, u: AuthUser) {
    return { ...dto, content: dto.content as any, isPublished: u.role === 'ADMIN' && dto.isPublished };
  }

  private async checkSlug(slug: string, id?: string) {
    const t = await this.prisma.grammarTopic.findUnique({ where: { slug } });
    if (t && t.id !== id) throw new ConflictException('Ei slug age theke ache');
  }
}

@Module({ controllers: [GrammarController, GrammarAdminController] })
export class GrammarModule {}