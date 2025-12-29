import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateMessageDto } from './dtos/create-message.dto';

@Controller('messages')
export class MessagesController {

    @Get()
    listMessages() {
        return 'This action returns all messages'
    }

    @Post()
    createMessage(@Body() body: CreateMessageDto) {
        console.log(body)
        return 'This action returns all messages'
    }

    @Get('/:id')                
    getMessage(@Param('id') id: string) {
        console.log(id)
        return 'This action returns all messages'
    }




}
