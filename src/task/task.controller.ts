import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    UseGuards,
  } from '@nestjs/common';
  import { GetUser } from '../auth/decorator';
  import { JwtGuard } from '../auth/guard';
  import { TaskService } from './task.service';
  import {
    CreateTaskDto,
    EditTaskDto,
  } from './dto';
  
  @UseGuards(JwtGuard)
  @Controller('tasks')
  export class TaskController {
    constructor(
      private TaskService: TaskService,
    ) {}
  
    @Get()
    getTasks(@GetUser('id') userId: number) {
      return this.TaskService.getTasks(
        userId,
      );
    }
  
    @Get(':id')
    getTaskById(
      @GetUser('id') userId: number,
      @Param('id', ParseIntPipe) TaskId: number,
    ) {
      return this.TaskService.getTaskById(
        userId,
        TaskId,
      );
    }
  
    @Post()
    createTask(
      @GetUser('id') userId: number,
      @Body() body: CreateTaskDto,
    ) {
      return this.TaskService.createTask(
        userId,
        body,
      );
    }
  
    @Patch(':id')
    editTaskById(
      @GetUser('id') userId: number,
      @Param('id', ParseIntPipe) TaskId: number,
      @Body() body: EditTaskDto,
    ) {
      return this.TaskService.editTaskById(
        userId,
        TaskId,
        body,
      );
    }
  
    @HttpCode(HttpStatus.NO_CONTENT)
    @Delete(':id')
    deleteTaskById(
      @GetUser('id') userId: number,
      @Param('id', ParseIntPipe) TaskId: number,
    ) {
      return this.TaskService.deleteTaskById(
        userId,
        TaskId,
      );
    }
  }