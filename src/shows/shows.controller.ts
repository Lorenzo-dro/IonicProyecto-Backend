import {
    BadRequestException,
    Body,
    Controller, Delete,
    Get,
    InternalServerErrorException,
    NotFoundException,
    Param,
    Post, Put, Query
} from '@nestjs/common';
import {ShowService} from "./services/show/show.service";
import {TvShowDto} from "./dto/show.dto/show.dto";

@Controller('api/v1/shows')
export class ShowsController {
    constructor(private readonly showService: ShowService) {
    }

    @Post('')
    async addShow(@Body() showDto: TvShowDto){
        try {
            const resp = await this.showService.addShow(showDto);
            return {
                status: 'OK',
                message: 'TV Show Added Successfully'
            }
        } catch (e: any) {
            throw new BadRequestException({
                status: 'ERROR',
                message: e.message
            });
        }
    }

    @Get('')
    async getAllShows() {
        try {
            const data = await this.showService.getAllShows();
            return {
                status: 'OK',
                data
            }
        } catch (e: any) {
            return new BadRequestException({
                status: 'ERROR',
                message: e.message
            })
        }
    }

    @Get('tvshow/:id')
    async getOneShow(@Param('id') id: string) {
        try {
            const data = await this.showService.getOneShow(id);
            if (data) {
                return {
                    status: 'OK',
                    data
                }
            }
            return new NotFoundException({
                status: 'ERROR',
                message: 'TV Show Not Found'
            })
        } catch (e: any) {
            if (e instanceof NotFoundException) {
                throw e
            }
            throw new InternalServerErrorException({
                status: 'ERROR',
                message: e.message
            })
        }
    }

    @Get('plot/')
    async getOneShowByPlot(@Query('plot') plot: string) {
        try {
            const data = await this.showService.getOneShowByPlot(plot);
            console.log(data);
            if (data) {
                return {
                    status: 'OK',
                    data
                }
            }
            throw new NotFoundException({
                status: 'ERROR',
                message: 'TV Show Not Found'
            })
        } catch (e: any) {
            if (e instanceof NotFoundException) {
                throw e
            }
            throw new InternalServerErrorException({
                status: 'ERROR',
                message: e.message
            })
        }
    }

    @Get('categories')
    async getAllCategories() {
        try {
            const data = await this.showService.getAllCategories();
            return {
                status: 'OK',
                data
            }
        } catch (e: any) {
            throw new BadRequestException({
                status: 'ERROR',
                message: e.message
            })
        }
    }

    @Get('categories/:category')
    async getShowByCategories(@Param('category') category: string) {
        try {
            const data = await this.showService.getShowByCategories(category);
            if (data && data.length > 0) {
                return {
                    status: 'OK',
                    data
                }
            }
            throw new NotFoundException({
                status: 'ERROR',
                message: 'TV Show Not Found'
            })
        } catch (e: any) {
            if (e instanceof NotFoundException) {
                throw e
            }
            throw new InternalServerErrorException({
                status: 'ERROR',
                message: e.message
            })
        }
    }

    @Put('/:id')
    async updateOneShow(@Param('id') id: string, @Body()showDto: TvShowDto) {
        try {
            const updateShow = await this.showService.updateOneShow(
                id,showDto
            );
            if (!updateShow) {
                throw new NotFoundException({
                    status: 'ERROR',
                    message: 'TV Show Not Found'
                })
            }
            return {
                status: 'OK',
                message: 'TV Show Updated'
            }
        } catch (e: any) {
            if (e instanceof NotFoundException) {
                throw e
            }
            throw new InternalServerErrorException({
                status: 'ERROR',
                message: e.message
            })
        }
    }

    @Delete('/:id')
    async deleteOneShow(@Param('id') id: string) {
        try {
            const deleteShow = await this.showService.deleteOneShow(id);
            if (!deleteShow) {
                throw new NotFoundException({
                    status: 'ERROR',
                    message: 'TV Show Not Found'
                })
            }
            return {
                status: 'OK',
                message: 'TV Show Deleted'
            }
        } catch (e: any) {
            if (e instanceof NotFoundException) {
                throw e
            }
            throw new InternalServerErrorException({
                status: 'ERROR',
                message: e.message
            })
        }
    }
}
