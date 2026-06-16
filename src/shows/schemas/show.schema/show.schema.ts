import {Schema} from "mongoose";

export const ShowSchema = new Schema({
        posters: [{type: String, required: true}],
        title: {type: String, required: true},
        categories: [{
            name: {type: String, required: true},
            img: {type: String, required: true}
        }],
        episodes: {type: Number, default: 24},
        year: {type: Number, default: new Date().getFullYear()},
        plot: {type: String, required: true}
    }, {versionKey: false});
