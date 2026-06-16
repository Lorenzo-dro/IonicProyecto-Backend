import { Injectable } from '@nestjs/common';
import {InjectModel} from "@nestjs/mongoose";
import {Model} from "mongoose";
import {TvShow} from "../../interfaces/show/show.interface";
import {TvShowDto} from "../../dto/show.dto/show.dto";

@Injectable()
export class ShowService {
    constructor(@InjectModel('Show')private showModel: Model<TvShow>) {
    }

    async addShow(showDto: TvShowDto): Promise<any>{
        const show = new this.showModel(showDto);
        return show.save();
    }

    async getAllShows(): Promise<TvShow[]>{
        return this.showModel.find().sort({year: -1});
    }

    async getOneShow(idShow: string) {
        return this.showModel.findById(idShow);
    }

    async getOneShowByPlot(plot: string): Promise<TvShow[]> {
        const regex: RegExp = new RegExp(plot, 'i');
        return this.showModel.find(
            {
                $or: [
                    {title: {$regex: regex}},
                    {plot: {$regex: regex}}
                ]
            }
        );
    }

    async getShowByCategories(category: string): Promise<TvShow[]> {
        return this.showModel.find({'categories.name': category}).sort({year: -1});
    }

    async getAllCategories(): Promise<any>{
        return this.showModel.aggregate([
            { $unwind: '$categories' },
            { $group: { _id: '$categories.name', img: { $first: '$categories.img' } } },
            { $project: { _id: 0, name: '$_id', img: 1 } }
        ])
    }

    async updateOneShow(id: string, showDto: TvShowDto): Promise<any>{
        return this.showModel.findByIdAndUpdate(
            id,
            {$set: showDto},
            {new: true}
        );
    }

    async deleteOneShow(idShow: string): Promise<any>{
        return this.showModel.findByIdAndDelete(idShow);
    }
}
