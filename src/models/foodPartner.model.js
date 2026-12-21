import mongoose from "mongoose";

const foodPartnerSchema = new mongoose.Schema({
     name :{
        type :String,
        require:true,
    },
    email :{
        type: String,
        require: true,
        unique : true
    },
    password :{
        type:String,
        require :true
    }
}, { timestamps: true });

export const FoodPartner = mongoose.model("FoodPartner", foodPartnerSchema);
